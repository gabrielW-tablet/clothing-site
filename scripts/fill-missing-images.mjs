import { copyFile, access, readdir } from "fs/promises";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..", "public", "collections");
const products = join(root, "products");

const required = [
  "hero-left.jpg", "hero-right.jpg", "children.jpg", "teenagers.jpg",
  "youths.jpg", "adults.jpg", ...Array.from({ length: 8 }, (_, i) => `gallery-${i + 1}.jpg`),
];

for (const cat of ["children", "teenagers", "youths", "adults"]) {
  for (let i = 1; i <= 10; i++) {
    required.push(join("products", `${cat}-${String(i).padStart(2, "0")}.jpg`));
  }
}

async function exists(p) {
  try { await access(p); return true; } catch { return false; }
}

async function getAnyJpg(dir) {
  const files = await readdir(dir).catch(() => []);
  return files.find((f) => f.endsWith(".jpg"));
}

const fallback = join(root, "hero-left.jpg");
let defaultFile = (await exists(fallback)) ? fallback : null;

if (!defaultFile) {
  const any = await getAnyJpg(root) || await getAnyJpg(products);
  if (any) defaultFile = any.includes("products") ? join(products, any) : join(root, any);
}

if (!defaultFile) {
  console.log("No images to use as fallback.");
  process.exit(1);
}

for (const rel of required) {
  const dest = join(root, rel);
  if (!(await exists(dest))) {
    const dir = dirname(dest);
    const sameDir = await getAnyJpg(dir);
    const src = sameDir ? join(dir, sameDir) : defaultFile;
    await copyFile(src, dest);
    console.log("Filled:", rel);
  }
}

console.log("All collection image slots filled.");
