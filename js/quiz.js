// Pembantu kuis: skor dan kartu sementara untuk soal yang salah.
(function (root) {
  "use strict";

  var LETTERS = "ABCDEFGH";

  function score(quiz, answers) {
    var s = 0;
    quiz.forEach(function (q, i) { if (answers[i] === q.answer) s++; });
    return s;
  }

  function wrongIndexes(quiz, answers) {
    var w = [];
    quiz.forEach(function (q, i) { if (answers[i] !== q.answer) w.push(i); });
    return w;
  }

  function two(n) { return n < 10 ? "0" + n : "" + n; }

  // Kartu sementara dari soal salah. Depan = soal + opsi, belakang = jawaban + alasan.
  function tempCard(content, i) {
    var q = content.quiz[i];
    var front = q.q + "  " + q.options.map(function (o, k) { return LETTERS[k] + ". " + o; }).join("  ");
    var back = "Jawaban: " + LETTERS[q.answer] + ". " + q.options[q.answer] + (q.why ? " " + q.why : "");
    return { id: content.id + "-q" + two(i + 1), front: front, back: back };
  }

  root.Quiz = { LETTERS: LETTERS, score: score, wrongIndexes: wrongIndexes, tempCard: tempCard };
})(typeof globalThis !== "undefined" ? globalThis : this);
