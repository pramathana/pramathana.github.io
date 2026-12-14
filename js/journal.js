// Jurnal keputusan: jawaban "Terapkan" (dan nanti hasil audit). Tersimpan di Store.load().journal.
(function (root) {
  "use strict";

  // Menambah atau memperbarui entri dengan id yang sama (supaya menyimpan ulang tidak menggandakan).
  function upsert(data, entry) {
    var j = data.journal;
    for (var i = 0; i < j.length; i++) {
      if (j[i].id === entry.id) { j[i] = entry; return; }
    }
    j.push(entry);
  }

  function toMarkdown(data, titles, filterSid) {
    var items = data.journal.filter(function (e) { return !filterSid || e.sessionId === filterSid; });
    items.sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });
    var out = ["# Jurnal keputusan", ""];
    if (!items.length) out.push("(belum ada entri)");
    items.forEach(function (e) {
      var title = (titles && titles[e.sessionId]) || e.sessionId;
      out.push("## " + e.date + " | " + e.sessionId.toUpperCase() + ": " + title + " | " + e.kind);
      if (e.prompt) out.push("", "> " + e.prompt.replace(/\n/g, " "));
      out.push("", e.text, "");
    });
    return out.join("\n");
  }

  root.Journal = { upsert: upsert, toMarkdown: toMarkdown };
})(typeof globalThis !== "undefined" ? globalThis : this);
