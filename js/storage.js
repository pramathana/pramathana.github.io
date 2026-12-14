// Penyimpanan lokal. Semua baca/tulis dibungkus try/catch.
// Bila localStorage tidak tersedia, data hidup di memori selama tab terbuka dan pengguna diberi tahu.
(function (root) {
  "use strict";

  var KEY = "belajar_v1";
  var memory = null;
  var failed = false;

  function defaults() {
    return {
      version: 1,
      sessions: {},
      cards: {},
      journal: [],
      predictions: [],
      settings: { theme: "auto", intervals: [1, 3, 7, 14, 30], minWords: 30 }
    };
  }

  function normalize(d) {
    var base = defaults();
    if (!d || typeof d !== "object") return base;
    base.sessions = d.sessions && typeof d.sessions === "object" ? d.sessions : {};
    base.cards = d.cards && typeof d.cards === "object" ? d.cards : {};
    base.journal = Array.isArray(d.journal) ? d.journal : [];
    base.predictions = Array.isArray(d.predictions) ? d.predictions : [];
    var s = d.settings && typeof d.settings === "object" ? d.settings : {};
    base.settings.theme = ["auto", "light", "dark"].indexOf(s.theme) >= 0 ? s.theme : "auto";
    base.settings.intervals = root.SRS ? root.SRS.cleanIntervals(s.intervals) : base.settings.intervals;
    var mw = parseInt(s.minWords, 10);
    base.settings.minWords = mw >= 0 && mw <= 500 ? mw : 30;
    return base;
  }

  function load() {
    if (memory) return memory;
    var raw = null;
    try { raw = root.localStorage.getItem(KEY); } catch (e) { failed = true; }
    var parsed = null;
    if (raw) { try { parsed = JSON.parse(raw); } catch (e2) { parsed = null; } }
    memory = normalize(parsed);
    return memory;
  }

  function save() {
    if (!memory) return true;
    try {
      root.localStorage.setItem(KEY, JSON.stringify(memory));
      failed = false;
      return true;
    } catch (e) {
      failed = true;
      return false;
    }
  }

  // Validasi berkas impor sebelum menimpa data yang ada.
  function validateImport(obj) {
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) return "Berkas bukan objek JSON data Belajar.";
    if (obj.version !== 1) return "Versi data tidak dikenal (diharapkan 1).";
    if (!obj.sessions || typeof obj.sessions !== "object" || Array.isArray(obj.sessions)) return "Bagian 'sessions' tidak valid.";
    if (!obj.cards || typeof obj.cards !== "object" || Array.isArray(obj.cards)) return "Bagian 'cards' tidak valid.";
    if (!Array.isArray(obj.journal)) return "Bagian 'journal' tidak valid.";
    if (obj.predictions !== undefined && !Array.isArray(obj.predictions)) return "Bagian 'predictions' tidak valid.";
    return null;
  }

  // Ganti isi objek memori di tempat, supaya referensi yang dipegang aplikasi tetap valid.
  function setMemory(n) {
    load();
    Object.keys(memory).forEach(function (k) { delete memory[k]; });
    Object.keys(n).forEach(function (k) { memory[k] = n[k]; });
  }

  function replaceAll(obj) {
    setMemory(normalize(obj));
    return save();
  }

  function reset() {
    setMemory(defaults());
    var ok = true;
    try { root.localStorage.removeItem(KEY); } catch (e) { ok = false; failed = true; }
    return ok;
  }

  function exportJSON() { return JSON.stringify(load(), null, 2); }

  root.Store = {
    KEY: KEY,
    load: load,
    save: save,
    reset: reset,
    replaceAll: replaceAll,
    validateImport: validateImport,
    exportJSON: exportJSON,
    hasFailed: function () { return failed; }
  };
})(typeof globalThis !== "undefined" ? globalThis : this);
