
/* RONAK — CINEMATIC MOTION ENGINE */

document.addEventListener("DOMContentLoaded", () => {
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // HERO ENTRANCE
  const heroTitle = document.querySelector("main h1");

  if (heroTitle && !reducedMotion) {
    heroTitle.classList.add("fx-hero-title");

    const hero = heroTitle.closest(".hero") ||
      heroTitle.closest(".page-hero") ||
      heroTitle.parentElement;

    if (hero) {
      const elements = hero.querySelectorAll(
        "p, a, img, .hero-visual, .hero-side"
      );

      elements.forEach((element, index) => {
        if (element !== heroTitle) {
          element.classList.add("fx-hero-content");
          element.style.animationDelay =
            `${180 + index * 130}ms`;
        }
      });
    }
  }

  // STAGGER EXISTING REVEAL ELEMENTS
  const reveals = document.querySelectorAll(
    "main .reveal"
  );

  reveals.forEach((element, index) => {
    element.style.setProperty(
      "--i",
      index % 5
    );
  });

  // PROJECT IDENTIFICATION
  document.querySelectorAll(
    ".project, .project-card, .work-card"
  ).forEach(card => {
    card.classList.add("cinematic-card");
  });

  // ACTIVE NAVIGATION
  const links = [
    ...document.querySelectorAll(
      'header a[href^="#"], nav a[href^="#"]'
    )
  ];

  const sections = links
    .map(link => {
      const id = link.getAttribute("href");
      return document.querySelector(id);
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;

          links.forEach(link => {
            const active =
              link.getAttribute("href") ===
              `#${entry.target.id}`;

            link.classList.toggle("on", active);
          });
        });
      },
      {
        rootMargin: "-25% 0px -65% 0px"
      }
    );

    sections.forEach(section => {
      navObserver.observe(section);
    });
  }
});
