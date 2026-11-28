/* =====================================================================
   app.js — starts the website.
   1. reads the text files      (content.js)
   2. builds the page            (layout.js + sections.js)
   3. adds the Google data       (seo.js)
   You never need to edit this file to change wording, photos or the
   order of sections: edit the .txt files in /content instead.

   Privacy: the site stores nothing. The appointment form only opens
   WhatsApp with a pre-filled message; no patient data reaches a server.
   ===================================================================== */
(function (A) {
  "use strict";

  /* Loading screen: shown on the first visit of a browser session only. */
  function hideSplash() {
    var s = document.getElementById("splash");
    if (!s) return;
    var seen = false;
    try { seen = sessionStorage.getItem("anshin-seen") === "1"; sessionStorage.setItem("anshin-seen", "1"); } catch (e) { seen = false; }
    var wait = seen ? 0 : Math.max(0, 300 - (window.performance ? performance.now() : 300));
    setTimeout(function () { s.classList.add("done"); }, wait);
    setTimeout(function () { if (s.parentNode) s.parentNode.removeChild(s); }, wait + 500);
  }

  function build(D) {
    var C = A.C;
    var theme = new URLSearchParams(location.search).get("theme") || C.theme || "glassdoor";
    A.setTheme(theme);
    A.markTodos = !/^no$/i.test(C.show_todo_markers || "");

    var root = document.getElementById("app");
    root.textContent = "";
    A.header().forEach(function (n) { root.appendChild(n); });

    var main = A.h("main", { id: "main" });
    A.list(C.sections).forEach(function (name) {
      var fn = A.SECTIONS[name];
      if (!fn) { if (window.console) console.warn("Anshin: unknown section name in site.txt: " + name); return; }
      var node = fn(D);
      if (node) main.appendChild(node);
    });
    // white and pale backgrounds alternate automatically, whatever the order
    var k = 0;
    Array.prototype.forEach.call(main.children, function (sec) {
      if (sec.classList.contains("hero")) return;
      if (k++ % 2 === 0) sec.classList.add("band");
    });
    root.appendChild(main);
    root.appendChild(A.footer());
    A.floating().forEach(function (n) { root.appendChild(n); });

    if (/^yes$/i.test(C.show_theme_picker || "")) root.appendChild(A.themePicker());
    if (A.markTodos) root.appendChild(A.todoCounter());

    A.seo(D);
    A.reportMissing();
    if (location.hash.length > 1) {
      var t = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (t) t.scrollIntoView();
    }
  }

  /* Shown if the text files cannot be read (site.txt is not available yet,
     so this one message is written here in English). */
  function showLoadError(err) {
    var box = document.getElementById("app");
    box.textContent = "";
    box.appendChild(A.h("div", { class: "load-error" },
      A.h("h2", { text: "The website text could not be loaded" }),
      A.h("p", { text: "Reason: " + err.message + ". If you opened index.html by double-clicking it, the browser blocks reading the text files. Open it through the web host (GitHub Pages) or run a local server instead — see HOW-TO-EDIT.md." })));
  }

  A.loadContent()
    .then(function (D) { build(D); hideSplash(); })
    .catch(function (err) { hideSplash(); showLoadError(err); if (window.console) console.error(err); });
})(window.Anshin = window.Anshin || {});
