(function () {
  "use strict";

  var container = document.getElementById("mascot");
  if (!container) {
    return;
  }

  var SVG = '<svg class="mascot-svg" viewBox="0 0 16 24" width="64" height="96" role="img" aria-hidden="true" focusable="false">' +
    '<g class="mascot-lantern-glow">' +
    '<circle cx="3.5" cy="15" r="2.4" class="m-light"/>' +
    '</g>' +
    '<rect x="3" y="13" width="1.6" height="1.6" class="m-lantern"/>' +
    '<rect x="2.6" y="14.6" width="2.4" height="2.4" class="m-flame"/>' +
    '<rect x="3" y="17" width="1.6" height="1.6" class="m-lantern"/>' +
    '<rect x="5" y="9" width="1.6" height="1.6" class="m-arm"/>' +
    '<rect x="7" y="6" width="5" height="4" class="m-cloak"/>' +
    '<rect x="8" y="4" width="3" height="2" class="m-skin"/>' +
    '<rect x="8.4" y="4.8" width="0.8" height="0.8" class="m-eye"/>' +
    '<rect x="10.2" y="4.8" width="0.8" height="0.8" class="m-eye"/>' +
    '<rect x="7" y="10" width="2" height="3" class="m-cloak"/>' +
    '<rect x="10" y="10" width="2" height="3" class="m-cloak"/>' +
    '<rect x="7.4" y="13" width="1.2" height="3" class="m-legs"/>' +
    '<rect x="9.6" y="13" width="1.2" height="3" class="m-legs"/>' +
    '<rect x="7" y="16" width="1.6" height="1" class="m-boots"/>' +
    '<rect x="9.6" y="16" width="1.6" height="1" class="m-boots"/>' +
    '</svg>';

  container.innerHTML = SVG;
  container.setAttribute("data-i18n-aria-label", "meta.mascotLabel");

  function dispatch(e) {
    var onLantern = !!(e.target && e.target.closest && e.target.closest(".mascot-lantern-glow"));
    container.dispatchEvent(new CustomEvent("mascot:lantern", { bubbles: true, detail: { lantern: onLantern } }));
  }

  container.addEventListener("click", dispatch);

  container.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      container.dispatchEvent(new CustomEvent("mascot:lantern", { bubbles: true, detail: { lantern: false } }));
    }
  });
})();
