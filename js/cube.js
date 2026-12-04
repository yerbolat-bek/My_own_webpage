(function () {
  "use strict";

  var scene = document.querySelector(".cube-scene");
  var cube = document.querySelector(".cube");
  var fallback = document.querySelector(".cube-fallback");
  var output = document.querySelector(".cube-output");

  if (!scene || !cube || !output) {
    return;
  }

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var probe = document.createElement("div");
  var supports3D = "perspective" in probe.style || "webkitPerspective" in probe.style;

  if (!supports3D) {
    scene.hidden = true;
    if (fallback) {
      fallback.hidden = false;
    }
    return;
  }

  var FACES = [
    { sel: ".cube-face--front", key: "games" },
    { sel: ".cube-face--right", key: "films" },
    { sel: ".cube-face--back", key: "olympiad" },
    { sel: ".cube-face--left", key: "unity" }
  ];

  var rx = -18;
  var ry = 32;
  var spin = !reduceMotion;
  var dragging = false;
  var lastX = 0;
  var lastY = 0;
  var activeKey = "games";

  function dictGet(path) {
    var dict = window.__i18nDict;
    if (!dict) { return undefined; }
    var v = dict;
    var parts = path.split(".");
    for (var i = 0; i < parts.length; i++) {
      v = v && Object.prototype.hasOwnProperty.call(v, parts[i]) ? v[parts[i]] : undefined;
    }
    return v;
  }

  function render() {
    cube.style.transform = "translateZ(-60px) rotateX(" + rx + "deg) rotateY(" + ry + "deg)";
  }

  function renderOutput() {
    var textEl = output.querySelector(".cube-line");
    var linkEl = output.querySelector(".cube-link");
    if (!textEl || !linkEl) { return; }
    textEl.setAttribute("data-i18n", "interests.cube." + activeKey);
    linkEl.setAttribute("data-i18n", "interests.cube." + activeKey + "Link");
    var t = dictGet("interests.cube." + activeKey);
    var l = dictGet("interests.cube." + activeKey + "Link");
    if (typeof t === "string") { textEl.textContent = t; }
    if (typeof l === "string") { linkEl.textContent = l; }
    linkEl.setAttribute("href", "interests.html#" + activeKey);
  }

  function tick() {
    if (spin && !dragging) {
      ry += 0.25;
      render();
    }
    window.requestAnimationFrame(tick);
  }

  scene.addEventListener("pointerdown", function (e) {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    if (scene.setPointerCapture) {
      scene.setPointerCapture(e.pointerId);
    }
  });

  scene.addEventListener("pointermove", function (e) {
    if (!dragging) { return; }
    ry += (e.clientX - lastX) * 0.4;
    rx -= (e.clientY - lastY) * 0.4;
    rx = Math.max(-60, Math.min(60, rx));
    lastX = e.clientX;
    lastY = e.clientY;
    render();
  });

  scene.addEventListener("pointerup", function () { dragging = false; });
  scene.addEventListener("pointercancel", function () { dragging = false; });

  scene.addEventListener("keydown", function (e) {
    var handled = true;
    switch (e.key) {
      case "ArrowLeft": ry -= 12; break;
      case "ArrowRight": ry += 12; break;
      case "ArrowUp": rx -= 12; break;
      case "ArrowDown": rx += 12; break;
      default: handled = false;
    }
    if (handled) {
      e.preventDefault();
      rx = Math.max(-60, Math.min(60, rx));
      render();
    }
  });

  FACES.forEach(function (f) {
    var el = cube.querySelector(f.sel);
    if (!el) { return; }
    el.setAttribute("tabindex", "0");
    el.setAttribute("role", "button");
    el.setAttribute("data-i18n-aria-label", "interests.cube." + f.key);
    el.addEventListener("click", function () {
      spin = false;
      activeKey = f.key;
      renderOutput();
    });
    el.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        spin = false;
        activeKey = f.key;
        renderOutput();
      }
    });
  });

  render();
  renderOutput();
  if (!reduceMotion) {
    window.requestAnimationFrame(tick);
  }
})();
