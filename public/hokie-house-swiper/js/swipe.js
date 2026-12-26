// Drag the deck card right to Like, left to Pass.
// The card follows the pointer sideways and, past about a third of its width (or a quick
// flick), slides off and submits the same form as the buttons; the next card fades in.
// A shorter drag slides back.
// Without this script the buttons do the same job.
(function () {
  "use strict";

  var card = document.querySelector(".plan-card");
  if (!card) return;

  var forms = {
    Like: document.querySelector('.swipe-buttons form[data-verdict="Like"]'),
    Pass: document.querySelector('.swipe-buttons form[data-verdict="Pass"]')
  };
  var stamps = { Like: card.querySelector(".stamp-like"), Pass: card.querySelector(".stamp-pass") };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  var FLICK_SPEED = 0.7;      // px per ms
  var FLICK_MIN = 60;         // a flick still has to travel this far

  var start = null;           // { x, y, id }
  var dx = 0;
  var lastX = 0, lastT = 0, speed = 0;
  var dragging = false;
  var done = false;

  // A third of the card, but never more than 160px, so the wide laptop card is as easy to swipe.
  function threshold() { return Math.min(card.offsetWidth / 3, 160); }

  function paint(x) {
    var progress = Math.max(-1, Math.min(1, x / threshold()));
    card.style.transform = x ? "translateX(" + x + "px)" : "";
    stamps.Like.style.opacity = Math.max(0, progress);
    stamps.Pass.style.opacity = Math.max(0, -progress);
  }

  function submit(verdict) {
    if (done) return;
    done = true;
    var form = forms[verdict];
    if (form.requestSubmit) form.requestSubmit(); else form.submit();
  }

  function settle() {
    var verdict = null;
    if (Math.abs(dx) >= threshold() || (Math.abs(speed) >= FLICK_SPEED && Math.abs(dx) >= FLICK_MIN)) {
      verdict = dx > 0 ? "Like" : "Pass";
    }
    card.classList.remove("is-dragging");
    if (!verdict) {
      // Slide back; nothing is recorded.
      card.classList.add("is-returning");
      paint(0);
      return;
    }
    if (reduceMotion.matches) { submit(verdict); return; }
    // Slide all the way off.
    var side = dx > 0 ? 1 : -1;
    stamps[verdict].style.opacity = 1;
    if (verdict === "Like" && navigator.vibrate) { try { navigator.vibrate(12); } catch (e) { /* fine */ } }
    card.classList.add("is-leaving");
    card.style.transform = "translateX(" + side * (window.innerWidth + card.offsetWidth) / 1.5 + "px)";
    var sent = false;
    function go() { if (!sent) { sent = true; submit(verdict); } }
    card.addEventListener("transitionend", function (e) { if (e.target === card) go(); });
    setTimeout(go, 400);
  }

  card.addEventListener("pointerdown", function (e) {
    if (done || e.button > 0 || e.target.closest("a, button, input, select, textarea")) return;
    start = { x: e.clientX, y: e.clientY, id: e.pointerId };
    dx = 0; speed = 0; lastX = e.clientX; lastT = e.timeStamp;
    dragging = false;
    card.classList.remove("is-returning");
  });

  card.addEventListener("pointermove", function (e) {
    if (!start || e.pointerId !== start.id) return;
    var x = e.clientX - start.x, y = e.clientY - start.y;
    if (!dragging) {
      // Wait for a clear sideways move, so vertical scrolling still works on a phone.
      if (Math.abs(x) < 8 || Math.abs(x) < Math.abs(y)) {
        if (Math.abs(y) > 12) start = null;
        return;
      }
      dragging = true;
      card.setPointerCapture(e.pointerId);
      card.classList.add("is-dragging");
    }
    var dt = e.timeStamp - lastT;
    if (dt > 0) speed = (e.clientX - lastX) / dt;
    lastX = e.clientX; lastT = e.timeStamp;
    dx = x;
    paint(dx);
  });

  function end(e) {
    if (!start || e.pointerId !== start.id) return;
    start = null;
    if (!dragging) return;
    dragging = false;
    // A pause before letting go cancels the flick.
    if (e.timeStamp - lastT > 100) speed = 0;
    settle();
  }

  card.addEventListener("pointerup", end);
  card.addEventListener("pointercancel", function (e) {
    if (!start || e.pointerId !== start.id) return;
    start = null; dragging = false; dx = 0;
    card.classList.remove("is-dragging");
    card.classList.add("is-returning");
    paint(0);
  });

  // The Like and Pass buttons slide the card off too, then submit. Our own requestSubmit
  // comes back through here with done set, and goes straight through.
  Object.keys(forms).forEach(function (verdict) {
    if (!forms[verdict]) return;
    forms[verdict].addEventListener("submit", function (e) {
      if (done) return;
      // With reduced motion there is no slide to wait for. Let this submit through: a form
      // can't be submitted again from inside its own submit event.
      if (reduceMotion.matches) { done = true; return; }
      e.preventDefault();
      dx = (verdict === "Like" ? 1 : -1) * threshold();
      settle();
    });
  });

  // The filters drop down over the card: close them on a click elsewhere or Escape.
  var filters = document.querySelector("details.filters");
  if (filters) {
    document.addEventListener("click", function (e) {
      if (filters.open && !filters.contains(e.target)) filters.open = false;
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && filters.open) { filters.open = false; filters.querySelector("summary").focus(); }
    });
  }

  // Arrow keys swipe too, unless the Student is typing in a filter.
  document.addEventListener("keydown", function (e) {
    if (done || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.target.closest && e.target.closest("input, select, textarea, summary")) return;
    if (e.key === "ArrowRight") { e.preventDefault(); dx = threshold(); settle(); }
    if (e.key === "ArrowLeft") { e.preventDefault(); dx = -threshold(); settle(); }
  });

  // Coming back to the deck with the browser's Back button shows the cached page: reset it.
  window.addEventListener("pageshow", function (e) {
    if (!e.persisted) return;
    done = false;
    card.classList.remove("is-leaving", "is-dragging");
    paint(0);
  });
})();

// The filters work even when no card is showing (nothing matches), so this stands alone.
(function () {
  "use strict";
  // Quick price picks fill in the max price; tapping the chosen one again clears it.
  var priceInput = document.getElementById("f-max-rent");
  var picks = Array.prototype.slice.call(document.querySelectorAll(".price-pick"));
  function markPicks() {
    picks.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-price") === priceInput.value)); });
  }
  if (priceInput) {
    picks.forEach(function (b) {
      b.addEventListener("click", function () {
        priceInput.value = priceInput.value === b.getAttribute("data-price") ? "" : b.getAttribute("data-price");
        markPicks();
      });
    });
    priceInput.addEventListener("input", markPicks);
  }
})();
