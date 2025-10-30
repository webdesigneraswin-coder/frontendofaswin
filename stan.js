const scroll = new LocomotiveScroll({
  el: document.querySelector("main"),
  smooth: true,
});

const track = document.querySelector(".sec1");
// Duplicate testimonials for infinite scroll illusion
track.innerHTML += track.innerHTML;

// Adjust speed based on content height
function setSpeed() {
  const totalHeight = track.scrollHeight / 2; // half = original set
  const pxPerSec = 40; // adjust speed (px per second)
  const duration = totalHeight / pxPerSec;
  track.style.animationDuration = duration + "s";
}
setSpeed();
window.addEventListener("resize", setSpeed);

const tracks = document.querySelector(".sec3");
// Duplicate testimonials for infinite scroll illusion
tracks.innerHTML += tracks.innerHTML;

// Adjust speed based on content height
function setahn() {
  const totalHeight = tracks.scrollHeight / 2; // half = original set
  const pxPerSec = 40; // adjust speed (px per second)
  const duration = totalHeight / pxPerSec;
  tracks.style.animationDuration = duration + "s";
}
setahn();
window.addEventListener("resize", setahn);

const rotate = document.querySelector(".sec2");
// Duplicate testimonials for infinite scroll illusion
rotate.innerHTML += rotate.innerHTML;

// Adjust speed based on content height
function setavum() {
  const totalHeight = rotate.scrollHeight / 2; // half = original set
  const pxPerSec = 40; // adjust speed (px per second)
  const duration = totalHeight / pxPerSec;
  rotate.style.animationDuration = duration + "s";
}
setavum();
window.addEventListener("resize", setavum);

gsap.registerPlugin(ScrollTrigger);

document.querySelectorAll(".counterr").forEach((counter) => {
  finalValue = +counter.getAttribute("data-count");

  gsap.fromTo(
    counter,
    { innerText: 0, scrub: true },
    {
      innerText: finalValue,
      duration: 10.6,
      scrub: true,
      stagger: 0.2,
      ease: "power1.out",
      snap: { innerText: 1 },
      ScrollTrigger: {
        trigger: counter,

        start: "top 68%",

        toggleActions: "play none none none",
      },
    }
  );
});

const items = document.querySelectorAll(".questions");

items.forEach((item) => {
  item.addEventListener("click", () => {
    item.classList.toggle("active");
  });
});

const hoverarea = document.querySelector(".projects");
const cursor = document.querySelector(".cursor");
window.addEventListener("mousemove", (e) => {
  gsap.to(cursor, {
    x: e.clientX,
    y: e.clientY,
    duration: 0.5,
    ease: "power2.out",
  });
});

hoverarea.addEventListener("mouseenter", () => {
  gsap.to(cursor, { scale: 3, duration: 0.3, ease: "power2.out" });
});

// Shrink back when mouse leaves
hoverarea.addEventListener("mouseleave", () => {
  gsap.to(cursor, { scale: 1, duration: 0.3, ease: "power2.out" });
});

var tl = gsap.timeline();

tl.from(".nav-part2 h4", {
  duration: 0.8,
  y: -50,
  opacity: 0.5,
  delay: 1.2,
  stagger: {
    amount: 0.6,
  },
});
tl.fromTo(
  ".homeimg ",
  {
    scale: 0.2,
    delay:1,ease:"power3.out",
    duration: 3,
  },
  {
    scale: 1,
  }
);
tl.from(".end h5", {
  y: -50,
  ease: "power3.out",
  opacity: 0,
  stagger: {
    amount: 1.4,
  },
});



// const navToggle = document.querySelector(".hamburger");
// const navMenu = document.querySelector(".nav-part2");

// navToggle.addEventListener("click", () => {
//   navToggle.classList.toggle("active");
//   navMenu.classList.toggle("active");

// });

// navToggle.forEach((link) => {
//   link.addEventListener("click", () => {
//     navToggle.classList.remove("active");
//     navMenu.classList.remove("active");
//   });
// });

// Product card hover animations
gsap.utils.toArray(".product-card").forEach((card) => {
  card.addEventListener("mouseenter", () => {
    gsap.to(card, {
      duration: 0.3,
      scale: 1.02,
      boxShadow: "0 25px 50px rgba(0, 0, 0, 0.15)",
      ease: "power2.out",
    });
  });

  card.addEventListener("mouseleave", () => {
    gsap.to(card, {
      duration: 0.3,
      scale: 1,
      boxShadow: "0 10px 30px rgba(0, 0, 0, 0.1)",
      ease: "power2.out",
    });
  });
});

document.querySelectorAll(".questions").forEach((question) => {
  question.addEventListener("click", () => {
    // Close other open items (optional)
    document.querySelectorAll(".questions").forEach((item) => {
      if (item !== question) item.classList.remove("active");
    });

    // Toggle current one
    question.classList.toggle("active");
  });
});

const tracksss = document.querySelector(".slider-track");

// Duplicate slides for seamless infinite effect
track.innerHTML += track.innerHTML;

let position = 0;
const speed = 1; // pixels per frame

function slide() {
  position -= speed;
  if (position <= -tracksss.scrollWidth / 2) position = 0;
  tracksss.style.transform = `translateX(${position}px)`;
  requestAnimationFrame(slide);
}

slide();
