// Penjadwal pengulangan gaya Leitner sederhana (kotak 0 sampai 4).
// Semua tanggal berupa string "YYYY-MM-DD" (tanggal LOKAL pengguna, bukan UTC).
// Aritmetika tanggal memakai Date.UTC supaya tidak terpengaruh zona waktu atau DST.
(function (root) {
  "use strict";

  var DEFAULT_INTERVALS = [1, 3, 7, 14, 30];
  var MAX_BOX = 4;

  function pad(n) { return n < 10 ? "0" + n : "" + n; }

  // "Hari ini" dari getter lokal. Jangan pakai toISOString() (itu UTC dan salah hari sebelum 07:00 WIB).
  // Parameter tz (mis. "Asia/Jakarta") opsional dan dipakai untuk pengujian; aplikasi memakai zona perangkat.
  function todayLocal(now, tz) {
    var d = now || new Date();
    if (tz) {
      var parts = new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(d);
      var p = {};
      parts.forEach(function (x) { p[x.type] = x.value; });
      return p.year + "-" + p.month + "-" + p.day;
    }
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }

  function parseYMD(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s));
    if (!m) throw new Error("Tanggal tidak valid: " + s);
    return Date.UTC(+m[1], +m[2] - 1, +m[3]);
  }

  function addDays(ymd, days) {
    var t = new Date(parseYMD(ymd) + Math.round(days) * 86400000);
    return t.getUTCFullYear() + "-" + pad(t.getUTCMonth() + 1) + "-" + pad(t.getUTCDate());
  }

  function diffDays(a, b) { // b - a
    return Math.round((parseYMD(b) - parseYMD(a)) / 86400000);
  }

  function cleanIntervals(iv) {
    if (!Array.isArray(iv) || iv.length < 5) return DEFAULT_INTERVALS.slice();
    var out = iv.slice(0, 5).map(function (x) { return Math.round(Number(x)); });
    for (var i = 0; i < out.length; i++) if (!(out[i] >= 1)) return DEFAULT_INTERVALS.slice();
    return out;
  }

  // Kartu baru: kotak 0, jatuh tempo = tanggal selesai sesi + 1 hari.
  function newCard(completedYMD, extra) {
    var c = { box: 0, due: addDays(completedYMD, 1), lastReviewed: null, lapses: 0 };
    if (extra) for (var k in extra) if (Object.prototype.hasOwnProperty.call(extra, k)) c[k] = extra[k];
    return c;
  }

  // grade: "lupa" | "ragu" | "ingat". Mengembalikan kartu baru (tidak mengubah masukan).
  function grade(card, g, todayYMD, intervals) {
    var iv = cleanIntervals(intervals);
    var c = {};
    for (var k in card) if (Object.prototype.hasOwnProperty.call(card, k)) c[k] = card[k];
    var box = Math.min(Math.max(card.box | 0, 0), MAX_BOX);
    if (g === "lupa") {
      c.box = 0;
      c.due = addDays(todayYMD, 1);
      c.lapses = (card.lapses | 0) + 1;
    } else if (g === "ragu") {
      c.box = box;
      c.due = addDays(todayYMD, iv[box]);
    } else if (g === "ingat") {
      var nb = Math.min(box + 1, MAX_BOX);
      c.box = nb;
      c.due = addDays(todayYMD, iv[nb]);
    } else {
      throw new Error("Penilaian tidak dikenal: " + g);
    }
    c.lastReviewed = todayYMD;
    if (!c.firstReviewed) c.firstReviewed = todayYMD;
    return c;
  }

  function isDue(card, todayYMD) { return card.due <= todayYMD; }

  // Hari beruntun: hari-hari berurutan yang berakhir hari ini. Bila hari ini belum ada aktivitas,
  // hitungan berakhir kemarin (tidak putus sampai harinya benar-benar lewat).
  function streak(dates, todayYMD) {
    var set = {};
    dates.forEach(function (d) { if (d) set[d] = true; });
    var cur = set[todayYMD] ? todayYMD : addDays(todayYMD, -1);
    var n = 0;
    while (set[cur]) { n++; cur = addDays(cur, -1); }
    return n;
  }

  var NEW_PER_DAY = 30;

  function shuffle(arr, rng) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor((rng || Math.random)() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  // Kartu "lemah" dan yang sering lupa di depan; sisanya acak. Pengurutan stabil mempertahankan urutan acak.
  function prioritize(ids, cards) {
    return ids
      .map(function (id, k) { return { id: id, k: k }; })
      .sort(function (a, b) {
        var ca = cards[a.id], cb = cards[b.id];
        var wa = ca.weak ? 1 : 0, wb = cb.weak ? 1 : 0;
        if (wa !== wb) return wb - wa;
        var la = ca.lapses | 0, lb = cb.lapses | 0;
        if (la !== lb) return lb - la;
        return a.k - b.k;
      })
      .map(function (x) { return x.id; });
  }

  // Antrean ulasan hari ini. Kartu baru (belum pernah dinilai) dibatasi newLimit per hari.
  // Mengembalikan { ids, dueTotal, newDeferred }.
  function buildQueue(cards, todayYMD, opts) {
    opts = opts || {};
    var limit = opts.newLimit === undefined ? NEW_PER_DAY : opts.newLimit;
    var rng = opts.rng;
    var due = Object.keys(cards).filter(function (id) { return isDue(cards[id], todayYMD); });
    var seen = due.filter(function (id) { return cards[id].lastReviewed; });
    var fresh = due.filter(function (id) { return !cards[id].lastReviewed; });
    var newToday = Object.keys(cards).filter(function (id) { return cards[id].firstReviewed === todayYMD; }).length;
    var allowance = Math.max(0, limit - newToday);
    var pickedFresh = prioritize(shuffle(fresh, rng), cards).slice(0, allowance);
    var ids = prioritize(shuffle(seen.concat(pickedFresh), rng), cards);
    return { ids: ids, dueTotal: due.length, newDeferred: fresh.length - pickedFresh.length };
  }

  root.SRS = {
    DEFAULT_INTERVALS: DEFAULT_INTERVALS,
    MAX_BOX: MAX_BOX,
    todayLocal: todayLocal,
    addDays: addDays,
    diffDays: diffDays,
    cleanIntervals: cleanIntervals,
    newCard: newCard,
    grade: grade,
    isDue: isDue,
    NEW_PER_DAY: NEW_PER_DAY,
    streak: streak,
    shuffle: shuffle,
    buildQueue: buildQueue
  };
})(typeof globalThis !== "undefined" ? globalThis : this);
