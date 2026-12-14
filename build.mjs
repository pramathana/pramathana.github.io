// Menggabungkan index.html + css + semua skrip menjadi satu berkas mandiri: dist/index.html
// Pemakaian:  node build.mjs
// Hasilnya bisa dibuka langsung dari file:// atau dipublikasikan sebagai satu berkas.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const read = (p) => readFileSync(join(root, p), "utf8").replace(/\r\n/g, "\n");

let html = read("index.html");
const inlined = [];

// <link rel="stylesheet" href="x.css">  ->  <style>…</style>
html = html.replace(/<link\s+rel="stylesheet"\s+href="([^"]+)"\s*>/g, (_, href) => {
  inlined.push(href);
  return `<style>\n${read(href).replace(/<\/style/gi, "<\\/style")}\n</style>`;
});

// <script src="x.js"></script>  ->  <script>…</script>
html = html.replace(/<script\s+src="([^"]+)"\s*><\/script>/g, (_, src) => {
  inlined.push(src);
  // "</script" di dalam kode akan menutup tag lebih awal; netralkan.
  const code = read(src).replace(/<\/script/gi, "<\\/script");
  return `<script>\n${code}\n</script>`;
});

// Pemeriksaan: tidak boleh tersisa rujukan ke berkas lokal.
const leftovers = [...html.matchAll(/\b(?:src|href)="([^"#][^"]*)"/g)]
  .map((m) => m[1])
  .filter((u) => !/^(https?:|mailto:|data:|blob:)/.test(u) && !u.startsWith("#"));
if (leftovers.length) {
  console.error("Masih ada rujukan berkas lokal yang belum di-inline:", leftovers);
  process.exit(1);
}
if (/type="module"/.test(html)) {
  console.error('Ditemukan type="module"; berkas tidak akan jalan dari file://');
  process.exit(1);
}

mkdirSync(join(root, "dist"), { recursive: true });
writeFileSync(join(root, "dist", "index.html"), html, "utf8");
const kb = (Buffer.byteLength(html, "utf8") / 1024).toFixed(1);
console.log(`dist/index.html dibuat (${kb} KB, ${inlined.length} berkas di-inline).`);
