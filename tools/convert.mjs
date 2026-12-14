// Konverter: source/master.md -> content/sNN.js
// Pemakaian:  node tools/convert.mjs <master.md> <outDir> <s01,s02|all> [--check]
// --check : hanya mengurai dan melaporkan, tidak menulis berkas.
// Konten sesi adalah sumber kebenaran; skrip ini tidak menulis ulang teks apa pun.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const [, , mdPath, outDir, which = "all", flag] = process.argv;
if (!mdPath || !outDir) {
  console.error("Pemakaian: node tools/convert.mjs <master.md> <outDir> <s01,s02|all> [--check]");
  process.exit(2);
}

const REQUIRED = [
  "Tujuan", "Teori", "Angka dan fakta kunci", "Poin kunci", "Pertanyaan tulis ulang",
  "Kuis", "Kartu", "Latihan terapan", "Simulator", "Batasan dan catatan"
];

const text = readFileSync(mdPath, "utf8").replace(/\r\n/g, "\n");
const lines = text.split("\n");

function fail(sid, msg) {
  throw new Error(`[${sid}] ${msg}`);
}

// ---- Pisahkan blok sesi -------------------------------------------------
const starts = [];
lines.forEach((l, i) => {
  const m = /^## SESI (\d\d): (.+)$/.exec(l);
  if (m) starts.push({ i, num: m[1], title: m[2].trim() });
});
if (!starts.length) throw new Error("Tidak ada blok '## SESI NN' ditemukan.");

const blocks = starts.map((s, k) => {
  let end = k + 1 < starts.length ? starts[k + 1].i : lines.length;
  // batas akhir: Lampiran (# LAMPIRAN) bila ada sebelum sesi berikutnya
  for (let j = s.i + 1; j < end; j++) if (/^# LAMPIRAN/.test(lines[j])) { end = j; break; }
  return { id: "s" + s.num, num: s.num, title: s.title, body: lines.slice(s.i + 1, end) };
});

// Peta simulator -> sesi diambil dari Bagian 8 ("**SIM-NN Judul** (SESI a, SESI b)"), bukan dari
// penyebutan "SIM-NN" di teks tiap sesi (penomoran di teks sesi berbeda dari Bagian 8; lihat laporan M3).
const simsBySession = {};
for (const l of lines) {
  const m = /^\*\*SIM-(\d\d) .*\*\*\s*\(([^)]*)\)\s*$/.exec(l);
  if (!m) continue;
  for (const n of m[2].match(/\d+/g) || []) {
    const sid = "s" + String(n).padStart(2, "0");
    (simsBySession[sid] = simsBySession[sid] || []).push("sim" + m[1]);
  }
}

const wanted = which === "all" ? blocks.map((b) => b.id) : which.split(",").map((x) => x.trim());

// ---- Pembantu -----------------------------------------------------------
function splitSub(sid, body) {
  const subs = {};
  let cur = null;
  const pre = [];
  for (const l of body) {
    const m = /^### (.+)$/.exec(l);
    if (m) { cur = m[1].trim(); subs[cur] = []; continue; }
    if (cur === null) pre.push(l); else subs[cur].push(l);
  }
  for (const r of REQUIRED) if (!(r in subs)) fail(sid, `Sub-judul hilang: "${r}"`);
  return { subs, pre };
}

const trimBlank = (arr) => {
  let a = 0, b = arr.length;
  while (a < b && arr[a].trim() === "") a++;
  while (b > a && arr[b - 1].trim() === "") b--;
  return arr.slice(a, b);
};
// buang pemisah '---' di akhir blok
const stripRule = (arr) => trimBlank(arr.filter((l, i, all) => !(l.trim() === "---" && all.slice(i + 1).every((x) => x.trim() === "" || x.trim() === "---"))));
const joinText = (arr) => trimBlank(arr).join("\n").trim();

function numberedList(sid, name, arr) {
  const out = [];
  for (const l of trimBlank(arr)) {
    if (l.trim() === "") continue;
    const m = /^\d+\.\s+(.*)$/.exec(l);
    if (!m) fail(sid, `Baris tidak dikenali di "${name}": ${l}`);
    out.push(m[1].trim());
  }
  if (!out.length) fail(sid, `"${name}" kosong`);
  return out;
}

function parseTheory(sid, arr) {
  const body = trimBlank(arr);
  const secs = [];
  let cur = { h: "", md: [] };
  for (const l of body) {
    const m = /^\*\*([^*]+)\*\*$/.exec(l.trim());
    if (m) {
      if (cur.h || cur.md.some((x) => x.trim())) secs.push(cur);
      cur = { h: m[1].trim(), md: [] };
    } else cur.md.push(l);
  }
  if (cur.h || cur.md.some((x) => x.trim())) secs.push(cur);
  const res = secs.map((s) => ({ h: s.h, md: joinText(s.md) }));
  if (!res.length) fail(sid, "Teori kosong");
  return res;
}

function parseFacts(sid, arr) {
  const body = trimBlank(arr);
  const facts = [];
  const note = [];
  for (const l of body) {
    const m = /^- (.*)$/.exec(l);
    if (m) facts.push(m[1].trim());
    else if (l.trim()) note.push(l.trim());
  }
  return { facts, factsNote: note.join(" ") };
}

function parseQuiz(sid, arr) {
  const body = trimBlank(arr);
  const quiz = [];
  let cur = null;
  for (const l of body) {
    if (!l.trim()) continue;
    let m;
    if ((m = /^\*\*K(\d+)\.\*\*\s+(.*)$/.exec(l))) {
      cur = { q: m[2].trim(), options: [], answer: -1, why: "" };
      quiz.push(cur);
    } else if (cur && (m = /^- \*\*Jawaban:\s*([A-Z])\.\*\*\s*(.*)$/.exec(l))) {
      cur.answer = m[1].charCodeAt(0) - 65;
      cur.why = m[2].trim();
    } else if (cur && (m = /^- ([A-Z])\.\s+(.*)$/.exec(l))) {
      if (m[1].charCodeAt(0) - 65 !== cur.options.length) fail(sid, `Urutan opsi salah di K${quiz.length}: ${l}`);
      cur.options.push(m[2].trim());
    } else fail(sid, `Baris kuis tidak dikenali: ${l}`);
  }
  quiz.forEach((q, i) => {
    if (!q.q) fail(sid, `K${i + 1} tanpa pertanyaan`);
    if (q.options.length < 2) fail(sid, `K${i + 1} opsi kurang dari 2`);
    if (q.answer < 0 || q.answer >= q.options.length) fail(sid, `K${i + 1} jawaban di luar opsi`);
  });
  if (!quiz.length) fail(sid, "Kuis kosong");
  return quiz;
}

function parseCards(sid, arr, num) {
  const cards = [];
  const seen = new Set();
  for (const l of trimBlank(arr)) {
    if (!l.trim()) continue;
    const m = /^- `(s\d\d-c\d\d)`\s*\|\s*(.+?)\s*::\s*(.+)$/.exec(l);
    if (!m) fail(sid, `Baris kartu tidak dikenali: ${l}`);
    if (!m[1].startsWith(`s${num}-c`)) fail(sid, `Id kartu ${m[1]} tidak cocok dengan sesi`);
    if (seen.has(m[1])) fail(sid, `Id kartu ganda: ${m[1]}`);
    seen.add(m[1]);
    cards.push({ id: m[1], front: m[2].trim(), back: m[3].trim() });
  }
  if (!cards.length) fail(sid, "Kartu kosong");
  return cards;
}

function convert(b) {
  const sid = b.id;
  const { subs, pre } = splitSub(sid, b.body);
  const metaLine = pre.find((l) => l.startsWith("**Tahap:**")) || "";
  const mm = /^\*\*Tahap:\*\*\s*(.*?)\s*\|\s*\*\*Sumber:\*\*\s*(.*)$/.exec(metaLine);
  if (!mm) fail(sid, "Baris Tahap/Sumber tidak ditemukan atau formatnya berbeda");
  const get = (k) => stripRule(subs[k]);

  const recall = joinText(get("Pertanyaan tulis ulang")).replace(/^"/, "").replace(/"$/, "");
  const simsText = joinText(get("Simulator"));
  const sims = simsBySession[sid] || [];
  const { facts, factsNote } = parseFacts(sid, get("Angka dan fakta kunci"));

  return {
    id: sid,
    num: Number(b.num),
    title: b.title,
    stage: mm[1].trim(),
    source: mm[2].trim(),
    goal: joinText(get("Tujuan")),
    theory: parseTheory(sid, get("Teori")),
    facts,
    factsNote,
    keyPoints: numberedList(sid, "Poin kunci", get("Poin kunci")),
    recallPrompt: recall,
    quiz: parseQuiz(sid, get("Kuis")),
    cards: parseCards(sid, get("Kartu"), b.num),
    apply: numberedList(sid, "Latihan terapan", get("Latihan terapan")),
    sims,
    simsNote: simsText,
    caveats: joinText(get("Batasan dan catatan"))
  };
}

// ---- Penyesuaian tampilan: buang instruksi untuk Claude Code -------------
// Sumber memuat kalimat yang ditujukan ke pembangun ("Claude Code: ..."). Itu bukan isi belajar dan tidak
// boleh tampil ke pengguna. Setiap penyesuaian di bawah hanya MENGHAPUS atau menetralkan rujukan itu;
// tidak ada fakta atau angka yang ditambah. Skrip gagal bila ada yang tidak cocok, dan menolak hasil
// yang masih memuat "Claude Code".
const EDITS = [
  { find: " Claude Code: jangan menambah angka.", to: "", min: 11 },
  { find: " Claude Code: bila kartu aslinya tidak ada di file ini, jangan menambah klaim di luar yang tertulis.", to: "", min: 1 },
  { find: "Kartu tidak merinci urutan lengkapnya; Claude Code tidak boleh menambahkannya sebagai fakta.", to: "Kartu tidak merinci urutan lengkapnya.", min: 1 },
  { find: "Claude Code atau pengguna sebaiknya mencocokkan", to: "pengguna sebaiknya mencocokkan", min: 1 },
  { find: "Claude Code: kasus \"launch worked case\"", to: "Kasus \"launch worked case\"", min: 1 },
  { find: "; Claude Code harus menandainya **[contoh tambahan]** di UI.", to: ", dan ditandai **[contoh tambahan]**.", min: 1 },
  { find: "**Peringatan untuk Claude Code:**", to: "**Peringatan:**", min: 1 },
  { find: " Tampilkan tanda itu di UI.", to: "", min: 1 },
  { find: "Claude Code harus membuka dan memverifikasi tautannya sebelum menampilkannya sebagai rujukan;", to: "Tautannya belum diverifikasi, jadi belum ditampilkan sebagai rujukan;", min: 1 },
  { find: " Claude Code: sebelum mengajarkan lebih dalam, minta pengguna menyertakan ulang halaman asli.", to: "", min: 1 }
];
const editCounts = EDITS.map(() => 0);
function applyEdits(v) {
  if (typeof v === "string") {
    let s = v;
    EDITS.forEach((e, i) => {
      if (s.includes(e.find)) { editCounts[i] += s.split(e.find).length - 1; s = s.split(e.find).join(e.to); }
    });
    return s;
  }
  if (Array.isArray(v)) return v.map(applyEdits);
  if (v && typeof v === "object") { const o = {}; for (const k of Object.keys(v)) o[k] = applyEdits(v[k]); return o; }
  return v;
}

// ---- Jalankan -----------------------------------------------------------
let ok = 0;
const problems = [];
if (flag !== "--check") mkdirSync(outDir, { recursive: true });
for (const id of wanted) {
  const b = blocks.find((x) => x.id === id);
  if (!b) { problems.push(`${id}: blok tidak ditemukan`); continue; }
  try {
    const c = applyEdits(convert(b));
    if (/Claude Code/.test(JSON.stringify(c))) throw new Error(`[${id}] masih memuat 'Claude Code' setelah penyesuaian`);
    const header = `// DIHASILKAN oleh tools/convert.mjs dari source/master.md. Jangan diedit tangan.\n`;
    const js = `${header}window.CONTENT = window.CONTENT || {};\nwindow.CONTENT[${JSON.stringify(id)}] = ${JSON.stringify(c, null, 2)};\n`;
    if (flag !== "--check") writeFileSync(join(outDir, id + ".js"), js, "utf8");
    console.log(`${id} OK  teori=${c.theory.length} poin=${c.keyPoints.length} kuis=${c.quiz.length} kartu=${c.cards.length} terapan=${c.apply.length} sims=${c.sims.join(",") || "-"}`);
    ok++;
  } catch (e) {
    problems.push(e.message);
  }
}
console.log(`\n${ok}/${wanted.length} sesi berhasil.`);
if (which === "all") {
  EDITS.forEach((e, i) => { if (editCounts[i] < e.min) problems.push(`penyesuaian #${i + 1} hanya cocok ${editCounts[i]}x (minimal ${e.min})`); });
  console.log("Penyesuaian diterapkan: " + editCounts.join(", "));
}
if (problems.length) {
  console.error("\nMASALAH:\n- " + problems.join("\n- "));
  process.exit(1);
}
