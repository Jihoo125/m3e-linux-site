// Theme toggle (persisted), scroll reveal, and checksum copy.
// No analytics, no trackers, no external calls beyond the font stylesheet.
(function () {
  "use strict";

  var root = document.documentElement;
  var stored = null;
  try { stored = localStorage.getItem("m3e-theme"); } catch (e) { /* private mode */ }
  var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  root.setAttribute("data-theme", stored || (prefersDark ? "dark" : "light"));

  var toggle = document.getElementById("themeToggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("m3e-theme", next); } catch (e) { /* ignore */ }
      toggle.setAttribute("aria-label", next === "dark" ? "Switch to light theme" : "Switch to dark theme");
    });
  }

  var copy = document.getElementById("copyHash");
  if (copy) {
    copy.addEventListener("click", function () {
      var text = document.getElementById("sha").textContent.trim();
      var done = function () {
        var old = copy.textContent;
        copy.textContent = "Copied";
        setTimeout(function () { copy.textContent = old; }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { window.prompt("Copy the checksum:", text); });
      } else {
        window.prompt("Copy the checksum:", text);
      }
    });
  }

  var targets = document.querySelectorAll(".card, .shot, .table-wrap, .strip-grid > div");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    targets.forEach(function (el) { el.classList.add("reveal"); io.observe(el); });
  }
})();
