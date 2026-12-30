(function () {
  "use strict";

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function initMotion(rootId, buttonId, label) {
    var root = document.getElementById(rootId);
    var motionButton = document.getElementById(buttonId);
    if (!root || !motionButton) return;
    var manuallyPaused = false;
    var inView = true;

    function updateMotion() {
      var paused = manuallyPaused || reducedMotion.matches;
      root.classList.toggle("is-paused", paused);
      root.classList.toggle("is-offscreen", !inView || document.hidden);
      motionButton.setAttribute("aria-pressed", String(paused));
      motionButton.setAttribute("aria-label", reducedMotion.matches
        ? "Reduced motion enabled for " + label
        : (paused ? "Resume " : "Pause ") + label);
      motionButton.querySelector("span").textContent = reducedMotion.matches
        ? "Motion reduced"
        : paused ? "Resume motion" : "Pause motion";
      motionButton.querySelector("i").className = "bi " + (paused ? "bi-play-circle" : "bi-pause-circle");
      motionButton.disabled = reducedMotion.matches;
    }

    motionButton.addEventListener("click", function () {
      manuallyPaused = !manuallyPaused;
      updateMotion();
    });
    reducedMotion.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updateMotion);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting;
        updateMotion();
      }).observe(root);
    }
    updateMotion();
  }

  initMotion("engineeringAtlas", "atlasMotionToggle", "system illustration");
  initMotion("deliverySecurity", "deliveryMotionToggle", "delivery animation");
  initMotion("heroBusinessStory", "heroMotionToggle", "hero animation");
})();
