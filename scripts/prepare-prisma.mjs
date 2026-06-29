import { readFileSync, writeFileSync, existsSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import { execSync } from "child_process";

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

function deriveDirectUrl(databaseUrl) {
  if (!databaseUrl.startsWith("postgres")) return databaseUrl;

  let direct = databaseUrl
    .replace(":6543/", ":5432/")
    .replace(":6543?", ":5432?")
    .replace(/[?&]pgbouncer=true/g, "")
    .replace(/[?&]connection_limit=\d+/g, "");

  direct = direct.replace(/\?$/, "");
  return direct;
}

function applySchema() {
  const databaseUrl = process.env.DATABASE_URL ?? "";
  const usePostgres =
    process.env.VERCEL === "1" || databaseUrl.startsWith("postgres");

  const template = usePostgres ? "schema.postgresql.prisma" : "schema.sqlite.prisma";
  writeFileSync(
    resolve(root, "prisma", "schema.prisma"),
    readFileSync(resolve(root, "prisma", template), "utf8")
  );

  console.log(`[prisma] Using ${usePostgres ? "PostgreSQL" : "SQLite"} schema`);

  if (usePostgres && !process.env.DIRECT_URL?.trim() && databaseUrl) {
    process.env.DIRECT_URL = deriveDirectUrl(databaseUrl);
    console.log("[prisma] DIRECT_URL auto-set for Supabase migrations");
  }

  return usePostgres;
}

loadEnvFile();
const usePostgres = applySchema();

const env = { ...process.env };

try {
  execSync("npx prisma generate", { cwd: root, env, stdio: "inherit" });
} catch (error) {
  console.error("[prisma] generate failed");
  process.exit(1);
}

const command = process.argv[2];

if (command === "build") {
  if (usePostgres) {
    try {
      execSync("npx prisma db push --skip-generate", { cwd: root, env, stdio: "inherit" });
    } catch (error) {
      console.error("[prisma] db push failed — check DATABASE_URL and DIRECT_URL on Vercel");
      process.exit(1);
    }
  }

  try {
    execSync("npx next build", { cwd: root, env, stdio: "inherit" });
  } catch {
    process.exit(1);
  }
}
