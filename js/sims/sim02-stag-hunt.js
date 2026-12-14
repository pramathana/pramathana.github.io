(function () {
  "use strict";
  var K = SimKit, h = K.h, fmt = K.fmt, M = SimMath;

  SIMS.sim02 = {
    id: "sim02",
    title: "Stag Hunt",
    hint: "Perhatikan bahwa memilih Rusa hanya layak bila keyakinanmu bahwa mitra juga memilih Rusa melewati titik p = 0,5.",
    render: function (box) {
      var p = 0.6;
      box.appendChild(h("table", { class: "payoff" },
        h("caption", { text: "Pembayaran (pemain A, pemain B)" }),
        h("thead", {}, h("tr", {}, h("th", { text: "" }), h("th", { text: "B: Stag (Rusa)" }), h("th", { text: "B: Safe (Kelinci)" }))),
        h("tbody", {},
          h("tr", {}, h("th", { text: "A: Stag" }), h("td", { text: "4, 4" }), h("td", { text: "0, 2" })),
          h("tr", {}, h("th", { text: "A: Safe" }), h("td", { text: "2, 0" }), h("td", { text: "2, 2" })))));

      var f1 = h("p", { class: "formula" }), f2 = h("p", { class: "formula" }), msg = h("p", { class: "verdict", "aria-live": "polite" });
      var bar = h("div", { class: "pbar", role: "img" });
      function upd() {
        f1.textContent = "EU(stag) = 4p = " + fmt(M.euStag(p), 2);
        f2.textContent = "EU(safe) = 2";
        msg.textContent = p > 0.5 ? "p > 0,5: EU(stag) lebih besar, Rusa layak dikejar."
          : p < 0.5 ? "p < 0,5: EU(safe) lebih besar, Kelinci lebih aman." : "p = 0,5: keduanya sama (titik batas).";
        bar.innerHTML = "";
        bar.appendChild(h("span", { class: "pbar-fill", style: "width:" + (p * 100) + "%" }));
        bar.appendChild(h("span", { class: "pbar-mark", style: "left:50%", title: "p = 0,5" }));
        bar.setAttribute("aria-label", "p = " + fmt(p, 2) + "; penanda di 0,5");
      }
      box.appendChild(K.slider("p2", "Keyakinan p bahwa mitra memilih stag", 0, 1, 0.01, p, function (v) { p = v; upd(); }));
      box.appendChild(bar);
      box.appendChild(h("p", { class: "muted small", text: "Garis di tengah bilah menandai p = 0,5." }));
      box.appendChild(h("div", { class: "panel" }, f1, f2, msg));
      upd();

      box.appendChild(h("section", { class: "panel" },
        h("h2", { text: "Panel skenario" }),
        h("p", { text: "p = 0,6 menghasilkan 2,4 (4 × 0,6). p = 0,3 menghasilkan 1,2 (4 × 0,3). Bandingkan dengan 2 untuk Safe." }),
        h("p", { class: "muted", text: "Isi tiga kolom di bawah dengan situasimu sendiri. Taksiran p adalah asumsi, bukan fakta." })));

      var cols = [["Respons kooperatif", 0.6], ["Respons buruk", 0.3], ["Respons paling mungkin", 0.5]];
      var grid = h("div", { class: "cols3" });
      cols.forEach(function (c, i) {
        var res = h("p", { class: "verdict", "aria-live": "polite" });
        var pv = c[1];
        var upd2 = function () {
          res.textContent = "EU(stag) = 4p = " + fmt(M.euStag(pv), 2) + " vs EU(safe) = 2: " + (M.euStag(pv) > 2 ? "stag layak" : M.euStag(pv) < 2 ? "safe lebih baik" : "seri");
        };
        grid.appendChild(h("div", { class: "panel" },
          h("h3", { text: c[0] }),
          h("label", { for: "sc" + i, text: "Deskripsi (kamu yang mengisi)" }),
          h("textarea", { id: "sc" + i, rows: "3" }),
          K.slider("scp" + i, "p", 0, 1, 0.01, pv, function (v) { pv = v; upd2(); }),
          res));
        upd2();
      });
      box.appendChild(grid);
    }
  };
})();
