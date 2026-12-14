(function () {
  "use strict";
  var K = SimKit, h = K.h, fmt = K.fmt, M = SimMath;

  SIMS.sim10 = {
    id: "sim10",
    title: "Matching Pennies",
    hint: "Kalau pilihanmu punya pola, lawan yang membaca pola itu akan memanfaatkannya; ekuilibriumnya adalah mengacak dengan peluang 1/2.",
    render: function (box) {
      var mode = "pola", hist = [], you = 0, comp = 0, log = [];
      box.appendChild(h("table", { class: "payoff" },
        h("caption", { text: "Pembayaran (kamu, komputer)" }),
        h("thead", {}, h("tr", {}, h("th", { text: "" }), h("th", { text: "Komputer: Heads" }), h("th", { text: "Komputer: Tails" }))),
        h("tbody", {},
          h("tr", {}, h("th", { text: "Kamu: Heads" }), h("td", { text: "1, −1" }), h("td", { text: "−1, 1" })),
          h("tr", {}, h("th", { text: "Kamu: Tails" }), h("td", { text: "−1, 1" }), h("td", { text: "1, −1" })))));
      box.appendChild(h("p", { class: "muted", text: "Kamu menang bila pilihan sama, komputer menang bila berbeda. Ekuilibrium acak: tiap pihak memilih Heads atau Tails dengan peluang 1/2." }));
      var sel = h("select", { id: "mpmode" },
        h("option", { value: "pola", text: "Komputer membaca pola" }), h("option", { value: "acak", text: "Komputer memilih acak (1/2)" }));
      sel.addEventListener("change", function () { mode = sel.value; });
      box.appendChild(h("div", { class: "field" }, h("label", { for: "mpmode", text: "Mode" }), sel));
      var score = h("p", { class: "verdict", "aria-live": "polite" });
      var info = h("p", { class: "muted", "aria-live": "polite" });
      var listEl = h("p", { class: "mono" });
      function upd() {
        score.textContent = "Skor kamu " + you + ", skor komputer " + comp + " setelah " + hist.length + " putaran.";
        var hs = hist.filter(function (x) { return x === "H"; }).length;
        info.textContent = hist.length ? "Kamu memilih Heads " + fmt(hs / hist.length * 100, 0) + "% dari waktu." +
          (mode === "pola" && hist.length >= 10 && comp > you ? " Komputer unggul: polamu terbaca. Mengacak sungguhan (peluang 1/2) menghilangkan keunggulan itu." : "") : "";
        listEl.textContent = "Pilihanmu: " + hist.slice(-24).join(" ");
      }
      function play(m) {
        var c = M.compMove(mode, hist, Math.random);
        var r = M.mp(m, c);
        you += r[0]; comp += r[1];
        hist.push(m);
        upd();
        box.querySelector("#last").textContent = "Kamu " + (m === "H" ? "Heads" : "Tails") + ", komputer " + (c === "H" ? "Heads" : "Tails") + ": " + (r[0] > 0 ? "kamu menang." : "komputer menang.");
      }
      box.appendChild(h("div", { class: "actions" },
        h("button", { class: "btn primary", type: "button", id: "mpH", onclick: function () { play("H"); } }, "Heads"),
        h("button", { class: "btn primary", type: "button", id: "mpT", onclick: function () { play("T"); } }, "Tails")));
      box.appendChild(h("p", { id: "last", "aria-live": "polite" }));
      box.appendChild(score); box.appendChild(info); box.appendChild(listEl);
      upd();
    }
  };
})();
