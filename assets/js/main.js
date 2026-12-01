(function () {
  "use strict";

  /* ── Korean weekday in the top bar ─────────────────────────── */
  var weekdayEl = document.querySelector("[data-kr-weekday]");
  if (weekdayEl) {
    var names = ["일", "월", "화", "수", "목", "금", "토"];
    var idx = parseInt(weekdayEl.getAttribute("data-kr-weekday"), 10);
    if (!isNaN(idx) && names[idx]) weekdayEl.textContent = "(" + names[idx] + ")";
  }

  /* ── Mobile navigation ─────────────────────────────────────── */
  var toggle = document.querySelector("[data-nav-toggle]");
  var nav = document.getElementById("site-nav");
  var scrim = document.querySelector("[data-nav-scrim]");

  function setNav(open) {
    if (!toggle || !nav) return;
    document.body.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
    if (scrim) scrim.hidden = !open;
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      setNav(!document.body.classList.contains("nav-open"));
    });
  }
  if (scrim) scrim.addEventListener("click", function () { setNav(false); });
  if (nav) {
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setNav(false);
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setNav(false);
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth > 760) setNav(false);
  });

  /* ── Reading progress (article) ────────────────────────────── */
  var bar = document.querySelector("[data-progress-bar]");
  if (bar) {
    var updateProgress = function () {
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var pct = max > 0 ? (window.scrollY / max) * 100 : 0;
      bar.style.width = Math.min(100, Math.max(0, pct)) + "%";
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    updateProgress();
  }

  /* ── Back to top ───────────────────────────────────────────── */
  var toTop = document.querySelector("[data-to-top]");
  if (toTop) {
    var toggleTop = function () {
      if (window.scrollY > 700) { toTop.hidden = false; } else { toTop.hidden = true; }
    };
    window.addEventListener("scroll", toggleTop, { passive: true });
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    toggleTop();
  }

  /* ── Table of contents ─────────────────────────────────────── */
  var toc = document.getElementById("post-toc");
  var tocList = document.getElementById("post-toc-list");
  var prose = document.getElementById("post-content");

  if (toc && tocList && prose) {
    var headings = Array.prototype.slice.call(prose.querySelectorAll("h2, h3"));
    var used = {};

    headings.forEach(function (h, i) {
      if (!h.id) {
        var base = "section-" + (i + 1);
        h.id = base;
      }
      if (used[h.id]) {
        var n = 2;
        while (used[h.id + "-" + n]) n++;
        h.id = h.id + "-" + n;
      }
      used[h.id] = true;

      var li = document.createElement("li");
      li.className = "toc__item toc__item--" + h.tagName.toLowerCase();
      var a = document.createElement("a");
      a.className = "toc__link";
      a.href = "#" + h.id;
      a.textContent = h.textContent.replace(/\s+/g, " ").trim();
      a.addEventListener("click", function () {
        if (window.innerWidth <= 900) collapseToc(true);
      });
      li.appendChild(a);
      tocList.appendChild(li);
    });

    if (headings.length >= 2) {
      toc.hidden = false;
    }

    /* active heading tracking */
    var links = Array.prototype.slice.call(tocList.querySelectorAll(".toc__link"));
    var ticking = false;

    var syncActive = function () {
      ticking = false;
      var offset = 110;
      var current = null;
      for (var j = 0; j < headings.length; j++) {
        if (headings[j].getBoundingClientRect().top <= offset) current = headings[j];
      }
      links.forEach(function (link) {
        var on = current && link.getAttribute("href") === "#" + current.id;
        link.classList.toggle("is-active", !!on);
        if (on) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    };

    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(syncActive); }
    }, { passive: true });
    syncActive();
  }

  /* mobile TOC collapse */
  var tocTitle = document.querySelector("[data-toc-toggle]");
  function collapseToc(collapsed) {
    if (!tocTitle || !tocList) return;
    if (window.innerWidth > 900) {
      tocTitle.setAttribute("aria-expanded", "true");
      tocList.hidden = false;
      return;
    }
    tocTitle.setAttribute("aria-expanded", collapsed ? "false" : "true");
    tocList.hidden = !!collapsed;
  }
  if (tocTitle) {
    tocTitle.addEventListener("click", function () {
      var open = tocTitle.getAttribute("aria-expanded") !== "false";
      collapseToc(open);
    });
    tocTitle.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        tocTitle.click();
      }
    });
    if (window.innerWidth <= 900) collapseToc(true);
    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) {
        tocTitle.setAttribute("aria-expanded", "true");
        if (tocList) tocList.hidden = false;
      }
    });
  }
})();
