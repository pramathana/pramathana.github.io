// Pembantu bersama simulator: pembuat DOM, SVG, format angka Indonesia.
(function (root) {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";

  function h(tag, props) {
    var el = document.createElement(tag);
    if (props) Object.keys(props).forEach(function (k) {
      var v = props[k];
      if (v === null || v === undefined || v === false) return;
      if (k === "class") el.className = v;
      else if (k === "text") el.textContent = v;
      else if (k === "html") el.innerHTML = v;
      else if (k.slice(0, 2) === "on" && typeof v === "function") el.addEventListener(k.slice(2), v);
      else if (v === true) el.setAttribute(k, "");
      else el.setAttribute(k, v);
    });
    for (var i = 2; i < arguments.length; i++) append(el, arguments[i]);
    return el;
  }
  function append(el, kid) {
    if (kid === null || kid === undefined || kid === false) return;
    if (Array.isArray(kid)) { kid.forEach(function (k) { append(el, k); }); return; }
    el.appendChild(typeof kid === "string" || typeof kid === "number" ? document.createTextNode(String(kid)) : kid);
  }
  function s(tag, props) {
    var el = document.createElementNS(NS, tag);
    if (props) Object.keys(props).forEach(function (k) {
      if (props[k] === null || props[k] === undefined) return;
      if (k === "text") el.textContent = props[k]; else el.setAttribute(k, props[k]);
    });
    for (var i = 2; i < arguments.length; i++) append(el, arguments[i]);
    return el;
  }
  // 2,5 bukan 2.5
  function fmt(x, dec) {
    if (x === null || x === undefined || !isFinite(x)) return "–";
    var d = dec === undefined ? 2 : dec;
    var t = (+x).toFixed(d);
    if (d > 0) t = t.replace(/0+$/, "").replace(/\.$/, "");
    return t.replace("-", "−").replace(".", ",");
  }
  function slider(id, label, min, max, step, value, onInput, fmtFn) {
    var out = h("output", { for: id });
    var inp = h("input", { type: "range", id: id, min: String(min), max: String(max), step: String(step), value: String(value) });
    var upd = function () { out.textContent = (fmtFn || fmt)(+inp.value); };
    inp.addEventListener("input", function () { upd(); onInput(+inp.value); });
    upd();
    return h("div", { class: "field slider" }, h("label", { for: id }, label + ": ", out), inp);
  }
  function numberInput(id, label, value, onInput, attrs) {
    var inp = h("input", Object.assign({ type: "number", id: id, value: String(value), step: "any" }, attrs || {}));
    inp.addEventListener("input", function () { var v = parseFloat(inp.value); if (isFinite(v)) onInput(v); });
    return h("div", { class: "field" }, h("label", { for: id, text: label }), inp);
  }

  root.SimKit = { h: h, s: s, fmt: fmt, slider: slider, numberInput: numberInput };
  root.SIMS = root.SIMS || {};
})(typeof globalThis !== "undefined" ? globalThis : this);
