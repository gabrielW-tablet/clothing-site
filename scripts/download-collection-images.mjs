import { mkdir, writeFile } from "fs/promises";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..", "public", "collections");
const products = join(root, "products");

const headers = { "User-Agent": "CallistusClothing/1.0" };

async function download(url, filepath) {
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(filepath, buf);
  console.log("OK:", filepath.split(/[/\\]/).pop());
}

const mainImages = {
  "hero-left.jpg": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1400&q=90&fit=crop",
  "hero-right.jpg": "https://images.unsplash.com/photo-1539579133884-927aef547e20?w=1400&q=90&fit=crop",
  "children.jpg": "https://images.unsplash.com/photo-1519238263530-99bdd11df2ca?w=900&q=90&fit=crop",
  "teenagers.jpg": "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=900&q=90&fit=crop",
  "youths.jpg": "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=900&q=90&fit=crop",
  "adults.jpg": "https://images.unsplash.com/photo-1596755094514-f87e34085b24?w=900&q=90&fit=crop",
  "gallery-1.jpg": "https://images.unsplash.com/photo-1583292650898-7d22cd27dd6f?w=800&q=90",
  "gallery-2.jpg": "https://images.unsplash.com/photo-1596755094514-f87e34085b24?w=800&q=90",
  "gallery-3.jpg": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=90",
  "gallery-4.jpg": "https://images.unsplash.com/photo-1551028711-00167b16eac5?w=800&q=90",
  "gallery-5.jpg": "https://images.unsplash.com/photo-1539109136881-4be9436a043d?w=800&q=90",
  "gallery-6.jpg": "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800&q=90",
  "gallery-7.jpg": "https://images.unsplash.com/photo-1583496664526-173c5eb9c13c?w=800&q=90",
  "gallery-8.jpg": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&q=90",
};

const productSets = {
  children: [
    "photo-1519238263530-99bdd11df2ca", "photo-1503341504253-dff4815485f1", "photo-1583292650898-7d22cd27dd6f",
    "photo-1515488764276-beefbdfb7041", "photo-1503454537847-601e1d4a1770", "photo-1544776193-352d25ca82cd",
    "photo-1596464712207-01514d8dee67", "photo-1503341504253-dff4815485f1", "photo-1519238263530-99bdd11df2ca",
    "photo-1503454537847-601e1d4a1770",
  ],
  teenagers: [
    "photo-1556821840-3a63f95609a7", "photo-1583496664526-173c5eb9c13c", "photo-1594938298603-c8148c4dae35",
    "photo-1509631179647-0177331693ae", "photo-1529139574465-a303027c1d8b", "photo-1515886657613-9f3515b0c78f",
    "photo-1496747611176-843222e1e57c", "photo-1483985988350-763728e3685b", "photo-1469334031218-e382a71b716b",
    "photo-1539109136881-4be9436a043d",
  ],
  youths: [
    "photo-1506794778202-cad84cf45f1d", "photo-1539579133884-927aef547e20", "photo-1549298916-b41d501d3772",
    "photo-1617137968427-85924c800a22", "photo-1520975916094-8a7c1a23cbc2", "photo-1500648767791-00dcc994a43e",
    "photo-1591047139829-d91aecb6caea", "photo-1583292650898-7d22cd27dd6f", "photo-1614252238956-74c856508e8a",
    "photo-1596755094514-f87e34085b24",
  ],
  adults: [
    "photo-1596755094514-f87e34085b24", "photo-1551028711-00167b16eac5", "photo-1539533018447-63fcce2678e3",
    "photo-1595777457583-95e059d581b8", "photo-1583292650898-7d22cd27dd6f", "photo-1566174053879-31528523f8ae",
    "photo-1591047139829-d91aecb6caea", "photo-1548036328-c9fa89d128fa", "photo-1507003211169-0a1dd7228f2d",
    "photo-1584917865442-de89df76afd3",
  ],
};

await mkdir(products, { recursive: true });

for (const [name, url] of Object.entries(mainImages)) {
  try {
    await download(url, join(root, name));
  } catch (e) {
    console.error("FAIL:", name, e.message);
  }
}

for (const [prefix, ids] of Object.entries(productSets)) {
  for (let i = 0; i < ids.length; i++) {
    const name = `${prefix}-${String(i + 1).padStart(2, "0")}.jpg`;
    const url = `https://images.unsplash.com/${ids[i]}?w=900&q=90&fit=crop`;
    try {
      await download(url, join(products, name));
    } catch (e) {
      console.error("FAIL:", name, e.message);
    }
  }
}

console.log("Finished.");
