import { createServerFn } from "@tanstack/react-start";
import { readdirSync, readFileSync } from "fs";
import path from "path";
import JSZip from "jszip";

const EXCLUDED = new Set([
  "node_modules",
  ".git",
  "dist",
  ".output",
  ".vinxi",
  ".tanstack",
  ".wrangler",
  "bun.lockb",
  "package-lock.json",
  "yarn.lock",
  "pnpm-lock.yaml",
  ".DS_Store",
  "Thumbs.db",
]);

const EXCLUDED_EXTENSIONS = new Set([".zip"]);

function addFilesToZip(zip: JSZip, dir: string, zipPrefix: string) {
  const entries = readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    if (EXCLUDED.has(entry.name)) continue;

    const fullPath = path.join(dir, entry.name);
    const relativePath = zipPrefix ? `${zipPrefix}/${entry.name}` : entry.name;

    if (entry.isDirectory()) {
      addFilesToZip(zip, fullPath, relativePath);
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (EXCLUDED_EXTENSIONS.has(ext)) continue;

      const content = readFileSync(fullPath);
      zip.file(relativePath, content);
    }
  }
}

export const downloadProjectZip = createServerFn({ method: "GET" }).handler(async () => {
  const zip = new JSZip();
  const root = process.cwd();

  addFilesToZip(zip, root, "");

  const buffer = await zip.generateAsync({ type: "nodebuffer" });
  return buffer.toString("base64");
});
