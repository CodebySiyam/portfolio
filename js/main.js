/* =====================================================================
   MAIN PORTFOLIO SCRIPT — index.html
   ---------------------------------------------------------------------
   What this file does (one function per job):
     initTechStack()    animated technology icons      (data/skills.js → TECH_STACK)
     initSkills()       skill category cards           (data/skills.js → SKILL_GROUPS)
     initProjects()     project cards + filter buttons (data/projects.js)
     initCertificates() certificate cards + PDF preview  (data/certificates.js)
     initContactForm()  form validation and sending

   Shared helpers come from:
     js/common.js        Site.esc, Site.placeholder, navigation, scroll animations, images
     js/interactions.js  detail windows (clicking a project card opens one)

   You normally edit the data/ files, not this one.
   ===================================================================== */

(function () {
  "use strict";

  var S = window.Site;


  /* ==================================================================
     LOGO HELPER
     Returns the SVG markup for an icon key from data/skills.js:
     a real brand logo (data/brand-icons.js) or a concept line icon.
     ================================================================== */
  function logoSvg(key, cls) {
    var brand = (window.BRAND_ICONS || {})[key];
    if (brand) {
      return '<svg class="' + cls + '" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="' + brand.path + '"/></svg>';
    }
    var concept = (window.CONCEPT_ICONS || {})[key];
    if (concept) {
      return '<svg class="' + cls + ' is-line" viewBox="0 0 24 24" aria-hidden="true">' + concept.svg + "</svg>";
    }
    return "";
  }

  // Brand colours too dark to see on the black background get a lighter tone on hover
  var HOVER_COLOURS = { numpy: "#4D77CF", pandas: "#E70488", github: "#F5F5F0", c: "#A8B9CC" };


  /* ==================================================================
     1. TECH STACK — animated icon grid
     ------------------------------------------------------------------
     - Every icon is focusable (tabindex) so keyboard users get the
       same hover effect and name tooltip.
     - Every third icon floats gently (class is-floating, see
       css/animations.css) with its own delay, so the grid feels alive
       without everything moving at once.
     ================================================================== */
  function initTechStack() {
    var grid = document.getElementById("tech-grid");
    var keys = window.TECH_STACK || [];
    if (!grid) return;

    grid.innerHTML = keys.map(function (key, i) {
      var brand = (window.BRAND_ICONS || {})[key];
      if (!brand) return "";
      var colour = HOVER_COLOURS[key] || brand.hex;
      var floating = i % 3 === 1 ? " is-floating" : "";
      return (
        '<li class="tech-item' + floating + '" tabindex="0" aria-label="' + S.esc(brand.title) + '"' +
          ' style="--brand:' + colour + ";--float-delay:" + (-(i * 0.7)).toFixed(1) + 's">' +
          logoSvg(key, "tech-icon") +
          '<span class="tech-name" aria-hidden="true">' + S.esc(brand.title) + "</span>" +
        "</li>"
      );
    }).join("");
  }


  /* ==================================================================
     2. SKILL CATEGORY CARDS
     ================================================================== */
  function initSkills() {
    var grid = document.getElementById("skills-grid");
    var groups = window.SKILL_GROUPS || [];
    if (!grid) return;

    grid.innerHTML = groups.map(function (g, gi) {
      var chips = g.items.map(function (item) {
        return "<li>" + logoSvg(item.icon, "logo") + S.esc(item.name) + "</li>";
      }).join("");

      return (
        '<article class="skill-card reveal">' +
          '<p class="skill-num">/' + String(gi + 1).padStart(2, "0") + "</p>" +
          "<h3>" + S.esc(g.title) + "</h3>" +
          '<ul class="skill-chips" role="list">' + chips + "</ul>" +
        "</article>"
      );
    }).join("");

    S.observeReveals(grid); // fade the new cards in as they scroll into view
  }


  /* ==================================================================
     3. PROJECTS — cards, filter and detail windows
     ------------------------------------------------------------------
     Each card has a "View details" button with data-open="project:<id>".
     js/interactions.js listens for clicks on any data-open element and
     opens the project's detail window.
     ================================================================== */
  function projectCard(p, index) {
    var number = String(index + 1).padStart(2, "0");

    // PROJECT IMAGE: an animated illustration (js/project-art.js) until
    // images/projects/<id>.jpg exists — then the screenshot is shown instead.
    var media = window.ProjectArt.slot(p, "project-image-placeholder");

    var tags = (p.tags || []).map(function (t) { return "<li>" + S.esc(t) + "</li>"; }).join("");

    // GitHub / demo links: shown only when a URL exists in data/projects.js
    var github = p.github
      ? '<a class="project-link" href="' + S.esc(p.github) + '" target="_blank" rel="noopener noreferrer"><span data-icon="github"></span>GitHub</a>'
      : '<span class="project-link is-pending" title="Repository link coming soon"><span data-icon="github"></span>Repo soon</span>';
    var demo = p.demo
      ? '<a class="project-link" href="' + S.esc(p.demo) + '" target="_blank" rel="noopener noreferrer">Demo <span data-icon="arrow"></span></a>'
      : "";

    return (
      '<article class="project-card reveal cat-' + S.esc(p.category) + '" data-category="' + S.esc(p.category) + '">' +
        '<div class="project-media">' + media + "</div>" +
        '<div class="project-body">' +
          '<p class="project-meta"><span>' + S.esc(p.categoryLabel) + '</span><span class="project-num">' + number + "</span></p>" +
          '<h3 class="project-title">' + S.esc(p.title) + "</h3>" +
          '<p class="project-summary">' + S.esc(p.summary) + "</p>" +
          '<ul class="chip-list" role="list" aria-label="Technologies">' + tags + "</ul>" +
          '<div class="project-actions">' +
            '<button class="card-open" type="button" data-open="project:' + S.esc(p.id) + '" aria-label="View details: ' + S.esc(p.title) + '">' +
              'View details <span data-icon="arrow" class="icon-sm"></span></button>' +
            github + demo +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function initProjects() {
    var grid = document.getElementById("project-grid");
    if (!grid || !window.PROJECTS) return;

    var projects = window.PROJECTS.filter(function (p) { return p.showOnPortfolio; });
    grid.innerHTML = projects.map(projectCard).join("");
    S.injectIcons(grid);
    S.observeReveals(grid);
    window.ProjectArt.observe(grid);   // start illustrations when they scroll into view
    initCardTilt(grid);

    // Filter buttons: only for categories that actually have projects
    var used = projects.map(function (p) { return p.category; });
    var options = (window.PROJECT_CATEGORIES || []).filter(function (c) {
      return c.key === "all" || used.indexOf(c.key) !== -1;
    });

    // When a filter button is clicked:
    //   1. cards that should disappear fade/shrink out (class is-leaving),
    //   2. after 220 ms they are hidden and the remaining cards fade back in.
    var filterTimer;
    S.renderFilters(document.getElementById("project-filters"), options, function (key) {
      var cards = S.$all(".project-card", grid);
      clearTimeout(filterTimer);

      cards.forEach(function (card) {
        var show = key === "all" || card.getAttribute("data-category") === key;
        if (!show && !card.classList.contains("is-hidden")) card.classList.add("is-leaving");
      });

      filterTimer = setTimeout(function () {
        cards.forEach(function (card) {
          var show = key === "all" || card.getAttribute("data-category") === key;
          var wasHidden = card.classList.contains("is-hidden");
          card.classList.remove("is-leaving", "is-entering");
          card.classList.toggle("is-hidden", !show);
          if (show) {
            card.classList.add("is-visible");           // already revealed, skip the scroll fade
            if (wasHidden) {
              void card.offsetWidth;                     // restart the animation
              card.classList.add("is-entering");
            }
          }
        });
      }, 220);
    });
  }

  /* ------------------------------------------------------------------
     CARD TILT + SPOTLIGHT
     While the mouse moves over a project card we store its position in
     CSS variables: --mx/--my (spotlight) and --rx/--ry (a tilt of at most
     4°). Only for real mice and only if the visitor allows motion.
     ------------------------------------------------------------------ */
  function initCardTilt(grid) {
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var finePointer = window.matchMedia("(pointer: fine)").matches;
    if (reduce || !finePointer) return;

    grid.addEventListener("pointermove", function (e) {
      var card = e.target.closest(".project-card");
      if (!card) return;
      var r = card.getBoundingClientRect();
      if (!r.width || !r.height) return;        // card hidden by a filter
      var x = (e.clientX - r.left) / r.width;   // 0 … 1 across the card
      var y = (e.clientY - r.top) / r.height;   // 0 … 1 down the card
      card.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
      card.style.setProperty("--my", (y * 100).toFixed(1) + "%");
      card.style.setProperty("--ry", ((x - 0.5) * 6).toFixed(2) + "deg");
      card.style.setProperty("--rx", ((0.5 - y) * 6).toFixed(2) + "deg");
    });

    // Reset the tilt when the mouse leaves a card
    grid.addEventListener("pointerout", function (e) {
      var card = e.target.closest(".project-card");
      if (card && !card.contains(e.relatedTarget)) {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      }
    });
  }


  /* ==================================================================
     4. CERTIFICATES (data/certificates.js)
     ------------------------------------------------------------------
     Layout: the specialization is a large card listing its courses;
     every other certificate gets a smaller card.
     "Preview" buttons carry data-open="certificate:<id>" — the window
     (built by certificateDetail below) shows the PDF itself.
     ================================================================== */

  /** Encode spaces etc. in a file path so it works as a link */
  function fileUrl(path) { return encodeURI(path); }

  function certActions(c) {
    return (
      '<div class="cert-actions">' +
        '<button class="cert-btn" type="button" data-open="certificate:' + S.esc(c.id) + '" aria-label="Preview certificate: ' + S.esc(c.title) + '">' +
          '<span data-icon="doc" class="icon-sm"></span>Preview</button>' +
        (c.verify ? '<a class="cert-btn is-ghost" href="' + S.esc(c.verify) + '" target="_blank" rel="noopener noreferrer">Verify <span data-icon="arrow" class="icon-sm"></span></a>' : "") +
      "</div>"
    );
  }

  /** Small round seal with the Coursera logo */
  function certSeal() {
    return '<span class="cert-seal" aria-hidden="true">' + logoSvg("coursera", "cert-logo") + "</span>";
  }

  function certCard(c, isFeatured, nested) {
    var skills = (c.skills || []).map(function (t) { return "<li>" + S.esc(t) + "</li>"; }).join("");

    // Courses inside a specialization: each row has its own preview / verify
    var courses = (nested || []).map(function (n, i) {
      return (
        '<li class="cert-course">' +
          '<span class="cert-course-num">' + (i + 1) + "</span>" +
          '<div><p class="cert-course-title">' + S.esc(n.title) + "</p>" +
          '<p class="cert-course-date">' + S.esc(n.date) + " · ID " + S.esc(n.credential) + "</p></div>" +
          certActions(n) +
        "</li>"
      );
    }).join("");

    return (
      '<article class="cert-card reveal' + (isFeatured ? " is-featured" : "") + '">' +
        '<div class="cert-top">' +
          certSeal() +
          '<div><p class="cert-issuer">' + S.esc(c.issuer) + "</p>" +
          '<p class="cert-platform">via ' + S.esc(c.platform) + " · " + S.esc(c.type) + "</p></div>" +
        "</div>" +
        '<h3 class="cert-title">' + S.esc(c.title) + "</h3>" +
        '<p class="cert-meta"><span>' + S.esc(c.date) + "</span><span>Credential ID " + S.esc(c.credential) + "</span></p>" +
        (skills ? '<ul class="chip-list cert-skills" role="list">' + skills + "</ul>" : "") +
        (courses ? '<p class="cert-sub">Courses in this specialization</p><ol class="cert-courses" role="list">' + courses + "</ol>" : "") +
        certActions(c) +
      "</article>"
    );
  }

  /** Detail window: certificate info + the PDF itself */
  function certificateDetail(id) {
    var c = (window.CERTIFICATES || []).filter(function (x) { return x.id === id; })[0];
    if (!c) return "";
    var url = fileUrl(c.file);
    return (
      '<div class="modal-content">' +
        '<p class="modal-kicker">' + S.esc(c.type) + " · " + S.esc(c.issuer) + "</p>" +
        '<h2 class="modal-title" id="modal-title">' + S.esc(c.title) + "</h2>" +
        '<p class="modal-lead">Completed ' + S.esc(c.date) + " via " + S.esc(c.platform) + " · Credential ID " + S.esc(c.credential) + "</p>" +
        // PDF preview. Some phones can't show PDFs inline — the button below opens it instead.
        '<div class="cert-frame"><iframe src="' + S.esc(url) + '#toolbar=0&navpanes=0&view=FitH" title="Certificate: ' + S.esc(c.title) + '" loading="lazy"></iframe></div>' +
        '<div class="modal-links">' +
          I_link("Open PDF", url, "doc") +
          (c.verify ? I_link("Verify on Coursera", c.verify, "arrow") : "") +
        "</div>" +
      "</div>"
    );
  }
  function I_link(label, url, icon) { return window.Interactions.linkButton(label, url, icon); }

  function initCertificates() {
    var box = document.getElementById("cert-layout");
    var all = window.CERTIFICATES || [];
    if (!box || !all.length) return;

    // Courses that belong to the specialization are shown inside its card
    var featured = all.filter(function (c) { return c.featured; })[0];
    var nested = all.filter(function (c) { return featured && c.partOf === featured.id; });
    var others = all.filter(function (c) { return !c.featured && !c.partOf; });

    box.innerHTML =
      (featured ? certCard(featured, true, nested) : "") +
      '<div class="cert-side" data-stagger>' + others.map(function (c) { return certCard(c, false); }).join("") + "</div>";

    S.injectIcons(box);
    window.Interactions.register("certificate", certificateDetail);
  }


  /* ==================================================================
     5. CONTACT FORM
     ------------------------------------------------------------------
     - Checks name, email and message before sending.
     - Spam protection: hidden "honeypot" field + minimum fill time.
     - Delivery: if data/site.js → contactEndpoint is set (e.g. Formspree),
       the message is posted there. Otherwise the visitor's email app
       opens with the message filled in. A static site cannot send
       email by itself.
     ================================================================== */
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  /** Checks every field, shows error messages, returns { ok, data } */
  function validate(form) {
    var errors = {};
    var name = form.name.value.trim();
    var email = form.email.value.trim();
    var message = form.message.value.trim();

    if (name.length < 2) errors.name = "Please enter your name.";
    if (!EMAIL_RE.test(email)) errors.email = "Please enter a valid email address.";
    if (message.length < 10) errors.message = "Please write a message of at least 10 characters.";
    else if (message.length > 2000) errors.message = "Please keep the message under 2000 characters.";

    ["name", "email", "message"].forEach(function (field) {
      var input = form[field];
      input.closest(".field").classList.toggle("has-error", !!errors[field]);
      input.setAttribute("aria-invalid", errors[field] ? "true" : "false");
      document.getElementById("cf-" + field + "-error").textContent = errors[field] || "";
    });

    return { ok: Object.keys(errors).length === 0, data: { name: name, email: email, message: message } };
  }

  function initContactForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;

    var status = document.getElementById("form-status");
    var hint = document.getElementById("form-hint");
    var button = form.querySelector('button[type="submit"]');
    var endpoint = (window.SITE && window.SITE.contactEndpoint) || "";
    var emailLink = (window.SITE && window.SITE.links.email) || "";
    var openedAt = Date.now();

    // Tell visitors honestly how their message will be delivered
    hint.textContent = endpoint
      ? "Your message is delivered through a secure form service."
      : "No email server is connected: sending opens your email app with this message ready to send.";

    function setStatus(text, isError) {
      status.textContent = text;
      status.classList.toggle("is-error", !!isError);
    }

    // Re-check a field while the visitor is fixing an error
    form.addEventListener("input", function (e) {
      if (e.target.closest(".field.has-error")) validate(form);
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault(); // we handle sending ourselves
      setStatus("");

      var result = validate(form);
      if (!result.ok) {
        var firstBad = form.querySelector('[aria-invalid="true"]');
        if (firstBad) firstBad.focus();
        return;
      }

      // Spam check: honeypot filled in, or submitted within 2.5 seconds
      if (form.website.value || Date.now() - openedAt < 2500) {
        setStatus("Thanks! Your message has been noted.");
        form.reset();
        return;
      }

      var d = result.data;

      // Option B — no form service: open the email app
      if (!endpoint) {
        var address = emailLink.replace(/^mailto:/, "");
        var subject = encodeURIComponent("Portfolio message from " + d.name);
        var body = encodeURIComponent(d.message + "\n\n— " + d.name + " (" + d.email + ")");
        window.location.href = "mailto:" + address + "?subject=" + subject + "&body=" + body;
        setStatus("Your email app should open with the message ready to send. If it doesn't, email me at " + address + ".");
        return;
      }

      // Option A — form service (e.g. Formspree)
      button.disabled = true;
      button.textContent = "Sending…";

      fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name: d.name, email: d.email, message: d.message, _subject: "Portfolio message from " + d.name })
      })
        .then(function (res) {
          if (!res.ok) throw new Error("Request failed: " + res.status);
          setStatus("Thank you — your message has been sent. I'll get back to you soon.");
          form.reset();
        })
        .catch(function () {
          setStatus("Sorry, the message couldn't be sent. Please email me directly instead.", true);
        })
        .finally(function () {
          button.disabled = false;
          button.textContent = "Send message";
        });
    });
  }


  /* ==================================================================
     START — build the page content, then run the shared setup
     (navigation, links, icons, scroll animations, images).
     ================================================================== */
  initTechStack();
  initSkills();
  initProjects();
  initCertificates();
  initContactForm();
  S.init();
})();
