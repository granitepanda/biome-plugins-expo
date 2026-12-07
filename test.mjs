// Runs Biome over fixtures/ and checks every diagnostic lands exactly on a
// line marked `// expect: <rule>`, and every marked line gets one.
import { execFileSync } from "node:child_process";
import { readFileSync, readdirSync } from "node:fs";

const dir = new URL("./fixtures/", import.meta.url).pathname;
let out;
try {
  out = execFileSync("npx", ["biome", "lint", "--reporter=json", "--max-diagnostics=none", "."], { cwd: dir, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
} catch (e) { out = e.stdout; } // biome exits 1 when it finds errors
const diags = JSON.parse(out).diagnostics;
const others = diags.filter((d) => d.category !== "plugin");
if (others.length) { console.error("non-plugin diagnostics:", others); process.exit(1); }

const rule = (msg) => msg.match(/^(?:expo\/)?([\w-]+):/)?.[1].replace("no-require-imports", "no-require-non-asset");
const got = new Set(diags.map((d) => `${d.location.path}:${d.location.start.line}:${rule(d.message)}`));
const want = new Set();
for (const f of readdirSync(dir).filter((f) => /\.(ts|tsx)$/.test(f)))
  readFileSync(dir + f, "utf8").split("\n").forEach((l, i) => {
    const m = l.match(/\/\/ expect: ([\w-]+)/);
    if (m) want.add(`${f}:${i + 1}:${m[1]}`);
  });
const missing = [...want].filter((x) => !got.has(x));
const extra = [...got].filter((x) => !want.has(x));
if (diags.length !== got.size) extra.push(`duplicate diagnostics (${diags.length} vs ${got.size})`);
if (missing.length || extra.length) { console.error({ missing, extra }); process.exit(1); }
console.log(`ok: ${want.size} expected diagnostics, no false positives`);
