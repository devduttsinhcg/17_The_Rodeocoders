(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    var root = document.documentElement;
    var screen = document.getElementById("opening-simulation");
    if (!screen || !root.classList.contains("has-opening-simulation")) return;

    var startedAt = performance.now();
    var minimumDuration = 3300;
    var finished = false;
    var pageContent = Array.prototype.filter.call(document.body.children, function (node) {
      return node !== screen;
    });

    pageContent.forEach(function (node) {
      node.inert = true;
      node.setAttribute("aria-hidden", "true");
    });

    function revealPage() {
      if (finished) return;
      finished = true;
      document.body.classList.add("is-revealing");
      screen.classList.add("is-leaving");
      root.classList.remove("has-opening-simulation");
      window.dispatchEvent(new Event("samjal:opening-reveal"));
      window.setTimeout(function () {
        document.body.classList.remove("is-revealing");
        screen.remove();
        pageContent.forEach(function (node) {
          node.inert = false;
          node.removeAttribute("aria-hidden");
        });
      }, 900);
    }

    function finishAfterMinimum() {
      var elapsed = performance.now() - startedAt;
      window.setTimeout(revealPage, Math.max(0, minimumDuration - elapsed));
    }

    finishAfterMinimum();
  });
})();
