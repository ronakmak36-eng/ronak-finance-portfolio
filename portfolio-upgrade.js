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
