/* =====================================================================
   PROJECT ILLUSTRATIONS — small animated line drawings, one per project
   ---------------------------------------------------------------------
   Shown inside each project's image slot UNTIL you add a real
   screenshot (images/projects/<id>.jpg). When the screenshot exists,
   js/common.js puts it on top and the illustration is hidden.

   - Drawn as SVG in the project's category colour (CSS variable --cat).
   - Animations only run while the illustration is on screen
     (IntersectionObserver below) and stop completely for visitors who
     prefer reduced motion.
   - They are illustrations, not results: no real data is shown.

   Used by js/main.js, js/research.js and js/interactions.js.
   To add art for a new project: add a function to ART below whose
   name is the project's id.
   ===================================================================== */

(function () {
  "use strict";

  var W = 320, H = 200; // drawing size (16:10)

  /* Faint background grid shared by every illustration */
  function grid(step) {
    var out = "";
    for (var x = step; x < W; x += step) out += '<line x1="' + x + '" y1="0" x2="' + x + '" y2="' + H + '"/>';
    for (var y = step; y < H; y += step) out += '<line x1="0" y1="' + y + '" x2="' + W + '" y2="' + y + '"/>';
    return '<g class="art-grid">' + out + "</g>";
  }

  var ART = {

    /* ---- MethaneHunter: satellite passes over, beam finds a rising plume ---- */
    methanehunter: function () {
      var orbit = "M-30 36 Q160 2 350 36";
      return (
        grid(20) +
        '<path class="art-line" d="M0 162 C60 152 110 170 170 160 S270 150 320 164"/>' +
        // plume: rings spreading on the ground + a wisp rising
        '<g transform="translate(196 158)">' +
          '<ellipse class="art-ring" rx="16" ry="6" style="--i:0"/>' +
          '<ellipse class="art-ring" rx="16" ry="6" style="--i:1"/>' +
          '<ellipse class="art-ring" rx="16" ry="6" style="--i:2"/>' +
          '<path class="art-wisp" d="M0 0 C-8 -18 10 -30 2 -50 S12 -76 2 -96"/>' +
          '<circle class="art-dot" r="3"/>' +
        "</g>" +
        // orbit path + satellite with its sensing beam
        '<path class="art-dash" d="' + orbit + '"/>' +
        '<g class="art-sat">' +
          '<path class="art-beam" d="M0 4 L-18 118 L18 118 Z"/>' +
          '<rect class="art-solid" x="-5" y="-4" width="10" height="8" rx="1.5"/>' +
          '<rect class="art-panel" x="-19" y="-2.5" width="11" height="5"/>' +
          '<rect class="art-panel" x="8" y="-2.5" width="11" height="5"/>' +
          '<animateMotion dur="9s" repeatCount="indefinite" path="' + orbit + '"/>' +
        "</g>" +
        '<text class="art-label" x="12" y="190">CH₄ · satellite monitoring</text>'
      );
    },

    /* ---- Plastic Waste: items ride a conveyor; detection boxes lock on ---- */
    "plastic-waste": function () {
      function items(offset) {
        var bottle = '<g transform="translate(' + (offset + 30) + ' 112)">' +
          '<rect class="art-shape" x="0" y="8" width="16" height="30" rx="5"/><rect class="art-shape" x="5" y="0" width="6" height="9" rx="1.5"/>' +
          '<rect class="art-box" x="-6" y="-6" width="28" height="50" rx="2" pathLength="1"/><rect class="art-tag" x="-6" y="-17" width="38" height="11" rx="2"/><text class="art-tagtext" x="-2" y="-8.5">bottle</text></g>';
        var cup = '<g transform="translate(' + (offset + 120) + ' 122)">' +
          '<path class="art-shape" d="M0 0 H26 L22 28 H4 Z"/>' +
          '<rect class="art-box" x="-6" y="-6" width="38" height="40" rx="2" pathLength="1" style="--i:1"/><rect class="art-tag" x="-6" y="-17" width="28" height="11" rx="2"/><text class="art-tagtext" x="-2" y="-8.5">cup</text></g>';
        var bag = '<g transform="translate(' + (offset + 200) + ' 116)">' +
          '<path class="art-shape" d="M4 10 Q0 34 6 36 H30 Q36 34 32 10 Z M10 10 Q10 0 18 0 Q26 0 26 10"/>' +
          '<rect class="art-box" x="-6" y="-6" width="48" height="48" rx="2" pathLength="1" style="--i:2"/><rect class="art-tag" x="-6" y="-17" width="28" height="11" rx="2"/><text class="art-tagtext" x="-2" y="-8.5">bag</text></g>';
        return bottle + cup + bag;
      }
      var rollers = "";
      for (var x = 10; x < W; x += 34) rollers += '<circle class="art-line" cx="' + x + '" cy="164" r="5"/>';
      return (
        grid(20) +
        '<line class="art-line" x1="0" y1="157" x2="' + W + '" y2="157"/>' + rollers +
        // two copies side by side → seamless loop when shifted by 320px
        '<g class="art-conveyor">' + items(0) + items(320) + "</g>" +
        '<text class="art-label" x="12" y="24">YOLOv8 · object detection</text>'
      );
    },

    /* ---- ChashiBondhu AI: a sprout grows while a farmer–assistant chat appears ---- */
    chashibondhu: function () {
      var rows = "";
      for (var i = 0; i < 6; i++) rows += '<path class="art-line" d="M' + (i * 28 - 10) + ' 200 L' + (70 + i * 10) + ' 132"/>';
      return (
        grid(20) +
        '<line class="art-line" x1="0" y1="132" x2="170" y2="132"/>' + rows +
        // sprout
        '<g transform="translate(92 132)">' +
          '<path class="art-stem" pathLength="1" d="M0 0 C0 -14 -2 -26 2 -44"/>' +
          '<path class="art-leaf l1" d="M1 -26 C-16 -30 -22 -42 -20 -48 C-8 -46 0 -38 1 -26 Z"/>' +
          '<path class="art-leaf l2" d="M2 -36 C16 -42 24 -54 22 -60 C10 -58 2 -50 2 -36 Z"/>' +
        "</g>" +
        // chat bubbles (farmer question → assistant answer)
        '<g class="art-bubble b1"><rect class="art-shape" x="178" y="34" width="112" height="26" rx="8"/><line class="art-text" x1="190" y1="47" x2="270" y2="47"/></g>' +
        '<g class="art-bubble b2"><rect class="art-fill" x="196" y="70" width="112" height="40" rx="8"/><line class="art-text strong" x1="208" y1="84" x2="294" y2="84"/><line class="art-text strong" x1="208" y1="96" x2="268" y2="96"/></g>' +
        '<g class="art-bubble b3"><rect class="art-shape" x="178" y="120" width="44" height="22" rx="8"/>' +
          '<circle class="art-typing" cx="191" cy="131" r="2.5" style="--i:0"/><circle class="art-typing" cx="200" cy="131" r="2.5" style="--i:1"/><circle class="art-typing" cx="209" cy="131" r="2.5" style="--i:2"/></g>' +
        // small market-price line
        '<polyline class="art-spark" pathLength="1" points="182,182 204,174 222,178 242,164 262,168 286,154 304,158"/>' +
        '<text class="art-label" x="182" y="196">market</text>'
      );
    },

    /* ---- Biodiversity: a road cuts through; habitat patches drift apart ---- */
    biodiversity: function () {
      var dotsL = [[70, 70], [96, 98], [58, 120], [110, 66], [84, 140]];
      var dotsR = [[210, 64], [238, 96], [220, 132], [256, 120], [196, 110]];
      function dots(list, k) {
        return list.map(function (d, i) { return '<circle class="art-species" cx="' + d[0] + '" cy="' + d[1] + '" r="3" style="--i:' + (i + k) + '"/>'; }).join("");
      }
      return (
        grid(20) +
        '<g class="art-patch left">' +
          '<path class="art-area" d="M40 80 C40 50 90 40 120 58 C150 76 140 120 120 140 C96 166 50 160 44 130 C40 115 40 100 40 80 Z"/>' + dots(dotsL, 0) +
        "</g>" +
        '<g class="art-patch right">' +
          '<path class="art-area" d="M184 72 C196 44 250 40 272 64 C292 86 284 132 262 148 C236 164 196 152 186 126 C180 110 178 90 184 72 Z"/>' + dots(dotsR, 3) +
        "</g>" +
        '<path class="art-road" pathLength="1" d="M156 0 C150 50 170 110 158 200"/>' +
        '<path class="art-roadline" d="M156 0 C150 50 170 110 158 200"/>' +
        '<text class="art-label" x="12" y="190">habitat fragmentation</text>'
      );
    },

    /* ---- Carbon Footprint: explanation bars grow from a centre line ---- */
    "carbon-footprint": function () {
      var rows = [["Traditional", 96, 1], ["Digital", 58, 1], ["AI use", 34, -1], ["Other", 22, 1]];
      var out = '<line class="art-axis" x1="176" y1="30" x2="176" y2="172"/>';
      rows.forEach(function (r, i) {
        var y = 42 + i * 32;
        var x = r[2] > 0 ? 176 : 176 - r[1];
        out += '<text class="art-feat" x="' + (r[2] > 0 ? 166 : 186) + '" y="' + (y + 11) + '" text-anchor="' + (r[2] > 0 ? "end" : "start") + '">' + r[0] + "</text>";
        out += '<rect class="art-bar ' + (r[2] > 0 ? "pos" : "neg") + '" x="' + x + '" y="' + y + '" width="' + r[1] + '" height="15" rx="2" style="--i:' + i + '"/>';
      });
      return grid(20) + out + '<text class="art-label" x="12" y="190">explainable ML · illustrative</text>';
    },

    /* ---- Flood–Cyclone thesis: grid cells fill in; a cyclone turns offshore ---- */
    "flood-cyclone": function () {
      function coastY(x) { return 128 + Math.sin(x / 34) * 9 + Math.sin(x / 11) * 3 + (x > 200 ? (x - 200) * 0.12 : 0); }
      var coast = "M0 " + coastY(0).toFixed(1);
      for (var x = 4; x <= W; x += 4) coast += " L" + x + " " + coastY(x).toFixed(1);
      var cells = "";
      for (var cy = 14; cy < 150; cy += 14) {
        for (var cx = 14; cx < W - 10; cx += 14) {
          var shore = coastY(cx + 6);
          if (cy + 12 > shore - 2) continue;
          var v = Math.max(0.12, 1 - (shore - cy) / 140);  // closer to the coast = stronger
          cells += '<rect class="art-cell" x="' + cx + '" y="' + cy + '" width="12" height="12" style="--v:' + v.toFixed(2) + ";--i:" + Math.round(cx / 14) + '"/>';
        }
      }
      return (
        '<g class="art-cells">' + cells + "</g>" +
        '<path class="art-coast" d="' + coast + '"/>' +
        '<path class="art-wave" d="M10 168 q10 -5 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0"/>' +
        '<path class="art-wave" d="M30 182 q10 -5 20 0 t20 0 t20 0 t20 0 t20 0"/>' +
        '<g transform="translate(262 170)"><g class="art-cyclone">' +
          '<circle class="art-dot" r="4"/>' +
          '<path d="M0 -12 C9 -12 14 -4 12 5 M0 12 C-9 12 -14 4 -12 -5"/>' +
          '<path d="M0 -22 C16 -22 24 -8 21 8 M0 22 C-16 22 -24 8 -21 -8" opacity=".5"/>' +
        "</g></g>" +
        '<text class="art-label" x="12" y="194">250 m grid · coastal Bangladesh</text>'
      );
    }
  };

  /** SVG for a project id (empty string if there is no art for it) */
  function build(id) {
    var fn = ART[id];
    if (!fn) return "";
    return '<svg class="project-art" viewBox="0 0 ' + W + " " + H + '" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + fn() + "</svg>";
  }

  /** A complete image slot: illustration now, screenshot when the file exists.
      cls = placeholder class, e.g. "project-image-placeholder" */
  function slot(p, cls) {
    var esc = window.Site.esc;
    var art = build(p.id);
    return (
      '<div class="' + cls + ' art-slot cat-' + esc(p.category) + '"' +
        (p.image ? ' data-img="' + esc(p.image) + '" data-alt="Screenshot of ' + esc(p.title) + '"' : "") + ">" +
        (art || '<span class="ph-label">Project image</span>') +
        // PROJECT IMAGE: ADD <id> SCREENSHOT → images/projects/<id>.jpg
        (p.image ? '<span class="art-hint">Screenshot: ' + esc(p.image) + ".jpg</span>" : "") +
      "</div>"
    );
  }

  /* ---------- Play only while visible ----------
     CSS animations inside .project-art are paused unless the SVG has
     .is-playing. SMIL animations (the satellite) are paused with
     pauseAnimations(). This keeps the page light on laptops & phones. */
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var observer = null;

  function setPlaying(svg, on) {
    svg.classList.toggle("is-playing", on);
    if (svg.pauseAnimations) { if (on) svg.unpauseAnimations(); else svg.pauseAnimations(); }
  }

  function observe(root) {
    var svgs = Array.prototype.slice.call((root || document).querySelectorAll("svg.project-art"));
    if (reduce || !("IntersectionObserver" in window)) {
      svgs.forEach(function (s) { setPlaying(s, !reduce); });
      return;
    }
    if (!observer) {
      observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { setPlaying(e.target, e.isIntersecting); });
      }, { threshold: 0.1 });
    }
    svgs.forEach(function (s) { setPlaying(s, false); observer.observe(s); });
  }

  window.ProjectArt = { build: build, slot: slot, observe: observe };
})();
