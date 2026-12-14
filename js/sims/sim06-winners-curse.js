(function () {
  "use strict";
  var K = SimKit, h = K.h, fmt = K.fmt, M = SimMath;

  SIMS.sim06 = {
    id: "sim06",
    title: "Winner's Curse",
    hint: "Pemenang adalah penawar dengan estimasi paling tinggi, jadi ia cenderung membayar lebih dari nilai sebenarnya.",
    render: function (box) {
      var bids = [90, 110, 130], value = 100;
      var out = h("div", { class: "panel", "aria-live": "polite" });
      function upd() {
        var r = M.auction(bids, value);
        out.innerHTML = "";
        out.appendChild(h("p", { text: "Pemenang: penawar " + (r.winner + 1) + " dengan tawaran " + fmt(r.price, 0) + "." }));
        out.appendChild(h("p", { class: "formula", text: "Selisih bersih = nilai bersama − harga bayar = " + fmt(value, 0) + " − " + fmt(r.price, 0) + " = " + fmt(r.net, 0) }));
        out.appendChild(h("p", { class: "verdict", text: r.net < 0 ? "Pemenang membayar lebih dari nilai: kutukan pemenang." : "Pemenang tidak rugi pada angka ini." }));
      }
      box.appendChild(h("p", { class: "muted", text: "Nilai bersama bawaan 100; tiga tawaran 90, 110, 130. Ubah angka untuk mencoba." }));
      box.appendChild(K.numberInput("wv", "Nilai bersama", value, function (v) { value = v; upd(); }));
      bids.forEach(function (b, i) {
        box.appendChild(K.numberInput("wb" + i, "Tawaran penawar " + (i + 1), b, function (v) { bids[i] = v; upd(); }));
      });
      box.appendChild(out);
      upd();

      var mc = h("section", { class: "panel" },
        h("h2", {}, "Mode Monte Carlo ", h("span", { class: "badge", text: "contoh tambahan" })));
      mc.appendChild(h("p", { class: "muted", text: "Tiap penawar menerima estimasi berderau (100 + noise, sebaran normal) dan menawar sama dengan estimasinya. Pemenang adalah penawar tertinggi." }));
      var sd = 15, n = 3;
      mc.appendChild(K.slider("sd", "Deviasi standar estimasi", 0, 40, 1, sd, function (v) { sd = v; }, function (v) { return fmt(v, 0); }));
      mc.appendChild(K.slider("nb", "Jumlah penawar", 2, 12, 1, n, function (v) { n = v; }, function (v) { return fmt(v, 0); }));
      var res = h("p", { class: "verdict", "aria-live": "polite" });
      mc.appendChild(h("div", { class: "actions" }, h("button", { class: "btn primary", type: "button", id: "mcgo", onclick: function () {
        var r = M.monteCarlo(n, 100, sd, 5000, Math.random);
        res.textContent = "Rata-rata selisih bersih pemenang (5000 lelang, nilai 100): " + fmt(r.avgNet, 2) + ". Pemenang membayar lebih dari nilai pada " + fmt(r.shareOverpaid * 100, 1) + "% lelang.";
      } }, "Jalankan 5000 lelang")));
      mc.appendChild(res);
      mc.appendChild(h("p", { class: "muted small", text: "Ini ilustrasi, bukan klaim tentang seberapa sering hal ini terjadi di dunia nyata." }));
      box.appendChild(mc);
    }
  };
})();
