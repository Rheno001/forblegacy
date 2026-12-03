document.documentElement.classList.add("js");

const revealTargets = [
  ".hero-note",
  ".strip-inner",
  ".section-head",
  ".about-statement",
  ".about-copy",
  ".service-card",
  ".vision-panel",
  ".vision-copy",
  ".cta-box",
  ".contact-intro",
  ".contact-form",
];

revealTargets.forEach((selector) => {
  document.querySelectorAll(selector).forEach((element, index) => {
    element.classList.add("reveal");

    if (selector === ".service-card" || selector === ".contact-method") {
      element.classList.add(`reveal-delay-${(index % 3) + 1}`);
    }

    if (selector === ".about-statement" || selector === ".vision-panel") {
      element.classList.add("reveal-left");
    }

    if (selector === ".about-copy" || selector === ".vision-copy") {
      element.classList.add("reveal-right");
    }
  });
});

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (prefersReducedMotion || !("IntersectionObserver" in window)) {
  document.querySelectorAll(".reveal").forEach((element) => {
    element.classList.add("is-visible");
  });
} else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -45px" },
  );

  document.querySelectorAll(".reveal").forEach((element) => {
    revealObserver.observe(element);
  });
}
