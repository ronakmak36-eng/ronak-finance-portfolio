
/* RONAK MAK WANA — EDITORIAL MOTION */

document.addEventListener("DOMContentLoaded", () => {
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // 1. Hero introduction
  const hero = document.querySelector("main h1");

  if (hero && !reduceMotion) {
    hero.classList.add("fx-intro");

    const heroSection = hero.closest("section") || hero.parentElement;

    if (heroSection) {
      const items = heroSection.querySelectorAll("p, a, img");

      items.forEach((item, index) => {
        if (index < 3) {
          item.classList.add("fx-intro", `fx-delay-${index + 1}`);
        }
      });
    }
  }

  // 2. Profile photo
  const photo = document.querySelector(
    ".hero img, .profile img, img[alt*='Ronak']"
  );

  if (photo && !reduceMotion) {
    photo.classList.add("fx-photo");
  }

  // 3. Project cards
  const projects = document.querySelectorAll(
    ".project, .project-card, .work-card"
  );

  if (!reduceMotion && "IntersectionObserver" in window) {
    const projectObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const index = [...projects].indexOf(entry.target);

          entry.target.style.transitionDelay =
            `${(index % 4) * 90}ms`;

          entry.target.classList.add("fx-entered");
          projectObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    projects.forEach(project => {
      project.classList.add("fx-project-motion");
      projectObserver.observe(project);

      const image = project.querySelector("img");

      if (image) {
        image.parentElement.classList.add("fx-project-image");
      }
    });
  }

  // 4. Navigation active state
  const navLinks = [...document.querySelectorAll(
    "header a[href^='#'], nav a[href^='#']"
  )];

  const sections = navLinks
    .map(link => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  navLinks.forEach(link => link.classList.add("fx-nav-link"));

  if ("IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            const active =
              link.getAttribute("href") === `#${entry.target.id}`;

            link.classList.toggle("fx-current", active);

            if (active) {
              link.setAttribute("aria-current", "location");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        }
      });
    }, {
      rootMargin: "-25% 0px -65% 0px"
    });

    sections.forEach(section => navObserver.observe(section));
  }

  // 5. Reading progress
  const progress = document.createElement("div");
  progress.id = "fx-progress";
  progress.setAttribute("aria-hidden", "true");
  document.body.appendChild(progress);

  let ticking = false;

  function updateProgress() {
    const total =
      document.documentElement.scrollHeight - window.innerHeight;

    const amount = total > 0
      ? (window.scrollY / total) * 100
      : 0;

    progress.style.width = `${amount}%`;
    ticking = false;
  }

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(updateProgress);
      ticking = true;
    }
  }, { passive: true });

  updateProgress();
});
