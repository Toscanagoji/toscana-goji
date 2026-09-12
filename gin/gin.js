// Solidifies the navbar once the hero starts scrolling away.
const navbar = document.getElementById("navbar");

if (navbar) {
  const updateNavbar = () => {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
  };

  updateNavbar();
  window.addEventListener("scroll", updateNavbar, { passive: true });
}

// Fades sections in as they enter the viewport.
// ponytail: IntersectionObserver instead of a scroll-position library;
// animation-timeline would do it in pure CSS but Safari support is still partial.
const revealables = document.querySelectorAll(".reveal");

if (!("IntersectionObserver" in window)) {
  // No observer, no hiding: never leave the page blank.
  revealables.forEach((el) => el.classList.add("is-visible"));
} else if (revealables.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.1 }
  );

  revealables.forEach((el) => observer.observe(el));
}
