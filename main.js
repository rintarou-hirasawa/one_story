(function () {
  var nav = document.querySelector(".site-nav");
  var toggle = document.querySelector(".nav-toggle");
  var dropdownParents = document.querySelectorAll(".nav-item--dropdown .nav-parent");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      nav.classList.toggle("is-open");
      var open = nav.classList.contains("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  dropdownParents.forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      if (window.matchMedia("(max-width: 900px)").matches) {
        e.preventDefault();
        var li = btn.closest(".nav-item--dropdown");
        if (li) li.classList.toggle("is-open");
      }
    });
  });

  var taglineSection = document.getElementById("top");
  if (taglineSection) {
    var taglineRevealed = false;
    function revealTaglineOnScrollStart() {
      if (taglineRevealed) return;
      taglineRevealed = true;
      taglineSection.classList.add("is-in-view");
      window.removeEventListener("scroll", revealTaglineOnScrollStart, scrollListenOpts);
      window.removeEventListener("wheel", revealTaglineOnScrollStart, scrollListenOpts);
      window.removeEventListener("touchmove", revealTaglineOnScrollStart, scrollListenOpts);
    }
    var scrollListenOpts = { passive: true };
    window.addEventListener("scroll", revealTaglineOnScrollStart, scrollListenOpts);
    window.addEventListener("wheel", revealTaglineOnScrollStart, scrollListenOpts);
    window.addEventListener("touchmove", revealTaglineOnScrollStart, scrollListenOpts);

    function pageIsScrollable() {
      return document.documentElement.scrollHeight > window.innerHeight + 2;
    }
    if (!pageIsScrollable()) {
      revealTaglineOnScrollStart();
    }
  }

  var form = document.getElementById("contact-form");
  var done = document.querySelector(".form-done");
  if (form && done) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      done.classList.add("is-visible");
      form.reset();
    });
  }
})();
