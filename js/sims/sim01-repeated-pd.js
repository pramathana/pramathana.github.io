(function () {
  "use strict";
  var K = SimKit, h = K.h, s = K.s, fmt = K.fmt, M = SimMath;

  SIMS.sim01 = {
    id: "sim01",
    title: "Repeated Prisoner's Dilemma",
    hint: "Lihat di δ berapa dua kurva berpotongan, dan apa yang terjadi pada kerja sama ketika δ ada di bawah titik itu.",
    render: function (box) {
      var d = 0.7;
      var verdict = h("p", { class: "verdict", "aria-live": "polite" });
      var vk = h("p", { class: "formula" }), vd = h("p", { class: "formula" });
      var chart = h("div", { class: "chart" });

      function draw() {
        var W = 360, H = 220, L = 36, R = 10, T = 12, B = 28, YMAX = 30, XMAX = 0.95;
        var X = function (x) { return L + (x / XMAX) * (W - L - R); };
        var Y = function (y) { return T + (1 - Math.min(y, YMAX) / YMAX) * (H - T - B); };
        var pk = "", pd = "";
        for (var i = 0; i <= 95; i++) {
          var x = i / 100;
          pk += (i ? "L" : "M") + X(x).toFixed(1) + "," + Y(M.vKoop(x)).toFixed(1);
          pd += (i ? "L" : "M") + X(x).toFixed(1) + "," + Y(M.vDev(x)).toFixed(1);
        }
        var svg = s("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": "Grafik V_koop dan V_deviasi terhadap δ" },
          s("line", { x1: L, y1: H - B, x2: W - R, y2: H - B, stroke: "currentColor", "stroke-opacity": ".4" }),
          s("line", { x1: L, y1: T, x2: L, y2: H - B, stroke: "currentColor", "stroke-opacity": ".4" }),
          s("path", { d: pk, fill: "none", stroke: "var(--accent)", "stroke-width": "2.5" }),
          s("path", { d: pd, fill: "none", stroke: "currentColor", "stroke-width": "2.5", "stroke-dasharray": "6 3" }),
          s("line", { x1: X(0.5), y1: T, x2: X(0.5), y2: H - B, stroke: "var(--ok)", "stroke-width": "1.5", "stroke-dasharray": "2 3" }),
          s("text", { x: X(0.5) + 4, y: T + 10, fill: "var(--ok)", "font-size": "11", text: "δ = 0,5" }),
          s("circle", { cx: X(d), cy: Y(M.vKoop(d)), r: 4, fill: "var(--accent)" }),
          s("circle", { cx: X(d), cy: Y(M.vDev(d)), r: 4, fill: "currentColor" }),
          s("text", { x: L, y: H - 8, "font-size": "10", fill: "currentColor", text: "0" }),
          s("text", { x: W - R - 28, y: H - 8, "font-size": "10", fill: "currentColor", text: "δ 0,95" }),
          s("text", { x: 4, y: T + 8, "font-size": "10", fill: "currentColor", text: "30" }),
          s("text", { x: L + 6, y: T + 24, "font-size": "10", fill: "var(--accent)", text: "― V_koop" }),
          s("text", { x: L + 6, y: T + 36, "font-size": "10", fill: "currentColor", text: "- - V_deviasi" }));
        chart.innerHTML = "";
        chart.appendChild(svg);
        chart.appendChild(h("p", { class: "muted small", text: "Sumbu vertikal dipotong di 30 supaya titik potong terlihat." }));
      }

      function update() {
        vk.textContent = "V_koop = 3 / (1 − δ) = " + fmt(M.vKoop(d), 2);
        vd.textContent = "V_deviasi = 5 + δ / (1 − δ) = " + fmt(M.vDev(d), 2) + "  (strategi grim trigger)";
        verdict.textContent = M.coopHolds(d)
          ? "δ ≥ 0,5: V_koop ≥ V_deviasi, kerja sama bertahan."
          : "δ < 0,5: V_deviasi > V_koop, menyimpang lebih menguntungkan.";
        draw();
      }

      box.appendChild(h("p", { class: "muted", text: "Pembayaran: tergoda (T) 5, kerja sama bersama (R) 3, saling berkhianat (P) 1, dikhianati (S) 0." }));
      box.appendChild(K.slider("d1", "Faktor diskon δ", 0, 0.95, 0.01, d, function (v) { d = v; update(); }));
      box.appendChild(h("div", { class: "panel" }, vk, vd, verdict));
      box.appendChild(chart);
      update();

      // ----- Mode 2: bermain N putaran -----
      var mode = h("section", { class: "panel" }, h("h2", { text: "Mode bermain: putaran melawan strategi" }));
      var NAMES = { manual: "Manual (saya pilih tiap putaran)", tft: "Tit-for-Tat", grim: "Grim Trigger", allC: "Selalu Kerja sama", allD: "Selalu Berkhianat" };
      var meSel = h("select", { id: "me" }), opSel = h("select", { id: "op" });
      ["manual", "tft", "grim", "allC", "allD"].forEach(function (k) { meSel.appendChild(h("option", { value: k, text: NAMES[k] })); });
      ["tft", "allD", "grim"].forEach(function (k) { opSel.appendChild(h("option", { value: k, text: NAMES[k] })); });
      var nInp = h("input", { type: "number", id: "nr", min: "1", max: "60", value: "12" });
      var noise = 0;
      var out = h("div", { class: "sim-out", "aria-live": "polite" });
      mode.appendChild(h("div", { class: "field" }, h("label", { for: "me", text: "Strategimu" }), meSel));
      mode.appendChild(h("div", { class: "field" }, h("label", { for: "op", text: "Strategi lawan" }), opSel));
      mode.appendChild(h("div", { class: "field" }, h("label", { for: "nr", text: "Jumlah putaran (1 sampai 60)" }), nInp));
      mode.appendChild(K.slider("noise", "Peluang salah baca (noise)", 0, 0.3, 0.01, 0, function (v) { noise = v; },
        function (v) { return Math.round(v * 100) + "%"; }));
      var go = h("button", { class: "btn primary", type: "button", id: "go" }, "Mulai");
      mode.appendChild(h("div", { class: "actions" }, go));
      mode.appendChild(out);
      box.appendChild(mode);

      function nRounds() { return Math.max(1, Math.min(60, parseInt(nInp.value, 10) || 12)); }
      function line(a, b) { return a.map(function (x, i) { return x + (b[i] === undefined ? "" : ""); }).join(" "); }

      function showResult(a, b, sa, sb, extra) {
        out.innerHTML = "";
        out.appendChild(h("p", { class: "mono", text: "Kamu : " + line(a, b) }));
        out.appendChild(h("p", { class: "mono", text: "Lawan: " + line(b, a) }));
        out.appendChild(h("p", {}, h("strong", { text: "Skor kamu " + sa + ", skor lawan " + sb + "." })));
        if (extra) out.appendChild(h("p", { class: "muted", text: extra }));
        out.appendChild(h("p", { class: "muted small", text: "C = kerja sama, D = berkhianat. Angka ilustrasi." }));
      }

      function retaliation(a, b) {
        // pola balas dendam: dua pergantian D–C berseberangan berturut-turut
        var s2 = 0;
        for (var i = 2; i < a.length; i++) if (a[i] !== a[i - 1] && b[i] !== b[i - 1] && a[i] !== b[i]) s2++;
        return s2 >= 2 ? "Perhatikan urutan yang bergantian: satu salah baca bisa memicu siklus balas dendam yang bertahan beberapa putaran." : "";
      }

      go.addEventListener("click", function () {
        var n = nRounds(), op = opSel.value, me = meSel.value;
        if (me !== "manual") {
          var r = M.runMatch(me, op, n, noise, Math.random);
          showResult(r.a, r.b, r.scoreA, r.scoreB, retaliation(r.a, r.b) || (noise === 0 ? "Coba naikkan noise untuk melihat siklus balas dendam." : ""));
          return;
        }
        // manual
        var hMe = [], hOp = [], seenOp = [], sMe = 0, sOp = 0;
        function round() {
          out.innerHTML = "";
          if (hMe.length >= n) {
            showResult(hMe, hOp, sMe, sOp, retaliation(hMe, hOp));
            return;
          }
          out.appendChild(h("p", { class: "mono", text: "Kamu : " + hMe.join(" ") }));
          out.appendChild(h("p", { class: "mono", text: "Lawan: " + hOp.join(" ") }));
          out.appendChild(h("p", { text: "Putaran " + (hMe.length + 1) + " dari " + n + ". Skor kamu " + sMe + ", lawan " + sOp + "." }));
          var play = function (mv) {
            var ob = M.strategies[op](hOp, seenOp);
            var p = M.pd(mv, ob);
            sMe += p[0]; sOp += p[1];
            hMe.push(mv); hOp.push(ob);
            seenOp.push(M.perceive(mv, noise, Math.random));
            round();
          };
          out.appendChild(h("div", { class: "actions" },
            h("button", { class: "btn primary", type: "button", id: "mC", onclick: function () { play("C"); } }, "Kerja sama (C)"),
            h("button", { class: "btn", type: "button", id: "mD", onclick: function () { play("D"); } }, "Berkhianat (D)")));
        }
        round();
      });
    }
  };
})();
