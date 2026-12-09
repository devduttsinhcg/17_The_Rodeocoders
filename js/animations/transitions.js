(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.documentElement.classList.remove("route-entering");
      return;
    }
    if (document.documentElement.classList.contains("route-entering")) {
      window.setTimeout(function () { document.documentElement.classList.remove("route-entering"); }, 700);
    }
    var leaving = false;

    document.addEventListener("click", function (event) {
      var link = event.target.closest("a[href]");
      if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (link.target && link.target !== "_self" || link.hasAttribute("download")) return;

      var destination;
      try { destination = new URL(link.href, window.location.href); } catch (_) { return; }
      if (destination.origin !== window.location.origin || destination.href === window.location.href) return;
      if (destination.pathname === window.location.pathname && destination.search === window.location.search && destination.hash) return;

      event.preventDefault();
      if (leaving) return;
      leaving = true;
      try { window.sessionStorage.setItem("samjal-route-enter", "1"); } catch (_) { /* Navigation still works without storage. */ }
      document.body.classList.add("page-exiting");
      window.setTimeout(function () { window.location.assign(destination.href); }, 360);
    });
  });
})();
