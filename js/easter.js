(function () {
  "use strict";

  var TOTAL = 3;
  var KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
  var konamiIdx = 0;
  var stillBuf = "";
  var lanternClicks = 0;
  var lanternTimer = null;

  var dialog = document.getElementById("secret-dialog");
  var toast = document.getElementById("easter-toast");
  var counter = document.getElementById("secrets-count");
  var warmOverlay = null;

  function dictGet(path) {
    var dict = window.__i18nDict;
    if (!dict) { return undefined; }
    var v = dict;
    var parts = path.split(".");
    for (var i = 0; i < parts.length; i++) {
      v = v && Object.prototype.hasOwnProperty.call(v, parts[i]) ? v[parts[i]] : undefined;
    }
    return typeof v === "string" ? v : undefined;
  }

  function readSet() {
    try {
      var raw = window.localStorage.getItem("secrets");
      if (!raw) { return []; }
      var parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.filter(function (n) { return typeof n === "number"; });
      }
    } catch (e) { /* storage unavailable */ }
    return [];
  }

  function writeSet(list) {
    try {
      window.localStorage.setItem("secrets", JSON.stringify(list));
    } catch (e) { /* storage unavailable */ }
  }

  function updateCounter() {
    if (counter) {
      counter.textContent = readSet().length + "/" + TOTAL;
    }
  }

  function found(id) {
    var list = readSet();
    if (list.indexOf(id) === -1) {
      list.push(id);
      writeSet(list);
      updateCounter();
    }
  }

  function showToast(msg) {
    if (!toast || !msg) { return; }
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(function () {
      toast.hidden = true;
    }, 3000);
  }

  function mascotLine() {
    var n = 1 + Math.floor(Math.random() * 3);
    return dictGet("meta.mascot.l" + n);
  }

  function openRoom() {
    if (!dialog || !dialog.hidden) { return; }
    dialog.hidden = false;
    dialog.setAttribute("aria-modal", "true");
    var closeBtn = dialog.querySelector(".dialog-close");
    if (closeBtn) { closeBtn.focus(); }
    document.addEventListener("focusin", trapFocus);
    found(1);
  }

  function closeRoom() {
    if (!dialog || dialog.hidden) { return; }
    dialog.hidden = true;
    dialog.removeAttribute("aria-modal");
    document.removeEventListener("focusin", trapFocus);
  }

  function trapFocus(e) {
    if (!dialog.contains(e.target)) {
      var closeBtn = dialog.querySelector(".dialog-close");
      if (closeBtn) { closeBtn.focus(); }
    }
  }

  function warmGlow() {
    if (!warmOverlay) {
      warmOverlay = document.createElement("div");
      warmOverlay.className = "warm-overlay";
      document.body.appendChild(warmOverlay);
    }
    warmOverlay.classList.add("on");
    clearTimeout(lanternTimer);
    lanternTimer = setTimeout(function () {
      if (warmOverlay) { warmOverlay.classList.remove("on"); }
    }, 5000);
    found(2);
  }

  document.addEventListener("mascot:lantern", function (e) {
    if (e.detail && e.detail.lantern) {
      lanternClicks++;
      if (lanternClicks >= 5) {
        lanternClicks = 0;
        warmGlow();
      } else {
        showToast(mascotLine());
      }
    } else {
      lanternClicks = 0;
      showToast(mascotLine());
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeRoom();
      return;
    }
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA" || e.target.isContentEditable)) {
      return;
    }
    var key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (key === KONAMI[konamiIdx]) {
      konamiIdx++;
      if (konamiIdx === KONAMI.length) {
        konamiIdx = 0;
        openRoom();
      }
    } else {
      konamiIdx = (key === KONAMI[0]) ? 1 : 0;
    }
    if (e.key.length === 1) {
      stillBuf = (stillBuf + e.key.toLowerCase()).slice(-5);
      if (stillBuf === "still") {
        stillBuf = "";
        showToast(dictGet("easter.toast"));
        found(3);
      }
    }
  });

  var closeBtn = dialog ? dialog.querySelector(".dialog-close") : null;
  if (closeBtn) {
    closeBtn.addEventListener("click", closeRoom);
  }
  var backdrop = dialog ? dialog.querySelector(".dialog-backdrop") : null;
  if (backdrop) {
    backdrop.addEventListener("click", closeRoom);
  }

  updateCounter();
})();
