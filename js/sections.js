/* =====================================================================
   sections.js — one function per page section.
   The order on the page comes from the "sections:" line in site.txt.
   Each function receives D (all text files) and returns a <section>.
   ===================================================================== */
(function (A) {
  "use strict";
  var h = A.h, T = A.T, icon = A.icon;

  function bookButton() {
    return h("a", { class: "btn btn-primary", href: A.wa(), target: "_blank", rel: "noopener noreferrer" }, icon("whatsapp"), T("btn_book"));
  }

  A.SECTIONS = {

    /* ---------- First screen: honeycomb, heading, buttons, tagline band ---------- */
    hero: function (D) {
      var C = A.C;
      var hexes = (D["hero-hexagons"] || []).filter(function (x) { return x.image; }).slice(0, 6);
      var visual = hexes.length
        ? h("ul", { class: "honeycomb", "aria-label": T("label_honeycomb") }, hexes.map(function (x, i) {
            var target = x.goes_to ? "#cond-" + A.slug(x.goes_to) : "#conditions";
            return h("li", { class: "hex-cell hex-" + i },
              h("a", { class: "hex", href: target },
                A.img(x.image, "", x.label, { eager: true, priority: i === 0 }), // the label below already names it
                x.label ? h("span", { class: "hex-label", text: x.label }) : null));
          }))
        : h("div", { class: "hero-photo" }, A.img(C.hero_image, C.hero_image_alt, C.hero_image_alt, { eager: true, priority: true }));

      return h("section", { class: "hero", id: "top", "aria-labelledby": "hero-title" },
        h("div", { class: "wrap" },
          h("div", { class: "hero-copy" },
            C.marathi_logo ? h("img", { class: "hero-mr", src: C.marathi_logo, alt: "अंशीन", width: "130", height: "45" }) : null,
            h("h1", { id: "hero-title", text: T("hero_title") }),
            h("p", { class: "hero-text", text: T("hero_text") }),
            h("ul", { class: "hero-points" }, ["hero_point1", "hero_point2", "hero_point3"].filter(function (k) { return C[k]; })
              .map(function (k) { return h("li", { text: T(k) }); })),
            h("div", { class: "hero-actions" },
              bookButton(),
              h("a", { class: "btn btn-outline", href: A.tel() }, icon("phone"), T("btn_call") + " " + T("phone_display"))),
            h("div", { class: "hero-stats" }, [1, 2, 3].map(function (n) {
              if (!C["stat" + n + "_number"]) return null;
              // optional stars beside the figure: stat2_stars: 5 in site.txt
              var s = Math.max(0, Math.min(5, parseInt(C["stat" + n + "_stars"], 10) || 0));
              return h("div", null,
                h("div", { class: "stat-top" }, h("b", { text: T("stat" + n + "_number") }),
                  s ? h("span", { class: "stars", "aria-hidden": "true", text: "⭐".repeat(s) }) : null),
                h("span", { text: T("stat" + n + "_label") }));
            }))),
          h("div", { class: "hero-visual" },
            C.hero_wordmark ? h("img", { class: "hero-wordmark", src: C.hero_wordmark, alt: "Anshin", width: "1508", height: "569" }) : null,
            visual,
            h("div", { class: "hero-badge" },
              h("img", { src: "images/brand/logo-mark.svg", alt: "", width: "42", height: "43" }),
              h("div", null, h("b", { text: T("director") }), h("small", { text: T("hero_badge_text") }))))),
        C.tagline ? h("div", { class: "tagline-band" },
          h("p", { class: "wrap" }, h("span", { class: "tl-dot", "aria-hidden": "true" }), h("span", { class: "tl-text", text: T("tagline") }))) : null);
    },

    /* ---------- Your recovery, step by step ---------- */
    journey: function (D) {
      return h("section", { class: "section journey", id: "journey" },
        h("div", { class: "wrap" },
          A.sectionHead(T("journey_title"), T("journey_text")),
          h("ol", { class: "spine" }, D.journey.map(function (s, i) {
            return h("li", { class: "vert" },
              h("div", { class: "bone" }, icon("vertebra"), h("span", { class: "num", text: String(i + 1) })),
              h("div", null, h("h3", { text: A.fill(s.title) }), h("p", { text: A.fill(s.text) })));
          })),
          h("div", { class: "journey-cta" }, bookButton())));
    },

    /* ---------- What we treat ---------- */
    conditions: function (D) {
      return h("section", { class: "section", id: "conditions" },
        h("div", { class: "wrap" },
          A.sectionHead(T("conditions_title"), null),
          h("div", { class: "cond-grid" }, D.conditions.map(function (g) {
            return h("div", { class: "cond-group", id: "cond-" + A.slug(g.group), tabindex: "-1" },
              h("div", { class: "cond-head" },
                g.image ? h("span", { class: "hex-mini" }, A.img(g.image, "", g.group)) : null,
                h("h3", { text: g.group })),
              h("ul", { class: "chips" }, A.list(g.items).map(function (i) { return h("li", { text: i }); })));
          })),
          h("div", { class: "cond-cta" }, h("p", { text: T("conditions_text") }), A.waBtn(T("btn_whatsapp"), null, "btn-small"))));
    },

    /* ---------- Meet your physiotherapist ---------- */
    doctor: function () {
      var C = A.C;
      return h("section", { class: "section", id: "doctor" },
        h("div", { class: "wrap doctor" },
          h("div", { class: "doctor-photo" }, A.img(C.doctor_image, C.doctor_name, C.doctor_name + " portrait")),
          h("div", null,
            h("h2", { text: T("doctor_title") }),
            h("p", { class: "doctor-name", text: T("doctor_name") }),
            h("p", { class: "doctor-role", text: T("doctor_role") }),
            h("ul", { class: "creds" }, A.list(C.doctor_degrees).map(function (d) { return h("li", { text: d }); })),
            ["doctor_text", "doctor_text2", "doctor_text3", "doctor_text4", "doctor_text5", "doctor_text6"]
              .filter(function (k) { return C[k]; }).map(function (k) { return h("p", { text: T(k) }); }),
            C.doctor_vision ? h("figure", { class: "vision" },
              h("figcaption", { text: T("doctor_vision_label") }),
              h("blockquote", { text: T("doctor_vision") })) : null,
            h("p", { class: "reg", text: T("doctor_registration") }))));
    },

    /* ---------- Services (phones show 6, then a "Show all" button) ---------- */
    services: function (D) {
      var n = D.services.length, SHOW = 6;
      var toggle = n > SHOW ? h("button", {
        class: "btn btn-outline btn-small svc-toggle", type: "button", "aria-expanded": "false", "aria-controls": "svc-list",
        text: T("label_show_all_services", { n: n }),
        onclick: function (e) {
          var open = document.getElementById("svc-list").classList.toggle("show-all");
          e.currentTarget.setAttribute("aria-expanded", String(open));
          e.currentTarget.textContent = open ? A.plain(T("label_show_fewer_services")) : A.plain(T("label_show_all_services", { n: n }));
        } }) : null;
      return h("section", { class: "section", id: "services" },
        h("div", { class: "wrap" },
          A.sectionHead(T("services_title"), T("services_text")),
          h("ul", { class: "svc-list", id: "svc-list" }, D.services.map(function (s, i) {
            return h("li", { class: "svc" + (i >= SHOW ? " svc-more" : "") },
              h("span", { class: "ic" }, icon(s.icon)),
              h("div", null, h("h3", { text: s.title }), h("p", { text: A.fill(s.text) })));
          })),
          toggle));
    },

    /* ---------- Equipment at the clinic ---------- */
    devices: function (D) {
      return h("section", { class: "section", id: "devices" },
        h("div", { class: "wrap" },
          A.sectionHead(T("devices_title"), T("devices_text")),
          h("ul", { class: "dev-grid" }, D.devices.map(function (d) {
            return h("li", { class: "dev" + (d.image ? " has-img" : "") },
              d.image ? h("div", { class: "dev-img" }, A.img(d.image, d.title, d.title)) : h("span", { class: "dev-ic" }, icon(A.iconNames.indexOf(d.icon) > -1 ? d.icon : "device")),
              h("h3", { text: d.title }), h("p", { text: A.fill(d.text) }));
          }))));
    },

    /* ---------- Fees: rate list with English / मराठी / हिंदी tabs ----------
       All three languages are in the page (inactive ones hidden), so the
       full rate list is published online and readable by search engines. */
    fees: function (D) {
      var rows = D.fees || [];
      var meta = rows.filter(function (r) { return r.type === "section"; })[0] || {};
      var groups = [], cur = null;
      rows.forEach(function (r) {
        if (r.type === "group") { cur = { info: r, items: [] }; groups.push(cur); }
        else if (r.type === "item") {
          if (!cur) { cur = { info: {}, items: [] }; groups.push(cur); }
          cur.items.push(r);
        }
      });
      if (!groups.length) return null;

      var LANGS = [["en", "English"], ["mr", "मराठी"], ["hi", "हिंदी"]];
      // Marathi and Hindi tabs show numbers in Devanagari digits unless fees.txt says "native_digits: no"
      var native = String(meta.native_digits || "yes").toLowerCase() !== "no";
      function N(text, l) { return native ? A.digits(text, l) : String(text == null ? "" : text); }
      var pairs = [];
      var tabs = h("div", { class: "fee-tabs", role: "tablist", "aria-label": meta.tabs_label || "Choose language" });

      function table(g, l) {
        var info = g.info;
        return h("table", { class: "fee-table" },
          h("caption", null,
            h("span", { class: "fee-group", text: N(info["name_" + l] || info.name_en || "", l) }),
            info["unit_" + l] ? h("span", { class: "fee-unit", text: N(info["unit_" + l], l) }) : null),
          h("thead", null, h("tr", null,
            h("th", { scope: "col", text: meta["col_service_" + l] || "Service" }),
            h("th", { scope: "col", class: "num", text: meta["col_rate_" + l] || "Rate" }))),
          h("tbody", null, g.items.map(function (it) {
            return h("tr", null,
              h("th", { scope: "row", text: N(it[l] || it.en, l) }),
              h("td", { class: "num", text: N(A.rupees(it.price), l) }));
          })));
      }
      var head = A.sectionHead(meta.title_en || T("nav_fees"), null);
      var heading = head.querySelector("h2");
      function select(i, focus) {
        // the heading follows the chosen language
        var l = LANGS[i][0];
        heading.textContent = meta["title_" + l] || meta.title_en || T("nav_fees");
        if (l === "en") heading.removeAttribute("lang"); else heading.setAttribute("lang", l);
        pairs.forEach(function (p, j) {
          p[0].setAttribute("aria-selected", String(i === j));
          p[0].tabIndex = i === j ? 0 : -1;
          p[1].hidden = i !== j;
        });
        if (focus) pairs[i][0].focus();
      }

      LANGS.forEach(function (lang, i) {
        var l = lang[0], id = "fees-" + l;
        var tab = h("button", { type: "button", role: "tab", id: id + "-tab", "aria-controls": id, lang: l,
          "aria-selected": String(i === 0), tabindex: i === 0 ? "0" : "-1",
          text: meta["tab_" + l] || lang[1], onclick: function () { select(i, false); } });
        var panel = h("div", { class: "fee-panel", role: "tabpanel", id: id, "aria-labelledby": id + "-tab", lang: l, hidden: i === 0 ? null : "hidden" },
          meta["intro_" + l] ? h("p", { class: "fee-intro", text: N(meta["intro_" + l], l) }) : null,
          h("div", { class: "fee-tables" }, groups.map(function (g) { return table(g, l); })),
          meta["session_note_" + l] ? h("p", { class: "fee-session-note", text: N(meta["session_note_" + l], l) }) : null,
          h("div", { class: "fee-foot" },
            meta["note_" + l] ? h("p", { text: N(meta["note_" + l], l) }) : null,
            meta.updated ? h("p", { class: "fee-updated", text: N((meta["updated_" + l] || "Rates updated on") + ": " + meta.updated, l) }) : null));
        tabs.appendChild(tab);
        pairs.push([tab, panel]);
      });
      // arrow keys move between language tabs
      tabs.addEventListener("keydown", function (e) {
        var i = pairs.map(function (p) { return p[0]; }).indexOf(document.activeElement);
        if (i < 0) return;
        var n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: pairs.length - 1 }[e.key];
        if (n == null) return;
        e.preventDefault();
        select((n + pairs.length) % pairs.length, true);
      });

      return h("section", { class: "section", id: "charges" },
        h("div", { class: "wrap" },
          head,
          tabs,
          pairs.map(function (p) { return p[1]; })));
    },

    /* ---------- Reviews ---------- */
    reviews: function (D) {
      var C = A.C;
      var stars = function (n) { n = Math.max(0, Math.min(5, parseInt(n, 10) || 5)); return "★★★★★".slice(0, n) + "☆☆☆☆☆".slice(0, 5 - n); };
      var links = [["Google", C.google_review_link || C.google_maps_link], ["Justdial", C.justdial_link], ["Practo", C.practo_link]]
        .filter(function (l) { return l[1]; });
      return h("section", { class: "section", id: "reviews" },
        h("div", { class: "wrap" },
          h("div", { class: "rev-top" },
            h("div", null,
              A.sectionHead(T("reviews_title"), T("reviews_text")),
              h("div", { class: "rating" },
                h("b", { text: T("reviews_rating") }),
                h("div", null,
                  h("span", { class: "stars", role: "img", "aria-label": T("label_rating", { rating: C.reviews_rating }), text: "★★★★★" }),
                  h("small", { text: T("label_reviews_count", { count: C.reviews_count }) })))),
            h("div", { class: "platforms" }, links.map(function (l) {
              return A.ext(l[1], l[0] === "Google" ? T("reviews_more") : T("label_see_reviews_on", { platform: l[0] }), "btn btn-outline btn-small");
            }))),
          h("ul", { class: "rev-grid" }, D.reviews.map(function (r) {
            return h("li", { class: "rev" },
              h("span", { class: "stars", role: "img", "aria-label": T("label_stars", { n: r.stars || 5 }), text: stars(r.stars) }),
              h("blockquote", { text: r.text }),
              h("p", { class: "rev-by" }, h("b", { text: r.name }), h("span", { text: T("label_review_source", { source: r.source || "Google" }) })));
          }))));
    },

    /* ---------- Gallery ---------- */
    gallery: function (D) {
      if (!D.gallery.length) return null;
      return h("section", { class: "section", id: "gallery" },
        h("div", { class: "wrap" },
          A.sectionHead(T("gallery_title"), null),
          h("ul", { class: "gal" }, D.gallery.map(function (g) {
            var yes = function (v) { return String(v || "").toLowerCase() === "yes"; };
            return h("li", { class: yes(g.feature) ? "feature" : yes(g.wide) ? "wide" : null }, h("figure", { class: "gal-item" },
              h("span", { class: "frame" }, A.img(g.image, g.caption, g.caption)),
              g.caption ? h("figcaption", { text: g.caption }) : null));
          }))));
    },

    /* ---------- Internships ---------- */
    internship: function () {
      return h("section", { class: "section", id: "internship" },
        h("div", { class: "wrap" },
          h("div", { class: "intern" },
            h("img", { class: "intern-mark", src: "images/brand/logo-mark.svg", alt: "" }),
            h("div", null, h("h2", { text: T("internship_title") }), h("p", { text: T("internship_text") })),
            h("a", { class: "btn btn-primary", href: A.wa(A.C.internship_message), target: "_blank", rel: "noopener noreferrer" }, icon("whatsapp"), T("internship_button")))));
    },

    /* ---------- FAQ ---------- */
    faq: function (D) {
      return h("section", { class: "section", id: "faq" },
        h("div", { class: "wrap" },
          A.sectionHead(T("faq_title"), null),
          h("div", { class: "faq" }, D.faq.map(function (f) {
            return h("details", null, h("summary", { text: A.fill(f.q) }), h("p", { text: A.fill(f.a) }));
          }))));
    },

    /* ---------- Visit: map, address, timings, appointment form ---------- */
    visit: function () {
      var C = A.C;
      return h("section", { class: "section", id: "visit" },
        h("div", { class: "wrap" },
          A.sectionHead(T("visit_title"), T("visit_text")),
          h("div", { class: "visit" },
            h("div", { class: "map" }, h("iframe", {
              src: "https://www.google.com/maps?q=" + encodeURIComponent(C.map_search || A.fullAddress()) + "&output=embed",
              title: T("label_map"), loading: "lazy", referrerpolicy: "strict-origin-when-cross-origin" })),
            h("div", { class: "info" },
              h("div", null, h("h3", { text: T("clinic_name") }),
                h("address", null, T("address_line1"), h("br"), T("address_line2"), h("br"), T("locality") + ", " + T("city") + " " + T("pincode"))),
              h("div", { class: "actions" },
                A.ext(A.directions(), T("btn_directions"), "btn btn-primary"),
                h("a", { class: "btn btn-outline", href: A.tel() }, icon("phone"), T("phone_display"))),
              h("div", null, h("h3", { text: T("label_timings") }), hoursList()),
              h("div", null, h("h3", { text: T("areas_title") }), h("p", { class: "areas", text: A.list(C.areas).join(", ") })),
              appointmentForm()))));
    }
  };

  /* Timings table from open_days_label / open_hours / closed_days */
  function hoursList() {
    var lines = [];
    A.slots().forEach(function (s, i) { if (i) lines.push(h("br")); lines.push(A.slotText(s)); });
    return h("dl", { class: "hours" },
      h("dt", { text: T("open_days_label") }), h("dd", null, lines),
      A.C.closed_days ? h("dt", { text: T("closed_days") }) : null,
      A.C.closed_days ? h("dd", null, h("span", { class: "closed-tag", text: T("label_closed") })) : null);
  }

  /* The form only opens WhatsApp with a message. Nothing is stored or sent elsewhere. */
  function appointmentForm() {
    var name = h("input", { name: "name", autocomplete: "given-name", required: "required", maxlength: "60" });
    var prob = h("textarea", { name: "problem", required: "required", maxlength: "400" });
    var time = h("select", { name: "time" }, A.list(A.C.form_time_options).map(function (o) { return h("option", { text: o }); }));
    var form = h("form", { class: "form", "aria-labelledby": "form-title" },
      h("h3", { id: "form-title", text: T("form_title") }),
      h("label", null, T("form_name"), name),
      h("label", null, T("form_problem"), prob),
      h("label", null, T("form_time"), time),
      h("button", { class: "btn btn-wa", type: "submit" }, icon("whatsapp"), T("form_button")),
      h("small", { text: T("form_privacy") }));
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var msg = A.plain(A.C.whatsapp_message) +
        "\n" + A.plain(T("label_form_name")) + ": " + name.value.trim() +
        "\n" + A.plain(T("label_form_problem")) + ": " + prob.value.trim() +
        "\n" + A.plain(T("label_form_time")) + ": " + time.value;
      var url = A.wa(msg), w = null;
      try { w = window.open(url, "_blank"); } catch (err) { w = null; }
      if (w) { try { w.opener = null; } catch (err) { /* ignore */ } }
      else { window.location.href = url; } // in-app browsers (Instagram, Facebook) block new windows
      form.reset();
    });
    return form;
  }
})(window.Anshin = window.Anshin || {});
