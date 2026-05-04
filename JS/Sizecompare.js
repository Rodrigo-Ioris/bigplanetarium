/* =============================================================
   BigPlanetarium – sizecompare.js
   Description: Interactive planet size comparison tool.
   The Earth circle stays fixed (40px) as reference.
   The comparison planet scales relative to Earth.
   Accessibility:
     - aria-valuetext updated with planet name
     - sizeDescription paragraph announced via aria-live
   ============================================================= */

(function () {
  "use strict";

  var slider      = document.getElementById("planetSlider");
  var planetBall  = document.getElementById("sizePlanet");
  var planetLabel = document.getElementById("sizePlanetLabel");
  var nameDisplay = document.getElementById("sliderPlanetName");
  var description = document.getElementById("sizeDescription");

  // Exit if elements not found (not on explore.html)
  if (!slider || !planetBall) return;

  /* ---- Planet data ---- */
  // relativeDiameter: relative to Earth = 1.0
  // colour: CSS radial-gradient colours [light, dark]
  var planets = [
    {
      name:              "Mercury",
      relativeDiameter:  0.38,
      info:              "Mercury has a diameter of 4,880 km — only 38% of Earth's.",
      light:             "#b0b0b0",
      dark:              "#555"
    },
    {
      name:              "Venus",
      relativeDiameter:  0.95,
      info:              "Venus is almost the same size as Earth, with a diameter of 12,104 km.",
      light:             "#f5c971",
      dark:              "#a07030"
    },
    {
      name:              "Earth",
      relativeDiameter:  1.0,
      info:              "Earth has a diameter of 12,742 km — our reference size.",
      light:             "#4fc3f7",
      dark:              "#1565c0"
    },
    {
      name:              "Mars",
      relativeDiameter:  0.53,
      info:              "Mars has a diameter of 6,779 km — about 53% of Earth's.",
      light:             "#e07050",
      dark:              "#8b2500"
    },
    {
      name:              "Jupiter",
      relativeDiameter:  11.2,
      info:              "Jupiter is enormous — 11.2× Earth's diameter at 139,820 km!",
      light:             "#d4a96a",
      dark:              "#7a4510"
    },
    {
      name:              "Saturn",
      relativeDiameter:  9.45,
      info:              "Saturn's diameter is 116,460 km — 9.45× that of Earth.",
      light:             "#f0d090",
      dark:              "#a08020"
    },
    {
      name:              "Uranus",
      relativeDiameter:  4.01,
      info:              "Uranus has a diameter of 50,724 km — about 4× Earth's.",
      light:             "#90e8f0",
      dark:              "#206070"
    },
    {
      name:              "Neptune",
      relativeDiameter:  3.88,
      info:              "Neptune's diameter is 49,244 km — nearly 4× that of Earth.",
      light:             "#5080f8",
      dark:              "#102080"
    }
  ];

  // Earth reference circle is fixed at 40px
  var EARTH_PX = 40;

  // Maximum display size for very large planets (caps Jupiter/Saturn)
  var MAX_PX   = 180;

  // Update the visual comparison when slider changes
  function updateComparison() {
    var idx    = parseInt(slider.value, 10);
    var planet = planets[idx];

    // Calculate display size
    var rawPx  = Math.round(planet.relativeDiameter * EARTH_PX);
    var displayPx = Math.min(rawPx, MAX_PX);

    // Apply size and colour
    planetBall.style.width   = displayPx + "px";
    planetBall.style.height  = displayPx + "px";
    planetBall.style.background =
      "radial-gradient(circle at 35% 35%, " + planet.light + ", " + planet.dark + ")";

    // Update labels
    planetLabel.textContent = planet.name;
    nameDisplay.textContent = planet.name;

    // Update description (announced by aria-live)
    description.textContent = planet.info;

    // Update aria-valuetext for screen reader
    slider.setAttribute("aria-valuetext", planet.name);
  }

  // Listen for slider changes
  slider.addEventListener("input", updateComparison);

  // Initialise with default slider value
  updateComparison();

})();