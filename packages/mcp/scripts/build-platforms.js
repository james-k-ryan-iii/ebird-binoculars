#!/usr/bin/env node

import { execSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const mcpRoot = join(__dirname, "..");
const outDir = join(mcpRoot, "binaries");
const entryPoint = join(mcpRoot, "src", "main.ts");

const targets = [
  { bunTarget: "bun-darwin-arm64", binary: "ebird-mcp-darwin-arm64" },
  { bunTarget: "bun-darwin-x64", binary: "ebird-mcp-darwin-x64" },
  { bunTarget: "bun-linux-arm64", binary: "ebird-mcp-linux-arm64" },
  { bunTarget: "bun-linux-x64", binary: "ebird-mcp-linux-x64" },
  { bunTarget: "bun-windows-x64", binary: "ebird-mcp-windows-x64.exe" },
];

mkdirSync(outDir, { recursive: true });

for (const { bunTarget, binary } of targets) {
  const outFile = join(outDir, binary);

  console.log(`Building ${bunTarget}...`);
  try {
    execSync(
      `bun build --compile --minify --bytecode --target=${bunTarget} --outfile=${outFile} ${entryPoint}`,
      { stdio: "inherit" }
    );
    console.log(`  -> ${outFile}`);
  } catch (e) {
    console.error(`Failed to build ${bunTarget}: ${e.message}`);
    process.exit(1);
  }
}

console.log("\nAll platform binaries built successfully.");
