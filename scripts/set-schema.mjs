import { readFileSync, writeFileSync, existsSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");
const envPath = resolve(root, ".env");

function loadEnvFile() {
  if (!existsSync(envPath)) return;

  const content = readFileSync(envPath, "utf8");
  for (const line of content.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;

    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    if (!process.env[key]) process.env[key] = value;
  }
}

loadEnvFile();

const databaseUrl = process.env.DATABASE_URL ?? "";
const usePostgres =
  process.env.VERCEL === "1" || databaseUrl.startsWith("postgres");

const template = usePostgres ? "schema.postgresql.prisma" : "schema.sqlite.prisma";
const source = resolve(root, "prisma", template);
const target = resolve(root, "prisma", "schema.prisma");

writeFileSync(target, readFileSync(source, "utf8"));
console.log(`[prisma] Using ${usePostgres ? "PostgreSQL" : "SQLite"} schema`);
