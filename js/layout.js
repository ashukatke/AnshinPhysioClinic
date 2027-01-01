/* =====================================================================
   layout.js — the parts around the sections: top bar, header and menu,
   footer, phone action bar, theme picker and TODO counter.
   ===================================================================== */
(function (A) {
  "use strict";
  var h = A.h, T = A.T, icon = A.icon;

  /* ---------- Top bar + header with menu ---------- */
  A.header = function () {
    var C = A.C;
    var links = [["#conditions", "nav_conditions"], ["#doctor", "nav_doctor"], ["#services", "nav_services"],
      ["#devices", "nav_devices"], ["#charges", "nav_fees"], ["#reviews", "nav_reviews"], ["#visit", "nav_visit"]];
    var nav = h("nav", { class: "nav", id: "nav", "aria-label": T("label_main_menu") },
      links.map(function (l) { return h("a", { href: l[0], text: T(l[1]), onclick: close }); }));
    var menu = h("button", { class: "menu-btn", type: "button", "aria-expanded": "false", "aria-controls": "nav", text: T("label_menu"), onclick: toggle });

    function setOpen(open) { nav.classList.toggle("open", open); menu.setAttribute("aria-expanded", String(open)); }
    function toggle() { setOpen(!nav.classList.contains("open")); }
    function close() { setOpen(false); }
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) { close(); menu.focus(); }
    });
    document.addEventListener("click", function (e) {
      if (nav.classList.contains("open") && !nav.contains(e.target) && e.target !== menu) close();
    });

    return [
      h("a", { class: "skip", href: "#main", text: T("label_skip") }),
      h("div", { class: "topbar" }, h("div", { class: "wrap" },
        h("span", { class: "tb-long", text: T("topbar_text") }),
        h("span", { class: "tb-short", text: T(C.topbar_text_mobile ? "topbar_text_mobile" : "topbar_text") }),
        h("span", { class: "tb-loc" }, A.ext(A.directions(), T("locality") + ", " + T("city"))))),
      h("header", { class: "site-header" }, h("div", { class: "wrap" },
        h("a", { class: "brand", href: "#top", "aria-label": T("clinic_name") },
          h("img", { src: "images/brand/logo.svg", alt: T("clinic_name"), width: "188", height: "61" })),
        nav, menu,
        h("div", { class: "header-cta" },
          h("a", { class: "btn btn-small btn-outline btn-call", href: A.tel() }, icon("phone"), T("btn_call")),
          A.waBtn(T("btn_whatsapp"), null, "btn-small"))))
    ];
  };

  /* ---------- Footer (both logo colours; CSS shows the right one per theme) ---------- */
  A.footer = function () {
    var C = A.C;
    var online = [["Instagram", C.instagram], ["Facebook", C.facebook], ["Google", C.google_maps_link], ["Practo", C.practo_link], ["Justdial", C.justdial_link]]
      .filter(function (s) { return s[1]; });
    return h("footer", { class: "site-footer" }, h("div", { class: "wrap" },
      h("div", null,
        h("img", { class: "foot-logo on-dark", src: "images/brand/logo-white.svg", alt: T("clinic_name"), width: "173", height: "56" }),
        h("img", { class: "foot-logo on-light", src: "images/brand/logo.svg", alt: T("clinic_name"), width: "173", height: "56" }),
        h("p", { text: T("footer_text") }),
        // Follow-us buttons: each shows only when its link is filled in site.txt
        (function () {
          var social = [["Instagram", C.instagram, C.instagram_icon], ["Facebook", C.facebook, C.facebook_icon], ["YouTube", C.youtube, C.youtube_icon],
                        ["LinkedIn", C.linkedin, C.linkedin_icon], ["X", C.x_link, C.x_icon], [T("label_quick_whatsapp"), A.wa(), C.whatsapp_icon]]
            .filter(function (s) { return s[1]; });
          var withIcons = social.some(function (s) { return s[2]; });
          return h("ul", { class: "foot-social" + (withIcons ? " has-icons" : ""), "aria-label": T("label_follow") },
            social.map(function (s) {
              // an icon file (from site.txt) makes a round icon button; the name stays as its accessible label
              var inner = s[2] ? h("img", { src: s[2], alt: "", width: "24", height: "24" }) :
                          s[1] === A.wa() ? [icon("whatsapp"), s[0]] : s[0];
              return h("li", null, h("a", { href: s[1], target: "_blank", rel: "noopener noreferrer",
                class: s[2] ? "icon-only" : null, "aria-label": s[2] ? s[0] : null, title: s[2] ? s[0] : null }, inner));
            }));
        })()),
      h("div", null,
        h("h3", { text: T("nav_visit") }),
        h("p", null, T("address_line1"), h("br"), T("address_line2"), h("br"), T("locality") + ", " + T("city") + " " + T("pincode")),
        h("p", { class: "foot-phone" }, h("a", { href: A.tel(), text: T("phone_display") }))),
      h("div", null,
        h("h3", { text: T("label_find_online") }),
        h("ul", null,
          online.map(function (s) { return h("li", null, A.ext(s[1], s[0])); }),
          h("li", null, h("a", { href: "#internship", text: T("nav_internship") })))),
      h("p", { class: "copy", text: "© " + new Date().getFullYear() + " " + A.plain(T("footer_copyright")) })));
  };

  /* ---------- Floating WhatsApp (desktop) + action bar (phones) ---------- */
  A.floating = function () {
    return [
      h("a", { class: "wa-float", href: A.wa(), target: "_blank", rel: "noopener noreferrer", "aria-label": T("btn_whatsapp") }, icon("whatsapp")),
      h("nav", { class: "mobile-bar", "aria-label": T("label_quick_actions") },
        h("a", { href: A.tel() }, icon("phone"), T("btn_call")),
        h("a", { class: "wa", href: A.wa(), target: "_blank", rel: "noopener noreferrer" }, icon("whatsapp"), T("label_quick_whatsapp")),
        h("a", { href: A.directions(), target: "_blank", rel: "noopener noreferrer" }, icon("pin"), T("label_quick_directions")))
    ];
  };

  /* ---------- Theme picker (development only: show_theme_picker: yes) ---------- */
  var THEMES = [["glassdoor", "Glass door blue", ["ocean", "indigo", "sky"]], ["indigo", "Indigo", ["indigo", "saffron", "white"]],
    ["clinical", "Clinical white", ["mist", "indigo", "saffron"]], ["saffron", "Saffron", ["saffron", "indigo", "cream"]]];
  function swatch(colours) { return h("span", { class: "swatch" }, colours.map(function (c) { return h("i", { class: "c-" + c }); })); }
  A.setTheme = function (t) { document.documentElement.setAttribute("data-theme", t); };
  A.themePicker = function () {
    var box = h("details", { class: "theme-picker" }, h("summary", null, swatch(["indigo", "saffron"]), h("span", { text: T("label_theme_picker") })));
    THEMES.forEach(function (t) {
      var b = h("button", { type: "button", "aria-pressed": String(document.documentElement.getAttribute("data-theme") === t[0]),
        onclick: function () {
          A.setTheme(t[0]);
          box.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        } }, swatch(t[2]), t[1]);
      box.appendChild(b);
    });
    return box;
  };

  /* ---------- TODO counter (development only: show_todo_markers: yes) ----------
     Shows how many TODO placeholders are on the page; each click jumps to the next one. */
  A.todoCounter = function () {
    var label = A.plain(T("label_todo_counter"));
    var next = 0;
    function items() { return document.querySelectorAll(".ph, .todo:not(.ph *)"); }
    var btn = h("button", { class: "todo-counter", type: "button", title: label,
      onclick: function () {
        var list = items();
        refresh(list);
        if (!list.length) return;
        var el = list[next % list.length]; next++;
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        el.classList.add("todo-flash");
        setTimeout(function () { el.classList.remove("todo-flash"); }, 1200);
      } });
    function refresh(list) {
      list = list || items();
      btn.textContent = "TODO · " + list.length;
      btn.setAttribute("aria-label", list.length + " " + label);
      btn.hidden = !list.length;
    }
    refresh();
    // photo placeholders appear later, when a missing photo fails to load
    document.addEventListener("anshin:todo-change", function () { refresh(); });
    return btn;
  };
})(window.Anshin = window.Anshin || {});
