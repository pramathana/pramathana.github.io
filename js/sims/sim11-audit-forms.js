(function () {
  "use strict";
  var K = SimKit, h = K.h;

  // Isi formulir dibaca dari konten sesi (bukan diketik ulang).
  function theory(sid) { var c = window.CONTENT && window.CONTENT[sid]; return c ? c.theory : []; }
  function section(sid, re) { return theory(sid).filter(function (t) { return re.test(t.h); })[0]; }
  function numbered(md) {
    return md.split("\n").map(function (l) { return /^\d+\.\s+(.*)$/.exec(l); }).filter(Boolean).map(function (m) { return m[1].replace(/\*\*/g, ""); });
  }

  function forms() {
    var out = [];
    var a = theory("s23")[0];
    if (a) out.push({
      key: "meja5", sid: "s23", title: "Audit lima titik meja (poker)", tag: true,
      fields: [{ label: "Keputusan yang akan datang yang diaudit", id: "kep" }].concat(numbered(a.md).map(function (t, i) { return { label: t, id: "p" + (i + 1) }; }))
    });
    var b = section("s20", /Audit keputusan sepuluh menit/);
    if (b) out.push({
      key: "audit10", sid: "s20", title: "Audit keputusan 10 menit (game theory)", tag: true,
      fields: numbered(b.md).map(function (t, i) { return { label: (i + 1) + ". " + t, id: "q" + (i + 1), short: true }; })
    });
    var c = section("s20", /Uji lapangan tujuh hari/);
    if (c) {
      var days = [], re = /Hari (\d+(?: sampai \d+)?): ([^.?]+[.?])/g, m;
      while ((m = re.exec(c.md))) days.push({ label: "Hari " + m[1] + ": " + m[2], id: "d" + days.length });
      out.push({ key: "lapangan7", sid: "s20", title: "Uji lapangan 7 hari", tag: true, startDate: true,
        intro: "Selama satu minggu, tiap hari pilih satu interaksi dan beri nama permainannya dalam satu kalimat. Catat di Jurnal dan tinjau pada hari ke-14.", fields: days });
    }
    var d = theory("s22").map(function (t) { return t.md; }).join("\n");
    var qs = [], r2 = /\((\d)\) ([^?]+\?)/g, m2;
    while ((m2 = r2.exec(d))) qs.push({ label: "(" + m2[1] + ") " + m2[2], id: "t" + m2[1] });
    if (qs.length) out.push({ key: "tiga", sid: "s22", title: "Tiga pertanyaan sebelum call lagi", tag: true, fields: qs });
    return out;
  }

  SIMS.sim11 = {
    id: "sim11",
    title: "Formulir Audit",
    hint: "Isi dengan jujur dan singkat; jawabanmu masuk ke Jurnal sebagai entri audit, bisa dibuka lagi dan diekspor.",
    forms: forms,
    render: function (box) {
      var fs = forms();
      var cur = fs[0];
      var sel = h("select", { id: "form-sel" }, fs.map(function (f, i) { return h("option", { value: String(i), text: f.title }); }));
      var area = h("div");
      box.appendChild(h("div", { class: "field" }, h("label", { for: "form-sel", text: "Pilih formulir" }), sel));
      box.appendChild(area);
      function show() {
        cur = fs[parseInt(sel.value, 10)];
        area.innerHTML = "";
        var form = h("form", { novalidate: true, class: "audit-form" });
        form.appendChild(h("h2", {}, cur.title, " ", h("span", { class: "badge", text: "contoh tambahan" })));
        if (cur.intro) form.appendChild(h("p", { class: "muted", text: cur.intro }));
        var start;
        if (cur.startDate) {
          start = h("input", { type: "date", id: "f-start", value: SRS.todayLocal() });
          form.appendChild(h("div", { class: "field" }, h("label", { for: "f-start", text: "Tanggal mulai (Hari 1)" }), start));
        }
        var inputs = cur.fields.map(function (f) {
          var ta = h("textarea", { id: "f-" + f.id, rows: f.short ? "2" : "3" });
          form.appendChild(h("div", { class: "field" }, h("label", { for: "f-" + f.id, text: f.label }), ta));
          return ta;
        });
        var review = null;
        if (cur.startDate) {
          review = h("p", { class: "muted", "aria-live": "polite" });
          var upd = function () { review.textContent = start.value ? "Tinjau pada hari ke-14 (Hari 1 = tanggal mulai): " + SRS.addDays(start.value, 13) + "." : ""; };
          start.addEventListener("input", upd); upd();
          form.appendChild(review);
        }
        var status = h("p", { role: "status", "aria-live": "polite" });
        form.appendChild(h("div", { class: "actions" },
          h("button", { class: "btn primary", type: "submit", id: "form-save" }, "Simpan ke Jurnal")));
        form.appendChild(status);
        form.addEventListener("submit", function (e) {
          e.preventDefault();
          var lines = [];
          if (start) lines.push("Tanggal mulai: " + start.value + (review ? ". " + review.textContent : ""));
          cur.fields.forEach(function (f, i) { if (inputs[i].value.trim()) lines.push(f.label + "\n" + inputs[i].value.trim()); });
          if (!lines.length || (!inputs.some(function (x) { return x.value.trim(); }))) { status.textContent = "Isi minimal satu kolom dulu."; return; }
          var data = Store.load();
          Journal.upsert(data, { id: "sim11-" + cur.key + "-" + Date.now(), date: SRS.todayLocal(), sessionId: cur.sid, kind: "audit", prompt: cur.title, text: lines.join("\n\n") });
          var ok = Store.save();
          status.textContent = ok ? "Tersimpan di Jurnal." : "Gagal menyimpan ke penyimpanan browser. Ekspor JSON di Pengaturan.";
        });
        area.appendChild(form);
      }
      sel.addEventListener("change", show);
      show();
    }
  };
})();
