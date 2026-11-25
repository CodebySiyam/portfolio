/* =====================================================================
   INTERACTIONS — shared by index.html and research.html
   ---------------------------------------------------------------------
   Provides the DETAIL WINDOW (modal) used by clickable cards.

   HOW IT WORKS
     1. Any button/link with  data-open="TYPE:ID"  opens a detail window,
        e.g.  <button data-open="project:methanehunter">View details</button>
     2. Each page script registers a "builder" for each TYPE that returns
        the HTML to show:
          Interactions.register("project", function (id) { return "<h2>…</h2>"; });
     3. One click listener on the whole page (event delegation) catches
        every data-open button, so cards created later by JS work too.

   The window uses the browser's native <dialog> element, which gives us
   for free: focus kept inside the window, Escape to close, and focus
   returned to the card when it closes.
   Loaded after js/common.js and before main.js / research.js.
   ===================================================================== */

(function () {
  "use strict";

  var builders = {};   // TYPE → function(id) returning HTML
  var dialog = null;   // the single <dialog> element, created on first use
  var body = null;     // where the content goes

  /* Create the <dialog> once and add it to the end of <body> */
  function ensureDialog() {
    if (dialog) return;

    dialog = document.createElement("dialog");
    dialog.className = "modal";
    dialog.setAttribute("aria-labelledby", "modal-title");
    dialog.innerHTML =
      '<div class="modal-panel">' +
        '<button class="modal-close" type="button" aria-label="Close details">' +
          '<span aria-hidden="true">×</span>' +
        "</button>" +
        '<div class="modal-body"></div>' +
      "</div>";
    document.body.appendChild(dialog);
    body = dialog.querySelector(".modal-body");

    // Close button
    dialog.querySelector(".modal-close").addEventListener("click", close);

    // Click on the dark area outside the panel closes the window
    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) close();
    });

    // Escape key: play the closing animation instead of closing instantly
    dialog.addEventListener("cancel", function (e) {
      e.preventDefault();
      close();
    });
  }

  /** Open the window with the given HTML. The HTML should contain an
      element with id="modal-title" (used by screen readers). */
  function open(html) {
    ensureDialog();
    body.innerHTML = html;
    if (window.Site) {
      window.Site.injectIcons(body);     // turn data-icon spans into SVGs
      window.Site.loadImageSlots(body);  // load images inside the window
    }
    if (window.ProjectArt) window.ProjectArt.observe(body); // run illustrations in the window
    dialog.classList.remove("is-closing");
    document.documentElement.classList.add("modal-open"); // stops page scrolling behind
    // Already open (e.g. a "related project" link inside a window)? Just swap the content.
    if (!dialog.open) dialog.showModal();
    dialog.querySelector(".modal-panel").scrollTop = 0;
  }

  /** Close the window after a short fade-out animation */
  function close() {
    if (!dialog || !dialog.open) return;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    dialog.classList.add("is-closing");
    setTimeout(function () {
      dialog.close();
      dialog.classList.remove("is-closing");
      document.documentElement.classList.remove("modal-open");
    }, reduce ? 0 : 230);
  }

  /** Page scripts call this to say how to build a TYPE of detail window */
  function register(type, builder) {
    builders[type] = builder;
  }

  /* One click listener for the whole page (event delegation):
     finds the nearest element with data-open and opens its window. */
  document.addEventListener("click", function (e) {
    var trigger = e.target.closest("[data-open]");
    if (!trigger) return;

    var parts = trigger.getAttribute("data-open").split(":");
    var builder = builders[parts[0]];
    if (!builder) return;

    var html = builder(parts.slice(1).join(":"));
    if (!html) return;

    e.preventDefault();
    open(html);
  });

  /* ---------- Small helpers for building detail windows ---------- */

  /** A labelled block. Empty values show "To be added" (never invented). */
  function field(label, value, isHtml) {
    var content = value
      ? (isHtml ? value : window.Site.esc(value))
      : '<em class="tba">To be added</em>';
    return '<div class="modal-field"><h3>' + window.Site.esc(label) + "</h3><p>" + content + "</p></div>";
  }

  /** A link button, or a muted "coming soon" label when the URL is empty */
  function linkButton(label, url, icon) {
    var iconHtml = icon ? '<span data-icon="' + icon + '" class="icon-sm"></span>' : "";
    if (!url) return '<span class="modal-link is-pending" aria-disabled="true">' + iconHtml + window.Site.esc(label) + " — coming soon</span>";
    return '<a class="modal-link" href="' + window.Site.esc(url) + '" target="_blank" rel="noopener noreferrer">' + iconHtml + window.Site.esc(label) + "</a>";
  }

  /* ------------------------------------------------------------------
     PROJECT DETAIL WINDOW — used by both pages.
     Buttons with data-open="project:<id>" open it. All text comes from
     data/projects.js; empty fields show "To be added".
     ------------------------------------------------------------------ */
  function projectDetail(id) {
    var S = window.Site;
    var p = (window.PROJECTS || []).filter(function (x) { return x.id === id; })[0];
    if (!p) return "";

    var tags = (p.tags || []).map(function (t) { return "<li>" + S.esc(t) + "</li>"; }).join("");

    return (
      // PROJECT IMAGE inside the window (same file as on the card)
      '<div class="modal-media">' + window.ProjectArt.slot(p, "project-image-placeholder") + "</div>" +
      '<div class="modal-content cat-' + S.esc(p.category) + '">' +
        '<p class="modal-kicker">' + S.esc(p.categoryLabel) + (p.status ? " · " + S.esc(p.status) : "") + "</p>" +
        '<h2 class="modal-title" id="modal-title">' + S.esc(p.title) + "</h2>" +
        '<p class="modal-lead">' + S.esc(p.summary) + "</p>" +
        '<div class="modal-fields">' +
          field("Problem", p.problem) +
          field("Dataset", p.dataset) +
          field("Methodology", p.methodology) +
          field("Results", p.results || "", false) +
          '<div class="modal-field"><h3>Technologies</h3><ul class="chip-list" role="list">' + tags + "</ul></div>" +
        "</div>" +
        '<div class="modal-links">' +
          linkButton("GitHub repository", p.github, "github") +
          (p.demo ? linkButton("Live demo", p.demo, "arrow") : "") +
          (p.id === "flood-cyclone" && !/research\.html/.test(location.pathname) ? '<a class="modal-link" href="research.html#thesis">Thesis details <span data-icon="arrow" class="icon-sm"></span></a>' : "") +
        "</div>" +
      "</div>"
    );
  }
  register("project", projectDetail);

  window.Interactions = {
    open: open,
    close: close,
    register: register,
    field: field,
    linkButton: linkButton
  };
})();
