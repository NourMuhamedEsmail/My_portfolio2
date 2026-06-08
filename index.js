const toggle = document.getElementById("toggleMode");

toggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
});


document.addEventListener("DOMContentLoaded", () => {

  const buttons = document.querySelectorAll(".filters button");
  const cards = document.querySelectorAll(".project-card");
 const gallery = document.querySelector(".graphic-gallery");
const viewBtn = document.querySelector(".view-all-btn");

  buttons.forEach(btn => {

    btn.addEventListener("click", () => {

      buttons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;

      // لو Graphic Design
if (filter === "graphic") {

  cards.forEach(card => {
    card.style.display = "none";
  });

  gallery.classList.add("active");
  viewBtn.style.display = "block";

} else {

  gallery.classList.remove("active");
  viewBtn.style.display = "none";

  cards.forEach(card => {

    const category = card.dataset.category;

    if (filter === "all" || category === filter) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }

  });

}

    });

  });

});