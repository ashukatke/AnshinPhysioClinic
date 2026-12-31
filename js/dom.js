/* =====================================================================
   dom.js — small helpers to build page elements safely.

   Security: text from the .txt files is always inserted as plain text
   (textContent), never as HTML, so a typo or pasted code cannot break
   or hijack the page. No inline style attributes are used, so the
   security policy can block inline styles completely.
   ===================================================================== */
(function (A) {
  "use strict";

  A.markTodos = true; // switched by show_todo_markers in site.txt

  /* Put text into an element. "TODO: ..." values get the yellow marker. */
  function setText(el, v) {
    el.textContent = A.plain(v);
    if (A.isTodo(v) && A.markTodos) el.classList.add("todo");
  }

  /* Links and image addresses: only web links (https/http), phone,
     email, WhatsApp-style links and the site's own files are allowed.
     Anything else (for example "javascript:") is dropped, so a pasted
     address can never run code. */
  var URL_ATTRS = { href: 1, src: 1, action: 1, formaction: 1 };
  A.safeUrl = function (v) {
    var u = A.plain(v).trim();
    if (!u) return "";
    var scheme = /^([a-z][a-z0-9+.-]*):/i.exec(u.replace(/[\u0000-\u0020]/g, ""));
    if (!scheme) return u; // relative: images/..., #section, ./page
    return /^(https?|tel|mailto|data)$/i.test(scheme[1]) && (scheme[1].toLowerCase() !== "data" || /^data:image\/(png|jpe?g|gif|webp);/i.test(u)) ? u : "";
  };

  /* h("tag", {attributes}, children...)
     special attributes: class, text (plain text, TODO-aware), on<event> */
  A.h = function (tag, attrs) {
    var el = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k === "class") el.className = v;
      else if (k === "text") setText(el, v);
      else if (k.slice(0, 2) === "on") el.addEventListener(k.slice(2), v);
      else if (URL_ATTRS[k]) { var u = A.safeUrl(v); if (u) el.setAttribute(k, u); }
      else el.setAttribute(k, A.plain(v));
    });
    for (var i = 2; i < arguments.length; i++) append(el, arguments[i]);
    return el;
  };
  function append(el, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) { c.forEach(function (x) { append(el, x); }); return; }
    if (typeof c === "string") {
      if (A.isTodo(c)) { var s = document.createElement("span"); setText(s, c); el.appendChild(s); }
      else el.appendChild(document.createTextNode(c));
      return;
    }
    el.appendChild(c);
  }

  /* External link, opened in a new tab without access to this page. */
  A.ext = function (href, label, cls) {
    return A.h("a", { href: href, class: cls, target: "_blank", rel: "noopener noreferrer" }, label);
  };

  /* ---------- Links built from site.txt ---------- */
  A.wa = function (msg) {
    return "https://wa.me/" + (A.C.whatsapp || "").replace(/\D/g, "") + "?text=" + encodeURIComponent(A.plain(msg || A.C.whatsapp_message || ""));
  };
  A.tel = function () { return "tel:" + (A.C.phone || "").replace(/[^\d+]/g, ""); };
  A.directions = function () {
    return "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(A.C.map_search || A.fullAddress());
  };
  A.waBtn = function (label, msg, cls) {
    return A.h("a", { href: A.wa(msg), class: "btn btn-wa " + (cls || ""), target: "_blank", rel: "noopener noreferrer" }, A.icon("whatsapp"), label);
  };

  /* ---------- Images ----------
     Missing or broken photos are replaced by a labelled TODO placeholder.
     opts.eager: load straight away (for the first screen). */
  A.img = function (src, alt, label, opts) {
    opts = opts || {};
    var placeholder = function () {
      return A.h("div", { class: "ph", role: "img", "aria-label": A.plain(alt || label || "") },
        A.h("span", { class: "ph-label" }, A.icon("photo"),
          A.h("span", { text: A.T("label_photo_todo") + (label ? " – " + A.plain(label) : "") })));
    };
    if (!src) return placeholder();
    var i = A.h("img", { src: src, alt: alt || "", decoding: "async", loading: opts.eager ? "eager" : "lazy", fetchpriority: opts.priority ? "high" : null });
    i.addEventListener("error", function () {
      if (!i.parentNode) return;
      i.parentNode.replaceChild(placeholder(), i);
      document.dispatchEvent(new Event("anshin:todo-change")); // lets the TODO counter recount
    });
    return i;
  };

  A.sectionHead = function (title, text) {
    return A.h("div", { class: "section-head" }, A.h("h2", { text: title }), text ? A.h("p", { text: text }) : null);
  };
})(window.Anshin = window.Anshin || {});
