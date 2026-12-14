(function () {
  "use strict";
  var K = SimKit, h = K.h, fmt = K.fmt, M = SimMath;

  SIMS.sim12 = {
    id: "sim12",
    title: "Log Prediksi",
    hint: "Tulis prediksi yang bisa terbukti salah, beri peluang yakinmu, lalu bandingkan dengan hasilnya nanti.",
    render: function (box) {
      var data = Store.load();
      var today = SRS.todayLocal();

      var txt = h("textarea", { id: "pr-text", rows: "3", placeholder: "Contoh: pernyataan yang jelas bisa dibuktikan salah pada tanggal cek" });
      var prob = 70;
      var when = h("input", { type: "date", id: "pr-date", value: SRS.addDays(today, 7), min: today });
      var msg = h("p", { role: "status", "aria-live": "polite" });
      var form = h("form", { novalidate: true, class: "panel" },
        h("h2", { text: "Prediksi baru" }),
        h("div", { class: "field" }, h("label", { for: "pr-text", text: "Prediksi (harus bisa terbukti salah)" }), txt),
        K.slider("pr-prob", "Peluang yakin", 0, 100, 1, prob, function (v) { prob = v; }, function (v) { return fmt(v, 0) + "%"; }),
        h("div", { class: "field" }, h("label", { for: "pr-date", text: "Tanggal cek" }), when),
        h("div", { class: "actions" }, h("button", { class: "btn primary", type: "submit", id: "pr-add" }, "Simpan prediksi")),
        msg);
      var pending = h("section", { class: "panel" });
      var stats = h("section", { class: "panel" });

      function render() {
        var t = SRS.todayLocal();
        var open = data.predictions.filter(function (p) { return p.outcome === null || p.outcome === undefined; });
        pending.innerHTML = "";
        pending.appendChild(h("h2", { text: "Menunggu hasil" }));
        if (!open.length) pending.appendChild(h("p", { class: "muted", text: "Belum ada prediksi yang menunggu." }));
        open.sort(function (a, b) { return a.resolveBy < b.resolveBy ? -1 : 1; }).forEach(function (p) {
          var due = p.resolveBy <= t;
          pending.appendChild(h("article", { class: "pred" },
            h("p", { text: p.text }),
            h("p", { class: "muted small", text: "Yakin " + p.prob + "% · cek " + p.resolveBy + (due ? " · waktunya mengisi hasil" : " · belum waktunya") }),
            due ? h("div", { class: "actions" },
              h("button", { class: "btn", type: "button", "data-r": "true", onclick: function () { p.outcome = true; save(); } }, "Benar"),
              h("button", { class: "btn", type: "button", "data-r": "false", onclick: function () { p.outcome = false; save(); } }, "Salah")) : null));
        });
        var done = data.predictions.filter(function (p) { return p.outcome === true || p.outcome === false; });
        stats.innerHTML = "";
        stats.appendChild(h("h2", {}, "Skor dan kalibrasi ", h("span", { class: "badge", text: "contoh tambahan" })));
        if (!done.length) { stats.appendChild(h("p", { class: "muted", text: "Belum ada prediksi yang sudah dinilai." })); return; }
        var br = M.brier(done);
        stats.appendChild(h("p", { class: "formula", text: "Skor Brier rata-rata = rata-rata (p − hasil)² = " + fmt(br, 3) + " dari " + done.length + " prediksi (hasil 1 bila benar, 0 bila salah; makin kecil makin baik)." }));
        var cal = M.calibration(done);
        stats.appendChild(h("table", { class: "payoff" },
          h("caption", { text: "Kalibrasi sederhana" }),
          h("thead", {}, h("tr", {}, ["Kelompok", "Jumlah", "Rata-rata yakin", "Yang benar"].map(function (x) { return h("th", { text: x }); }))),
          h("tbody", {}, cal.map(function (c) {
            return h("tr", {}, h("td", { text: c.lo + " sampai " + c.hi + "%" }), h("td", { text: String(c.n) }),
              h("td", { text: c.n ? fmt(c.meanProb, 0) + "%" : "–" }), h("td", { text: c.n ? fmt(c.hitRate, 0) + "%" : "–" }));
          }))));
        stats.appendChild(h("p", { class: "muted small", text: "Bila rata-rata yakin dan yang benar berjauhan, keyakinanmu belum terkalibrasi. Sampel kecil membuat angka ini kasar." }));
      }
      function save() { Store.save(); render(); }

      form.addEventListener("submit", function (e) {
        e.preventDefault();
        if (!txt.value.trim()) { msg.textContent = "Tulis prediksinya dulu."; return; }
        if (!when.value) { msg.textContent = "Pilih tanggal cek."; return; }
        data.predictions.push({ id: "p" + Date.now(), createdAt: SRS.todayLocal(), text: txt.value.trim(), prob: prob, resolveBy: when.value, outcome: null });
        Store.save();
        txt.value = "";
        msg.textContent = "Prediksi tersimpan.";
        render();
      });
      box.appendChild(h("p", { class: "muted", text: "Prediksimu disimpan di browser ini dan ikut dalam ekspor JSON. Tombol Reset hanya mengosongkan isian, tidak menghapus prediksi yang sudah tersimpan." }));
      box.appendChild(form); box.appendChild(pending); box.appendChild(stats);
      render();
    }
  };
})();
