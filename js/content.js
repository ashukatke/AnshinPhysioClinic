/* =====================================================================
   content.js — reads the plain-text files in /content.

   File formats
   - site.txt: one "key: value" per line.
   - all other files: blocks of "key: value" lines, separated by "---".
   - Lines starting with # are notes and are ignored.

   Text helpers
   - A.T(key, vars)  text from site.txt, with {placeholders} filled in.
                     A missing line never shows "undefined": a default is
                     used and the browser console lists what is missing.
   - A.fill(str)     fills {placeholders} in any text (e.g. FAQ answers).
   - A.isTodo / A.plain   values starting with "TODO:" are placeholders.
   ===================================================================== */
(function (A) {
  "use strict";

  A.FILES = ["site", "hero-hexagons", "services", "conditions", "devices", "fees", "journey", "reviews", "faq", "gallery"];

  /* English fallbacks, used only if a line is missing from site.txt. */
  var DEFAULTS = {
    label_skip: "Skip to content", label_menu: "Menu", label_main_menu: "Main menu",
    label_quick_actions: "Quick actions", label_quick_whatsapp: "WhatsApp", label_quick_directions: "Directions",
    label_honeycomb: "Conditions we treat", label_timings: "Timings", label_closed: "Closed",
    label_find_online: "Find us online", label_follow: "Follow us", label_show_all_services: "Show all {n} services",
    label_show_fewer_services: "Show fewer services", label_reviews_count: "{count} reviews on Google",
    label_rating: "{rating} out of 5", label_stars: "{n} out of 5 stars", label_review_source: "on {source}",
    label_see_reviews_on: "See reviews on {platform}", label_map: "Map to {clinic_name}",
    label_photo_todo: "TODO: add photo", label_theme_picker: "Colour theme",
    label_todo_counter: "TODO items on this page", label_form_name: "Name", label_form_problem: "Problem",
    label_form_time: "Preferred time", nav_devices: "Equipment", nav_fees: "Charges", nav_internship: "Internships"
  };

  /* ---------- Parsing ---------- */
  function clean(text) {
    return text.replace(/\r/g, "").split("\n").filter(function (l) { return !/^\s*#/.test(l); });
  }
  function parseKV(lines) {
    var o = {};
    lines.forEach(function (l) {
      var i = l.indexOf(":");
      if (i > 0) o[l.slice(0, i).trim()] = l.slice(i + 1).trim();
    });
    return o;
  }
  function parseBlocks(text) {
    return clean(text).join("\n").split(/\n\s*---\s*\n?/)
      .map(function (b) { return parseKV(b.split("\n")); })
      .filter(function (o) { return Object.keys(o).some(function (k) { return o[k]; }); });
  }
  A.list = function (str) { return (str || "").split(",").map(function (s) { return s.trim(); }).filter(Boolean); };
  A.slug = function (str) { return String(str || "").toLowerCase().replace(/&/g, " ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); };

  /* ---------- Prices: "600" -> "₹600", "400-600" -> "₹400 – ₹600" ---------- */
  A.priceParts = function (price) {
    return String(price || "").split("-").map(function (p) { return parseInt(p.replace(/[^\d]/g, ""), 10); })
      .filter(function (n) { return !isNaN(n); });
  };
  A.rupees = function (price) {
    var fmt = function (n) { return "₹" + n.toLocaleString("en-IN"); };
    var p = A.priceParts(price);
    if (!p.length) return A.plain(price);
    return p.length > 1 && p[1] !== p[0] ? fmt(p[0]) + " – " + fmt(p[1]) : fmt(p[0]);
  };

  /* ---------- Devanagari digits for Marathi and Hindi: "₹1,500" -> "₹१,५००" ---------- */
  var DEV = "०१२३४५६७८९";
  A.digits = function (str, lang) {
    str = String(str == null ? "" : str);
    return lang === "mr" || lang === "hi" ? str.replace(/[0-9]/g, function (d) { return DEV[+d]; }) : str;
  };

  /* ---------- TODO placeholders ---------- */
  var TODO_RE = /^\s*TODO:\s*/i;
  A.isTodo = function (v) { return TODO_RE.test(String(v || "")); };
  A.plain = function (v) { return String(v == null ? "" : v).replace(TODO_RE, ""); };

  /* ---------- Opening hours: "08:00-13:00, 17:00-20:00" ---------- */
  function to12(t, short) {
    var p = t.split(":"), h = parseInt(p[0], 10), m = p[1];
    var h12 = h % 12 || 12;
    var ampm = h >= 12 ? "PM" : "AM";
    // short (phones): "8 AM", or "8:30 AM" when the time is not on the hour
    return h12 + (short && m === "00" ? "" : ":" + m) + " " + ampm;
  }
  A.slots = function () {
    return A.list(A.C.open_hours).map(function (s) { return s.split("-").map(function (x) { return x.trim(); }); })
      .filter(function (s) { return s.length === 2 && /^\d{1,2}:\d{2}$/.test(s[0]) && /^\d{1,2}:\d{2}$/.test(s[1]); });
  };
  A.slotText = function (s) { return to12(s[0]) + " – " + to12(s[1]); };
  A.fullAddress = function () {
    var C = A.C;
    return [C.address_line1, C.address_line2, C.locality, (C.city || "") + " " + (C.pincode || "")].filter(Boolean).join(", ");
  };
  function computed() {
    var sl = A.slots();
    return {
      hours: sl.map(A.slotText).join(" and "),
      hours_short: sl.map(function (s) { return to12(s[0], 1) + "–" + to12(s[1], 1); }).join(" & "),
      days: A.C.open_days_label || "",
      address: A.fullAddress(),
      phone: A.C.phone_display || ""
    };
  }

  /* ---------- Text with {placeholders} ---------- */
  var missing = [];
  A.fill = function (str, vars) {
    var todo = A.isTodo(str);
    var out = A.plain(str).replace(/\{([a-z0-9_]+)\}/gi, function (m, k) {
      var v = vars && vars[k] != null ? vars[k] : (A._computed[k] != null ? A._computed[k] : A.C[k]);
      if (v == null) return m;
      if (A.isTodo(v)) todo = true;
      return A.plain(v);
    });
    return (todo ? "TODO: " : "") + out;
  };
  A.T = function (key, vars) {
    var v = A.C[key];
    if (v == null) {
      v = DEFAULTS[key];
      if (v == null) { if (missing.indexOf(key) < 0) missing.push(key); v = ""; }
    }
    return A.fill(v, vars);
  };
  A.reportMissing = function () {
    if (missing.length && window.console) console.warn("Anshin: these lines are missing from content/site.txt: " + missing.join(", "));
  };

  /* ---------- Loading ---------- */
  function load(name) {
    return fetch("content/" + name + ".txt", { cache: "no-cache" }).then(function (r) {
      if (!r.ok) throw new Error(name + ".txt not found");
      return r.text();
    });
  }
  A.loadContent = function () {
    return Promise.all(A.FILES.map(load)).then(function (texts) {
      var D = {};
      A.FILES.forEach(function (f, i) { D[f] = f === "site" ? parseKV(clean(texts[i])) : parseBlocks(texts[i]); });
      A.D = D;
      A.C = D.site;
      A._computed = {};
      A._computed = computed();
      return D;
    });
  };
})(window.Anshin = window.Anshin || {});
