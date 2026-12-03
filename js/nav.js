// Menu button on phones, and click/tap-to-open dropdowns on larger screens.
(function () {
  var body = document.body;
  var toggle = document.querySelector(".menu-toggle");
  var subs = document.querySelectorAll(".has-sub");

  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = body.classList.toggle("menu-open");
      toggle.setAttribute("aria-expanded", open);
      toggle.textContent = open ? "Close" : "Menu";
    });
  }

  function closeAll(except) {
    subs.forEach(function (li) {
      if (li === except) return;
      li.classList.remove("open");
      li.querySelector(".nav-link").setAttribute("aria-expanded", "false");
    });
  }

  subs.forEach(function (li) {
    var btn = li.querySelector(".nav-link");
    btn.addEventListener("click", function () {
      var open = li.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
      closeAll(li);
    });
  });

  document.addEventListener("click", function (e) {
    if (!e.target.closest(".has-sub")) closeAll();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    closeAll();
    if (body.classList.contains("menu-open") && toggle) toggle.click();
  });
})();
