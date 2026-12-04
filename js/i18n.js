(function () {
  "use strict";

  var SUPPORTED = ["kk", "ru", "en"];
  var STORAGE_KEY = "lang";

  function detectLang() {
    var params = new URLSearchParams(window.location.search);
    var fromUrl = (params.get("lang") || "").toLowerCase();
    if (SUPPORTED.indexOf(fromUrl) !== -1) {
      return fromUrl;
    }
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (SUPPORTED.indexOf(saved) !== -1) {
        return saved;
      }
    } catch (e) { /* storage unavailable */ }
    return "ru";
  }

  function setHtmlLang(lang) {
    document.documentElement.setAttribute("lang", lang);
  }

  function setPressed(lang) {
    var buttons = document.querySelectorAll(".lang-btn");
    for (var i = 0; i < buttons.length; i++) {
      var active = buttons[i].getAttribute("data-lang") === lang;
      buttons[i].setAttribute("aria-current", active ? "true" : "false");
    }
  }

  function applyText(dict) {
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var path = nodes[i].getAttribute("data-i18n");
      var keys = path.split(".");
      var value = dict;
      var ok = true;
      for (var j = 0; j < keys.length; j++) {
        if (value && Object.prototype.hasOwnProperty.call(value, keys[j])) {
          value = value[keys[j]];
        } else {
          ok = false;
          break;
        }
      }
      if (ok && typeof value === "string") {
        nodes[i].textContent = value;
      }
    }
  }

  function applyMeta(dict, page) {
    if (dict.meta && dict.meta.titles && dict.meta.titles[page]) {
      document.title = dict.meta.titles[page];
    }
    var desc = document.querySelector('meta[name="description"]');
    if (desc && dict.meta && dict.meta.descriptions && dict.meta.descriptions[page]) {
      desc.setAttribute("content", dict.meta.descriptions[page]);
    }
    var labelled = document.querySelectorAll("[data-i18n-aria-label]");
    for (var k = 0; k < labelled.length; k++) {
      var path = labelled[k].getAttribute("data-i18n-aria-label");
      var parts = path.split(".");
      var v = dict;
      var found = true;
      for (var n = 0; n < parts.length; n++) {
        if (v && Object.prototype.hasOwnProperty.call(v, parts[n])) {
          v = v[parts[n]];
        } else {
          found = false;
          break;
        }
      }
      if (found && typeof v === "string") {
        labelled[k].setAttribute("aria-label", v);
      }
    }
  }

  function showNotice() {
    var notice = document.querySelector(".lang-notice");
    if (notice) {
      notice.hidden = false;
    }
  }

  function showMascotBubble() {
    var bubble = document.getElementById("mascot-bubble");
    if (!bubble) { return; }
    var n = 1 + Math.floor(Math.random() * 3);
    var v = dictGet("meta.mascot.l" + n);
    if (typeof v !== "string") { return; }
    bubble.textContent = v;
    bubble.classList.add("show");
    clearTimeout(bubble._t);
    bubble._t = setTimeout(function () {
      bubble.classList.remove("show");
    }, 3500);
  }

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

  function loadJson(lang) {
    var base = window.location.pathname.replace(/[^/]*$/, "");
    return fetch(base + "lang/" + lang + ".json").then(function (res) {
      if (!res.ok) {
        throw new Error("HTTP " + res.status);
      }
      return res.json();
    });
  }

  function init() {
    var page = document.documentElement.getAttribute("data-page") || "index";
    var lang = detectLang();
    setHtmlLang(lang);
    setPressed(lang);

    loadJson(lang)
      .then(function (dict) {
        window.__i18nDict = dict;
        applyText(dict);
        applyMeta(dict, page);
        setPressed(lang);
        try {
          window.localStorage.setItem(STORAGE_KEY, lang);
        } catch (e) { /* storage unavailable */ }
      })
      .catch(function () {
        showNotice();
      });

    var mascot = document.getElementById("mascot");
    if (mascot) {
      mascot.addEventListener("click", showMascotBubble);
      mascot.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          showMascotBubble();
        }
      });
    }

    var buttons = document.querySelectorAll(".lang-btn");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function (e) {
        e.preventDefault();
        var next = this.getAttribute("data-lang");
        try {
          window.localStorage.setItem(STORAGE_KEY, next);
        } catch (err) { /* storage unavailable */ }
        var params = new URLSearchParams(window.location.search);
        params.set("lang", next);
        window.location.href = window.location.pathname + (params.toString() ? "?" + params.toString() : "") + window.location.hash;
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
