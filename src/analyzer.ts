export function analyze(heapValues: number[]) {
    if (heapValues.length === 0) {
        console.warn("[INFO] Analiz edilecek heap verisi yok.");
        return;
    }

    const first = heapValues[0]!;
    const last = heapValues[heapValues.length - 1]!;

    if (last > first * 1.2) {
        console.warn("[WARNING] Heap büyüyor → olası memory leak!");
    } else {
        console.log("[OK] Heap stabil görünüyor.");
    }
}
