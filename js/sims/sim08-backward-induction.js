(function () {
  "use strict";
  var K = SimKit, h = K.h, s = K.s, fmt = K.fmt, M = SimMath;

  SIMS.sim08 = {
    id: "sim08",
    title: "Backward Induction (pohon keputusan)",
    hint: "Mulai dari keputusan terakhir (B), lalu tanya apa yang akan dipilih A bila ia tahu pilihan B.",
    render: function (box) {
      var pay = { out: [0, 3], fight: [-1, 0], acc: [2, 2] };
      var stage = 0;
      var tree = h("div", { class: "chart" });
      var log = h("div", { class: "panel", "aria-live": "polite" });
      var inputs = h("div", { class: "cols3" });

      function node(x, y, label, hl) { return [s("circle", { cx: x, cy: y, r: 16, fill: "var(--surface)", stroke: hl ? "var(--accent)" : "currentColor", "stroke-width": hl ? 3 : 1.5 }), s("text", { x: x, y: y + 4, "text-anchor": "middle", "font-size": "12", fill: "currentColor", text: label })]; }
      function edge(x1, y1, x2, y2, lbl, hl, lx, ly) {
        return [s("line", { x1: x1, y1: y1, x2: x2, y2: y2, stroke: hl ? "var(--accent)" : "currentColor", "stroke-width": hl ? 3.5 : 1.5, "stroke-opacity": hl ? 1 : 0.55 }),
          s("text", { x: lx, y: ly, "font-size": "11", fill: hl ? "var(--accent)" : "currentColor", "text-anchor": "middle", text: lbl })];
      }
      function draw(sol) {
        var bHL = stage >= 1, aHL = stage >= 2;
        var svg = s("svg", { viewBox: "0 0 360 230", role: "img", "aria-label": "Pohon entry game" });
        // A di (180,30); Stay Out ke (60,150); Enter ke B (260,90); B: Fight (190,190), Accommodate (330,190)
        var hlOut = aHL && sol.aChoice === "out", hlEnter = aHL && sol.aChoice === "enter";
        var hlF = bHL && sol.bChoice === "fight", hlA = bHL && sol.bChoice === "acc";
        [].concat(edge(180, 30, 60, 150, "Stay Out", hlOut, 98, 80), edge(180, 30, 260, 90, "Enter", hlEnter, 238, 52),
          edge(260, 90, 190, 190, "Fight", hlF, 207, 134), edge(260, 90, 330, 190, "Accommodate", hlA, 318, 134),
          node(180, 30, "A", aHL), node(260, 90, "B", bHL)).forEach(function (e) { svg.appendChild(e); });
        [[60, 168, pay.out, hlOut], [190, 208, pay.fight, hlF], [330, 208, pay.acc, hlA]].forEach(function (l) {
          svg.appendChild(s("text", { x: l[0], y: l[1], "text-anchor": "middle", "font-size": "13", "font-weight": l[3] ? "700" : "400", fill: l[3] ? "var(--accent)" : "currentColor", text: "(" + fmt(l[2][0], 0) + ", " + fmt(l[2][1], 0) + ")" }));
        });
        tree.innerHTML = "";
        tree.appendChild(svg);
        tree.appendChild(h("p", { class: "muted small", text: "Pembayaran ditulis (A, B)." }));
      }
      function explain(sol) {
        log.innerHTML = "";
        if (stage === 0) { log.appendChild(h("p", { class: "muted", text: "Tekan \"Selesaikan dari belakang\" untuk menelusuri langkah demi langkah." })); return; }
        log.appendChild(h("p", { text: "Langkah B (terakhir): B membandingkan Fight " + fmt(pay.fight[1], 0) + " dengan Accommodate " + fmt(pay.acc[1], 0) + ", jadi memilih " + (sol.bChoice === "acc" ? "Accommodate" : "Fight") + " (" + fmt(Math.max(pay.fight[1], pay.acc[1]), 0) + " > " + fmt(Math.min(pay.fight[1], pay.acc[1]), 0) + ")." + (sol.bTie ? " Seri: simulator memilih Accommodate." : "") }));
        if (stage >= 2) {
          var after = pay[sol.bChoice][0];
          log.appendChild(h("p", { text: "Langkah A: A membandingkan Stay Out " + fmt(pay.out[0], 0) + " dengan Enter lalu " + (sol.bChoice === "acc" ? "Accommodate" : "Fight") + " " + fmt(after, 0) + ", jadi memilih " + (sol.aChoice === "out" ? "Stay Out" : "Enter") + "." + (sol.aTie ? " Seri: simulator memilih Enter." : "") }));
          var seq = sol.aChoice === "out" ? "Stay Out" : "Enter lalu " + (sol.bChoice === "acc" ? "Accommodate" : "Fight");
          log.appendChild(h("p", { class: "verdict", text: "Hasil: " + seq + ", pembayaran (" + fmt(sol.outcome[0], 0) + ", " + fmt(sol.outcome[1], 0) + ")." }));
        }
      }
      function upd() { var sol = M.solveEntry(pay); draw(sol); explain(sol); btn.textContent = stage === 0 ? "Selesaikan dari belakang" : stage === 1 ? "Langkah berikutnya (A)" : "Ulangi penelusuran"; }
      var btn = h("button", { class: "btn primary", type: "button", id: "solve", onclick: function () { stage = stage >= 2 ? 0 : stage + 1; upd(); } }, "Selesaikan dari belakang");

      [["out", "Stay Out", [0, 3]], ["fight", "Fight", [-1, 0]], ["acc", "Accommodate", [2, 2]]].forEach(function (x) {
        var key = x[0];
        var mk = function (idx, lbl) {
          var inp = h("input", { type: "number", id: "pay-" + key + "-" + idx, value: String(pay[key][idx]), step: "1" });
          inp.addEventListener("input", function () { var v = parseFloat(inp.value); if (isFinite(v)) { pay[key][idx] = v; upd(); } });
          return h("div", { class: "field" }, h("label", { for: inp.id, text: lbl }), inp);
        };
        inputs.appendChild(h("div", { class: "panel" }, h("h3", { text: x[1] }), mk(0, "Pembayaran A"), mk(1, "Pembayaran B")));
      });
      box.appendChild(h("p", { class: "muted", text: "Entry game: A memilih Stay Out (0, 3) atau Enter. Jika Enter, B memilih Fight (−1, 0) atau Accommodate (2, 2). Pembayaran boleh kamu ubah." }));
      box.appendChild(tree);
      box.appendChild(h("div", { class: "actions" }, btn));
      box.appendChild(log);
      box.appendChild(inputs);
      upd();
    }
  };
})();
