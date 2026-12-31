/* =====================================================================
   seo.js — information for Google and other search engines.
   Everything comes from the text files (name, address, hours, services,
   FAQ), so it updates automatically when the text files change.
   ===================================================================== */
(function (A) {
  "use strict";

  var DAY = { mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday", fri: "Friday", sat: "Saturday", sun: "Sunday" };
  function days() {
    return A.list(A.C.open_days).map(function (d) { return DAY[d.slice(0, 3).toLowerCase()]; }).filter(Boolean);
  }
  function pad(t) { return t.length === 4 ? "0" + t : t; }

  /* "₹100 – ₹1,500" from the prices in fees.txt */
  function priceRange(D) {
    var all = [];
    (D.fees || []).forEach(function (r) { if (r.price) all = all.concat(A.priceParts(r.price)); });
    if (!all.length) return undefined;
    var lo = Math.min.apply(null, all), hi = Math.max.apply(null, all);
    return A.rupees(lo === hi ? String(lo) : lo + "-" + hi);
  }

  A.seo = function (D) {
    var C = A.C, P = A.plain;
    var base = C.site_url || (location.origin + location.pathname.replace(/[^/]*$/, ""));
    document.title = P(C.clinic_name) + " | Physiotherapy Clinic in " + P(C.locality) + ", " + P(C.city);

    var clinic = {
      "@context": "https://schema.org",
      "@type": ["MedicalClinic", "Physiotherapy"],
      name: P(C.clinic_name),
      slogan: P(C.tagline),
      telephone: C.phone,
      url: base,
      image: base + "images/brand/logo-1200.png",
      address: {
        "@type": "PostalAddress",
        streetAddress: P(C.address_line1) + ", " + P(C.address_line2),
        addressLocality: P(C.locality) + ", " + P(C.city),
        postalCode: C.pincode, addressRegion: C.state, addressCountry: "IN"
      },
      hasMap: C.google_maps_link,
      areaServed: A.list(C.areas),
      medicalSpecialty: "Physiotherapy",
      priceRange: priceRange(D),
      founder: { "@type": "Person", name: P(C.director), jobTitle: "Physiotherapist", description: P(C.doctor_degrees) },
      openingHoursSpecification: A.slots().map(function (s) {
        return { "@type": "OpeningHoursSpecification", dayOfWeek: days(), opens: pad(s[0]), closes: pad(s[1]) };
      }),
      availableService: D.services.map(function (s) { return { "@type": "MedicalTherapy", name: P(s.title) }; }),
      sameAs: [C.instagram, C.facebook, C.practo_link, C.justdial_link].filter(Boolean)
    };
    var faq = {
      "@context": "https://schema.org", "@type": "FAQPage",
      mainEntity: D.faq.map(function (f) {
        return { "@type": "Question", name: P(A.fill(f.q)), acceptedAnswer: { "@type": "Answer", text: P(A.fill(f.a)) } };
      })
    };
    [clinic, faq].forEach(function (o) {
      var s = document.createElement("script");
      s.type = "application/ld+json"; // data only, never run as code
      s.textContent = JSON.stringify(o);
      document.head.appendChild(s);
    });
  };
})(window.Anshin = window.Anshin || {});
