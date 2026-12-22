document.documentElement.classList.remove("no-js");

const header = document.getElementById("site-header");
const navToggle = document.getElementById("nav-toggle");
const siteNav = document.getElementById("site-nav");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function setHeaderState() {
  header.classList.toggle("scrolled", window.scrollY > 24);
}
setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

function setMenu(open) {
  siteNav.classList.toggle("is-open", open);
  document.body.classList.toggle("nav-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
navToggle.addEventListener("click", () => setMenu(!siteNav.classList.contains("is-open")));
siteNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
    setMenu(false);
    navToggle.focus();
  }
});
window.addEventListener("resize", () => {
  if (window.innerWidth > 760) setMenu(false);
});

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

/* Small drifting embers in the hero. Decorative only. */
const emberHost = document.getElementById("hero-embers");
if (emberHost && !reduceMotion) {
  const emberCount = window.innerWidth < 760 ? 14 : 26;
  for (let i = 0; i < emberCount; i += 1) {
    const ember = document.createElement("span");
    ember.className = "ember-dot";
    const size = (Math.random() * 2.2 + 1.1).toFixed(1);
    ember.style.left = `${Math.random() * 100}%`;
    ember.style.width = `${size}px`;
    ember.style.height = `${size}px`;
    ember.style.setProperty("--drift", `${Math.round(Math.random() * 180 - 90)}px`);
    ember.style.setProperty("--dur", `${(Math.random() * 11 + 9).toFixed(1)}s`);
    ember.style.setProperty("--delay", `${(-Math.random() * 18).toFixed(1)}s`);
    ember.style.setProperty("--alpha", (Math.random() * 0.45 + 0.25).toFixed(2));
    emberHost.appendChild(ember);
  }
}

/* Subtle hero drift while scrolling. */
const heroImage = document.querySelector(".hero-picture img");
let heroTicking = false;
function driftHero() {
  if (!heroImage || reduceMotion) return;
  const y = Math.min(window.scrollY, window.innerHeight);
  heroImage.style.transform = `translate3d(0, ${(y * 0.08).toFixed(1)}px, 0) scale(1.025)`;
  heroTicking = false;
}
window.addEventListener("scroll", () => {
  if (heroTicking || reduceMotion) return;
  heroTicking = true;
  window.requestAnimationFrame(driftHero);
}, { passive: true });

/* Screenshot lightbox. */
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = lightbox ? lightbox.querySelector(".lightbox-close") : null;
document.querySelectorAll(".shot").forEach((shot) => {
  shot.addEventListener("click", () => {
    if (!lightbox || typeof lightbox.showModal !== "function") return;
    lightboxImage.src = shot.dataset.full;
    lightboxImage.alt = shot.querySelector("img")?.alt || "";
    lightboxCaption.textContent = shot.dataset.caption || "";
    lightbox.showModal();
  });
});
if (lightbox) {
  lightboxClose?.addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });
}

const year = document.getElementById("year");
if (year) year.textContent = String(new Date().getFullYear());
