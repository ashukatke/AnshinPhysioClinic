/* =====================================================================
   icons.js — the small line icons used on the site.
   These are fixed drawings that ship with the site (never from text
   files). To use one in services.txt, write its name after "icon:".
   Available: spine, knee, hand, run, brain, cup, home, woman, senior,
   heart (also the fallback), device, plus interface icons below.
   ===================================================================== */
(function (A) {
  "use strict";

  var S = 'xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"';

  var ICONS = {
    /* interface */
    whatsapp: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>',
    phone: '<svg ' + S + '><path d="M5 3h3l2 5-2.5 1.5a11 11 0 0 0 7 7L16 14l5 2v3a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2"/></svg>',
    pin: '<svg ' + S + '><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    photo: '<svg ' + S + '><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="m21 16-5-5-8 8"/></svg>',
    device: '<svg ' + S + '><rect x="4" y="3" width="16" height="12" rx="2"/><path d="M8 19h8M12 15v4M8 9h2l1-2 2 4 1-2h2"/></svg>',
    vertebra: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 58 46" fill="currentColor" aria-hidden="true" focusable="false"><path d="M16 6c0-3 2-5 5-5h16c3 0 5 2 5 5v4h9c3 0 5 2.5 4.5 5.5l-.5 2c-.4 1.6-2 2.5-3.6 2.2L42 18.5v8.5l9.4-1.2c1.6-.2 3.2.6 3.6 2.2l.5 2c.5 3-1.5 5.5-4.5 5.5h-9v4c0 3-2 5-5 5H21c-3 0-5-2-5-5v-4H7c-3 0-5-2.5-4.5-5.5l.5-2c.4-1.6 2-2.4 3.6-2.2L16 27v-8.5l-9.4 1.2C5 20 3.4 19.1 3 17.5l-.5-2C2 12.5 4 10 7 10h9Z"/></svg>',

    /* services (names used in services.txt) */
    spine: '<svg ' + S + '><rect x="8" y="2.5" width="8" height="4" rx="1.5"/><rect x="8" y="10" width="8" height="4" rx="1.5"/><rect x="8" y="17.5" width="8" height="4" rx="1.5"/><path d="M6 4.5h2M16 4.5h2M6 12h2M16 12h2M6 19.5h2M16 19.5h2M12 6.5V10M12 14v3.5"/></svg>',
    knee: '<svg ' + S + '><path d="M9 2v7a3 3 0 0 0 6 0V2"/><path d="M9.5 13.5 9 22M14.5 13.5 15 22"/><circle cx="12" cy="12" r="1.2"/></svg>',
    hand: '<svg ' + S + '><path d="M7 11V5.5a1.5 1.5 0 0 1 3 0V10M10 9.5V4a1.5 1.5 0 0 1 3 0v6M13 10V5a1.5 1.5 0 0 1 3 0v6M16 11V8a1.5 1.5 0 0 1 3 0v6a8 8 0 0 1-8 8 6 6 0 0 1-5-3l-2.5-4.5a1.5 1.5 0 0 1 2.5-1.6L7 15"/></svg>',
    run: '<svg ' + S + '><circle cx="14" cy="4" r="2"/><path d="m9 21 3-6 3 2v5M6 12l3-4 4 1 2 3h3M12 15l-2-4"/></svg>',
    brain: '<svg ' + S + '><path d="M9 3a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3h0a3 3 0 0 0 3-3V6a3 3 0 0 0-3-3ZM15 3a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3h0a3 3 0 0 1-3-3"/></svg>',
    cup: '<svg ' + S + '><path d="M6.5 18v-5.5a5.5 5.5 0 0 1 11 0V18"/><path d="M12 7V3.5M10 3.5h4"/><path d="M3 18c3 1.6 6 1.6 9 0s6-1.6 9 0"/></svg>',
    home: '<svg ' + S + '><path d="M3 11 12 4l9 7M5 10v10h14V10M10 20v-5h4v5"/></svg>',
    woman: '<svg ' + S + '><circle cx="12" cy="8" r="5"/><path d="M12 13v8M9 18h6"/></svg>',
    senior: '<svg ' + S + '><circle cx="11" cy="4" r="2"/><path d="M11 7v6l-3 8M11 13l3 8M8 9l3-1 3 3M17 11v10"/><path d="M17 11a2 2 0 0 1 2-2"/></svg>',
    heart: '<svg ' + S + '><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg>'
  };

  /* Returns an <svg> element. Unknown names fall back to the heart icon. */
  A.icon = function (name) {
    var wrap = document.createElement("span");
    wrap.innerHTML = ICONS[name] || ICONS.heart; // fixed strings above only, never text-file content
    return wrap.firstChild;
  };
  A.iconNames = Object.keys(ICONS);
})(window.Anshin = window.Anshin || {});
