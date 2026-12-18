// Ссылка на карточку в Microsoft Store — единственное место, куда её нужно вписать после публикации.
// Пустая строка — кнопка остаётся с подписью «Скоро в Microsoft Store».
var STORE_URL = "";

document.documentElement.classList.remove("no-js");

(function () {
  document.querySelectorAll("[data-store]").forEach(function (el) {
    if (!STORE_URL) return;
    var a = document.createElement("a");
    a.className = el.className;
    a.href = STORE_URL;
    a.rel = "noopener";
    a.innerHTML = el.innerHTML;
    var small = a.querySelector("small");
    if (small) small.textContent = el.getAttribute("data-open") || "Microsoft Store";
    el.replaceWith(a);
  });
  var btn = document.querySelector(".menu-btn");
  var nav = document.querySelector(".nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }
})();
