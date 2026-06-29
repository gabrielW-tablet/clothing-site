import { readFileSync, writeFileSync, existsSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import { execSync } from "child_process";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");
const envPath = resolve(root, ".env");

/** Prisma validate only — not used for real connections during postinstall */
const PLACEHOLDER_DATABASE_URL =
  "postgresql://placeholder:placeholder@127.0.0.1:5432/placeholder";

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

/** Supabase pooler (6543) → direct connection (5432) for migrations only */
function deriveDirectUrl(databaseUrl) {
  if (!databaseUrl.startsWith("postgres")) return databaseUrl;

  let direct = databaseUrl
    .replace(":6543/", ":5432/")
    .replace(":6543?", ":5432?")
    .replace(/[?&]pgbouncer=true/g, "")
    .replace(/[?&]connection_limit=\d+/g, "");

  return direct.replace(/\?$/, "");
}

function applySchema({ isBuild }) {
  const onVercel = process.env.VERCEL === "1";
  const realDatabaseUrl = (process.env.DATABASE_URL ?? "").trim();
  const hasRealPostgres = realDatabaseUrl.startsWith("postgres");
  const usePostgres = hasRealPostgres || onVercel;

  // Only enforce DATABASE_URL during the full build — not during npm postinstall
  if (isBuild && onVercel && !hasRealPostgres) {
    console.error(
      "[prisma] Missing DATABASE_URL on Vercel.\n" +
        "  → Vercel → Project → Settings → Environment Variables\n" +
        "  → Add DATABASE_URL = your Supabase postgresql:// connection string\n" +
        "  → Redeploy"
    );
    process.exit(1);
  }

  const template = usePostgres ? "schema.postgresql.prisma" : "schema.sqlite.prisma";
  writeFileSync(
    resolve(root, "prisma", "schema.prisma"),
    readFileSync(resolve(root, "prisma", template), "utf8")
  );

  console.log(`[prisma] Using ${usePostgres ? "PostgreSQL" : "SQLite"} schema`);

  const env = { ...process.env };
  if (usePostgres && !hasRealPostgres) {
    env.DATABASE_URL = PLACEHOLDER_DATABASE_URL;
    console.log("[prisma] postinstall: placeholder DATABASE_URL for prisma generate");
  }

  return { usePostgres, realDatabaseUrl: hasRealPostgres ? realDatabaseUrl : null, env };
}

loadEnvFile();

const isBuild = process.argv[2] === "build";
const { usePostgres, realDatabaseUrl, env } = applySchema({ isBuild });

try {
  execSync("npx prisma generate", { cwd: root, env, stdio: "inherit" });
} catch {
  console.error("[prisma] generate failed");
  process.exit(1);
}

if (isBuild) {
  if (usePostgres && realDatabaseUrl) {
    const migrationUrl = deriveDirectUrl(realDatabaseUrl);
    const migrationEnv = { ...env, DATABASE_URL: migrationUrl };

    try {
      execSync("npx prisma db push --skip-generate", {
        cwd: root,
        env: migrationEnv,
        stdio: "inherit",
      });
    } catch {
      console.error("[prisma] db push failed — check DATABASE_URL on Vercel (Supabase connection string)");
      process.exit(1);
    }
  }

  try {
    execSync("npx next build", { cwd: root, env, stdio: "inherit" });
  } catch {
    process.exit(1);
  }
}
