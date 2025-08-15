#!/usr/bin/env node
import { program } from "commander";
import { runProfiler } from "./runner";

program
    .name("next-memory-profiler")
    .description("Next.js memory leak profiler")
    .requiredOption("--url <url>", "Base URL of your Next.js app")
    .option("--pages <pages>", "Comma separated pages", "/")
    .parse(process.argv);

const opts = program.opts();
const pages = opts.pages.split(",");

runProfiler(opts.url, pages);
