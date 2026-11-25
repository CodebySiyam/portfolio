/* =====================================================================
   RESEARCH PROFILE SCRIPT — research.html
   ---------------------------------------------------------------------
   What this file does:
     initInterests()        six research-interest cards + their detail windows
     initPublications()     publication cards, filter buttons, detail windows
     initResearchProjects() research project rows (open the shared project window)

   Content comes from data/interests.js, data/publications.js and
   data/projects.js. Detail windows are provided by js/interactions.js;
   here we only "register" how each kind of window is built.
   ===================================================================== */

(function () {
  "use strict";

  var S = window.Site;
  var I = window.Interactions;
  var MY_NAME = "Md. Siyam Hossain";
  var TBA = '<em class="tba">To be added</em>';

  /** Show a value, or "To be added" when it is empty */
  function orTBA(value) { return value ? S.esc(value) : TBA; }

  /** Find an item by id in a list */
  function byId(list, id) {
    return (list || []).filter(function (x) { return x.id === id; })[0];
  }

  /** Bold my own name inside an author list */
  function highlightMe(authors) {
    return S.esc(authors).replace(S.esc(MY_NAME), '<span class="me">' + S.esc(MY_NAME) + "</span>");
  }


  /* ==================================================================
     1. RESEARCH INTERESTS
     ------------------------------------------------------------------
     Each card shows an image slot (images/research/interest-N.jpg),
     title, summary and keywords. Its "Read more" button carries
     data-open="interest:<id>"; interactions.js opens the window
     built by interestDetail() below.
     ================================================================== */
  function interestCard(item) {
    var keywords = (item.keywords || []).map(function (k) { return "<li>" + S.esc(k) + "</li>"; }).join("");
    return (
      '<article class="interest-card reveal">' +
        // RESEARCH IMAGE: images/research/interest-N.jpg (16:10) — placeholder until added
        S.placeholder("research-image-placeholder", "Illustration", item.image ? item.image + ".jpg" : "", "image", item.image, item.title) +
        '<div class="interest-card-body">' +
          '<p class="interest-num">' + S.esc(item.number) + "</p>" +
          "<h3>" + S.esc(item.title) + "</h3>" +
          '<p class="interest-summary">' + S.esc(item.summary) + "</p>" +
          '<ul class="keywords" role="list">' + keywords + "</ul>" +
          '<button class="card-open" type="button" data-open="interest:' + S.esc(item.id) + '" aria-label="Read more: ' + S.esc(item.title) + '">' +
            'Read more <span data-icon="arrow" class="icon-sm"></span></button>' +
        "</div>" +
      "</article>"
    );
  }

  /** Builds the detail window for one research interest */
  function interestDetail(id) {
    var item = byId(window.INTERESTS, id);
    if (!item) return "";

    var list = function (arr) {
      return arr && arr.length
        ? "<ul>" + arr.map(function (x) { return "<li>" + S.esc(x) + "</li>"; }).join("") + "</ul>"
        : "<p>" + TBA + "</p>";
    };

    // "Related work" buttons open the matching project window
    var related = (item.projects || []).map(function (pid) {
      var p = byId(window.PROJECTS, pid);
      return p ? '<button class="modal-link is-ghost" type="button" data-open="project:' + S.esc(p.id) + '">' + S.esc(p.title) + "</button>" : "";
    }).join("");

    return (
      '<div class="modal-content">' +
        '<p class="modal-kicker">Research interest · ' + S.esc(item.number) + "</p>" +
        '<h2 class="modal-title" id="modal-title">' + S.esc(item.title) + "</h2>" +
        '<p class="modal-lead">' + S.esc(item.detail || item.summary) + "</p>" +
        '<div class="modal-fields">' +
          '<div class="modal-field"><h3>Questions that interest me</h3>' + list(item.questions) + "</div>" +
          '<div class="modal-field"><h3>Methods</h3>' + list(item.methods) + "</div>" +
        "</div>" +
        (related ? '<div class="modal-field" style="margin-top:22px"><h3>Related work</h3><div class="modal-links" style="margin-top:8px">' + related + "</div></div>" : "") +
      "</div>"
    );
  }

  function initInterests() {
    var grid = document.getElementById("interest-grid");
    if (!grid || !window.INTERESTS) return;
    grid.innerHTML = window.INTERESTS.map(interestCard).join("");
    S.injectIcons(grid);
    I.register("interest", interestDetail);
  }


  /* ==================================================================
     2. PUBLICATIONS
     ------------------------------------------------------------------
     Cards show the essentials; "Full record" opens a window with the
     abstract, DOI, paper link and contribution. Empty fields show
     "To be added" — nothing is invented.
     ================================================================== */
  function statusBadge(status) {
    if (!status) return '<span class="badge" title="Publication status to be added">Status TBA</span>';
    var s = status.toLowerCase();
    var cls = "badge";
    if (s === "accepted") cls += " badge-accepted";
    else if (s === "published") cls += " badge-published";
    else if (s.indexOf("review") !== -1) cls += " badge-review";
    return '<span class="' + cls + '">' + S.esc(status) + "</span>";
  }

  function isFirstAuthor(p) { return /^first/i.test(p.role || ""); }

  function metricsHtml(p) {
    if (!p.metrics || !p.metrics.length) return "";
    return '<div class="pub-metrics">' + p.metrics.map(function (m) {
      return "<div>" + S.esc(m.label) + "<strong>" + S.esc(m.value) + "</strong></div>";
    }).join("") + "</div>";
  }

  function publicationCard(p) {
    return (
      '<li class="pub reveal" data-first="' + isFirstAuthor(p) + '" data-status="' + S.esc((p.status || "").toLowerCase()) + '">' +
        '<div class="pub-side">' +
          '<p class="pub-year' + (p.year ? "" : " is-tba") + '">' + (p.year ? S.esc(p.year) : "Year TBA") + "</p>" +
          statusBadge(p.status) +
        "</div>" +
        "<div>" +
          '<h3 class="pub-title">' + S.esc(p.title) + "</h3>" +
          '<p class="pub-authors">' + (p.authors ? highlightMe(p.authors) : TBA) + "</p>" +
          '<p class="pub-venue">' + (p.venue ? S.esc(p.venue) : "Venue to be added") + "</p>" +
          metricsHtml(p) +
          '<p class="pub-meta">' +
            '<span class="pub-role">' + orTBA(p.role) + "</span>" +
            '<button class="card-open" type="button" data-open="publication:' + S.esc(p.id) + '" aria-label="Full record: ' + S.esc(p.title) + '">' +
              'Full record <span data-icon="arrow" class="icon-sm"></span></button>' +
          "</p>" +
        "</div>" +
      "</li>"
    );
  }

  /** Builds the detail window for one publication */
  function publicationDetail(id) {
    var p = byId(window.PUBLICATIONS, id);
    if (!p) return "";

    var doi = p.doi
      ? '<a href="https://doi.org/' + S.esc(p.doi) + '" target="_blank" rel="noopener noreferrer">' + S.esc(p.doi) + "</a>"
      : "";

    return (
      // PUBLICATION GRAPHIC: optional image at images/research/pub-<id>.jpg (2:1)
      '<div class="modal-media">' +
        S.placeholder("research-image-placeholder", "Publication graphic", "images/research/pub-" + p.id + ".jpg", "doc", "images/research/pub-" + p.id, p.title) +
      "</div>" +
      '<div class="modal-content">' +
        '<p class="modal-kicker">' + (p.status ? S.esc(p.status) : "Status to be added") + " · " + orTBA(p.role) + "</p>" +
        '<h2 class="modal-title" id="modal-title">' + S.esc(p.title) + "</h2>" +
        '<div class="modal-fields">' +
          I.field("Authors", p.authors ? highlightMe(p.authors) : "", true) +
          I.field("Venue", p.venue) +
          I.field("Year", p.year) +
          I.field("Abstract", p.abstract) +
          I.field("My contribution", p.contribution) +
          I.field("DOI", doi, true) +
          (p.metrics && p.metrics.length ? '<div class="modal-field"><h3>Reported metrics</h3>' + metricsHtml(p) + "</div>" : "") +
        "</div>" +
        '<div class="modal-links">' + I.linkButton("Read the paper", p.link, "doc") + "</div>" +
      "</div>"
    );
  }

  function initPublications() {
    var list = document.getElementById("pub-list");
    if (!list || !window.PUBLICATIONS) return;

    list.innerHTML = window.PUBLICATIONS.map(publicationCard).join("");
    S.injectIcons(list);
    I.register("publication", publicationDetail);

    // Filter buttons: decide which cards stay visible
    var filters = [
      { key: "all", label: "All" },
      { key: "first", label: "First author" },
      { key: "co", label: "Co-author" },
      { key: "accepted", label: "Accepted / published" }
    ];

    S.renderFilters(document.getElementById("pub-filters"), filters, function (key) {
      S.$all(".pub", list).forEach(function (item) {
        var first = item.getAttribute("data-first") === "true";
        var status = item.getAttribute("data-status");
        var show =
          key === "all" ||
          (key === "first" && first) ||
          (key === "co" && !first) ||
          (key === "accepted" && (status === "accepted" || status === "published"));
        item.classList.toggle("is-hidden", !show);
        if (show) item.classList.add("is-visible");
      });
    });
  }


  /* ==================================================================
     3. RESEARCH PROJECTS
     The thesis is listed first. "View details" opens the same project
     window as the main page (registered in js/interactions.js).
     ================================================================== */
  function researchProject(p) {
    var tags = (p.tags || []).map(function (t) { return "<li>" + S.esc(t) + "</li>"; }).join("");
    return (
      '<article class="rproject reveal cat-' + S.esc(p.category) + '">' +
        // PROJECT IMAGE: animated illustration until images/projects/<id>.jpg exists
        "<div>" + window.ProjectArt.slot(p, "research-image-placeholder") + "</div>" +
        "<div>" +
          '<p class="rproject-cat">' + S.esc(p.categoryLabel) + "</p>" +
          "<h3>" + S.esc(p.title) + "</h3>" +
          '<p class="rproject-note">' + S.esc(p.researchNote || p.summary) + "</p>" +
          '<ul class="keywords" role="list">' + tags + "</ul>" +
        "</div>" +
        '<div class="rproject-side">' +
          '<span class="rproject-status">' + S.esc(p.status || "Project") + "</span>" +
          '<button class="card-open" type="button" data-open="project:' + S.esc(p.id) + '" aria-label="View details: ' + S.esc(p.title) + '">' +
            'View details <span data-icon="arrow" class="icon-sm"></span></button>' +
        "</div>" +
      "</article>"
    );
  }

  function initResearchProjects() {
    var list = document.getElementById("rproject-list");
    if (!list || !window.PROJECTS) return;

    var items = window.PROJECTS.filter(function (p) { return p.showOnResearch; });
    items.sort(function (a, b) { return (b.id === "flood-cyclone") - (a.id === "flood-cyclone"); });

    list.innerHTML = items.map(researchProject).join("");
    S.injectIcons(list);
    window.ProjectArt.observe(list);
  }


  /* ==================================================================
     START — build content, then shared setup (nav, links, scroll
     animations, images). observeReveals runs inside Site.init().
     ================================================================== */
  initInterests();
  initPublications();
  initResearchProjects();
  S.init();
})();
