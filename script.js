document.addEventListener("DOMContentLoaded", () => {
  const featureCards = document.querySelectorAll(".feature-card");
  const navLinks = document.querySelectorAll(".top-nav a");
  const gallery = document.querySelector("#gallery");

  featureCards.forEach((card) => {
    card.addEventListener("click", () => {
      gallery.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((item) => item.classList.remove("is-active"));
      link.classList.add("is-active");
    });
  });
});
