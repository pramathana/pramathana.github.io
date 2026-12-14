// Penerimaan M5: build menghasilkan satu berkas mandiri yang bisa dibuka dari file://.
// Jalankan:  node --test tests/build.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
execFileSync(process.execPath, [join(root, "build.mjs")], { stdio: "pipe" });
const html = readFileSync(join(root, "dist", "index.html"), "utf8");

test("dist/index.html tidak punya rujukan berkas lokal", () => {
  const refs = [...html.matchAll(/\b(?:src|href)="([^"#][^"]*)"/g)].map((m) => m[1]);
  const local = refs.filter((u) => !/^(https?:|mailto:|data:|blob:)/.test(u));
  assert.deepEqual(local, []);
  assert.ok(!/<link\b/i.test(html));
});

test("semua skrip di-inline, termasuk 23 sesi dan 12 simulator", () => {
  assert.ok(!/<script\s+src=/i.test(html));
  for (let i = 1; i <= 23; i++) assert.ok(html.includes(`window.CONTENT["s${String(i).padStart(2, "0")}"]`), `s${i} hilang`);
  for (let i = 1; i <= 12; i++) assert.ok(html.includes(`SIMS.sim${String(i).padStart(2, "0")} =`), `sim${i} hilang`);
});

test("tanpa ES module dan tanpa fetch (syarat file://)", () => {
  assert.ok(!/type="module"/.test(html));
  assert.ok(!/\bfetch\s*\(/.test(html));
  assert.ok(!/^\s*(import|export)\s/m.test(html));
});

test("tag script seimbang (tidak ada </script> di dalam kode)", () => {
  assert.equal((html.match(/<script>/g) || []).length, (html.match(/<\/script>/g) || []).length);
});

test("tidak ada permintaan jaringan ke luar (privasi: data tetap lokal)", () => {
  assert.ok(!/XMLHttpRequest|navigator\.sendBeacon|WebSocket|new Image\(/.test(html));
});

test("dist hanya berisi index.html", () => {
  assert.deepEqual(readdirSync(join(root, "dist")), ["index.html"]);
});
