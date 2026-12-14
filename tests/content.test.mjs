// Penerimaan M3: struktur konten, id kartu unik, angka kunci sama dengan sumber.
// Jalankan:  node --test tests/content.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
globalThis.window = globalThis;
for (let i = 1; i <= 23; i++) await import("../content/s" + String(i).padStart(2, "0") + ".js");
await import("../content/index.js");

const C = globalThis.CONTENT;
const ids = Array.from({ length: 23 }, (_, i) => "s" + String(i + 1).padStart(2, "0"));
const md = readFileSync(join(root, "source/master.md"), "utf8").replace(/\r\n/g, "\n").split("\n");
const sessionText = md.slice(346, 2567).join("\n"); // dari "# KONTEN SESI" sampai sebelum "# LAMPIRAN"
const all = JSON.stringify(C);
const count = (s, k) => s.split(k).length - 1;

test("23 sesi ada dan terdaftar di PLAN", () => {
  assert.deepEqual(Object.keys(C).sort(), ids);
  const planned = globalThis.PLAN.stages.flatMap((s) => s.sessions);
  assert.deepEqual([...planned].sort(), ids);
});

test("tiap sesi memuat semua field wajib", () => {
  for (const id of ids) {
    const c = C[id];
    for (const f of ["title", "stage", "source", "goal", "recallPrompt", "caveats"]) {
      assert.ok(typeof c[f] === "string" && c[f].length > 0, `${id}.${f} kosong`);
    }
    for (const f of ["theory", "keyPoints", "quiz", "cards", "apply"]) {
      assert.ok(Array.isArray(c[f]) && c[f].length > 0, `${id}.${f} kosong`);
    }
    assert.ok(Array.isArray(c.facts) && Array.isArray(c.sims), `${id}: facts/sims bukan array`);
    assert.ok(c.facts.length > 0 || c.factsNote, `${id}: tanpa fakta dan tanpa catatan`);
    c.theory.forEach((s) => assert.ok(s.md && s.md.length > 0, `${id}: bagian teori kosong`));
    c.quiz.forEach((q, i) => {
      assert.ok(q.options.length >= 2 && q.answer >= 0 && q.answer < q.options.length, `${id} K${i + 1}`);
    });
  }
});

test("id kartu unik, stabil formatnya, dan cocok dengan sesinya", () => {
  const seen = new Set();
  for (const id of ids) {
    C[id].cards.forEach((card, i) => {
      assert.match(card.id, /^s\d\d-c\d\d$/);
      assert.ok(card.id.startsWith(id + "-c"), `${card.id} di sesi ${id}`);
      assert.equal(card.id, `${id}-c${String(i + 1).padStart(2, "0")}`, `urutan id kartu ${id}`);
      assert.ok(!seen.has(card.id), `id ganda ${card.id}`);
      seen.add(card.id);
      assert.ok(card.front && card.back);
    });
  }
});

test("angka kunci sama persis dengan sumber (jumlah kemunculan)", () => {
  const keys = ["0,5", "3 / (1 − δ)", "5 + δ / (1 − δ)", "4p", "60 sampai 85", "70 sampai 85", "90, 110, 130", "−30", "1/3"];
  for (const k of keys) {
    const inSource = count(sessionText, k);
    assert.ok(inSource > 0, `kunci "${k}" tidak ada di sumber (cek daftar uji)`);
    assert.equal(count(all, k), inSource, `kemunculan "${k}" berbeda`);
  }
});

test("tidak ada angka di konten yang tidak ada di sumber", () => {
  const tok = (s) => new Set(s.match(/\d+(?:[.,]\d+)*/g) || []);
  const src = tok(sessionText);
  const extra = [...tok(all)].filter((x) => !src.has(x));
  assert.deepEqual(extra, []);
});

test("instruksi pembangun ('Claude Code') tidak bocor ke konten", () => {
  assert.equal(count(all, "Claude Code"), 0);
});

test("sesi dengan bagian tidak bersumber utuh tetap memuat tanda [contoh tambahan]", () => {
  for (const id of ["s20", "s22", "s23"]) {
    const t = JSON.stringify(C[id]);
    assert.ok(/contoh tambahan|tidak terverifikasi|rangkuman penyusun/.test(t), `${id} tanpa penanda`);
  }
});
