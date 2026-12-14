// Router dan tampilan. Bergantung pada: SRS, Store, MD, Quiz, Journal, PLAN, CONTENT (semua global).
(function () {
  "use strict";

  const app = document.getElementById("app");
  const data = Store.load();
  const CONTENT = window.CONTENT || {};
  const PLAN = window.PLAN;
  const STEPS = ["Pelajari", "Tulis ulang", "Bandingkan", "Kuis", "Terapkan", "Selesai"];
  const APPLY_MIN_WORDS = 15;

  // ---------- pembantu umum ----------
  function h(tag, props, ...kids) {
    const el = document.createElement(tag);
    if (props) {
      for (const k of Object.keys(props)) {
        const v = props[k];
        if (v === null || v === undefined || v === false) continue;
        if (k === "class") el.className = v;
        else if (k === "text") el.textContent = v;
        else if (k === "html") el.innerHTML = v;
        else if (k.slice(0, 2) === "on" && typeof v === "function") el.addEventListener(k.slice(2), v);
        else if (v === true) el.setAttribute(k, "");
        else el.setAttribute(k, v);
      }
    }
    for (const kid of kids.flat()) {
      if (kid === null || kid === undefined || kid === false) continue;
      el.appendChild(typeof kid === "string" ? document.createTextNode(kid) : kid);
    }
    return el;
  }
  const prose = (md) => h("div", { class: "prose", html: MD.render(md) });
  const today = () => SRS.todayLocal();
  const words = (s) => (String(s).trim().match(/\S+/g) || []).length;
  const minWords = () => data.settings.minWords;
  const title = (sid) => (CONTENT[sid] && CONTENT[sid].title) || PLAN.titles[sid] || sid;
  const num = (sid) => sid.slice(1);
  const allSessions = () => PLAN.stages.reduce((a, s) => a.concat(s.sessions), []);

  let saveTimer = null;
  function persist() {
    const ok = Store.save();
    showStorageNotice(!ok);
    return ok;
  }
  function persistSoon() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(persist, 300);
  }
  window.addEventListener("pagehide", () => { clearTimeout(saveTimer); persist(); });

  function showStorageNotice(failed) {
    let n = document.getElementById("storage-notice");
    if (failed && !n) {
      n = h("div", { id: "storage-notice", class: "banner", role: "alert",
        text: "Penyimpanan browser tidak tersedia atau penuh. Data hanya bertahan selama tab ini terbuka. Ekspor JSON di Pengaturan untuk cadangan." });
      document.body.insertBefore(n, document.body.firstChild);
    } else if (!failed && n) n.remove();
  }

  function applyTheme() {
    const t = data.settings.theme;
    if (t === "light" || t === "dark") document.documentElement.setAttribute("data-theme", t);
    else document.documentElement.removeAttribute("data-theme");
  }

  function getRec(sid) {
    if (!data.sessions[sid]) data.sessions[sid] = { status: "baru", step: 1 };
    const r = data.sessions[sid];
    if (!r.step) r.step = 1;
    return r;
  }
  const statusOf = (sid) => (data.sessions[sid] && data.sessions[sid].status) || "baru";
  function activityDates() {
    const d = [];
    Object.keys(data.sessions).forEach((k) => { const r = data.sessions[k]; d.push(r.recallSavedAt, r.completedAt); });
    Object.keys(data.cards).forEach((k) => { const c = data.cards[k]; d.push(c.lastReviewed, c.firstReviewed); });
    data.journal.forEach((e) => d.push(e.date));
    data.predictions.forEach((p) => d.push(p.createdAt));
    return d;
  }
  const dueCount = () => SRS.buildQueue(data.cards, today()).ids.length;

  function download(name, text, mime) {
    const blob = new Blob([text], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = h("a", { href: url, download: name });
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  // ---------- kerangka halaman ----------
  const NAV = [
    ["#/", "Beranda"], ["#/ulasan", "Ulasan"], ["#/simulator", "Simulator"],
    ["#/jurnal", "Jurnal"], ["#/pengaturan", "Pengaturan"], ["#/tentang", "Tentang"]
  ];
  function buildNav() {
    const nav = document.getElementById("nav");
    nav.innerHTML = "";
    NAV.forEach(([href, label]) => nav.appendChild(h("a", { href, "data-href": href, text: label })));
  }
  function markNav(route) {
    document.querySelectorAll("#nav a").forEach((a) => {
      const on = a.getAttribute("data-href") === route;
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
  }

  function mount(...nodes) {
    app.innerHTML = "";
    nodes.forEach((n) => app.appendChild(n));
    const h1 = app.querySelector("h1");
    if (h1) { h1.setAttribute("tabindex", "-1"); h1.focus({ preventScroll: true }); }
    window.scrollTo(0, 0);
  }

  // ---------- Beranda ----------
  function viewHome() {
    markNav("#/");
    const total = allSessions().length;
    const done = allSessions().filter((s) => statusOf(s) === "selesai").length;
    const next = allSessions().find((s) => CONTENT[s] && statusOf(s) !== "selesai");
    const due = dueCount();
    const streak = SRS.streak(activityDates(), today());

    const top = h("section", { class: "panel" },
      h("p", { class: "lead", text: "Satu sesi sehari lebih baik daripada lima sekaligus." }),
      h("p", {}, h("a", { href: "#/ulasan" }, "Ulasan hari ini: " + due + " kartu")),
      next
        ? h("p", {}, "Sesi berikutnya yang disarankan: ",
            h("a", { class: "btn primary", href: "#/sesi/" + next }, "Sesi " + num(next) + ": " + title(next)))
        : h("p", { text: "Semua sesi yang sudah tersedia selesai. Tunggu sesi berikutnya ditambahkan." }),
      h("p", { class: "muted", text: done + " dari " + total + " sesi selesai." + (streak > 0 ? " Hari beruntun belajar: " + streak + "." : "") })
    );

    const stages = PLAN.stages.map((st, i) =>
      h("section", { class: "stage" },
        h("h2", { text: "Tahap " + i + ": " + st.title }),
        h("ul", { class: "sessions" }, st.sessions.map((sid) => {
          const ok = !!CONTENT[sid];
          const label = "Sesi " + num(sid) + ": " + title(sid);
          if (!ok) {
            return h("li", { class: "disabled" },
              h("span", { class: "s-title", text: label }),
              h("span", { class: "tag", text: "belum tersedia" }));
          }
          const st2 = statusOf(sid);
          return h("li", {},
            h("a", { class: "s-title", href: "#/sesi/" + sid, text: label }),
            h("span", { class: "tag " + st2, text: st2 }));
        }))
      )
    );

    mount(h("h1", { text: "Belajar Self Development" }), top, ...stages);
  }

  // ---------- Sesi ----------
  function viewSession(sid) {
    markNav("#/");
    const c = CONTENT[sid];
    if (!c) {
      mount(h("h1", { text: "Sesi belum tersedia" }),
        h("p", { text: "Konten sesi ini belum ditambahkan." }), h("a", { href: "#/", text: "Kembali ke Beranda" }));
      return;
    }
    const r = getRec(sid);
    // Penjaga alur: langkah 3 dan seterusnya tidak boleh terbuka sebelum tulis ulang tersimpan.
    if (r.status !== "selesai" && r.step >= 3 && !r.recallText) r.step = 2;
    if (r.status === "selesai") r.step = 6;

    const stepper = h("ol", { class: "stepper", "aria-label": "Langkah sesi" },
      STEPS.map((name, i) => {
        const n = i + 1;
        const state = n < r.step ? "done" : n === r.step ? "current" : "todo";
        return h("li", { class: state, "aria-current": state === "current" ? "step" : null },
          h("span", { class: "n", text: String(n) }), h("span", { class: "l", text: name }));
      }));

    const body = h("div", { class: "step-body" });
    const head = h("header", { class: "session-head" },
      h("p", { class: "crumb" }, h("a", { href: "#/", text: "← Beranda" }), " · Tahap " + c.stage),
      h("h1", { text: "Sesi " + num(sid) + ": " + c.title }),
      h("p", { class: "goal" }, h("strong", { text: "Tujuan: " }), h("span", { html: MD.inline(c.goal) })));
    mount(head, stepper, body);

    const go = (n) => { r.step = n; persist(); viewSession(sid); };
    const renderers = { 1: step1, 2: step2, 3: step3, 4: step4, 5: step5, 6: step6 };
    renderers[r.step](body, c, r, sid, go);
  }

  // Blok teori (dipakai langkah 1, langkah 3 setelah membandingkan, dan sesi selesai)
  function theoryBlock(c, openAll) {
    const frag = h("div", { class: "theory" });
    c.theory.forEach((s) => {
      if (s.h) {
        frag.appendChild(h("details", { class: "t-sec", open: openAll !== false },
          h("summary", {}, h("h2", { text: s.h })), prose(s.md)));
      } else frag.appendChild(prose(s.md));
    });
    const facts = h("aside", { class: "panel facts" }, h("h2", { text: "Angka dan fakta kunci" }));
    if (c.facts.length) facts.appendChild(h("ul", {}, c.facts.map((f) => h("li", { html: MD.inline(f) }))));
    if (c.factsNote) facts.appendChild(h("p", { class: c.facts.length ? "muted" : "", html: MD.inline(c.factsNote) }));
    frag.appendChild(facts);
    frag.appendChild(h("div", { class: "notice", role: "note" },
      h("strong", { text: "Batasan dan catatan. " }), h("span", { html: MD.inline(c.caveats) })));
    const sb = simButtons(c);
    if (sb) frag.appendChild(sb);
    return frag;
  }

  function step1(body, c, r, sid, go) {
    body.appendChild(h("p", { class: "muted source" }, h("strong", { text: "Sumber: " }), h("span", { html: MD.inline(c.source) })));
    body.appendChild(theoryBlock(c));
    body.appendChild(h("div", { class: "actions sticky" },
      h("button", { class: "btn primary", type: "button",
        onclick: () => { r.status = "berjalan"; go(2); } },
        "Saya sudah baca, tutup dan tulis ulang")));
  }

  function step2(body, c, r, sid, go) {
    // Teori sengaja TIDAK dirender di sini (bukan disembunyikan dengan CSS).
    const min = minWords();
    const ta = h("textarea", { id: "recall", rows: "12", "aria-describedby": "recall-count" });
    ta.value = r.recallDraft || "";
    const count = h("span", { id: "recall-count", "aria-live": "polite" });
    const saved = h("span", { class: "muted", id: "recall-saved" });
    const btn = h("button", { class: "btn primary", type: "button", disabled: true }, "Saya selesai menulis");
    const update = () => {
      const n = words(ta.value);
      count.textContent = n + " kata (minimal " + min + ")";
      btn.disabled = n < min;
    };
    ta.addEventListener("input", () => {
      r.recallDraft = ta.value;
      update();
      saved.textContent = "Menyimpan draf…";
      clearTimeout(saveTimer);
      saveTimer = setTimeout(() => { persist(); saved.textContent = "Draf tersimpan."; }, 400);
    });
    btn.addEventListener("click", () => {
      r.recallText = ta.value.trim();
      r.recallSavedAt = today();
      delete r.compared;
      go(3);
    });
    body.appendChild(h("section", {},
      h("h2", { text: "Tulis ulang dari ingatan" }),
      h("p", { class: "muted", text: "Teori disembunyikan. Tulis dengan kata-katamu sendiri; tidak apa-apa kalau ada yang terlewat." }),
      h("label", { for: "recall", class: "prompt", text: c.recallPrompt }),
      ta,
      h("p", { class: "counter" }, count, " · ", saved),
      h("div", { class: "actions" }, btn)));
    update();
    ta.focus();
  }

  function step3(body, c, r, sid, go) {
    body.appendChild(h("h2", { text: "Bandingkan dengan poin kunci" }));
    body.appendChild(h("details", { class: "mine", open: true },
      h("summary", { text: "Tulisanku" }),
      h("p", { class: "mine-text", text: r.recallText })));

    if (!r.compared) {
      body.appendChild(h("p", { text: "Centang poin yang menurutmu sudah kamu tulis. Setelah disimpan, teori terbuka supaya kamu bisa melihat yang terlewat." }));
      const boxes = c.keyPoints.map((p, i) => {
        const cb = h("input", { type: "checkbox", id: "kp" + i, value: String(i) });
        return h("label", { class: "check", for: "kp" + i }, cb, h("span", { html: MD.inline(p) }));
      });
      body.appendChild(h("fieldset", {}, h("legend", { text: "Poin kunci" }), boxes));
      body.appendChild(h("div", { class: "actions" },
        h("button", { class: "btn primary", type: "button", onclick: () => {
          const checked = boxes.map((l, i) => l.querySelector("input").checked ? i : -1).filter((i) => i >= 0);
          r.keyPointsChecked = checked;
          r.weakPoints = c.keyPoints.map((_, i) => i).filter((i) => checked.indexOf(i) < 0);
          r.compared = true;
          persist();
          viewSession(sid);
        } }, "Simpan penilaian dan buka teori")));
      return;
    }

    const n = r.keyPointsChecked.length, t = c.keyPoints.length;
    body.appendChild(h("p", { class: "coverage" }, h("strong", { text: "Cakupan: " }),
      n + " dari " + t + " poin (" + Math.round((n / t) * 100) + "%)"));
    body.appendChild(h("ul", { class: "kp-result" }, c.keyPoints.map((p, i) => {
      const ok = r.keyPointsChecked.indexOf(i) >= 0;
      return h("li", { class: ok ? "ok" : "weak" },
        h("span", { class: "tag " + (ok ? "selesai" : "lemah"), text: ok ? "tercakup" : "lemah" }),
        h("span", { html: MD.inline(p) }));
    })));
    body.appendChild(h("h2", { text: "Teori (untuk memeriksa yang terlewat)" }));
    body.appendChild(theoryBlock(c));
    body.appendChild(h("div", { class: "actions sticky" },
      h("button", { class: "btn primary", type: "button", onclick: () => go(4) }, "Lanjut ke kuis")));
  }

  function step4(body, c, r, sid, go) {
    if (!r.quiz) r.quiz = { score: 0, total: c.quiz.length, answers: [] };
    const q = r.quiz;
    const L = Quiz.LETTERS;

    const finish = () => {
      q.score = Quiz.score(c.quiz, q.answers);
      q.done = true;
      // Soal salah menjadi kartu sementara, jatuh tempo besok.
      Quiz.wrongIndexes(c.quiz, q.answers).forEach((i) => {
        const t = Quiz.tempCard(c, i);
        if (!data.cards[t.id]) {
          data.cards[t.id] = SRS.newCard(today(), { temp: true, sid: sid, front: t.front, back: t.back });
        }
      });
      persist();
    };

    if (q.answers.length >= c.quiz.length) {
      if (!q.done) finish();
      body.appendChild(h("h2", { text: "Hasil kuis" }));
      body.appendChild(h("p", { class: "coverage" }, h("strong", { text: "Skor: " }), q.score + " dari " + q.total));
      const wrong = Quiz.wrongIndexes(c.quiz, q.answers);
      if (wrong.length) {
        body.appendChild(h("p", { text: "Soal yang salah masuk antrean ulasan besok." }));
        wrong.forEach((i) => body.appendChild(h("div", { class: "panel" },
          h("p", { html: MD.inline(c.quiz[i].q) }),
          h("p", {}, h("strong", { text: "Jawaban: " + L[c.quiz[i].answer] + ". " }), c.quiz[i].options[c.quiz[i].answer]),
          c.quiz[i].why ? h("p", { class: "muted", text: c.quiz[i].why }) : null)));
      }
      body.appendChild(h("div", { class: "actions sticky" },
        h("button", { class: "btn primary", type: "button", onclick: () => go(5) }, "Lanjut ke Terapkan")));
      return;
    }

    const i = q.answers.length;
    const item = c.quiz[i];
    body.appendChild(h("h2", { text: "Kuis" }));
    body.appendChild(h("p", { class: "muted", text: "Soal " + (i + 1) + " dari " + c.quiz.length + ". Tanpa batas waktu." }));
    const radios = item.options.map((o, k) => {
      const inp = h("input", { type: "radio", name: "opt", id: "o" + k, value: String(k) });
      return h("label", { class: "check radio", for: "o" + k }, inp, h("span", {}, h("strong", { text: L[k] + ". " }), o));
    });
    const check = h("button", { class: "btn primary", type: "button", disabled: true }, "Periksa jawaban");
    const fb = h("div", { "aria-live": "polite" });
    const fs = h("fieldset", {}, h("legend", { html: MD.inline(item.q) }), radios);
    fs.addEventListener("change", () => { check.disabled = false; });
    check.addEventListener("click", () => {
      const sel = radios.findIndex((l) => l.querySelector("input").checked);
      if (sel < 0) return;
      q.answers[i] = sel;
      persist();
      radios.forEach((l, k) => {
        l.querySelector("input").disabled = true;
        if (k === item.answer) l.classList.add("right");
        else if (k === sel) l.classList.add("wrong");
      });
      const right = sel === item.answer;
      fb.appendChild(h("div", { class: "feedback " + (right ? "right" : "wrong") },
        h("p", {}, h("strong", { text: right ? "✓ Benar. " : "✗ Kurang tepat. Jawaban yang benar: " + L[item.answer] + ". " }),
          item.why || "")));
      check.replaceWith(h("button", { class: "btn primary", type: "button", onclick: () => viewSession(sid) },
        i + 1 < c.quiz.length ? "Soal berikutnya" : "Lihat skor"));
    });
    body.appendChild(fs);
    body.appendChild(fb);
    body.appendChild(h("div", { class: "actions" }, check));
  }

  function step5(body, c, r, sid, go) {
    if (!Array.isArray(r.applyDrafts)) r.applyDrafts = [];
    body.appendChild(h("h2", { text: "Terapkan pada situasimu" }));
    body.appendChild(h("p", { class: "muted",
      text: "Jawab minimal satu pertanyaan dengan sedikitnya " + APPLY_MIN_WORDS + " kata. Jawabanmu masuk ke Jurnal." }));
    const areas = c.apply.map((p, i) => {
      const ta = h("textarea", { id: "ap" + i, rows: "5", "aria-describedby": "apc" + i });
      ta.value = r.applyDrafts[i] || "";
      const cnt = h("span", { id: "apc" + i, "aria-live": "polite" });
      return { p, ta, cnt };
    });
    const btn = h("button", { class: "btn primary", type: "button", disabled: true }, "Simpan jawaban dan selesaikan sesi");
    const update = () => {
      areas.forEach((a) => { a.cnt.textContent = words(a.ta.value) + " kata"; });
      btn.disabled = !areas.some((a) => words(a.ta.value) >= APPLY_MIN_WORDS);
    };
    areas.forEach((a, i) => a.ta.addEventListener("input", () => {
      r.applyDrafts[i] = a.ta.value;
      update();
      persistSoon();
    }));
    btn.addEventListener("click", () => {
      r.applyAnswers = areas.map((a) => a.ta.value.trim());
      areas.forEach((a, i) => {
        if (r.applyAnswers[i]) {
          Journal.upsert(data, { id: sid + "-apply-" + (i + 1), date: today(), sessionId: sid, kind: "terapkan", prompt: a.p, text: r.applyAnswers[i] });
        }
      });
      finishSession(c, r, sid);
      go(6);
    });
    areas.forEach((a, i) => body.appendChild(h("div", { class: "field" },
      h("label", { for: "ap" + i, class: "prompt", text: (i + 1) + ". " + a.p }), a.ta,
      h("p", { class: "counter" }, a.cnt))));
    body.appendChild(h("div", { class: "actions" }, btn));
    update();
  }

  // Selesaikan sesi: tandai selesai, masukkan semua kartu ke SRS (kotak 0, jatuh tempo besok). Idempoten.
  function finishSession(c, r, sid) {
    if (!r.completedAt) r.completedAt = today();
    r.status = "selesai";
    const weak = (r.weakPoints || []).length > 0;
    c.cards.forEach((card) => {
      if (!data.cards[card.id]) data.cards[card.id] = SRS.newCard(r.completedAt, { sid: sid, weak: weak });
    });
    persist();
  }

  function step6(body, c, r, sid) {
    const d = r.completedAt || today();
    body.appendChild(h("h2", { text: "Sesi selesai" }));
    const lines = [];
    if (r.keyPointsChecked) lines.push("Cakupan tulis ulang: " + r.keyPointsChecked.length + " dari " + c.keyPoints.length + " poin.");
    if (r.quiz) lines.push("Skor kuis: " + r.quiz.score + " dari " + r.quiz.total + ".");
    lines.push(c.cards.length + " kartu masuk antrean ulasan.");
    body.appendChild(h("ul", {}, lines.map((x) => h("li", { text: x }))));
    body.appendChild(h("section", { class: "panel" },
      h("h2", { text: "Jadwal ulang (usulan)" }),
      h("p", { class: "muted", text: "Ini usulan jadwal, bukan hasil uji yang terbukti. Setelah ulasan pertama, jadwal berikutnya mengikuti penilaianmu (Lupa, Ragu, Ingat)." }),
      h("ul", {}, [1, 3, 7].map((n) => h("li", { text: "Hari ke-" + n + ": " + SRS.addDays(d, n) + (n === 1 ? " (kartu pertama jatuh tempo)" : "") })))));
    body.appendChild(h("div", { class: "actions" },
      h("a", { class: "btn primary", href: "#/" }, "Kembali ke Beranda"),
      h("a", { class: "btn", href: "#/jurnal" }, "Lihat Jurnal")));
    body.appendChild(h("details", { class: "mine" },
      h("summary", { text: "Buka kembali teori sesi ini" }), theoryBlock(c)));
  }

  // ---------- Ulasan dan Simulator (placeholder jujur sampai milestone-nya) ----------
  // ---------- Ulasan (SRS) ----------
  function cardFace(id) {
    const rec = data.cards[id];
    if (rec.temp && rec.front) return { front: rec.front, back: rec.back, sid: rec.sid };
    const sid = rec.sid || id.slice(0, 3);
    const c = CONTENT[sid] && CONTENT[sid].cards.find((x) => x.id === id);
    return c ? { front: c.front, back: c.back, sid: sid } : null;
  }

  let rq = null; // antrean ulasan yang sedang berjalan
  function viewReview(fresh) {
    markNav("#/ulasan");
    const t = today();
    if (fresh !== false || !rq || rq.date !== t) {
      const q = SRS.buildQueue(data.cards, t);
      rq = { date: t, ids: q.ids, idx: 0, deferred: q.newDeferred, stats: { lupa: 0, ragu: 0, ingat: 0 } };
    }
    // lewati kartu tanpa konten (mis. hasil impor dari versi lain)
    while (rq.idx < rq.ids.length && !cardFace(rq.ids[rq.idx])) rq.idx++;

    const remaining = rq.ids.length - rq.idx;
    if (remaining <= 0) {
      const reviewed = rq.stats.lupa + rq.stats.ragu + rq.stats.ingat;
      const later = Object.keys(data.cards).map((id) => data.cards[id].due).filter((d) => d > t).sort();
      mount(h("h1", { text: "Ulasan" }),
        h("div", { class: "panel" },
          reviewed
            ? h("p", { text: "Selesai untuk hari ini. Dinilai: " + reviewed + " kartu (Ingat " + rq.stats.ingat + ", Ragu " + rq.stats.ragu + ", Lupa " + rq.stats.lupa + ")." })
            : h("p", { text: "Tidak ada kartu yang jatuh tempo hari ini." }),
          rq.deferred ? h("p", { class: "muted", text: rq.deferred + " kartu baru ditunda ke besok (batas " + SRS.NEW_PER_DAY + " kartu baru per hari)." }) : null,
          later.length ? h("p", { class: "muted", text: "Kartu berikutnya jatuh tempo: " + later[0] + "." }) : null,
          h("p", {}, h("a", { class: "btn primary", href: "#/" }, "Kembali ke Beranda"))));
      return;
    }

    const id = rq.ids[rq.idx];
    const face = cardFace(id);
    const rec = data.cards[id];
    const guess = h("textarea", { id: "guess", rows: "3", "aria-label": "Tebakan saya (opsional)", placeholder: "Tebakan saya (opsional): tulis dulu sebelum melihat jawaban" });
    const answerBox = h("div", { "aria-live": "polite" });
    const reveal = h("button", { class: "btn primary", type: "button", id: "reveal" }, "Tampilkan jawaban");

    const rate = (g) => {
      data.cards[id] = SRS.grade(rec, g, t, data.settings.intervals);
      rq.stats[g]++;
      rq.idx++;
      persist();
      viewReview(false);
    };

    reveal.addEventListener("click", () => {
      reveal.remove();
      guess.readOnly = true;
      answerBox.appendChild(h("div", { class: "panel answer" },
        h("p", { class: "muted", text: "Jawaban" }),
        h("p", { class: "prose", html: MD.inline(face.back) })));
      answerBox.appendChild(h("p", { class: "muted", text: "Seberapa baik kamu mengingatnya?" }));
      answerBox.appendChild(h("div", { class: "actions rate" },
        h("button", { class: "btn danger", type: "button", id: "g-lupa", onclick: () => rate("lupa") }, "Lupa"),
        h("button", { class: "btn", type: "button", id: "g-ragu", onclick: () => rate("ragu") }, "Ragu"),
        h("button", { class: "btn primary", type: "button", id: "g-ingat", onclick: () => rate("ingat") }, "Ingat")));
    });

    mount(h("h1", { text: "Ulasan" }),
      h("p", { class: "muted", id: "queue-left" }, "Sisa antrean: " + remaining + " kartu" +
        (rq.deferred ? " · " + rq.deferred + " kartu baru ditunda ke besok" : "")),
      h("section", { class: "panel card-front" },
        h("p", { class: "muted", text: "Sesi " + num(face.sid) + ": " + title(face.sid) + (rec.weak ? " · lemah" : "") + (rec.lapses ? " · lupa " + rec.lapses + "×" : "") }),
        h("p", { class: "prompt", html: MD.inline(face.front) }),
        guess),
      h("div", { class: "actions" }, reveal),
      answerBox);
    guess.focus();
  }
  // ---------- Simulator ----------
  const SIM_IDS = Array.from({ length: 12 }, (_, i) => "sim" + String(i + 1).padStart(2, "0"));
  function sessionsOfSim(simId) {
    return allSessions().filter((s) => CONTENT[s] && CONTENT[s].sims.indexOf(simId) >= 0);
  }
  function simButtons(c) {
    if (!c.sims || !c.sims.length) return null;
    return h("div", { class: "actions" }, c.sims.map((id) =>
      h("a", { class: "btn", href: "#/simulator/" + id }, "Coba simulator: " + SIMS[id].title)));
  }
  function viewSims() {
    markNav("#/simulator");
    mount(h("h1", { text: "Simulator" }),
      h("p", { class: "muted", text: "Dua belas simulator untuk mencoba konsep dengan angka ilustrasi. Tiap simulator juga bisa dibuka dari sesi terkait." }),
      h("ul", { class: "sim-gallery" }, SIM_IDS.map((id) => {
        const sim = SIMS[id];
        const ss = sessionsOfSim(id);
        return h("li", {},
          h("a", { class: "sim-card", href: "#/simulator/" + id },
            h("strong", { text: id.replace("sim", "SIM-") + " · " + sim.title }),
            h("span", { class: "muted small", text: ss.length ? "Sesi " + ss.map(num).join(", ") : "Tidak ditautkan ke sesi" })));
      })));
  }
  function viewSim(id) {
    markNav("#/simulator");
    const sim = SIMS[id];
    if (!sim) return viewSims();
    const box = h("div", { class: "sim-box" });
    const build = () => { box.innerHTML = ""; sim.render(box); };
    const ss = sessionsOfSim(id);
    mount(
      h("p", { class: "crumb" }, h("a", { href: "#/simulator", text: "← Simulator" }),
        ss.length ? " · Sesi " + ss.map((s) => num(s)).join(", ") : ""),
      h("h1", { text: id.replace("sim", "SIM-") + ": " + sim.title }),
      h("p", { class: "sim-meta" }, h("span", { class: "badge", text: "angka ilustrasi" }), " ",
        h("button", { class: "btn", type: "button", id: "sim-reset", onclick: build }, "Reset")),
      h("p", { class: "hint" }, h("strong", { text: "Apa yang harus diperhatikan: " }), sim.hint),
      box);
    build();
  }

  // ---------- Jurnal ----------
  function viewJournal() {
    markNav("#/jurnal");
    const sel = h("select", { id: "jf" }, h("option", { value: "", text: "Semua sesi" }),
      allSessions().filter((s) => data.journal.some((e) => e.sessionId === s))
        .map((s) => h("option", { value: s, text: "Sesi " + num(s) + ": " + title(s) })));
    const list = h("div", { class: "journal-list" });
    const draw = () => {
      list.innerHTML = "";
      const items = data.journal.filter((e) => !sel.value || e.sessionId === sel.value)
        .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
      if (!items.length) list.appendChild(h("p", { class: "muted", text: "Belum ada entri. Jawaban dari langkah Terapkan akan muncul di sini." }));
      items.forEach((e) => list.appendChild(h("article", { class: "panel" },
        h("p", { class: "muted", text: e.date + " · Sesi " + num(e.sessionId) + ": " + title(e.sessionId) + " · " + e.kind }),
        e.prompt ? h("p", { class: "prompt", text: e.prompt }) : null,
        h("p", { class: "mine-text", text: e.text }))));
    };
    sel.addEventListener("change", draw);
    mount(h("h1", { text: "Jurnal keputusan" }),
      h("div", { class: "toolbar" },
        h("label", { for: "jf", text: "Filter sesi" }), sel,
        h("button", { class: "btn", type: "button", onclick: () =>
          download("jurnal-keputusan-" + today() + ".md", Journal.toMarkdown(data, PLAN.titles, sel.value), "text/markdown") },
          "Ekspor Markdown")),
      list);
    draw();
  }

  // ---------- Pengaturan ----------
  function viewSettings() {
    markNav("#/pengaturan");
    const s = data.settings;
    const msg = h("p", { role: "status", "aria-live": "polite", class: "muted" });
    const say = (t) => { msg.textContent = t; };

    const theme = h("select", { id: "theme" },
      [["auto", "Ikuti sistem"], ["light", "Terang"], ["dark", "Gelap"]].map(([v, l]) => h("option", { value: v, text: l })));
    theme.value = s.theme;
    theme.addEventListener("change", () => { s.theme = theme.value; applyTheme(); persist(); say("Tema disimpan."); });

    const iv = h("input", { id: "iv", type: "text", value: s.intervals.join(", "), inputmode: "numeric" });
    iv.addEventListener("change", () => {
      const arr = iv.value.split(/[,\s]+/).filter(Boolean).map(Number);
      if (arr.length !== 5 || arr.some((x) => !(x >= 1) || !Number.isFinite(x))) {
        say("Interval harus lima angka positif, contoh: 1, 3, 7, 14, 30.");
        iv.value = s.intervals.join(", ");
        return;
      }
      s.intervals = arr.map(Math.round);
      iv.value = s.intervals.join(", ");
      persist();
      say("Interval disimpan. Berlaku untuk penilaian berikutnya.");
    });

    const mw = h("input", { id: "mw", type: "number", min: "0", max: "500", value: String(s.minWords) });
    mw.addEventListener("change", () => {
      const v = parseInt(mw.value, 10);
      if (!(v >= 0 && v <= 500)) { say("Isi angka 0 sampai 500."); mw.value = String(s.minWords); return; }
      s.minWords = v;
      persist();
      say("Minimal kata disimpan.");
    });

    // Impor
    const importBox = h("div", { "aria-live": "polite" });
    const file = h("input", { id: "imp", type: "file", accept: ".json,application/json" });
    file.addEventListener("change", () => {
      importBox.innerHTML = "";
      const f = file.files && file.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onerror = () => say("Berkas tidak bisa dibaca.");
      reader.onload = () => {
        let obj;
        try { obj = JSON.parse(String(reader.result)); } catch (e) { say("Berkas bukan JSON yang valid."); return; }
        const err = Store.validateImport(obj);
        if (err) { say("Impor ditolak: " + err); return; }
        importBox.appendChild(h("div", { class: "notice" },
          h("p", { text: "Ditemukan " + Object.keys(obj.sessions).length + " sesi, " + Object.keys(obj.cards).length +
            " kartu, " + obj.journal.length + " entri jurnal. Data yang ada sekarang akan ditimpa." }),
          h("div", { class: "actions" },
            h("button", { class: "btn primary", type: "button", id: "imp-ok", onclick: () => {
              Store.replaceAll(obj);
              applyTheme();
              persist();
              importBox.innerHTML = "";
              say("Data berhasil diimpor.");
              viewSettings();
            } }, "Timpa dengan data ini"),
            h("button", { class: "btn", type: "button", onclick: () => { importBox.innerHTML = ""; file.value = ""; } }, "Batal"))));
      };
      reader.readAsText(f);
    });

    // Reset dua langkah
    const resetBox = h("div", { "aria-live": "polite" });
    const resetBtn = h("button", { class: "btn danger", type: "button", id: "reset1", onclick: () => {
      resetBox.innerHTML = "";
      resetBox.appendChild(h("div", { class: "notice" },
        h("p", { text: "Ini menghapus semua sesi, kartu, jurnal, dan pengaturan di browser ini. Pertimbangkan Ekspor JSON dulu." }),
        h("div", { class: "actions" },
          h("button", { class: "btn danger", type: "button", id: "reset2", onclick: () => {
            Store.reset();
            applyTheme();
            say("Semua data dihapus.");
            viewSettings();
          } }, "Ya, hapus semua data"),
          h("button", { class: "btn", type: "button", onclick: () => { resetBox.innerHTML = ""; } }, "Batal"))));
    } }, "Reset data…");

    mount(h("h1", { text: "Pengaturan" }),
      h("section", { class: "panel" },
        h("div", { class: "field" }, h("label", { for: "theme", text: "Tema" }), theme),
        h("div", { class: "field" }, h("label", { for: "iv", text: "Interval ulasan (hari), lima angka dipisah koma" }), iv),
        h("div", { class: "field" }, h("label", { for: "mw", text: "Minimal kata untuk tulis ulang" }), mw),
        msg),
      h("section", { class: "panel" },
        h("h2", { text: "Cadangan" }),
        h("p", { class: "muted", text: "Data tersimpan di browser ini saja dan bisa hilang bila data browser dibersihkan. Ekspor secara berkala." }),
        h("div", { class: "actions" },
          h("button", { class: "btn primary", type: "button", id: "export", onclick: () =>
            download("belajar-cadangan-" + today() + ".json", Store.exportJSON(), "application/json") }, "Ekspor JSON")),
        h("div", { class: "field" }, h("label", { for: "imp", text: "Impor JSON" }), file),
        importBox),
      h("section", { class: "panel" }, h("h2", { text: "Reset" }), resetBtn, resetBox));
  }

  // ---------- Tentang ----------
  function viewAbout() {
    markNav("#/tentang");
    mount(h("h1", { text: "Tentang" }),
      h("div", { class: "prose panel" },
        h("p", { text: "Halaman ini alat latihan mengingat, bukan perpustakaan bacaan. Penjelasan tiap sesi dilakukan bersama Claude di chat; halaman ini dipakai untuk menulis ulang, menguji diri, mengulang terjadwal, dan menerapkan pada keputusan nyata." }),
        h("h2", { text: "Catatan jujur" }),
        h("ul", {},
          h("li", { text: "Jadwal ulang (hari ke-1, ke-3, ke-7, lalu 14 dan 30) adalah usulan, bukan hasil uji yang terbukti." }),
          h("li", { text: "Angka pada simulator adalah angka ilustrasi untuk mengajar, bukan data terukur." }),
          h("li", { text: "Ini materi pendidikan, bukan nasihat keuangan atau hukum." }),
          h("li", { text: "Ringkasan studi di sesi bersumber dari laporan dan kartu rujukan penyusun; studi aslinya belum dibaca langsung. Tautan di bawah hanya yang halamannya sudah dibuka dan cocok dengan rujukannya (judul, tahun, jurnal); angka di dalam ringkasan belum dicocokkan satu per satu." }),
          h("li", { text: "Bagian bertanda “contoh tambahan” berasal dari penyusun materi, bukan dari sumber." }),
          h("li", { text: "Beberapa bagian tidak bersumber utuh dan perlu dicocokkan dengan materi asli sebelum dianggap isi sumber: SESI 20 (empat tuas dan sepuluh kesalahan), SESI 22, dan SESI 23." }),
          h("li", { text: "Pemetaan nomor bab panduan game theory ke SESI 16 sampai 20 adalah rencana penyusun." }),
          h("li", { text: "Semua data tersimpan lokal di browser ini. Tidak ada yang dikirim ke server." })),
        h("h2", { text: "Rujukan studi" }),
        h("ul", {},
          [["Maguire dkk. (2000), PNAS", "https://pmc.ncbi.nlm.nih.gov/articles/PMC18253/", "PubMed Central PMC18253"],
           ["Roediger & Karpicke (2006), Psychological Science", "https://pubmed.ncbi.nlm.nih.gov/16507066/", "PubMed 16507066"],
           ["Cepeda dkk. (2006), Psychological Bulletin", "https://pubmed.ncbi.nlm.nih.gov/16719566/", "PubMed 16719566"],
           ["Cepeda dkk. (2008), Psychological Science", "https://pubmed.ncbi.nlm.nih.gov/19076480/", "PubMed 19076480"],
           ["Yoo dkk. (2007), Nature Neuroscience", "https://pubmed.ncbi.nlm.nih.gov/17293859/", "PubMed 17293859"]]
            .map((r) => h("li", {}, r[0] + ": ", h("a", { href: r[1], target: "_blank", rel: "noopener noreferrer", text: r[2] }))),
          h("li", { text: "Dunlosky dkk. (2013), Psychological Science in the Public Interest (tanpa tautan: alamat halamannya belum ada di materi)." }),
          h("li", { text: "Studi bias lain (Tversky & Kahneman 1974; Arkes & Blumer 1985; Wason 1960; Buehler dkk. 1994; Kruger & Dunning 1999; Festinger 1957; Baumeister dkk. 2001, dan seterusnya) disebut sesuai kartu @ML_Philosophy, tanpa tautan." }),
          h("li", { text: "Rujukan [1] sampai [9] panduan game theory belum diverifikasi, jadi belum ditampilkan." })),
        h("p", { class: "muted", text: "Versi 1.0." })));
  }

  // ---------- router ----------
  function route() {
    const hash = location.hash || "#/";
    const m = /^#\/sesi\/(s\d\d)$/.exec(hash);
    if (m) return viewSession(m[1]);
    const ms = /^#\/simulator\/(sim\d\d)$/.exec(hash);
    if (ms) return viewSim(ms[1]);
    switch (hash) {
      case "#/": return viewHome();
      case "#/ulasan": return viewReview(true);
      case "#/simulator": return viewSims();
      case "#/jurnal": return viewJournal();
      case "#/pengaturan": return viewSettings();
      case "#/tentang": return viewAbout();
      default: return viewHome();
    }
  }

  applyTheme();
  buildNav();
  window.addEventListener("hashchange", route);
  route();
  showStorageNotice(Store.hasFailed());
})();
