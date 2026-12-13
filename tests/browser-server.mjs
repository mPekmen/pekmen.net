import { execFileSync, spawn } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

// Playwright clears test-results before each run. Keep Wrangler's local state
// here, separate from development D1, .dev.vars and the deploy configuration.
mkdirSync("test-results", { recursive: true });
const cwd = mkdtempSync(resolve("test-results", "worker-"));
const config = JSON.parse(readFileSync("dist/server/wrangler.json", "utf8"));
cpSync("dist/server", resolve(cwd, "server"), {
  recursive: true,
  filter: path => !/[/\\](?:\.dev\.vars.*|\.env.*|wrangler\.json)$/.test(path),
});
writeFileSync(resolve(cwd, "wrangler.json"), JSON.stringify({
  name: "pekmen-browser-test",
  main: "server/entry.mjs",
  compatibility_date: config.compatibility_date,
  compatibility_flags: config.compatibility_flags,
  rules: config.rules,
  no_bundle: true,
  assets: { directory: resolve("dist/client"), binding: "ASSETS" },
  d1_databases: [{ binding: "STUDIO_MESSAGES", database_name: "browser-test", database_id: "local-test" }],
}));

const cli = resolve("node_modules/wrangler/bin/wrangler.js");
const opts = { cwd, stdio: "inherit", env: { ...process.env, WRANGLER_SEND_METRICS: "false" } };
const migrations = readdirSync("migrations/studio").filter(file => file.endsWith(".sql")).sort();
writeFileSync(resolve(cwd, "schema.sql"), migrations.map(file =>
  readFileSync(resolve("migrations/studio", file), "utf8")
).join("\n"));
execFileSync(process.execPath, [cli, "d1", "execute", "browser-test", "--local", "--config=wrangler.json", "--file=schema.sql"], opts);
const server = spawn(process.execPath, [cli, "dev", "--config=wrangler.json", "--local", "--ip=127.0.0.1", "--port=4385"], opts);
server.on("exit", code => { process.exitCode = code ?? 1; });
