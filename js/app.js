/* =====================================================================
   Anshin website engine
   Reads the plain-text files in /content and builds the page.
   You should never need to edit this file to change wording, photos,
   offers or the order of sections. Edit the .txt files instead.

   Security notes:
   - All text from the .txt files is inserted as plain text (textContent),
     never as HTML, so a typo or pasted code cannot break or hijack the page.
   - The site stores nothing. The appointment form only opens WhatsApp
     with a pre-filled message; no patient data reaches any server.
   ===================================================================== */
(function () {
  "use strict";

  var FILES = ["site", "hero-hexagons", "services", "conditions", "devices", "journey", "reviews", "faq", "gallery"];

  /* ---------- Text-file readers ---------- */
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

  /* ---------- Tiny DOM helper (text only, never innerHTML for content) ---------- */
  function h(tag, attrs) {
    var el = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k === "class") el.className = v;
      else if (k === "text") el.textContent = v;
      else if (k.slice(0, 2) === "on") el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v);
    });
    for (var i = 2; i < arguments.length; i++) {
      var c = arguments[i];
      if (c == null || c === false) continue;
      if (Array.isArray(c)) c.forEach(function (x) { if (x) el.appendChild(typeof x === "string" ? document.createTextNode(x) : x); });
      else el.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    }
    return el;
  }
  // Icons are fixed SVG drawings that ship with the site (not from text files).
  function icon(name) {
    var wrap = document.createElement("span");
    wrap.className = "icon";
    wrap.innerHTML = ICONS[name] || ICONS.heart;
    return wrap.firstChild;
  }
  var S = 'xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
  var ICONS = {
    whatsapp: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>',
    phone: '<svg ' + S + '><path d="M5 3h3l2 5-2.5 1.5a11 11 0 0 0 7 7L16 14l5 2v3a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2"/></svg>',
    pin: '<svg ' + S + '><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    photo: '<svg ' + S + '><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="m21 16-5-5-8 8"/></svg>',
    spine: '<svg ' + S + '><rect x="8" y="2.5" width="8" height="4" rx="1.5"/><rect x="8" y="10" width="8" height="4" rx="1.5"/><rect x="8" y="17.5" width="8" height="4" rx="1.5"/><path d="M6 4.5h2M16 4.5h2M6 12h2M16 12h2M6 19.5h2M16 19.5h2M12 6.5V10M12 14v3.5"/></svg>',
    knee: '<svg ' + S + '><path d="M9 2v7a3 3 0 0 0 6 0V2"/><path d="M9.5 13.5 9 22M14.5 13.5 15 22"/><circle cx="12" cy="12" r="1.2"/></svg>',
    shoulder: '<svg ' + S + '><circle cx="12" cy="5" r="2.5"/><path d="M5 21v-7a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v7"/></svg>',
    hand: '<svg ' + S + '><path d="M7 11V5.5a1.5 1.5 0 0 1 3 0V10M10 9.5V4a1.5 1.5 0 0 1 3 0v6M13 10V5a1.5 1.5 0 0 1 3 0v6M16 11V8a1.5 1.5 0 0 1 3 0v6a8 8 0 0 1-8 8 6 6 0 0 1-5-3l-2.5-4.5a1.5 1.5 0 0 1 2.5-1.6L7 15"/></svg>',
    run: '<svg ' + S + '><circle cx="14" cy="4" r="2"/><path d="m9 21 3-6 3 2v5M6 12l3-4 4 1 2 3h3M12 15l-2-4"/></svg>',
    brain: '<svg ' + S + '><path d="M9 3a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3h0a3 3 0 0 0 3-3V6a3 3 0 0 0-3-3ZM15 3a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3h0a3 3 0 0 1-3-3"/></svg>',
    cup: '<svg ' + S + '><path d="M6.5 18v-5.5a5.5 5.5 0 0 1 11 0V18"/><path d="M12 7V3.5M10 3.5h4"/><path d="M3 18c3 1.6 6 1.6 9 0s6-1.6 9 0"/></svg>',
    needle: '<svg ' + S + '><path d="m3 21 7-7M14 4l6 6M10 8l6 6M8 10l2-2 6 6-2 2zM17 3l4 4"/></svg>',
    home: '<svg ' + S + '><path d="M3 11 12 4l9 7M5 10v10h14V10M10 20v-5h4v5"/></svg>',
    woman: '<svg ' + S + '><circle cx="12" cy="8" r="5"/><path d="M12 13v8M9 18h6"/></svg>',
    senior: '<svg ' + S + '><circle cx="11" cy="4" r="2"/><path d="M11 7v6l-3 8M11 13l3 8M8 9l3-1 3 3M17 11v10"/><path d="M17 11a2 2 0 0 1 2-2"/></svg>',
    posture: '<svg ' + S + '><rect x="12" y="4" width="9" height="7" rx="1"/><path d="M16.5 11v3M14 14h5M5 5a2 2 0 1 0 0 .1M5 8v7h5v6M5 15l-1 6"/></svg>',
    heart: '<svg ' + S + '><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg>',
    device: '<svg ' + S + '><rect x="4" y="3" width="16" height="12" rx="2"/><path d="M8 19h8M12 15v4M8 9h2l1-2 2 4 1-2h2"/></svg>',
    vertebra: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 58 46" fill="currentColor" aria-hidden="true"><path d="M16 6c0-3 2-5 5-5h16c3 0 5 2 5 5v4h9c3 0 5 2.5 4.5 5.5l-.5 2c-.4 1.6-2 2.5-3.6 2.2L42 18.5v8.5l9.4-1.2c1.6-.2 3.2.6 3.6 2.2l.5 2c.5 3-1.5 5.5-4.5 5.5h-9v4c0 3-2 5-5 5H21c-3 0-5-2-5-5v-4H7c-3 0-5-2.5-4.5-5.5l.5-2c.4-1.6 2-2.4 3.6-2.2L16 27v-8.5l-9.4 1.2C5 20 3.4 19.1 3 17.5l-.5-2C2 12.5 4 10 7 10h9Z"/></svg>'
  };

  /* ---------- Links ---------- */
  var C; // site.txt values
  function wa(msg) { return "https://wa.me/" + (C.whatsapp || "").replace(/\D/g, "") + "?text=" + encodeURIComponent(msg || C.whatsapp_message || ""); }
  function tel() { return "tel:" + (C.phone || "").replace(/[^\d+]/g, ""); }
  function directions() { return "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(C.map_search || fullAddress()); }
  function fullAddress() { return [C.address_line1, C.address_line2, C.locality, C.city + " " + (C.pincode || "")].filter(Boolean).join(", "); }
  function ext(href, label, cls) { return h("a", { href: href, class: cls, target: "_blank", rel: "noopener noreferrer" }, label); }
  function waBtn(label, msg, cls) { return h("a", { href: wa(msg), class: "btn btn-wa " + (cls || ""), target: "_blank", rel: "noopener noreferrer" }, icon("whatsapp"), label); }

  /* ---------- Images with friendly placeholder until a real photo is added ---------- */
  function img(src, alt, label) {
    var ph = function () { return h("div", { class: "ph", role: "img", "aria-label": alt || label || "" }, h("span", null, icon("photo"), "Photo: " + (label || alt || "add image"))); };
    if (!src) return ph();
    var i = h("img", { src: src, alt: alt || "", loading: "lazy", decoding: "async" });
    i.addEventListener("error", function () { if (i.parentNode) i.parentNode.replaceChild(ph(), i); });
    return i;
  }
  function list(str) { return (str || "").split(",").map(function (s) { return s.trim(); }).filter(Boolean); }
  function sectionHead(title, text) { return h("div", { class: "section-head" }, h("h2", { text: title }), text ? h("p", { text: text }) : null); }

  /* ---------- Sections ---------- */
  var SECTIONS = {
    hero: function (D) {
      var hexes = (D["hero-hexagons"] || []).filter(function (x) { return x.image; }).slice(0, 6);
      var visual = hexes.length
        ? h("div", { class: "honeycomb", role: "list", "aria-label": "Conditions we treat" }, hexes.map(function (x, i) {
            return h("a", { class: "hex hex-" + i, href: "#conditions", role: "listitem", style: "--i:" + i },
              img(x.image, x.label, x.label), x.label ? h("span", { class: "hex-label", text: x.label }) : null);
          }))
        : h("div", { class: "hero-photo" }, img(C.hero_image, C.hero_image_alt, "hero image – physio session"));
      return h("section", { class: "hero", id: "top", "aria-labelledby": "hero-title" },
        h("span", { class: "hex-deco", "aria-hidden": "true" }),
        h("div", { class: "wrap" },
          h("div", { class: "hero-copy" },
            C.marathi_logo ? h("img", { class: "hero-mr", src: C.marathi_logo, alt: "अंशीन", width: "130", height: "45" }) : null,
            h("h1", { id: "hero-title", text: C.hero_title }),
            h("p", { class: "hero-text", text: C.hero_text }),
            h("ul", { class: "hero-points" }, [C.hero_point1, C.hero_point2, C.hero_point3].filter(Boolean).map(function (p) { return h("li", { text: p }); })),
            h("div", { class: "hero-actions" },
              h("a", { class: "btn btn-primary", href: wa(), target: "_blank", rel: "noopener noreferrer" }, icon("whatsapp"), C.btn_book),
              h("a", { class: "btn btn-outline", href: tel() }, icon("phone"), C.btn_call + " " + C.phone_display)),
            h("div", { class: "hero-stats" }, [1, 2, 3].map(function (n) {
              return C["stat" + n + "_number"] ? h("div", null, h("b", { text: C["stat" + n + "_number"] }), h("span", { text: C["stat" + n + "_label"] })) : null;
            }))),
          h("div", { class: "hero-visual" },
            visual,
            h("div", { class: "hero-badge" },
              h("img", { src: "images/brand/logo-mark.svg", alt: "" }),
              h("div", null, h("b", { text: C.director }), h("small", { text: C.hero_badge_text || "" }))))),
        C.tagline ? h("div", { class: "tagline-band" }, h("p", { class: "wrap" }, h("span", { class: "tl-dot", "aria-hidden": "true" }), h("span", { class: "tl-text", text: C.tagline }))) : null);
    },

    conditions: function (D) {
      return h("section", { class: "section", id: "conditions" },
        h("div", { class: "wrap" },
          sectionHead(C.conditions_title, null),
          h("div", { class: "cond-grid" }, D.conditions.map(function (g) {
            return h("div", { class: "cond-group" },
              h("div", { class: "cond-head" }, g.image ? h("span", { class: "hex-mini" }, img(g.image, "", g.group)) : null, h("h3", { text: g.group })),
              h("ul", { class: "chips" }, list(g.items).map(function (i) { return h("li", { text: i }); })));
          })),
          h("div", { class: "cond-cta" }, h("p", { text: C.conditions_text }), waBtn(C.btn_whatsapp, null, "btn-small"))));
    },

    doctor: function () {
      return h("section", { class: "section", id: "doctor" },
        h("div", { class: "wrap doctor" },
          h("div", { class: "doctor-photo" }, img(C.doctor_image, C.doctor_name, "Dr. Mayuri A. Katke portrait")),
          h("div", null,
            h("h2", { text: C.doctor_title }),
            h("p", { class: "doctor-name", text: C.doctor_name }),
            h("p", { class: "doctor-role", text: C.doctor_role }),
            h("ul", { class: "creds" }, list(C.doctor_degrees).map(function (d) { return h("li", { text: d }); })),
            h("p", { text: C.doctor_text }),
            C.doctor_text2 ? h("p", { text: C.doctor_text2 }) : null,
            h("p", { class: "reg", text: C.doctor_registration }))));
    },

    services: function (D) {
      return h("section", { class: "section", id: "services" },
        h("div", { class: "wrap" },
          sectionHead(C.services_title, C.services_text),
          h("ul", { class: "svc-list", id: "svc-list" }, D.services.map(function (s, i) {
            return h("li", { class: "svc" + (i >= 6 ? " svc-more" : "") }, h("span", { class: "ic" }, icon(s.icon)),
              h("div", null, h("h3", { text: s.title }), h("p", { text: s.text })));
          })),
          D.services.length > 6 ? h("button", { class: "btn btn-outline btn-small svc-toggle", type: "button", "aria-expanded": "false", "aria-controls": "svc-list",
            onclick: function (e) {
              var list = document.getElementById("svc-list"), open = list.classList.toggle("show-all");
              e.currentTarget.setAttribute("aria-expanded", String(open));
              e.currentTarget.textContent = open ? "Show fewer services" : "Show all " + D.services.length + " services";
            } }, "Show all " + D.services.length + " services") : null));
    },

    devices: function (D) {
      return h("section", { class: "section", id: "devices" },
        h("div", { class: "wrap" },
          sectionHead(C.devices_title, C.devices_text),
          h("div", { class: "dev-grid" }, D.devices.map(function (d) {
            return h("article", { class: "dev" },
              d.image ? h("div", { class: "dev-img" }, img(d.image, d.title, d.title)) : h("span", { class: "dev-ic" }, icon("device")),
              h("h3", { text: d.title, style: d.image ? null : "margin-top:1rem" }), h("p", { text: d.text }));
          }))));
    },

    journey: function (D) {
      return h("section", { class: "section journey", id: "journey" },
        h("div", { class: "wrap" },
          sectionHead(C.journey_title, C.journey_text),
          h("ol", { class: "spine", style: "margin-top:3rem" }, D.journey.map(function (s, i) {
            return h("li", { class: "vert" },
              h("div", { class: "bone" }, icon("vertebra"), h("span", { class: "num", text: String(i + 1) })),
              h("div", null, h("h3", { text: s.title }), h("p", { text: s.text })));
          })),
          h("div", { class: "journey-cta" }, h("a", { class: "btn btn-primary", href: wa(), target: "_blank", rel: "noopener noreferrer" }, icon("whatsapp"), C.btn_book))));
    },

    reviews: function (D) {
      var stars = function (n) { n = Math.max(0, Math.min(5, parseInt(n, 10) || 5)); return "★★★★★".slice(0, n) + "☆☆☆☆☆".slice(0, 5 - n); };
      var links = [["Google", C.google_review_link || C.google_maps_link], ["Justdial", C.justdial_link], ["Practo", C.practo_link]].filter(function (l) { return l[1]; });
      return h("section", { class: "section", id: "reviews" },
        h("div", { class: "wrap" },
          h("div", { class: "rev-top" },
            h("div", null, sectionHead(C.reviews_title, C.reviews_text),
              h("div", { class: "rating" }, h("b", { text: C.reviews_rating }),
                h("div", null, h("span", { class: "stars", "aria-label": C.reviews_rating + " out of 5", text: "★★★★★" }), h("small", { text: C.reviews_count + " reviews on Google" })))),
            h("div", { class: "platforms" }, links.map(function (l) { return ext(l[1], l[0] === "Google" ? C.reviews_more : "See reviews on " + l[0], "btn btn-outline btn-small"); }))),
          h("div", { class: "rev-grid" }, D.reviews.map(function (r) {
            return h("figure", { class: "rev", style: "margin:0" },
              h("span", { class: "stars", "aria-label": (r.stars || 5) + " stars", text: stars(r.stars) }),
              h("blockquote", { text: r.text }),
              h("footer", null, h("b", { text: r.name }), h("span", { text: "on " + (r.source || "Google") })));
          }))));
    },

    gallery: function (D) {
      if (!D.gallery.length) return null;
      return h("section", { class: "section", id: "gallery" },
        h("div", { class: "wrap" },
          sectionHead(C.gallery_title, null),
          h("ul", { class: "gal" }, D.gallery.map(function (g) { return h("li", null, img(g.image, g.caption, g.caption)); }))));
    },

    internship: function () {
      return h("section", { class: "section", id: "internship" },
        h("div", { class: "wrap" },
          h("div", { class: "intern" },
            h("img", { src: "images/brand/logo-mark.svg", alt: "" }),
            h("div", null, h("h2", { text: C.internship_title }), h("p", { text: C.internship_text })),
            h("a", { class: "btn btn-primary", href: wa(C.internship_message), target: "_blank", rel: "noopener noreferrer" }, icon("whatsapp"), C.internship_button))));
    },

    faq: function (D) {
      return h("section", { class: "section", id: "faq" },
        h("div", { class: "wrap" },
          sectionHead(C.faq_title, null),
          h("div", { class: "faq" }, D.faq.map(function (f) { return h("details", null, h("summary", { text: f.q }), h("p", { text: f.a })); }))));
    },

    visit: function () {
      var form = h("form", { class: "form", "aria-labelledby": "form-title" });
      var name = h("input", { name: "name", autocomplete: "given-name", required: "required", maxlength: "60" });
      var prob = h("textarea", { name: "problem", required: "required", maxlength: "400" });
      var time = h("select", { name: "time" }, list(C.form_time_options).map(function (o) { return h("option", { text: o }); }));
      form.append(
        h("h3", { id: "form-title", text: C.form_title }),
        h("label", null, C.form_name, name),
        h("label", null, C.form_problem, prob),
        h("label", null, C.form_time, time),
        h("button", { class: "btn btn-wa", type: "submit" }, icon("whatsapp"), C.form_button),
        h("small", { text: C.form_privacy }));
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var msg = C.whatsapp_message + "\nName: " + name.value.trim() + "\nProblem: " + prob.value.trim() + "\nPreferred time: " + time.value;
        window.open(wa(msg), "_blank", "noopener");
        form.reset();
      });
      var mapSrc = "https://www.google.com/maps?q=" + encodeURIComponent(C.map_search || fullAddress()) + "&output=embed";
      return h("section", { class: "section", id: "visit" },
        h("div", { class: "wrap" },
          sectionHead(C.visit_title, C.visit_text),
          h("div", { class: "visit" },
            h("div", { class: "map" }, h("iframe", { src: mapSrc, title: "Map to " + C.clinic_name, loading: "lazy", referrerpolicy: "no-referrer-when-downgrade" })),
            h("div", { class: "info" },
              h("div", null, h("h3", { text: C.clinic_name }),
                h("address", null, C.address_line1, h("br"), C.address_line2, h("br"), C.locality + ", " + C.city + " " + C.pincode)),
              h("div", { class: "actions" },
                ext(directions(), C.btn_directions, "btn btn-primary"),
                h("a", { class: "btn btn-outline", href: tel(), style: "border-color:var(--line);color:var(--indigo)" }, icon("phone"), C.phone_display)),
              h("div", null, h("h3", { text: "Timings" }),
                h("dl", { class: "hours" }, h("dt", { text: C.hours_days }), h("dd", null, C.hours_morning, h("br"), C.hours_evening),
                  C.hours_note ? h("dt", { text: "Sunday" }) : null, C.hours_note ? h("dd", null, /closed/i.test(C.hours_note) ? h("span", { class: "closed-tag", text: "Closed" }) : C.hours_note.replace(/^Sunday\s*/i, "")) : null)),
              h("div", null, h("h3", { text: C.areas_title }), h("p", { class: "areas", text: list(C.areas).join(", ") })),
              form))));
    }
  };

  /* ---------- Page chrome ---------- */
  function header() {
    var nav = h("nav", { class: "nav", id: "nav", "aria-label": "Main" },
      [["#conditions", C.nav_conditions], ["#doctor", C.nav_doctor], ["#services", C.nav_services], ["#reviews", C.nav_reviews], ["#visit", C.nav_visit]]
        .map(function (n) { return h("a", { href: n[0], text: n[1], onclick: function () { nav.classList.remove("open"); } }); }));
    var menu = h("button", { class: "menu-btn", "aria-expanded": "false", "aria-controls": "nav", onclick: function () {
      var o = nav.classList.toggle("open"); menu.setAttribute("aria-expanded", String(o)); } }, "Menu");
    return [
      h("a", { class: "skip", href: "#main" }, "Skip to content"),
      h("div", { class: "topbar" }, h("div", { class: "wrap" },
        h("span", { class: "tb-long", text: C.topbar_text }), h("span", { class: "tb-short", text: C.topbar_text_mobile || C.topbar_text }),
        h("span", { class: "tb-loc" }, ext(directions(), C.locality + ", " + C.city)))),
      h("header", { class: "site-header" }, h("div", { class: "wrap" },
        h("a", { class: "brand", href: "#top", "aria-label": C.clinic_name + " home" }, h("img", { src: "images/brand/logo.svg", alt: C.clinic_name, width: "160", height: "52" })),
        nav, menu,
        h("div", { class: "header-cta" },
          h("a", { class: "btn btn-small btn-outline btn-call", href: tel() }, icon("phone"), C.btn_call),
          waBtn(C.btn_whatsapp, null, "btn-small"))))
    ];
  }
  function footer() {
    var social = [["Instagram", C.instagram], ["Facebook", C.facebook], ["Google", C.google_maps_link], ["Practo", C.practo_link], ["Justdial", C.justdial_link]].filter(function (s) { return s[1]; });
    return h("footer", { class: "site-footer" }, h("div", { class: "wrap" },
      h("div", null, h("img", { class: "foot-logo", src: (C._theme === "clinical" ? "images/brand/logo.svg" : "images/brand/logo-white.svg"), alt: C.clinic_name }), h("p", { text: C.footer_text })),
      h("div", null, h("h3", { text: C.nav_visit }), h("p", null, C.address_line1, h("br"), C.address_line2, h("br"), C.locality + ", " + C.city + " " + C.pincode),
        h("p", { style: "margin-top:.6rem" }, h("a", { href: tel(), text: C.phone_display }))),
      h("div", null, h("h3", { text: "Find us online" }), h("ul", null, social.map(function (s) { return h("li", null, ext(s[1], s[0])); }))),
      h("p", { class: "copy", text: "© " + new Date().getFullYear() + " " + C.footer_copyright })));
  }
  function floating() {
    return [
      h("a", { class: "wa-float", href: wa(), target: "_blank", rel: "noopener noreferrer", "aria-label": C.btn_whatsapp }, icon("whatsapp")),
      h("nav", { class: "mobile-bar", "aria-label": "Quick actions" },
        h("a", { href: tel() }, icon("phone"), C.btn_call),
        h("a", { class: "wa", href: wa(), target: "_blank", rel: "noopener noreferrer" }, icon("whatsapp"), "WhatsApp"),
        h("a", { href: directions(), target: "_blank", rel: "noopener noreferrer" }, icon("pin"), "Directions"))
    ];
  }
  function themePicker() {
    var themes = [["glassdoor", "Glass door blue", ["#0072BC", "#2B2C83", "#90D4F3"]], ["indigo", "Indigo", ["#2B2C83", "#F39100", "#FFFFFF"]], ["clinical", "Clinical white", ["#F3F3FA", "#2B2C83", "#F39100"]], ["saffron", "Saffron", ["#F39100", "#2B2C83", "#FFFCF7"]]];
    var box = h("details", { class: "theme-picker", open: "open" }, h("summary", null, h("span", { class: "swatch" }, h("i", { style: "background:#2B2C83" }), h("i", { style: "background:#F39100" })), "Colour theme"));
    themes.forEach(function (t) {
      var b = h("button", { type: "button", "aria-pressed": String(document.documentElement.dataset.theme === t[0]), onclick: function () {
        setTheme(t[0]); box.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      } }, h("span", { class: "swatch" }, t[2].map(function (c) { return h("i", { style: "background:" + c }); })), t[1]);
      box.appendChild(b);
    });
    return box;
  }
  function setTheme(t) {
    document.documentElement.dataset.theme = t; C._theme = t;
    var f = document.querySelector(".site-footer .foot-logo");
    if (f) f.src = t === "clinical" ? "images/brand/logo.svg" : "images/brand/logo-white.svg";
  }

  /* ---------- Search-engine data (Google reads this) ---------- */
  function seo(D) {
    document.title = C.clinic_name + " | Physiotherapy Clinic in " + C.locality + ", " + C.city;
    var ld = {
      "@context": "https://schema.org",
      "@type": ["MedicalClinic", "Physiotherapy"],
      name: C.clinic_name, slogan: C.tagline, telephone: C.phone,
      image: location.origin + location.pathname.replace(/[^/]*$/, "") + "images/brand/logo-1200.png",
      url: location.origin + location.pathname,
      address: { "@type": "PostalAddress", streetAddress: C.address_line1 + ", " + C.address_line2, addressLocality: C.locality + ", " + C.city, postalCode: C.pincode, addressRegion: C.state, addressCountry: "IN" },
      hasMap: C.google_maps_link,
      areaServed: list(C.areas),
      medicalSpecialty: "Physiotherapy",
      founder: { "@type": "Person", name: C.director, jobTitle: "Physiotherapist", description: C.doctor_degrees },
      openingHoursSpecification: [
        { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "08:00", closes: "13:00" },
        { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "17:00", closes: "20:00" }
      ],
      availableService: D.services.map(function (s) { return { "@type": "MedicalTherapy", name: s.title }; }),
      sameAs: [C.instagram, C.facebook, C.practo_link, C.justdial_link].filter(Boolean)
    };
    var faq = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: D.faq.map(function (f) { return { "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } }; }) };
    [ld, faq].forEach(function (o) { var s = document.createElement("script"); s.type = "application/ld+json"; s.textContent = JSON.stringify(o); document.head.appendChild(s); });
  }

  /* ---------- Loading screen with the plus-sign logo ---------- */
  function hideSplash() {
    var s = document.getElementById("splash");
    if (!s) return;
    var wait = Math.max(0, 700 - (window.performance ? performance.now() : 700));
    setTimeout(function () { s.classList.add("done"); }, wait);
    setTimeout(function () { if (s.parentNode) s.parentNode.removeChild(s); }, wait + 600);
  }

  /* ---------- Boot ---------- */
  function load(name) {
    return fetch("content/" + name + ".txt", { cache: "no-cache" }).then(function (r) {
      if (!r.ok) throw new Error(name + ".txt not found");
      return r.text();
    });
  }
  Promise.all(FILES.map(load)).then(function (texts) {
    var D = {};
    FILES.forEach(function (f, i) { D[f] = f === "site" ? parseKV(clean(texts[i])) : parseBlocks(texts[i]); });
    C = D.site;
    var params = new URLSearchParams(location.search);
    var theme = params.get("theme") || C.theme || "glassdoor";
    setTheme(theme);

    var root = document.getElementById("app");
    root.textContent = "";
    header().forEach(function (n) { root.appendChild(n); });
    var main = h("main", { id: "main" });
    list(C.sections).forEach(function (name) {
      var fn = SECTIONS[name];
      var node = fn ? fn(D) : null;
      if (node) main.appendChild(node);
    });
    // white and pale backgrounds alternate automatically, whatever the order
    var k = 0;
    Array.prototype.forEach.call(main.children, function (sec) {
      if (sec.classList.contains("hero")) return;
      if (k % 2 === 0) sec.classList.add("band");
      k++;
    });
    root.appendChild(main);
    root.appendChild(footer());
    floating().forEach(function (n) { root.appendChild(n); });
    if (/^yes$/i.test(C.show_theme_picker || "")) { var tp = themePicker(); tp.removeAttribute("open"); root.appendChild(tp); }
    seo(D);
    hideSplash();
    if (location.hash) { var t = document.querySelector(location.hash); if (t) t.scrollIntoView(); }
  }).catch(function (err) {
    hideSplash();
    var box = document.getElementById("app");
    box.textContent = "";
    box.appendChild(h("div", { class: "load-error" },
      h("h2", { text: "The website text could not be loaded" }),
      h("p", { text: "Reason: " + err.message + ". If you opened index.html by double-clicking it, the browser blocks reading the text files. Open it through the web host (GitHub Pages) or run a local server instead — see HOW-TO-EDIT.md." })));
  });
})();
