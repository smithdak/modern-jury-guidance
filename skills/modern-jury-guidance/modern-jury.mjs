#!/usr/bin/env node
import { runCli } from "./lib/cli/main.mjs";

runCli(process.argv.slice(2)).then((code) => {
  if (code !== 0) {
    process.exitCode = code;
  }
});
