(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    var studio = document.querySelector(".allocation-studio");
    var slider = document.getElementById("allocation-supply");
    var FC = window.FairCanal;
    if (!studio || !slider || !FC || !FC.DemandAllocation || !FC.CanalData || !FC.FarmersData) return;

    var format = new Intl.NumberFormat(undefined, { maximumFractionDigits: 0 });
    var reaches = ["Head", "Middle", "Tail"];
    var gsap = window.gsap;
    var current = { water: 0, demand: 0, allocated: 0, farmers: 0 };
    var valueTween;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function text(id, value) {
      var node = document.getElementById(id);
      if (node) node.textContent = value;
    }

    function amount(value) { return format.format(Math.round(Number(value) || 0)) + " m³"; }

    function updateSummary(result) {
      var targets = {
        water: result.availableWater,
        demand: result.totalDemand,
        allocated: result.totalAllocated,
        farmers: result.scheduledRows.length
      };

      if (gsap && !reduce) {
        if (valueTween) valueTween.kill();
        valueTween = gsap.to(current, {
          water: targets.water, demand: targets.demand, allocated: targets.allocated, farmers: targets.farmers,
          duration: 0.5, ease: "power2.out",
          onUpdate: function () {
            text("allocation-supply-output", amount(current.water));
            text("allocation-total-demand", amount(current.demand));
            text("allocation-total-planned", amount(current.allocated));
            text("allocation-farmer-count", format.format(Math.round(current.farmers)));
          }
        });
      } else {
        current = targets;
        text("allocation-supply-output", amount(targets.water));
        text("allocation-total-demand", amount(targets.demand));
        text("allocation-total-planned", amount(targets.allocated));
        text("allocation-farmer-count", format.format(targets.farmers));
      }
    }

    function updateReach(reach, stats) {
      var slug = reach.toLowerCase();
      var pct = stats.demand ? Math.max(0, Math.min(100, (stats.allocated / stats.demand) * 100)) : 0;
      text("allocation-" + slug + "-value", amount(stats.allocated));
      text("allocation-" + slug + "-meta", format.format(stats.count) + " fields · " + amount(stats.allocated) + " of " + amount(stats.demand) + " demand");

      var fill = document.getElementById("allocation-" + slug + "-fill");
      if (fill) {
        if (gsap && !reduce) gsap.to(fill, { scaleX: pct / 100, duration: 0.62, ease: "power3.out", overwrite: true });
        else fill.style.transform = "scaleX(" + (pct / 100) + ")";
      }

      var node = studio.querySelector('[data-map-node="' + reach + '"]');
      var branch = studio.querySelector('[data-map-reach="' + reach + '"]');
      if (node) node.classList.toggle("is-flowing", stats.allocated > 0);
      if (branch) {
        branch.classList.toggle("is-flowing", stats.allocated > 0);
        branch.style.setProperty("--reach-fill", String(pct / 100));
      }
      var reachCard = studio.querySelector('.allocation-reach[data-reach="' + reach + '"]');
      if (reachCard) reachCard.classList.toggle("is-unserved", stats.allocated === 0 && stats.demand > 0);
    }

    function recalculate() {
      var result = FC.DemandAllocation.generateSchedule(Number(slider.value));
      updateSummary(result);
      text("allocation-supply-output", amount(Number(slider.value)));
      reaches.forEach(function (reach) { updateReach(reach, result.reachSummary[reach]); });

      var first = result.scheduledRows[0];
      var firstTurn = document.getElementById("allocation-first-turn");
      if (!firstTurn) return;
      firstTurn.replaceChildren();
      if (!first) {
        var empty = document.createElement("strong");
        empty.textContent = "Add field records to preview a turn.";
        firstTurn.appendChild(empty);
        return;
      }

      var title = document.createElement("strong");
      title.textContent = first.farmerName;
      var detail = document.createElement("span");
      detail.textContent = "Turn 1 · " + first.canalLocation + " Reach · Priority " + first.priorityScore + "/100 · " + amount(first.allocated) + " planned";
      var amountTag = document.createElement("b");
      amountTag.textContent = "#01";
      firstTurn.append(amountTag, title, detail);
    }

    var settings = FC.CanalData.getSettings();
    var maxWater = Math.max(1000, Number(settings.maxCanalCapacity) || 7000);
    slider.max = String(maxWater);
    slider.value = String(Math.min(maxWater, Math.max(0, Number(settings.availableWater) || 0)));
    slider.addEventListener("input", recalculate, { passive: true });
    recalculate();
  });
})();
