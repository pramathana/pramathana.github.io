(function () {
  "use strict";
  var K = SimKit, h = K.h;

  // Delapan skenario dibaca dari konten SESI 08 (simsNote), bukan diketik ulang.
  function scenarios() {
    var c = window.CONTENT && window.CONTENT.s08;
    if (!c) return [];
    var out = [];
    c.simsNote.split("\n").forEach(function (l) {
      var m = /^\d+\.\s+(.*?)\s+\((Baik|Buruk), (baik|buruk): [^)]+\)\s*$/.exec(l);
      if (m) out.push({ text: m[1], decision: m[2].toLowerCase(), outcome: m[3] });
    });
    return out;
  }

  var CELLS = [
    { key: "baik|baik", name: "menang yang pantas", d: "baik", o: "baik" },
    { key: "baik|buruk", name: "sial", d: "baik", o: "buruk" },
    { key: "buruk|baik", name: "untung bodoh", d: "buruk", o: "baik" },
    { key: "buruk|buruk", name: "kalah yang pantas", d: "buruk", o: "buruk" }
  ];

  SIMS.sim04 = {
    id: "sim04",
    title: "Pemilah Outcome Bias",
    hint: "Nilai mutu keputusannya dulu (informasi dan proses), baru lihat hasilnya; keduanya bisa berbeda arah.",
    scenarios: scenarios,
    render: function (box) {
      var list = scenarios();
      var placed = {}; // indeks skenario -> key sel
      var picked = null, checked = false;
      box.appendChild(h("p", { class: "muted" }, "Delapan skenario berikut bertanda ", h("span", { class: "badge", text: "contoh tambahan" }),
        ". Seret skenario ke sel yang benar, atau ketuk skenario lalu ketuk sel."));
      var pool = h("div", { class: "pool", "aria-label": "Skenario yang belum ditempatkan" });
      var grid = h("div", { class: "grid22" });
      var result = h("p", { class: "verdict", "aria-live": "polite" });

      function chip(i) {
        var sc = list[i];
        var el = h("button", { type: "button", class: "chip" + (picked === i ? " picked" : "") + (checked && placed[i] !== undefined ? (placed[i] === sc.decision + "|" + sc.outcome ? " ok" : " bad") : ""), draggable: "true", "data-i": String(i) },
          (i + 1) + ". " + sc.text);
        el.addEventListener("click", function (e) { e.stopPropagation(); if (checked) return; picked = picked === i ? null : i; draw(); });
        el.addEventListener("dragstart", function (e) { e.dataTransfer.setData("text/plain", String(i)); picked = i; });
        return el;
      }
      function place(i, key) { placed[i] = key; picked = null; checked = false; result.textContent = ""; draw(); }
      function draw() {
        pool.innerHTML = ""; grid.innerHTML = "";
        list.forEach(function (_, i) { if (placed[i] === undefined) pool.appendChild(chip(i)); });
        if (!pool.children.length) pool.appendChild(h("p", { class: "muted", text: "Semua skenario sudah ditempatkan." }));
        grid.appendChild(h("div", { class: "g-h" }));
        grid.appendChild(h("div", { class: "g-h", text: "Hasil baik" }));
        grid.appendChild(h("div", { class: "g-h", text: "Hasil buruk" }));
        [["baik", "Keputusan baik"], ["buruk", "Keputusan buruk"]].forEach(function (r) {
          grid.appendChild(h("div", { class: "g-h", text: r[1] }));
          ["baik", "buruk"].forEach(function (o) {
            var cell = CELLS.filter(function (c) { return c.d === r[0] && c.o === o; })[0];
            var td = h("div", { class: "g-cell", "data-key": cell.key, tabindex: "0", role: "button", "aria-label": "Sel " + cell.name }, h("strong", { text: cell.name }));
            list.forEach(function (_, i) { if (placed[i] === cell.key) td.appendChild(chip(i)); });
            td.addEventListener("dragover", function (e) { e.preventDefault(); });
            td.addEventListener("drop", function (e) { e.preventDefault(); var i = parseInt(e.dataTransfer.getData("text/plain"), 10); if (!isNaN(i)) place(i, cell.key); });
            var act = function () { if (picked !== null) place(picked, cell.key); };
            td.addEventListener("click", act);
            td.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); act(); } });
            grid.appendChild(td);
          });
        });
      }
      var check = h("button", { class: "btn primary", type: "button", id: "cek" }, "Periksa");
      check.addEventListener("click", function () {
        checked = true; picked = null;
        var right = 0;
        list.forEach(function (sc, i) { if (placed[i] === sc.decision + "|" + sc.outcome) right++; });
        var unplaced = list.filter(function (_, i) { return placed[i] === undefined; }).length;
        result.textContent = right + " dari " + list.length + " benar" + (unplaced ? " (" + unplaced + " belum ditempatkan)" : "") + ". Yang salah ditandai merah.";
        draw();
      });
      box.appendChild(pool);
      box.appendChild(grid);
      box.appendChild(h("div", { class: "actions" }, check));
      box.appendChild(result);
      draw();
    }
  };
})();
