document.querySelectorAll(".actions").forEach(function (bar) {
  var panels = bar.parentElement.querySelectorAll(".panel");
  var buttons = bar.querySelectorAll("button.pill");
  buttons.forEach(function (btn, i) {
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      buttons.forEach(function (b, j) {
        b.setAttribute("aria-expanded", "false");
        panels[j].hidden = true;
      });
      if (!open) {
        btn.setAttribute("aria-expanded", "true");
        panels[i].hidden = false;
      }
    });
  });
});
