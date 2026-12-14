(function () {
  "use strict";
  var K = SimKit, h = K.h, fmt = K.fmt, M = SimMath;

  SIMS.sim09 = {
    id: "sim09",
    title: "Biaya Sinyal",
    hint: "Sinyal memisahkan tipe hanya bila hadiah ada di antara biaya tipe tinggi dan biaya tipe rendah.",
    render: function (box) {
      var st = { reward: 2, ch: 1, cl: 3 };
      var bars = h("div", { class: "bars", role: "img" });
      var msg = h("p", { class: "verdict", "aria-live": "polite" });
      function upd() {
        var r = M.signal(st.reward, st.ch, st.cl);
        var top = Math.max(Math.abs(r.netHigh), Math.abs(r.netLow), 0.001);
        bars.innerHTML = "";
        [["Kandidat berkemampuan tinggi", r.netHigh], ["Kandidat berkemampuan rendah", r.netLow]].forEach(function (x) {
          bars.appendChild(h("div", { class: "bar-row" },
            h("span", { class: "bar-l", text: x[0] }),
            h("span", { class: "bar-track" }, h("span", { class: "bar-fill " + (x[1] >= 0 ? "g" : "c"), style: "width:" + (Math.abs(x[1]) / top * 100) + "%" })),
            h("span", { class: "bar-v", text: (x[1] > 0 ? "+" : "") + fmt(x[1], 1) })));
        });
        bars.setAttribute("aria-label", "Selisih bersih tipe tinggi " + fmt(r.netHigh, 1) + ", tipe rendah " + fmt(r.netLow, 1));
        msg.textContent = {
          "memisahkan": "Sinyal memisahkan tipe: hanya kandidat berkemampuan tinggi yang untung mengambil kredensial.",
          "semua": "Kedua tipe untung mengambil kredensial: sinyal tidak membedakan siapa pun.",
          "tidak ada": "Tidak ada tipe yang untung mengambil kredensial: sinyal tidak dipakai.",
          "terbalik": "Biaya tipe tinggi lebih besar dari tipe rendah: sinyal bekerja terbalik.",
          "batas": "Tepat di batas: salah satu tipe tidak peduli mengambil kredensial atau tidak."
        }[r.state];
      }
      box.appendChild(h("p", { class: "muted", text: "Bawaan: hadiah kredensial 2; biaya tipe tinggi 1, tipe rendah 3; selisih bersih +1 dan −1." }));
      box.appendChild(K.slider("rw", "Hadiah kredensial", 0, 6, 0.5, st.reward, function (v) { st.reward = v; upd(); }, function (v) { return fmt(v, 1); }));
      box.appendChild(K.slider("ch", "Biaya untuk tipe tinggi", 0, 6, 0.5, st.ch, function (v) { st.ch = v; upd(); }, function (v) { return fmt(v, 1); }));
      box.appendChild(K.slider("cl", "Biaya untuk tipe rendah", 0, 6, 0.5, st.cl, function (v) { st.cl = v; upd(); }, function (v) { return fmt(v, 1); }));
      box.appendChild(bars);
      box.appendChild(msg);
      box.appendChild(h("div", { class: "notice", role: "note", text: "Biaya saja tidak cukup: sinyal harus bekerja berbeda antar tipe." }));
      upd();
    }
  };
})();
