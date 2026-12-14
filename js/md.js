// Penyaji markdown mini tanpa dependensi. Semua teks di-escape lebih dulu.
// Mendukung: **tebal**, *miring*, `kode`, daftar bernomor, daftar butir, tabel, dan lencana [contoh tambahan].
(function (root) {
  "use strict";

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function inline(s) {
    var t = esc(s);
    t = t.replace(/`([^`]+)`/g, "<code>$1</code>");
    t = t.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    t = t.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, "$1<em>$2</em>");
    t = t.replace(/<strong>\[contoh tambahan\]<\/strong>/g, '<span class="badge">contoh tambahan</span>');
    return t;
  }

  function cells(line) {
    var t = line.trim();
    if (t.charAt(0) === "|") t = t.slice(1);
    if (t.charAt(t.length - 1) === "|") t = t.slice(0, -1);
    return t.split("|").map(function (c) { return c.trim(); });
  }

  function render(md) {
    var lines = String(md).split("\n");
    var out = [];
    var i = 0;
    while (i < lines.length) {
      var l = lines[i];
      if (!l.trim()) { i++; continue; }

      if (l.trim().charAt(0) === "|") {
        var rows = [];
        while (i < lines.length && lines[i].trim().charAt(0) === "|") { rows.push(lines[i]); i++; }
        if (rows.length >= 2 && /^\s*\|?\s*:?-{2,}/.test(rows[1])) {
          var head = cells(rows[0]);
          var html = '<div class="table-wrap"><table><thead><tr>' +
            head.map(function (c) { return "<th>" + inline(c) + "</th>"; }).join("") + "</tr></thead><tbody>";
          for (var r = 2; r < rows.length; r++) {
            html += "<tr>" + cells(rows[r]).map(function (c) { return "<td>" + inline(c) + "</td>"; }).join("") + "</tr>";
          }
          out.push(html + "</tbody></table></div>");
        } else {
          rows.forEach(function (x) { out.push("<p>" + inline(x) + "</p>"); });
        }
        continue;
      }

      if (/^\d+\.\s+/.test(l)) {
        var ol = [];
        while (i < lines.length && /^\d+\.\s+/.test(lines[i])) { ol.push(lines[i].replace(/^\d+\.\s+/, "")); i++; }
        out.push("<ol>" + ol.map(function (x) { return "<li>" + inline(x) + "</li>"; }).join("") + "</ol>");
        continue;
      }

      if (/^-\s+/.test(l)) {
        var ul = [];
        while (i < lines.length && /^-\s+/.test(lines[i])) { ul.push(lines[i].replace(/^-\s+/, "")); i++; }
        out.push("<ul>" + ul.map(function (x) { return "<li>" + inline(x) + "</li>"; }).join("") + "</ul>");
        continue;
      }

      out.push("<p>" + inline(l) + "</p>");
      i++;
    }
    return out.join("\n");
  }

  root.MD = { render: render, inline: inline, esc: esc };
})(typeof globalThis !== "undefined" ? globalThis : this);
