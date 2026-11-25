/* =====================================================================
   COMMON — shared helpers for both pages
   ---------------------------------------------------------------------
   Exposes a single global object `Site` with small reusable functions.
   Loaded after data/site.js and before main.js / research.js.
   ===================================================================== */

(function () {
  "use strict";

  /* ---------- Inline SVG icons (no external icon library needed) ---------- */
  var ICONS = {
    github:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.9 10.9 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>',
    linkedin:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>',
    scholar:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2 1 9l4 2.55V17c0 2.21 3.13 4 7 4s7-1.79 7-4v-5.45L21 10.3V16h2V9L12 2Zm5 15c0 .9-2.06 2-5 2s-5-1.1-5-2v-4.18L12 16l5-3.18V17Zm-5-3.37L4.73 9 12 4.37 19.27 9 12 13.63Z"/></svg>',
    orcid:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24ZM8.06 17.4H6.6V7.5h1.46v9.9Zm-.73-11.15a.97.97 0 1 1 0-1.94.97.97 0 0 1 0 1.94Zm10.4 6.07c0 2.86-1.87 5.08-5.3 5.08H9.62V7.5h2.86c3.4 0 5.25 2.2 5.25 4.82Zm-1.5 0c0-2.02-1.24-3.5-3.88-3.5h-1.27v7.28h1.33c2.47 0 3.82-1.5 3.82-3.78Z"/></svg>',
    researchgate:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 3h18v18H3V3Zm7.9 13.6h1.66l-2.14-3.13c1.03-.42 1.6-1.25 1.6-2.27 0-1.53-1.18-2.4-3.05-2.4H6.6v7.8h1.46v-2.9h1.03l1.8 2.9ZM8.06 12.4V10h.83c1.02 0 1.6.4 1.6 1.2 0 .78-.6 1.2-1.6 1.2h-.83Zm9.1 4.36c1.13 0 1.88-.36 2.24-.66v-3.02h-2.16v1.08h.86v1.25c-.17.1-.47.17-.83.17-.96 0-1.5-.77-1.5-2.13 0-1.28.53-2.12 1.47-2.12.5 0 .85.17 1.12.45l.85-.82c-.42-.48-1.06-.82-2.02-.82-1.73 0-2.88 1.29-2.88 3.33 0 2.1 1.07 3.29 2.85 3.29Z"/></svg>',
    mail:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/></svg>',
    arrow:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
    download:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14"/></svg>',
    image:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="m21 16-5-5-9 9"/></svg>',
    user:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
    map:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Z"/><path d="M9 4v14M15 6v14"/></svg>',
    doc:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8l-5-5Z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg>'
  };

  /* ---------- Tiny helpers ---------- */
  function $(selector, root) { return (root || document).querySelector(selector); }
  function $all(selector, root) { return Array.prototype.slice.call((root || document).querySelectorAll(selector)); }

  /** Escape text before inserting it into HTML strings. */
  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function isExternal(url) { return /^https?:\/\//i.test(url); }

  /**
   * Markup for an image placeholder.
   * @param {string} cls   placeholder class, e.g. "project-image-placeholder"
   * @param {string} label short uppercase label
   * @param {string} hint  optional helper text
   * @param {string} icon  key from ICONS (default "image")
   */
  function placeholder(cls, label, hint, icon, imgPath, alt) {
    // If imgPath is given, loadImageSlots() will swap in the real image
    // automatically once the file exists in the images/ folder.
    var data = imgPath ? ' data-img="' + esc(imgPath) + '" data-alt="' + esc(alt || label) + '"' : "";
    return (
      '<div class="' + cls + ' ph-corners"' + data + ' role="img" aria-label="' + esc(label) + ' (image coming soon)">' +
        '<span class="ph-icon">' + ICONS[icon || "image"] + "</span>" +
        '<span class="ph-label">' + esc(label) + "</span>" +
        (hint ? '<span class="ph-hint">' + esc(hint) + "</span>" : "") +
      "</div>"
    );
  }

  /* ---------- Automatic images ----------
     Any element with  data-img="images/profile/profile"  is an image slot.
     We try to load that path with each common extension. If a file is
     found, it is placed inside the slot and the placeholder text hides.
     If nothing is found, the placeholder simply stays — no broken image.

     Example in HTML:
       <div class="profile-image-placeholder" data-img="images/profile/profile"
            data-alt="Portrait of Md. Siyam Hossain"> …placeholder… </div>  */
  // The extension tried when data-img has none. Each empty slot makes one
  // request, which shows as a harmless "404" in the browser console until
  // you add the photo. To use PNG/WebP, write the extension in data-img,
  // e.g. data-img="images/education/university-logo.png".
  var IMAGE_EXTENSIONS = [".jpg"];

  function loadImageSlots(root) {
    $all("[data-img]", root).forEach(function (slot) {
      if (slot.getAttribute("data-img-done")) return; // already handled
      slot.setAttribute("data-img-done", "1");

      var base = slot.getAttribute("data-img");
      // If the path already has an extension, try only that one
      var candidates = /\.(jpe?g|png|webp|gif|svg)$/i.test(base)
        ? [base]
        : IMAGE_EXTENSIONS.map(function (ext) { return base + ext; });

      (function tryNext(i) {
        if (i >= candidates.length) return;           // nothing found → keep placeholder
        var img = new Image();
        img.onload = function () {
          img.className = "slot-image";
          img.alt = slot.getAttribute("data-alt") || "";
          img.decoding = "async";
          slot.appendChild(img);
          slot.classList.add("has-image");            // CSS hides the placeholder text
          slot.removeAttribute("role");
          slot.removeAttribute("aria-label");
          slot.dispatchEvent(new CustomEvent("imageloaded", { detail: img, bubbles: true }));
        };
        img.onerror = function () { tryNext(i + 1); };
        img.src = candidates[i];
      })(0);
    });
  }

  /* ---------- Links from data/site.js ----------
     <a data-link="github">…</a>  → href filled in automatically.
     Empty URLs become a non-clickable "coming soon" link. */
  function hydrateLinks() {
    var links = (window.SITE && window.SITE.links) || {};

    $all("[data-link]").forEach(function (a) {
      var key = a.getAttribute("data-link");
      var url = links[key];

      if (url) {
        a.setAttribute("href", url);
        if (isExternal(url)) {
          a.setAttribute("target", "_blank");
          a.setAttribute("rel", "noopener noreferrer");
        }
        if (key === "cv") a.setAttribute("download", "");
      } else {
        a.removeAttribute("href");
        a.classList.add("is-pending");
        a.setAttribute("aria-disabled", "true");
        a.setAttribute("title", "Link coming soon");
        if (!a.hasAttribute("data-no-note")) {
          var note = document.createElement("span");
          note.className = "pending-note";
          note.textContent = "(soon)";
          a.appendChild(note);
        }
      }
    });
  }

  /* <span data-icon="github"></span> → inline SVG */
  function injectIcons(root) {
    $all("[data-icon]", root).forEach(function (el) {
      var name = el.getAttribute("data-icon");
      if (ICONS[name] && !el.firstElementChild) el.innerHTML = ICONS[name];
    });
  }

  /* ---------- Navigation: sticky state, mobile menu, active link ---------- */
  function initNav() {
    var header = $(".site-header");
    var toggle = $(".nav-toggle");
    var menu = $("#primary-menu");

    // Header style after scrolling a little
    function onScroll() {
      if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Mobile hamburger
    function setOpen(open) {
      if (!toggle || !menu) return;
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      menu.classList.toggle("is-open", open);
      document.body.classList.toggle("menu-open", open);
    }

    if (toggle && menu) {
      toggle.addEventListener("click", function () {
        setOpen(toggle.getAttribute("aria-expanded") !== "true");
      });
      // Close after choosing a link
      $all("a", menu).forEach(function (a) {
        a.addEventListener("click", function () { setOpen(false); });
      });
      // Close with Escape
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && menu.classList.contains("is-open")) {
          setOpen(false);
          toggle.focus();
        }
      });
      // Reset when resizing to desktop
      window.matchMedia("(min-width: 1024px)").addEventListener("change", function (mq) {
        if (mq.matches) setOpen(false);
      });
    }

    // Highlight the menu link of the section currently in view
    var navLinks = $all('#primary-menu a[href^="#"]');
    var sections = navLinks
      .map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); })
      .filter(Boolean);

    if (!("IntersectionObserver" in window) || !sections.length) return;

    // Animated indicator: one small bar that slides under the active link
    // (desktop only — hidden by CSS in the mobile menu)
    var indicator = null;
    if (menu) {
      indicator = document.createElement("span");
      indicator.className = "nav-indicator";
      indicator.setAttribute("aria-hidden", "true");
      menu.appendChild(indicator);
    }
    function moveIndicator(link) {
      if (!indicator) return;
      if (!link) { indicator.style.opacity = "0"; return; }
      indicator.style.opacity = "1";
      indicator.style.width = link.offsetWidth + "px";
      indicator.style.transform = "translateX(" + link.offsetLeft + "px)";
    }
    window.addEventListener("resize", function () { moveIndicator(menu && menu.querySelector("a.is-active")); });

    // Watch each section; when one crosses the middle of the screen,
    // mark its menu link as active and slide the indicator to it.
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var activeLink = null;
          navLinks.forEach(function (a) {
            var active = a.getAttribute("href") === "#" + entry.target.id;
            a.classList.toggle("is-active", active);
            if (active) { a.setAttribute("aria-current", "true"); activeLink = a; }
            else a.removeAttribute("aria-current");
          });
          moveIndicator(activeLink);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach(function (s) { observer.observe(s); });
  }

  /* ---------- Fade-in on scroll ---------- */
  var revealObserver = null;

  function observeReveals(root) {
    // Containers marked data-stagger: give their children increasing delays
    // so cards appear one after another (0ms, 90ms, 180ms, 270ms, then repeat).
    $all("[data-stagger]", root).concat(root && root.hasAttribute && root.hasAttribute("data-stagger") ? [root] : [])
      .forEach(function (box) {
        $all(":scope > .reveal", box).forEach(function (child, i) {
          if (!child.style.getPropertyValue("--d")) child.style.setProperty("--d", (i % 4) * 90 + "ms");
        });
      });

    var items = $all(".reveal:not(.is-visible)", root);
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              var el = entry.target;
              el.classList.add("is-visible");
              revealObserver.unobserve(el);
              // After the fade-in, drop .reveal so hover transforms aren't overridden
              setTimeout(function () { el.classList.remove("reveal"); }, 1300);
            }
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
      );
    }
    items.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---------- Generic filter buttons ----------
     Renders buttons into `container`, calls onChange(key) on click. */
  function renderFilters(container, options, onChange) {
    if (!container) return;
    container.innerHTML = options
      .map(function (opt, i) {
        return (
          '<button type="button" class="filter-btn' + (i === 0 ? " is-active" : "") +
          '" data-filter="' + esc(opt.key) + '" aria-pressed="' + (i === 0) + '">' +
          esc(opt.label) + "</button>"
        );
      })
      .join("");

    container.addEventListener("click", function (e) {
      var btn = e.target.closest(".filter-btn");
      if (!btn) return;
      $all(".filter-btn", container).forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", String(on));
      });
      onChange(btn.getAttribute("data-filter"));
    });
  }

  function setYear() {
    $all("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
  }

  /* Run the shared setup on every page */
  function init() {
    hydrateLinks();
    injectIcons();
    initNav();
    observeReveals();
    loadImageSlots();
    setYear();
  }

  window.Site = {
    icons: ICONS,
    $: $,
    $all: $all,
    esc: esc,
    isExternal: isExternal,
    placeholder: placeholder,
    loadImageSlots: loadImageSlots,
    injectIcons: injectIcons,
    observeReveals: observeReveals,
    renderFilters: renderFilters,
    init: init
  };
})();
