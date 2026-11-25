/* =====================================================================
   SITE PROFILE & LINKS
   ---------------------------------------------------------------------
   Edit this file to update your links everywhere on both pages.

   - Any link left as an empty string ("") is shown as a muted
     "coming soon" link instead of a broken link.
   - Why a .js file and not .json? Browsers block fetch() of local JSON
     files when you open index.html directly (file://). Plain JS data
     files work both locally and when hosted (e.g. GitHub Pages).
   ===================================================================== */

window.SITE = {
  name: "Md. Siyam Hossain",
  shortName: "SIYAM",

  links: {
    email: "mailto:mdsiyamhossain814@gmail.com",
    github: "https://github.com/CodebySiyam",
    linkedin: "https://www.linkedin.com/in/md-siyam-hossain-14b9ba284",

    // PLACEHOLDERS — paste your profile URLs here when ready
    scholar: "",       // e.g. "https://scholar.google.com/citations?user=XXXX"
    orcid: "",         // e.g. "https://orcid.org/0000-0000-0000-0000"
    researchgate: "",  // e.g. "https://www.researchgate.net/profile/Your-Name"

    // Put your CV at assets/documents/Md-Siyam-Hossain-CV.pdf, then set:
    // cv: "assets/documents/Md-Siyam-Hossain-CV.pdf"
    cv: ""
  },

  /* CONTACT FORM DELIVERY
     This is a static website, so it has no server to send email.
     Option A (recommended): create a free form at https://formspree.io,
     then paste its endpoint here, e.g. "https://formspree.io/f/abcdwxyz".
     Option B: leave it empty — after validation, the form opens the
     visitor's email app with the message pre-filled (mailto fallback). */
  contactEndpoint: ""
};
