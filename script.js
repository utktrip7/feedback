const stars = document.querySelectorAll(".star_btn");
const ratingInput = document.getElementById("rating-input");

// add/remove a class on all stars up to number n
function paint(n, cls) {
  stars.forEach((s) => s.classList.toggle(cls, Number(s.dataset.value) <= n));
}

stars.forEach((star) => {
  // hover: stars 1 to 3 turn yellow
  star.addEventListener("mouseenter", () =>
    paint(star.dataset.value, "hovered"),
  );

  // click: lock the rating
  star.addEventListener("click", () => {
    ratingInput.value = star.dataset.value;
    paint(star.dataset.value, "active");
  });
});

// mouse leaves the whole group: remove hover colour
document
  .querySelector(".star_group")
  .addEventListener("mouseleave", () => paint(0, "hovered"));
