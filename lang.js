// Language switch: English by default, Russian for ru browsers, ?lang=en|ru
// wins; the choice is remembered. Inline-free so the pages stay static.
(function () {
  var supported = ["en", "ru"];
  function stored() {
    try { return localStorage.getItem("lang"); } catch (e) { return null; }
  }
  function remember(lang) {
    try { localStorage.setItem("lang", lang); } catch (e) {}
  }
  function initial() {
    var param = new URLSearchParams(location.search).get("lang");
    if (supported.indexOf(param) >= 0) return param;
    var saved = stored();
    if (supported.indexOf(saved) >= 0) return saved;
    return (navigator.language || "").toLowerCase().indexOf("ru") === 0 ? "ru" : "en";
  }
  function apply(lang) {
    var root = document.documentElement;
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang);
    var title = root.getAttribute("data-title-" + lang);
    if (title) document.title = title;
    var buttons = document.querySelectorAll("[data-set-lang]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute("aria-pressed", String(buttons[i].getAttribute("data-set-lang") === lang));
    }
  }
  apply(initial());
  document.addEventListener("DOMContentLoaded", function () {
    apply(document.documentElement.getAttribute("data-lang"));
    var buttons = document.querySelectorAll("[data-set-lang]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () {
        var lang = this.getAttribute("data-set-lang");
        remember(lang);
        apply(lang);
      });
    }
  });
})();
