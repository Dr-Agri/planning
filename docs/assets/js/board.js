(function () {
  "use strict";

  var buttons = document.querySelectorAll(".filter-button");
  var cards = document.querySelectorAll(".plan-card");
  var emptyMessage = document.querySelector(".empty-filter");

  function applyFilter(status) {
    var visibleCount = 0;

    buttons.forEach(function (button) {
      var active = button.dataset.status === status;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });

    cards.forEach(function (card) {
      var visible = status === "all" || card.dataset.status === status;
      card.hidden = !visible;
      if (visible) {
        visibleCount += 1;
      }
    });

    if (emptyMessage) {
      emptyMessage.hidden = visibleCount !== 0;
    }
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      applyFilter(button.dataset.status);
    });
  });
}());
