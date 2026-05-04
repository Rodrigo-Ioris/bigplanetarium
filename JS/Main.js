/* =============================================================
   BigPlanetarium – main.js
   Description: Shared JavaScript for all pages.
   Features:
     1. Mobile hamburger navigation toggle
     2. Animated star canvas background
     3. Planet filter tabs (planets.html only)
   ============================================================= */


/* ---------------------------------------------------------------
   1. MOBILE NAVIGATION TOGGLE
   Runs on all pages. Toggles the nav open/closed on mobile
   and updates aria-expanded for screen reader accessibility.
--------------------------------------------------------------- */
(function () {
  "use strict";

  var toggleBtn = document.getElementById("navToggle");
  var nav       = document.getElementById("main-nav");

  if (!toggleBtn || !nav) return;

  /* Open / close the menu when the hamburger button is clicked */
  toggleBtn.addEventListener("click", function () {
    var isOpen = nav.classList.contains("open");
    nav.classList.toggle("open");
    toggleBtn.setAttribute("aria-expanded", String(!isOpen));
    toggleBtn.setAttribute(
      "aria-label",
      isOpen ? "Open navigation menu" : "Close navigation menu"
    );
  });

  /* Close the menu when any nav link is clicked (mobile UX) */
  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      nav.classList.remove("open");
      toggleBtn.setAttribute("aria-expanded", "false");
      toggleBtn.setAttribute("aria-label", "Open navigation menu");
    });
  });

  /* Close the menu when Escape key is pressed (keyboard accessibility) */
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("open")) {
      nav.classList.remove("open");
      toggleBtn.setAttribute("aria-expanded", "false");
      toggleBtn.focus(); /* Return focus to the button */
    }
  });

})();


/* ---------------------------------------------------------------
   2. ANIMATED STAR CANVAS
   Runs on any page that has a <canvas id="starCanvas"> element.
   Respects prefers-reduced-motion: stops animating if the user
   has enabled reduced motion in their OS settings (WCAG 2.3.3).
--------------------------------------------------------------- */
(function () {
  "use strict";

  var canvas = document.getElementById("starCanvas");
  if (!canvas) return;

  var ctx    = canvas.getContext("2d");
  var stars  = [];
  var NUM    = 160;

  /* Check if user prefers reduced motion */
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Make canvas fill its parent element */
  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }

  /* Create one star with random position, size and twinkle speed */
  function makeStar() {
    return {
      x:       Math.random() * canvas.width,
      y:       Math.random() * canvas.height,
      r:       Math.random() * 1.4 + 0.3,
      opacity: Math.random(),
      speed:   Math.random() * 0.008 + 0.003,
      dir:     Math.random() > 0.5 ? 1 : -1
    };
  }

  /* Build the full array of stars */
  function init() {
    stars = [];
    for (var i = 0; i < NUM; i++) { stars.push(makeStar()); }
  }

  /* Draw all stars and update their opacity (twinkle effect) */
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(function (s) {
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(228,232,255," + s.opacity + ")";
      ctx.fill();

      /* Only animate if reduced motion is not preferred */
      if (!reducedMotion) {
        s.opacity += s.speed * s.dir;
        if (s.opacity >= 1) s.dir = -1;
        if (s.opacity <= 0) s.dir =  1;
      }
    });
  }

  /* Animation loop */
  function loop() {
    draw();
    if (!reducedMotion) requestAnimationFrame(loop);
  }

  resize();
  init();
  loop();

  window.addEventListener("resize", function () { resize(); init(); });

})();


/* ---------------------------------------------------------------
   3. PLANET FILTER TABS
   Runs only on planets.html (checks for .tab-btn elements first).
   Filters the planet grid by the data-type attribute on each card.
   Updates aria-selected on tabs and announces results to screen
   readers via an aria-live region (WCAG 4.1.3).
--------------------------------------------------------------- */
(function () {
  "use strict";

  /* Grab all tab buttons and planet cards */
  var tabs   = document.querySelectorAll(".tab-btn");
  var cards  = document.querySelectorAll(".planet-card");
  var status = document.getElementById("filter-status");

  /* Exit immediately if not on the planets page */
  if (tabs.length === 0 || cards.length === 0) return;

  /* Add a click listener to each tab button */
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {

      /* Get the filter value from the data-filter attribute */
      var filter = tab.getAttribute("data-filter");

      /* --- Update tab states --- */
      tabs.forEach(function (t) {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      /* --- Show or hide planet cards --- */
      var count = 0;
      cards.forEach(function (card) {
        var type = card.getAttribute("data-type");

        if (filter === "all" || type === filter) {
          /* Show this card */
          card.classList.remove("hidden");
          card.style.display = ""; /* make sure display is reset */
          count++;
        } else {
          /* Hide this card */
          card.classList.add("hidden");
          card.style.display = "none";
        }
      });

      /* --- Announce result to screen readers --- */
      if (status) {
        var label = tab.textContent.trim();
        status.textContent =
          "Showing " + count + " " + label +
          (count !== 1 ? " planets." : " planet.");
      }

    });
  });

})();