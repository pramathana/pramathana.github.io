// Penerimaan M4: rumus simulator sama dengan Bagian 8 di source/master.md.
// Jalankan:  node --test tests/sims.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import "../js/sims/math.js";

const M = globalThis.SimMath;
const near = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) < e, `${a} != ${b}`);
const seq = (vals) => { let i = 0; return () => vals[i++ % vals.length]; };

test("SIM-01: V_koop = 3/(1−δ), V_deviasi = 5 + δ/(1−δ), titik potong δ = 0,5", () => {
  near(M.vKoop(0.5), 6);
  near(M.vDev(0.5), 6);
  near(M.vKoop(0.8), 15);
  near(M.vDev(0.8), 9);
  near(M.vKoop(0), 3);
  near(M.vDev(0), 5);
  near(M.dStar(), 0.5);
  assert.equal(M.coopHolds(0.5), true);
  assert.equal(M.coopHolds(0.49), false);
  assert.equal(M.coopHolds(0.95), true);
  assert.equal(M.coopHolds(0.3), false);
});

test("SIM-01: payoff T5 R3 P1 S0", () => {
  assert.deepEqual(M.pd("C", "C"), [3, 3]);
  assert.deepEqual(M.pd("D", "D"), [1, 1]);
  assert.deepEqual(M.pd("D", "C"), [5, 0]);
  assert.deepEqual(M.pd("C", "D"), [0, 5]);
});

test("SIM-01: tanpa noise, TFT lawan TFT selalu bekerja sama; TFT lawan AllD hanya rugi putaran pertama", () => {
  const r = M.runMatch("tft", "tft", 10, 0, () => 0.99);
  assert.equal(r.a.join(""), "C".repeat(10));
  assert.equal(r.scoreA, 30);
  const g = M.runMatch("tft", "allD", 5, 0, () => 0.99);
  assert.equal(g.a.join(""), "CDDDD");
  assert.equal(g.scoreA, 0 + 1 * 4);
  assert.equal(g.scoreB, 5 + 1 * 4);
});

test("SIM-01: grim trigger tidak pernah memaafkan setelah satu pengkhianatan terlihat", () => {
  const r = M.runMatch("grim", "allD", 6, 0, () => 0.99);
  assert.equal(r.a.join(""), "CDDDDD");
});

test("SIM-01: salah baca memicu siklus balas dendam antar TFT", () => {
  // noise = 1 pada putaran pertama untuk pemain A saja → A melihat 'D' padahal B 'C'
  const rolls = [0.0, 0.99, ...Array(40).fill(0.99)]; // urutan: seenA(r1) salah, seenB(r1) benar, sisanya benar
  const r = M.runMatch("tft", "tft", 6, 0.5, seq(rolls));
  assert.equal(r.a[0], "C");
  assert.equal(r.a[1], "D"); // A membalas pengkhianatan yang tak pernah terjadi
  assert.equal(r.b[2], "D"); // B membalas balik: siklus dimulai
});

test("SIM-02: EU(stag) = 4p, EU(safe) = 2, p = 0,6 → 2,4 dan p = 0,3 → 1,2", () => {
  near(M.euStag(0.6), 2.4);
  near(M.euStag(0.3), 1.2);
  near(M.euStag(0.5), 2);
  assert.equal(M.euSafe(0.123), 2);
  assert.deepEqual(M.stag.stagStag, [4, 4]);
  assert.deepEqual(M.stag.stagSafe, [0, 2]);
  assert.deepEqual(M.stag.safeStag, [2, 0]);
  assert.deepEqual(M.stag.safeSafe, [2, 2]);
});

test("SIM-03: breakeven = call/(pot+call), EV = p×pot − (1−p)×call; bawaan pot 100, call 50 → 1/3", () => {
  near(M.breakeven(100, 50), 1 / 3);
  near(M.ev(1 / 3, 100, 50), 0);
  near(M.ev(0.4, 100, 50), 10);
  near(M.ev(0.2, 100, 50), -20);
});

test("SIM-03: lintasan taruhan menaikkan saldo sebesar pot atau menurunkan sebesar call", () => {
  const p = M.betPath(4, 0.5, 100, 50, seq([0.1, 0.9, 0.1, 0.9]));
  assert.deepEqual(p, [0, 100, 50, 150, 100]);
});

test("SIM-05: zona kesepakatan 60–85 (bawaan), 70–85 (gaji), terbalik = tidak ada", () => {
  assert.deepEqual(M.zopa(60, 85), { exists: true, lo: 60, hi: 85, width: 25 });
  assert.deepEqual(M.zopa(70, 85), { exists: true, lo: 70, hi: 85, width: 15 });
  assert.equal(M.zopa(90, 80).exists, false);
  assert.equal(M.zopa(80, 80).exists, true);
});

test("SIM-06: tawaran 90, 110, 130 dan nilai 100 → pemenang 130, selisih bersih −30", () => {
  const r = M.auction([90, 110, 130], 100);
  assert.equal(r.winner, 2);
  assert.equal(r.price, 130);
  assert.equal(r.net, -30);
});

test("SIM-06: Monte Carlo tanpa derau → selisih 0; dengan derau → rata-rata negatif", () => {
  assert.equal(M.monteCarlo(3, 100, 0, 100, Math.random).avgNet, 0);
  let s = 12345; const lcg = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  const r = M.monteCarlo(5, 100, 15, 4000, lcg);
  assert.ok(r.avgNet < -5, `rata-rata ${r.avgNet}`);
  assert.ok(r.shareOverpaid > 0.8);
});

test("SIM-07: 4 orang, biaya 1, manfaat pribadi 0,5 → kelompok 2", () => {
  const r = M.publicGood(4, 0.5, 1);
  assert.equal(r.group, 2);
  assert.equal(r.personalNet, -0.5);
  assert.equal(r.groupNet, 1);
});

test("SIM-08: entry game → Accommodate (2 > 0), lalu Enter (2 > 0); hasil (2, 2)", () => {
  const sol = M.solveEntry({ out: [0, 3], fight: [-1, 0], acc: [2, 2] });
  assert.equal(sol.bChoice, "acc");
  assert.equal(sol.aChoice, "enter");
  assert.deepEqual(sol.outcome, [2, 2]);
  assert.equal(sol.bTie, false);
  // bila Fight lebih baik bagi B, A memilih Stay Out
  const s2 = M.solveEntry({ out: [0, 3], fight: [-1, 5], acc: [2, 2] });
  assert.equal(s2.bChoice, "fight");
  assert.equal(s2.aChoice, "out");
  assert.deepEqual(s2.outcome, [0, 3]);
});

test("SIM-09: hadiah 2, biaya 1 dan 3 → selisih +1 dan −1, memisahkan", () => {
  const r = M.signal(2, 1, 3);
  assert.equal(r.netHigh, 1);
  assert.equal(r.netLow, -1);
  assert.equal(r.state, "memisahkan");
  assert.equal(M.signal(5, 1, 3).state, "semua");
  assert.equal(M.signal(0.5, 1, 3).state, "tidak ada");
  assert.equal(M.signal(2, 3, 1).state, "terbalik");
  assert.equal(M.signal(1, 1, 3).state, "batas");
});

test("SIM-10: pembayaran matching pennies dan eksploitasi pola", () => {
  assert.deepEqual(M.mp("H", "H"), [1, -1]);
  assert.deepEqual(M.mp("H", "T"), [-1, 1]);
  assert.deepEqual(M.mp("T", "H"), [-1, 1]);
  assert.deepEqual(M.mp("T", "T"), [1, -1]);
  // pengguna selalu Heads: komputer belajar menebak Heads dan memilih Tails (komputer menang)
  const hist = Array(8).fill("H");
  assert.equal(M.compMove("pola", hist, () => 0.5), "T");
  // mode acak: mengikuti rng
  assert.equal(M.compMove("acak", hist, () => 0.1), "H");
  assert.equal(M.compMove("acak", hist, () => 0.9), "T");
});

test("SIM-12: skor Brier dan kalibrasi", () => {
  const items = [{ prob: 80, outcome: true }, { prob: 80, outcome: false }, { prob: 10, outcome: false }];
  near(M.brier(items), (0.04 + 0.64 + 0.01) / 3);
  assert.equal(M.brier([]), null);
  const cal = M.calibration(items);
  assert.equal(cal.length, 5);
  assert.deepEqual([cal[0].n, cal[3].n, cal[4].n], [1, 0, 2]);
  assert.equal(cal[4].hitRate, 50);
  assert.equal(M.calibration([{ prob: 100, outcome: true }])[4].n, 1);
  near(M.brier([{ prob: 100, outcome: true }]), 0);
  near(M.brier([{ prob: 0, outcome: true }]), 1);
});
