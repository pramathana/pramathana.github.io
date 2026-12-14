(function () {
  "use strict";
  var K = SimKit, h = K.h, fmt = K.fmt, M = SimMath;

  SIMS.sim07 = {
    id: "sim07",
    title: "Public Good",
    hint: "Bandingkan manfaat pribadi dengan biaya, lalu manfaat kelompok dengan biaya: dua perbandingan itu bisa memberi jawaban berlawanan.",
    render: function (box) {
      var n = 4, b = 0.5, COST = 1;
      var bars = h("div", { class: "bars", role: "img" });
      var msg = h("p", { class: "verdict", "aria-live": "polite" });
      function upd() {
        var r = M.publicGood(n, b, COST);
        var top = Math.max(r.personal, r.group, r.cost, 0.001);
        bars.innerHTML = "";
        [["Manfaat pribadi", r.personal, "p"], ["Manfaat kelompok (" + n + " × " + fmt(b, 2) + ")", r.group, "g"], ["Biaya kontribusi", r.cost, "c"]].forEach(function (x) {
          bars.appendChild(h("div", { class: "bar-row" },
            h("span", { class: "bar-l", text: x[0] }),
            h("span", { class: "bar-track" }, h("span", { class: "bar-fill " + x[2], style: "width:" + (x[1] / top * 100) + "%" })),
            h("span", { class: "bar-v", text: fmt(x[1], 2) })));
        });
        bars.setAttribute("aria-label", "Manfaat pribadi " + fmt(r.personal, 2) + ", manfaat kelompok " + fmt(r.group, 2) + ", biaya " + fmt(r.cost, 2));
        msg.textContent = (r.personalNet < 0 ? "Menyumbang rugi secara pribadi (" + fmt(r.personal, 2) + " vs biaya " + fmt(COST, 0) + ")" : "Menyumbang tidak rugi secara pribadi (" + fmt(r.personal, 2) + " vs biaya " + fmt(COST, 0) + ")") +
          (r.groupNet > 0 ? (r.personalNet < 0 ? ", tetapi" : ", dan") + " untung bagi kelompok (" + fmt(r.group, 2) + " vs " + fmt(COST, 0) + ")." : (r.personalNet < 0 ? ", dan" : ", tetapi") + " tidak untung bagi kelompok (" + fmt(r.group, 2) + " vs " + fmt(COST, 0) + ").");
      }
      box.appendChild(h("p", { class: "muted", text: "Bawaan: 4 orang, biaya kontribusi 1, manfaat pribadi 0,5, manfaat total kelompok 2 (4 × 0,5)." }));
      box.appendChild(K.slider("n7", "Jumlah orang", 2, 20, 1, n, function (v) { n = v; upd(); }, function (v) { return fmt(v, 0); }));
      box.appendChild(K.slider("b7", "Manfaat pribadi dari satu kontribusi", 0, 2, 0.05, b, function (v) { b = v; upd(); }));
      box.appendChild(bars);
      box.appendChild(msg);
      box.appendChild(h("div", { class: "notice", role: "note", text: "Kontribusi tidak menguntungkan secara pribadi, tetapi menguntungkan kelompok." }));
      upd();
    }
  };
})();
