// Jalankan:  node --test tests/
import { test } from "node:test";
import assert from "node:assert/strict";
import "../js/srs.js";

const S = globalThis.SRS;

// ---------- aritmetika tanggal ----------
test("addDays: dalam bulan", () => {
  assert.equal(S.addDays("2026-12-14", 1), "2026-12-15");
  assert.equal(S.addDays("2026-12-14", 7), "2026-12-21");
});

test("addDays: lintas bulan", () => {
  assert.equal(S.addDays("2026-01-31", 1), "2026-02-01");
  assert.equal(S.addDays("2026-02-28", 1), "2026-03-01");
  assert.equal(S.addDays("2026-04-30", 1), "2026-05-01");
  assert.equal(S.addDays("2026-12-14", 30), "2027-01-13");
});

test("addDays: lintas tahun", () => {
  assert.equal(S.addDays("2026-12-31", 1), "2027-01-01");
  assert.equal(S.addDays("2026-12-25", 14), "2027-01-08");
  assert.equal(S.addDays("2027-01-01", -1), "2026-12-31");
});

test("addDays: tahun kabisat", () => {
  assert.equal(S.addDays("2028-02-28", 1), "2028-02-29");
  assert.equal(S.addDays("2028-02-29", 1), "2028-03-01");
  assert.equal(S.addDays("2027-02-28", 1), "2027-03-01");
});

test("diffDays lintas bulan dan tahun", () => {
  assert.equal(S.diffDays("2026-12-31", "2027-01-02"), 2);
  assert.equal(S.diffDays("2026-01-31", "2026-03-01"), 29);
});

test("tanggal tidak valid ditolak", () => {
  assert.throws(() => S.addDays("2026-1-5", 1));
  assert.throws(() => S.addDays("besok", 1));
});

// ---------- "hari ini" di zona Asia/Jakarta (UTC+7) ----------
test("todayLocal Asia/Jakarta: lintas pergantian hari", () => {
  // 23:59:59 WIB tanggal 31 Des = 16:59:59 UTC
  assert.equal(S.todayLocal(new Date("2026-12-31T16:59:59Z"), "Asia/Jakarta"), "2026-12-31");
  // 00:00:00 WIB tanggal 1 Jan = 17:00:00 UTC hari sebelumnya (lintas tahun)
  assert.equal(S.todayLocal(new Date("2026-12-31T17:00:00Z"), "Asia/Jakarta"), "2027-01-01");
  // lintas bulan
  assert.equal(S.todayLocal(new Date("2026-02-28T17:00:00Z"), "Asia/Jakarta"), "2026-03-01");
});

test("todayLocal Asia/Jakarta: pagi hari WIB tidak salah hari seperti UTC", () => {
  // 06:00 WIB tanggal 15 Des = 23:00 UTC tanggal 14 Des. UTC akan salah memberi tanggal 14.
  const d = new Date("2026-12-14T23:00:00Z");
  assert.equal(d.toISOString().slice(0, 10), "2026-12-14"); // jebakan UTC
  assert.equal(S.todayLocal(d, "Asia/Jakarta"), "2026-12-15");
});

test("todayLocal tanpa zona memakai getter lokal perangkat", () => {
  assert.equal(S.todayLocal(new Date(2026, 11, 31, 23, 59, 59)), "2026-12-31");
  assert.equal(S.todayLocal(new Date(2027, 0, 1, 0, 0, 1)), "2027-01-01");
  assert.equal(S.todayLocal(new Date(2026, 0, 5, 7, 0, 0)), "2026-01-05");
});

// ---------- kartu dan penilaian ----------
test("kartu baru: kotak 0, jatuh tempo besok (tanggal selesai + 1)", () => {
  const c = S.newCard("2026-12-14");
  assert.equal(c.box, 0);
  assert.equal(c.due, "2026-12-15");
  assert.equal(c.lapses, 0);
  assert.equal(c.lastReviewed, null);
});

test("kartu baru lintas akhir tahun", () => {
  assert.equal(S.newCard("2026-12-31").due, "2027-01-01");
});

test("Lupa: kembali ke kotak 0, besok, lapses + 1", () => {
  const c = S.grade({ box: 3, due: "2026-12-14", lapses: 1 }, "lupa", "2026-12-31");
  assert.equal(c.box, 0);
  assert.equal(c.due, "2027-01-01");
  assert.equal(c.lapses, 2);
  assert.equal(c.lastReviewed, "2026-12-31");
});

test("Ragu: kotak tetap, jatuh tempo hari ini + interval[kotak]", () => {
  const c = S.grade({ box: 2, due: "x", lapses: 0 }, "ragu", "2026-12-14", [1, 3, 7, 14, 30]);
  assert.equal(c.box, 2);
  assert.equal(c.due, "2026-12-21");
});

test("Ingat: kotak naik satu, jatuh tempo hari ini + interval[kotak baru]", () => {
  const c = S.grade({ box: 0, lapses: 0 }, "ingat", "2026-12-14", [1, 3, 7, 14, 30]);
  assert.equal(c.box, 1);
  assert.equal(c.due, "2026-12-17");
  const d = S.grade({ box: 2, lapses: 0 }, "ingat", "2026-12-20");
  assert.equal(d.box, 3);
  assert.equal(d.due, "2027-01-03"); // + 14 hari, lintas tahun
});

test("Ingat di kotak 4: tetap 4, interval 30 hari", () => {
  const c = S.grade({ box: 4, lapses: 0 }, "ingat", "2026-12-14");
  assert.equal(c.box, 4);
  assert.equal(c.due, "2027-01-13");
});

test("grade tidak mengubah kartu masukan dan menolak nilai asing", () => {
  const orig = { box: 1, due: "2026-12-14", lapses: 0 };
  S.grade(orig, "lupa", "2026-12-14");
  assert.deepEqual(orig, { box: 1, due: "2026-12-14", lapses: 0 });
  assert.throws(() => S.grade(orig, "mungkin", "2026-12-14"));
});

test("penilaian pertama mencatat firstReviewed", () => {
  const c = S.grade({ box: 0, lapses: 0, lastReviewed: null }, "ingat", "2026-12-15");
  assert.equal(c.firstReviewed, "2026-12-15");
  const d = S.grade(c, "ingat", "2026-12-20");
  assert.equal(d.firstReviewed, "2026-12-15");
});

test("interval tidak valid kembali ke bawaan", () => {
  assert.deepEqual(S.cleanIntervals([1, 2]), [1, 3, 7, 14, 30]);
  assert.deepEqual(S.cleanIntervals([1, 0, 7, 14, 30]), [1, 3, 7, 14, 30]);
  assert.deepEqual(S.cleanIntervals([2, 4, 8, 16, 32]), [2, 4, 8, 16, 32]);
});

// ---------- antrean ----------
const seq = (vals) => { let i = 0; return () => vals[i++ % vals.length]; };

test("antrean: hanya kartu jatuh tempo (<= hari ini), kartu besok tidak ikut", () => {
  const cards = {
    a: { box: 0, due: "2026-12-14", lapses: 0, lastReviewed: null },
    b: { box: 0, due: "2026-12-15", lapses: 0, lastReviewed: null },
    c: { box: 1, due: "2026-12-10", lapses: 0, lastReviewed: "2026-12-07" }
  };
  const q = S.buildQueue(cards, "2026-12-14");
  assert.deepEqual([...q.ids].sort(), ["a", "c"]);
});

test("antrean: kartu lemah dan banyak lupa di depan", () => {
  const cards = {
    n1: { box: 1, due: "2026-12-14", lapses: 0, lastReviewed: "2026-12-10" },
    n2: { box: 1, due: "2026-12-14", lapses: 0, lastReviewed: "2026-12-10" },
    lp: { box: 0, due: "2026-12-14", lapses: 3, lastReviewed: "2026-12-10" },
    wk: { box: 0, due: "2026-12-14", lapses: 0, lastReviewed: "2026-12-10", weak: true }
  };
  for (const r of [seq([0.1, 0.9]), seq([0.5]), seq([0.99, 0.2, 0.7])]) {
    const ids = S.buildQueue(cards, "2026-12-14", { rng: r }).ids;
    assert.equal(ids[0], "wk");
    assert.equal(ids[1], "lp");
  }
});

test("antrean: kartu baru dibatasi 30 per hari", () => {
  const cards = {};
  for (let i = 0; i < 45; i++) cards["x" + i] = { box: 0, due: "2026-12-14", lapses: 0, lastReviewed: null };
  const q = S.buildQueue(cards, "2026-12-14");
  assert.equal(q.ids.length, 30);
  assert.equal(q.newDeferred, 15);
  assert.equal(q.dueTotal, 45);
});

test("antrean: kartu baru yang sudah dinilai hari ini mengurangi jatah", () => {
  const cards = {};
  for (let i = 0; i < 10; i++) cards["x" + i] = { box: 0, due: "2026-12-14", lapses: 0, lastReviewed: null };
  for (let i = 0; i < 25; i++) cards["d" + i] = { box: 1, due: "2026-12-17", lapses: 0, lastReviewed: "2026-12-14", firstReviewed: "2026-12-14" };
  const q = S.buildQueue(cards, "2026-12-14");
  assert.equal(q.ids.length, 5);
  assert.equal(q.newDeferred, 5);
});

test("antrean: kartu lama yang jatuh tempo tidak dibatasi", () => {
  const cards = {};
  for (let i = 0; i < 40; i++) cards["o" + i] = { box: 1, due: "2026-12-14", lapses: 0, lastReviewed: "2026-12-10", firstReviewed: "2026-12-01" };
  assert.equal(S.buildQueue(cards, "2026-12-14").ids.length, 40);
});

test("kartu yang dinilai Lupa hari ini tidak muncul lagi hari ini", () => {
  const c = S.grade({ box: 2, due: "2026-12-14", lapses: 0, lastReviewed: "2026-12-07" }, "lupa", "2026-12-14");
  assert.equal(S.buildQueue({ k: c }, "2026-12-14").ids.length, 0);
  assert.equal(S.buildQueue({ k: c }, "2026-12-15").ids.length, 1);
});

// ---------- hari beruntun ----------
test("streak: berurutan sampai hari ini, lintas bulan dan tahun", () => {
  assert.equal(S.streak(["2026-12-30", "2026-12-31", "2027-01-01"], "2027-01-01"), 3);
});

test("streak: belum aktif hari ini tidak memutus sampai harinya lewat", () => {
  assert.equal(S.streak(["2026-12-12", "2026-12-13"], "2026-12-14"), 2);
  assert.equal(S.streak(["2026-12-11", "2026-12-12"], "2026-12-14"), 0);
});

test("streak: celah memutus, duplikat dan kosong aman", () => {
  assert.equal(S.streak(["2026-12-14", "2026-12-14", "2026-12-12"], "2026-12-14"), 1);
  assert.equal(S.streak([], "2026-12-14"), 0);
  assert.equal(S.streak([null, undefined, "2026-12-14"], "2026-12-14"), 1);
});
