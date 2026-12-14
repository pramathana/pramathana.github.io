// Perhitungan murni untuk simulator (tanpa DOM, bisa diuji di Node).
// Semua rumus mengikuti Bagian 8 di source/master.md. Semua angka adalah ilustrasi untuk mengajar.
(function (root) {
  "use strict";
  var M = {};

  // ---------- SIM-01: repeated prisoner's dilemma ----------
  M.PD = { T: 5, R: 3, P: 1, S: 0 };
  M.vKoop = function (d) { return M.PD.R / (1 - d); };                     // 3 / (1 − δ)
  M.vDev = function (d) { return M.PD.T + (d * M.PD.P) / (1 - d); };       // 5 + δ / (1 − δ), grim trigger
  M.coopHolds = function (d) { return M.vKoop(d) >= M.vDev(d) - 1e-9; };
  M.dStar = function () { return (M.PD.T - M.PD.R) / (M.PD.T - M.PD.P); }; // = 0,5
  M.pd = function (a, b) {
    var t = M.PD;
    if (a === "C" && b === "C") return [t.R, t.R];
    if (a === "D" && b === "D") return [t.P, t.P];
    return a === "D" ? [t.T, t.S] : [t.S, t.T];
  };
  var last = function (arr) { return arr[arr.length - 1]; };
  M.strategies = {
    tft: function (own, seen) { return seen.length ? last(seen) : "C"; },
    allD: function () { return "D"; },
    allC: function () { return "C"; },
    grim: function (own, seen) { return seen.indexOf("D") >= 0 ? "D" : "C"; }
  };
  // Salah baca: dengan peluang noise, gerakan lawan terlihat terbalik.
  M.perceive = function (move, noise, rng) {
    return rng() < noise ? (move === "C" ? "D" : "C") : move;
  };
  M.runMatch = function (sA, sB, n, noise, rng) {
    var hA = [], hB = [], seenA = [], seenB = [], sa = 0, sb = 0;
    for (var i = 0; i < n; i++) {
      var a = M.strategies[sA](hA, seenA), b = M.strategies[sB](hB, seenB);
      var p = M.pd(a, b);
      sa += p[0]; sb += p[1];
      hA.push(a); hB.push(b);
      seenA.push(M.perceive(b, noise, rng));
      seenB.push(M.perceive(a, noise, rng));
    }
    return { a: hA, b: hB, scoreA: sa, scoreB: sb };
  };

  // ---------- SIM-02: stag hunt ----------
  M.stag = { stagStag: [4, 4], stagSafe: [0, 2], safeStag: [2, 0], safeSafe: [2, 2] };
  M.euStag = function (p) { return 4 * p; };
  M.euSafe = function () { return 2; };

  // ---------- SIM-03: pot odds dan EV ----------
  M.breakeven = function (pot, call) { return call / (pot + call); };
  M.ev = function (p, pot, call) { return p * pot - (1 - p) * call; };
  M.betPath = function (n, p, win, lose, rng) {
    var path = [0], bal = 0;
    for (var i = 0; i < n; i++) { bal += rng() < p ? win : -lose; path.push(bal); }
    return path;
  };

  // ---------- SIM-05: BATNA dan ZOPA ----------
  M.zopa = function (sellerMin, buyerMax) {
    return { exists: buyerMax >= sellerMin, lo: sellerMin, hi: buyerMax, width: buyerMax - sellerMin };
  };

  // ---------- SIM-06: winner's curse ----------
  M.auction = function (bids, value) {
    var win = 0;
    for (var i = 1; i < bids.length; i++) if (bids[i] > bids[win]) win = i;
    return { winner: win, price: bids[win], net: value - bids[win] };
  };
  M.gauss = function (rng) {
    var u = 0, v = 0;
    while (u === 0) u = rng();
    v = rng();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  };
  M.monteCarlo = function (n, value, sd, trials, rng) {
    var sum = 0, over = 0;
    for (var t = 0; t < trials; t++) {
      var bids = [];
      for (var i = 0; i < n; i++) bids.push(value + sd * M.gauss(rng)); // menawar sama dengan estimasi
      var r = M.auction(bids, value);
      sum += r.net;
      if (r.net < 0) over++;
    }
    return { avgNet: sum / trials, shareOverpaid: over / trials };
  };

  // ---------- SIM-07: public good ----------
  M.publicGood = function (n, b, cost) {
    return { personal: b, group: n * b, cost: cost, personalNet: b - cost, groupNet: n * b - cost };
  };

  // ---------- SIM-08: backward induction (entry game) ----------
  // pay: { out:[A,B], fight:[A,B], acc:[A,B] }
  M.solveEntry = function (pay) {
    var bTie = pay.fight[1] === pay.acc[1];
    var bChoice = pay.fight[1] > pay.acc[1] ? "fight" : "acc"; // seri: Accommodate (konvensi simulator)
    var after = pay[bChoice];
    var aTie = pay.out[0] === after[0];
    var aChoice = pay.out[0] > after[0] ? "out" : "enter"; // seri: Enter (konvensi simulator)
    return { bChoice: bChoice, bTie: bTie, aChoice: aChoice, aTie: aTie,
      outcome: aChoice === "out" ? pay.out : after };
  };

  // ---------- SIM-09: biaya sinyal ----------
  M.signal = function (reward, costHigh, costLow) {
    var nh = reward - costHigh, nl = reward - costLow;
    var state;
    if (nh > 0 && nl < 0) state = "memisahkan";
    else if (nh > 0 && nl > 0) state = "semua";
    else if (nh < 0 && nl < 0) state = "tidak ada";
    else if (nh < 0 && nl > 0) state = "terbalik";
    else state = "batas";
    return { netHigh: nh, netLow: nl, state: state };
  };

  // ---------- SIM-10: matching pennies ----------
  // Pembayaran (kamu, komputer): sama = 1, -1; beda = -1, 1.
  M.mp = function (user, comp) { return user === comp ? [1, -1] : [-1, 1]; };
  M.predict = function (hist, rng) {
    if (hist.length < 2) return rng() < 0.5 ? "H" : "T";
    var ctx = hist.slice(-2).join("");
    var c = { H: 0, T: 0 };
    for (var i = 2; i < hist.length; i++) if (hist[i - 2] + hist[i - 1] === ctx) c[hist[i]]++;
    if (c.H === c.T) { // pakai frekuensi keseluruhan
      c = { H: 0, T: 0 };
      hist.forEach(function (x) { c[x]++; });
    }
    if (c.H === c.T) return rng() < 0.5 ? "H" : "T";
    return c.H > c.T ? "H" : "T";
  };
  // Komputer ingin berbeda dari tebakannya tentang pilihanmu.
  M.compMove = function (mode, hist, rng) {
    if (mode === "acak") return rng() < 0.5 ? "H" : "T";
    return M.predict(hist, rng) === "H" ? "T" : "H";
  };

  // ---------- SIM-12: skor Brier dan kalibrasi ----------
  M.brier = function (items) { // items: [{prob (0..100), outcome (true/false)}]
    if (!items.length) return null;
    var s = 0;
    items.forEach(function (x) { var p = x.prob / 100, o = x.outcome ? 1 : 0; s += (p - o) * (p - o); });
    return s / items.length;
  };
  M.calibration = function (items) {
    var b = [0, 1, 2, 3, 4].map(function (i) { return { lo: i * 20, hi: i * 20 + 20, n: 0, sumP: 0, hits: 0 }; });
    items.forEach(function (x) {
      var k = Math.min(4, Math.floor(x.prob / 20));
      b[k].n++; b[k].sumP += x.prob; if (x.outcome) b[k].hits++;
    });
    return b.map(function (x) {
      return { lo: x.lo, hi: x.hi, n: x.n, meanProb: x.n ? x.sumP / x.n : null, hitRate: x.n ? (100 * x.hits) / x.n : null };
    });
  };

  root.SimMath = M;
})(typeof globalThis !== "undefined" ? globalThis : this);
