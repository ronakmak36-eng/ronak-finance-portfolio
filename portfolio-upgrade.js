/* RONAK MAK WANA — CINEMATIC EDITION */

document.addEventListener("DOMContentLoaded", () => {

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // HERO
  const heroTitle = document.querySelector("main h1");

  if (heroTitle && !reducedMotion) {
    heroTitle.classList.add("fx-hero-title");

    const heroSection =
      heroTitle.closest("section") || heroTitle.parentElement;

    if (heroSection) {
      heroSection.querySelectorAll("p, a, img").forEach(element => {
        element.classList.add("fx-hero-content");
      });
    }
  }

  // SCROLL STORYTELLING
  const storySections = document.querySelectorAll(
    "main section"
  );

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fx-in");
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  storySections.forEach(section => {
    section.classList.add("fx-story");
    revealObserver.observe(section);
  });

  // PROJECT ANIMATIONS
  const projects = document.querySelectorAll(
    ".project, .project-card, .work-card, main article"
  );

  const projectObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const index = [...projects].indexOf(entry.target);

        entry.target.style.transitionDelay =
          `${(index % 4) * 110}ms`;

        entry.target.classList.add("fx-in");
        projectObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15
  });

  projects.forEach(project => {
    project.classList.add("fx-project");
    projectObserver.observe(project);

    const image = project.querySelector("img");

    if (image && image.parentElement) {
      image.parentElement.classList.add("fx-image");
    }
  });

  // IMAGE REVEALS
  const images = document.querySelectorAll(
    "main section img"
  );

  const imageObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fx-in");
        imageObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.2
  });

  images.forEach(image => {
    if (!reducedMotion) {
      image.classList.add("fx-image-reveal");
      imageObserver.observe(image);
    }
  });

  // NAVIGATION
  const navLinks = [
    ...document.querySelectorAll(
      "header a[href^='#'], nav a[href^='#']"
    )
  ];

  const navSections = navLinks
    .map(link => {
      const id = link.getAttribute("href");
      return document.querySelector(id);
    })
    .filter(Boolean);

  navLinks.forEach(link => link.classList.add("fx-nav"));

  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          const active =
            link.getAttribute("href") === `#${entry.target.id}`;

          link.classList.toggle("fx-active", active);
        });
      }
    });
  }, {
    rootMargin: "-30% 0px -60% 0px"
  });

  navSections.forEach(section => navObserver.observe(section));

  // SCROLL PROGRESS
  const progress = document.createElement("div");
  progress.id = "fx-progress";
  progress.setAttribute("aria-hidden", "true");
  document.body.appendChild(progress);

  let ticking = false;

  function updateProgress() {
    const height =
      document.documentElement.scrollHeight - window.innerHeight;

    const value = height > 0
      ? (window.scrollY / height) * 100
      : 0;

    progress.style.width = `${value}%`;
    ticking = false;
  }

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(updateProgress);
      ticking = true;
    }
  }, {
    passive: true
  });

  updateProgress();

});
