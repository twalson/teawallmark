// Tap any image in a .gallery to view it full screen.
// Arrows / swipe to move between pieces, Esc or "Close" to exit.
// Optional caption: <a href="..." data-caption="Title, materials, year">
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll(".gallery a"));
  if (!links.length || !window.HTMLDialogElement) return;

  var dlg = document.createElement("dialog");
  dlg.className = "lightbox";
  dlg.innerHTML =
    '<figure tabindex="-1" autofocus><img alt=""><figcaption></figcaption></figure>' +
    '<button class="lb-close" type="button">Close</button>' +
    '<button class="lb-prev" type="button" aria-label="Previous">&larr;</button>' +
    '<button class="lb-next" type="button" aria-label="Next">&rarr;</button>' +
    '<p class="lb-count"></p>';
  document.body.appendChild(dlg);

  var img = dlg.querySelector("img");
  var cap = dlg.querySelector("figcaption");
  var count = dlg.querySelector(".lb-count");
  var i = 0;

  function show(n) {
    i = (n + links.length) % links.length;
    var a = links[i];
    var thumb = a.querySelector("img");
    img.src = a.getAttribute("href");
    img.alt = thumb ? thumb.alt : "";
    cap.textContent = a.getAttribute("data-caption") || "";
    count.textContent = (i + 1) + " / " + links.length;
  }

  links.forEach(function (a, n) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      show(n);
      dlg.showModal();
      document.documentElement.classList.add("lb-open");
    });
  });

  dlg.addEventListener("close", function () {
    document.documentElement.classList.remove("lb-open");
    var n = i;
    while (n > 0 && links[n].hidden) n--; // extra photos of a project are hidden; return to its cover
    links[n].focus();
  });
  dlg.querySelector(".lb-close").addEventListener("click", function () { dlg.close(); });
  dlg.querySelector(".lb-prev").addEventListener("click", function () { show(i - 1); });
  dlg.querySelector(".lb-next").addEventListener("click", function () { show(i + 1); });
  dlg.addEventListener("click", function (e) {
    if (e.target === dlg || e.target.tagName === "FIGURE") dlg.close();
  });
  dlg.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") show(i - 1);
    if (e.key === "ArrowRight") show(i + 1);
  });

  var startX = null;
  dlg.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; }, { passive: true });
  dlg.addEventListener("touchend", function (e) {
    if (startX === null) return;
    var dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) show(dx < 0 ? i + 1 : i - 1);
    startX = null;
  });
})();
