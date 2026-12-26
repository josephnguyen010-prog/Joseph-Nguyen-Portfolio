// The maroon oval behind the current tab in the top bar slides to the tab you open.
// Each tab is a new page, so the tab you came from is remembered across the load and the
// oval slides from there to the new one. Without this script the current tab still has
// its oval, just without the slide.
(function () {
  "use strict";

  var nav = document.querySelector(".top-nav");
  var pill = nav && nav.querySelector(".nav-pill");
  if (!pill) return;

  var KEY = "nav-from";
  var links = Array.prototype.slice.call(nav.querySelectorAll("a"));
  var current = nav.querySelector('a[aria-current="page"]');
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function place(link) {
    pill.style.width = link.offsetWidth + "px";
    pill.style.transform = "translateX(" + link.offsetLeft + "px)";
  }

  // Remember which tab we are leaving, whichever way the next page is reached.
  links.forEach(function (link) {
    link.addEventListener("click", function () {
      try { sessionStorage.setItem(KEY, current ? String(links.indexOf(current)) : ""); } catch (e) { /* fine */ }
    });
  });

  if (!current) return;      // a screen outside the tabs: no oval
  var from = null;
  try { from = sessionStorage.getItem(KEY); sessionStorage.removeItem(KEY); } catch (e) { /* fine */ }
  var start = from !== null && from !== "" ? links[Number(from)] : null;

  place(start || current);
  nav.classList.add("has-pill");
  window.addEventListener("resize", function () { place(current); });
  if (!start || start === current || reduceMotion) return;
  // Next frame: switch the transition on and slide to the current tab.
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      nav.classList.add("pill-moving");
      place(current);
    });
  });
})();

// Toasts fade away on their own after a few seconds (errors wait to be dismissed).
(function () {
  "use strict";
  function dismiss(notice) {
    if (notice.classList.contains("is-leaving")) return;
    notice.classList.add("is-leaving");
    setTimeout(function () {
      var box = notice.parentNode;
      notice.remove();
      if (box && !box.children.length) box.remove();
    }, 240);
  }
  Array.prototype.forEach.call(document.querySelectorAll(".notice"), function (notice) {
    var close = notice.querySelector(".notice-close");
    if (close) close.addEventListener("click", function () { dismiss(notice); });
    var wait = Number(notice.getAttribute("data-timeout"));
    if (!wait) return;
    var timer = setTimeout(function () { dismiss(notice); }, wait);
    // Hovering or focusing a notice holds it, so its link can still be reached.
    notice.addEventListener("mouseenter", function () { clearTimeout(timer); });
    notice.addEventListener("focusin", function () { clearTimeout(timer); });
    notice.addEventListener("mouseleave", function () { timer = setTimeout(function () { dismiss(notice); }, 1500); });
  });
  // A match is worth a buzz on a phone.
  if (document.querySelector(".notice-match") && navigator.vibrate) {
    try { navigator.vibrate([30, 60, 30]); } catch (e) { /* not allowed before a tap: fine */ }
  }
})();
