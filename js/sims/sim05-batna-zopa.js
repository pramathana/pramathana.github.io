(function () {
  "use strict";
  var K = SimKit, h = K.h, fmt = K.fmt, M = SimMath;

  SIMS.sim05 = {
    id: "sim05",
    title: "BATNA dan ZOPA",
    hint: "Zona kesepakatan hanya ada bila batas maksimal pembeli tidak lebih rendah dari batas minimal penjual.",
    render: function (box) {
      var st = { seller: 60, buyer: 85 };
      var MAX = 120;
      var bar = h("div", { class: "zbar", role: "img" });
      var msg = h("p", { class: "verdict", "aria-live": "polite" });
      var sl1, sl2;
      function upd() {
        var z = M.zopa(st.seller, st.buyer);
        bar.innerHTML = "";
        bar.appendChild(h("span", { class: "zmark seller", style: "left:" + (st.seller / MAX * 100) + "%", title: "Batas minimal penjual" }));
        bar.appendChild(h("span", { class: "zmark buyer", style: "left:" + (st.buyer / MAX * 100) + "%", title: "Batas maksimal pembeli" }));
        if (z.exists) bar.appendChild(h("span", { class: "zfill", style: "left:" + (z.lo / MAX * 100) + "%;width:" + (z.width / MAX * 100) + "%" }));
        bar.setAttribute("aria-label", z.exists ? "Zona kesepakatan " + z.lo + " sampai " + z.hi : "Tidak ada zona kesepakatan");
        msg.textContent = z.exists
          ? "Zona kesepakatan: " + fmt(z.lo, 0) + " sampai " + fmt(z.hi, 0) + " (lebar " + fmt(z.width, 0) + ")."
          : "Tidak ada zona kesepakatan: batas maksimal pembeli (" + fmt(st.buyer, 0) + ") lebih rendah dari batas minimal penjual (" + fmt(st.seller, 0) + ").";
      }
      function set(sv, bv) {
        st.seller = sv; st.buyer = bv;
        document.getElementById("zs").value = sv; document.getElementById("zb").value = bv;
        document.getElementById("zs").dispatchEvent(new Event("input")); document.getElementById("zb").dispatchEvent(new Event("input"));
      }
      sl1 = K.slider("zs", "Batas minimal penjual (reservation point)", 0, MAX, 1, st.seller, function (v) { st.seller = v; upd(); }, function (v) { return fmt(v, 0); });
      sl2 = K.slider("zb", "Batas maksimal pembeli", 0, MAX, 1, st.buyer, function (v) { st.buyer = v; upd(); }, function (v) { return fmt(v, 0); });
      box.appendChild(sl1); box.appendChild(sl2);
      box.appendChild(h("div", { class: "actions" },
        h("button", { class: "btn", type: "button", id: "pbawaan", onclick: function () { set(60, 85); } }, "Bawaan: 60 dan 85"),
        h("button", { class: "btn", type: "button", id: "pgaji", onclick: function () { set(70, 85); } }, "Preset gaji: 70 dan 85")));
      box.appendChild(bar);
      box.appendChild(h("p", { class: "muted small", text: "Skala 0 sampai 120, satuan bebas. Penanda merah = batas penjual, penanda hijau = batas pembeli, bidang terisi = zona kesepakatan." }));
      box.appendChild(msg);
      box.appendChild(h("div", { class: "notice", role: "note", text: "Tumpang tindih memungkinkan kesepakatan, tetapi tidak menjaminnya." }));
      upd();
    }
  };
})();
