const scroll = new LocomotiveScroll({
  el: document.querySelector("main"),
  smooth: true,
});
const navToggle = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-part2");

navToggle.addEventListener("click", () => {
  navToggle.classList.toggle("active");
  navMenu.classList.toggle("active");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navToggle.classList.remove("active");
    navMenu.classList.remove("active");
  });
});

