/* Ronak Makwana — Animation Upgrade */

document.addEventListener("DOMContentLoaded", () => {
  // Hero entrance
  const hero = document.querySelector("main h1");

  if (hero) {
    hero.classList.add("fx-hero-enter");
  }

  // Animate sections when they enter the screen
  const sections = document.querySelectorAll(
    "main section, main article"
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fx-show");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  sections.forEach((section) => {
    section.classList.add("fx-animate");
    observer.observe(section);
  });

  // Project card hover effects
  const projects = document.querySelectorAll(
    ".project, .project-card, .work-card"
  );

  projects.forEach((project) => {
    project.classList.add("fx-project");
  });

  // Profile image floating effect
  const profile = document.querySelector(
    ".hero img, .profile img, img[alt*='Ronak']"
  );

  if (profile) {
    profile.classList.add("fx-profile");
  }
});

/* Ronak Makwana — Phase 1 + Phase 2 */

document.addEventListener("DOMContentLoaded", () => {
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // Hero entrance
  const hero = document.querySelector("main h1");

  if (hero && !reducedMotion) {
    hero.classList.add("fx-hero-enter");
  }

  // Scroll reveal
  const sections = document.querySelectorAll(
    "main section, main article"
  );

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fx-show");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  sections.forEach(section => {
    section.classList.add("fx-animate");
    revealObserver.observe(section);
  });

  // Project card stagger
  const projects = document.querySelectorAll(
    ".project, .project-card, .work-card"
  );

  const projectObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const index = [...projects].indexOf(entry.target);

        entry.target.style.transitionDelay =
          `${(index % 6) * 100}ms`;

        entry.target.classList.add("fx-project-visible");
        projectObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  projects.forEach(project => {
    project.classList.add("fx-project");
    projectObserver.observe(project);
  });

  // Animated section headings
  const headings = document.querySelectorAll("main h2");

  const headingObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fx-heading-visible");
        headingObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  headings.forEach(heading => {
    heading.classList.add("fx-heading");
    headingObserver.observe(heading);
  });

  // Scroll progress indicator
  const progress = document.createElement("div");
  progress.id = "fx-progress";
  document.body.appendChild(progress);

  function updateProgress() {
    const available =
      document.documentElement.scrollHeight -
      window.innerHeight;

    const percentage = available > 0
      ? (window.scrollY / available) * 100
      : 0;

    progress.style.width = `${percentage}%`;
  }

  window.addEventListener("scroll", updateProgress, {
    passive: true
  });

  updateProgress();

  // Interactive cursor spotlight
  if (!reducedMotion &&
      window.matchMedia("(hover:hover) and (pointer:fine)").matches) {

    const ambient = document.createElement("div");
    ambient.id = "fx-ambient";
    document.body.appendChild(ambient);

    window.addEventListener("pointermove", event => {
      ambient.style.left = `${event.clientX}px`;
      ambient.style.top = `${event.clientY}px`;
    }, { passive: true });
  }

  // Profile image animation
  const profile = document.querySelector(
    ".hero img, .profile img, img[alt*='Ronak']"
  );

  if (profile && !reducedMotion) {
    profile.classList.add("fx-profile");
  }
});

