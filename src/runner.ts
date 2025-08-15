import { chromium } from "playwright";

export async function runProfiler(baseUrl: string, pages: string[]) {
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();

    const heapHistory: number[] = [];

    for (const route of pages) {
        await page.goto(`${baseUrl}${route}`, { waitUntil: "networkidle" });
        await page.waitForTimeout(2000);

        const client = await context.newCDPSession(page);
        await client.send("Performance.enable");
        const metricsResponse = await client.send("Performance.getMetrics");
        const heapMetric = metricsResponse.metrics.find((m: any) => m.name === "JSHeapUsedSize");
        const heapUsedMB = (heapMetric?.value ?? 0) / 1024 / 1024;

        console.log(`[INFO] ${route} → Heap: ${heapUsedMB.toFixed(2)} MB`);

        const prevHeap = heapHistory[heapHistory.length - 1];
        if (prevHeap !== undefined) {
            const growth = ((heapUsedMB - prevHeap) / prevHeap) * 100;
            if (growth > 20) {
                console.warn(`[WARNING] Heap increased +${growth.toFixed(2)}% → Possible memory leak!`);
            }
        }

        heapHistory.push(heapUsedMB);
    }

    console.log("\n[SUMMARY] Heap trend:", heapHistory.map(h => h.toFixed(2)).join(" MB → "), "MB");

    await browser.close();
}
