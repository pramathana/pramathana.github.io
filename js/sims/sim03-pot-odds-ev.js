(function () {
  "use strict";
  var K = SimKit, h = K.h, s = K.s, fmt = K.fmt, M = SimMath;

  SIMS.sim03 = {
    id: "sim03",
    title: "Pot Odds dan Expected Value",
    hint: "Bandingkan peluang menangmu dengan titik impas, lalu lihat betapa lebarnya ayunan hasil pada sampel kecil walaupun EV positif.",
    render: function (box) {
      var st = { pot: 100, call: 50, p: 0.4 };
      var out = h("div", { class: "panel", "aria-live": "polite" });
      function upd() {
        var be = M.breakeven(st.pot, st.call), ev = M.ev(st.p, st.pot, st.call);
        out.innerHTML = "";
        out.appendChild(h("p", { class: "formula", text: "breakeven = call / (pot + call) = " + fmt(st.call, 2) + " / " + fmt(st.pot + st.call, 2) + " = " + fmt(be, 4) + " (" + fmt(be * 100, 1) + "%)" + (Math.abs(be - 1 / 3) < 1e-9 ? " = 1/3" : "") }));
        out.appendChild(h("p", { class: "formula", text: "EV = p × pot − (1 − p) × call = " + fmt(ev, 2) }));
        out.appendChild(h("p", { class: "verdict", text: st.p > be ? "Peluang menang di atas titik impas: EV positif." : st.p < be ? "Peluang menang di bawah titik impas: EV negatif." : "Tepat di titik impas." }));
        if (Math.abs(st.pot - 100) < 1e-9 && Math.abs(st.call - 50) < 1e-9) out.appendChild(h("p", { class: "muted", text: "Contoh bawaan: pot 100, call 50, breakeven 1/3." }));
      }
      box.appendChild(K.numberInput("pot", "Pot", st.pot, function (v) { st.pot = Math.max(0, v); upd(); }, { min: "0" }));
      box.appendChild(K.numberInput("call", "Biaya call", st.call, function (v) { st.call = Math.max(0, v); upd(); }, { min: "0" }));
      box.appendChild(K.slider("pw", "Perkiraan peluang menang", 0, 1, 0.01, st.p, function (v) { st.p = v; upd(); }, function (v) { return fmt(v * 100, 0) + "%"; }));
      box.appendChild(out);
      upd();

      var vs = h("section", { class: "panel" }, h("h2", { text: "Variance: 20 putaran versus 1000 putaran" }));
      vs.appendChild(h("p", { class: "muted", text: "Taruhan yang sama dimainkan berulang: menang menambah pot, kalah mengurangi biaya call. Tiap garis satu lintasan saldo." }));
      var charts = h("div", { class: "cols2" });
      var go = h("button", { class: "btn primary", type: "button", id: "resim" }, "Simulasikan ulang");
      vs.appendChild(h("div", { class: "actions" }, go));
      vs.appendChild(charts);
      var note = h("p", { class: "verdict", "aria-live": "polite" });
      vs.appendChild(note);
      box.appendChild(vs);

      function paths(n, count) {
        var res = [];
        for (var i = 0; i < count; i++) res.push(M.betPath(n, st.p, st.pot, st.call, Math.random));
        return res;
      }
      function chart(n, ps) {
        var W = 300, H = 170, L = 6, R = 6, T = 8, B = 18;
        var all = [].concat.apply([], ps).concat([0]);
        var lo = Math.min.apply(null, all), hi = Math.max.apply(null, all);
        if (hi === lo) { hi += 1; lo -= 1; }
        var X = function (i) { return L + (i / n) * (W - L - R); };
        var Y = function (v) { return T + (1 - (v - lo) / (hi - lo)) * (H - T - B); };
        var svg = s("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": "Lintasan saldo untuk " + n + " putaran" });
        svg.appendChild(s("line", { x1: L, y1: Y(0), x2: W - R, y2: Y(0), stroke: "currentColor", "stroke-opacity": ".5", "stroke-dasharray": "3 3" }));
        ps.forEach(function (p, k) {
          var d = p.map(function (v, i) { return (i ? "L" : "M") + X(i).toFixed(1) + "," + Y(v).toFixed(1); }).join("");
          svg.appendChild(s("path", { d: d, fill: "none", stroke: k % 2 ? "currentColor" : "var(--accent)", "stroke-width": "1.5", "stroke-opacity": ".8" }));
        });
        svg.appendChild(s("text", { x: L, y: H - 4, "font-size": "10", fill: "currentColor", text: n + " putaran; garis putus = saldo 0" }));
        return svg;
      }
      function sim() {
        var a = paths(20, 6), b = paths(1000, 6);
        charts.innerHTML = "";
        charts.appendChild(h("figure", {}, chart(20, a), h("figcaption", { text: "20 putaran" })));
        charts.appendChild(h("figure", {}, chart(1000, b), h("figcaption", { text: "1000 putaran" })));
        var fin = function (ps) { return ps.map(function (p) { return p[p.length - 1]; }); };
        var fa = fin(a), fb = fin(b), ev = M.ev(st.p, st.pot, st.call);
        var neg = fa.filter(function (x) { return x < 0; }).length;
        note.textContent = "EV per putaran = " + fmt(ev, 2) + ". Saldo akhir 20 putaran: " + fa.map(function (x) { return fmt(x, 0); }).join(", ") +
          (ev > 0 ? " (" + neg + " dari 6 lintasan berakhir di bawah 0)" : "") +
          ". Saldo akhir 1000 putaran: " + fb.map(function (x) { return fmt(x, 0); }).join(", ") + ". Angka ilustrasi; hasil berubah setiap simulasi.";
      }
      go.addEventListener("click", sim);
      sim();
    }
  };
})();
