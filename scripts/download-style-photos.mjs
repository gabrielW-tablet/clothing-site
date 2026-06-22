import { mkdir, writeFile, copyFile, access } from "fs/promises";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const stylesDir = join(__dirname, "..", "public", "collections", "styles");
const collectionsDir = join(__dirname, "..", "public", "collections");

const headers = { "User-Agent": "CallistusClothing/1.0" };

const sets = {
  kids: [
    "photo-1503341504253-dff4815485f1",
    "photo-1544776193-352d25ca82cd",
    "photo-1596464712207-01514d8dee67",
    "photo-1464983953574-0892a716854b",
    "photo-1515488764276-beefbdfb7041",
  ],
  youths: [
    "photo-1506794778202-cad84cf45f1d",
    "photo-1549298916-b41d501d3772",
    "photo-1617137968427-85924c800a22",
    "photo-1500648767791-00dcc994a43e",
    "photo-1591047139829-d91aecb6caea",
  ],
  adults: [
    "photo-1595777457583-95e059d581b8",
    "photo-1539533018447-63fcce2678e3",
    "photo-1566174053879-31528523f8ae",
    "photo-1548036328-c9fa89d128fa",
    "photo-1584917865442-de89df76afd3",
  ],
};

const fallbacks = ["teenagers.jpg", "youths.jpg", "gallery-6.jpg", "gallery-8.jpg", "hero-left.jpg"];

async function exists(p) {
  try { await access(p); return true; } catch { return false; }
}

async function download(url, filepath) {
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(String(res.status));
  await writeFile(filepath, Buffer.from(await res.arrayBuffer()));
}

await mkdir(stylesDir, { recursive: true });

let fb = 0;
for (const [prefix, ids] of Object.entries(sets)) {
  for (let i = 0; i < ids.length; i++) {
    const name = `${prefix}-${String(i + 1).padStart(2, "0")}.jpg`;
    const out = join(stylesDir, name);
    const url = `https://images.unsplash.com/${ids[i]}?w=900&q=90&fit=crop`;
    try {
      await download(url, out);
      console.log("OK:", name);
    } catch {
      const fallback = join(collectionsDir, fallbacks[fb % fallbacks.length]);
      fb++;
      if (await exists(fallback)) {
        await copyFile(fallback, out);
        console.log("Fallback:", name);
      }
    }
  }
}

console.log("Style photos ready in public/collections/styles/");
