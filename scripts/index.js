const burger = document.querySelector(".burger");
const mobileNav = document.querySelector(".mobile-nav");
const closeMenu = document.querySelector(".close-menu");

burger.onclick = () => mobileNav.classList.add("show");
closeMenu.onclick = () => mobileNav.classList.remove("show");

gsap.from(".hero h1", { y: -50, opacity: 0, duration: 1 });
gsap.from(".hero p", { y: 50, opacity: 0, duration: 1, delay: 0.5 });

gsap.utils.toArray("section").forEach((sec) => {
  gsap.from(sec, {
    scrollTrigger: { trigger: sec, start: "top 80%" },
    opacity: 0,
    y: 50,
    duration: 1,
  });
});

let index = 0;
const track = document.querySelector(".reviews-track");
const slides = document.querySelectorAll(".review");

document.getElementById("next").onclick = () => {
  index = (index + 1) % slides.length;
  gsap.to(track, { x: `-${index * 100}%`, duration: 0.6 });
};
document.getElementById("prev").onclick = () => {
  index = (index - 1 + slides.length) % slides.length;
  gsap.to(track, { x: `-${index * 100}%`, duration: 0.6 });
};

gsap.from(".gallery img", {
  scrollTrigger: {
    trigger: "#gallery",
    start: "top 80%",
  },
  opacity: 0,
  scale: 0.9,
  duration: 0.8,
  stagger: 0.1,
});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const target = this.getAttribute("href");

    mobileNav.classList.remove("show");

    gsap.to(window, {
      duration: 1,
      scrollTo: {
        y: target,
        offsetY: 70,
      },
      ease: "power2.out",
    });
  });
});
