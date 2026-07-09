(function () {
  var nav = document.querySelector(".site-nav");
  var toggle = document.querySelector(".nav-toggle");
  var dropdownParents = document.querySelectorAll(".nav-item--dropdown .nav-parent");

  function closeMenu() {
    if (nav) nav.classList.remove("is-open");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
    dropdownParents.forEach(function (btn) {
      var li = btn.closest(".nav-item--dropdown");
      if (li) li.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
    });
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      if (nav.classList.contains("is-open")) {
        closeMenu();
      } else {
        nav.classList.add("is-open");
        toggle.setAttribute("aria-expanded", "true");
      }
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

  // メニュー内のリンクをタップしたら（同一ページ内リンクでも）ハンバーガーを閉じる
  document.querySelectorAll(".nav-list a").forEach(function (link) {
    link.addEventListener("click", function () {
      if (window.matchMedia("(max-width: 900px)").matches) {
        closeMenu();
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
      if (typeof form.checkValidity === "function" && !form.checkValidity()) {
        if (typeof form.reportValidity === "function") form.reportValidity();
        return;
      }
      var submitBtn = form.querySelector("button[type=submit]");
      if (submitBtn) submitBtn.disabled = true;

      var data = new URLSearchParams(new FormData(form)).toString();
      fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: data,
      })
        .then(function (res) {
          if (!res.ok) throw new Error("送信に失敗しました");
          done.textContent = "ありがとうございました。お問合せを承りました。";
          done.classList.add("is-visible");
          form.reset();
        })
        .catch(function () {
          done.textContent =
            "送信に失敗しました。お手数ですが時間をおいて再度お試しください。";
          done.classList.add("is-visible");
        })
        .finally(function () {
          if (submitBtn) submitBtn.disabled = false;
        });
    });
  }
})();
