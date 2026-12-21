/* Ronak Makwana — Dark Cinematic Upgrade
   Add this script before </body>, after your existing scripts. */
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];

  // Add upgrade stylesheet if it is not already linked.
  if (!$('link[data-ronak-upgrade]')) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = './portfolio-upgrade.css';
    link.dataset.ronakUpgrade = 'true';
    document.head.appendChild(link);
  }

  // Visual layers.
  const progress = document.createElement('div');
  progress.id = 'fx-progress';
  const ambient = document.createElement('div');
  ambient.id = 'fx-ambient';
  document.body.append(progress, ambient);

  let pointerX = innerWidth / 2, pointerY = innerHeight / 2;
  window.addEventListener('pointermove', e => {
    pointerX = e.clientX; pointerY = e.clientY;
    ambient.style.left = pointerX + 'px';
    ambient.style.top = pointerY + 'px';
  }, {passive:true});

  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + '%';
  };
  window.addEventListener('scroll', updateProgress, {passive:true});
  updateProgress();

  // Identify the main content sections by their visible headings.
  const candidates = $$('section, main > div, main article, [data-section]');
  const findSection = words => candidates.find(el => {
    const t = (el.innerText || '').toLowerCase();
    return words.some(w => t.includes(w));
  });

  const about = findSection(['curious mind', 'about me']);
  const work = findSection(['selected work', 'research. explore. create.']);
  const skills = findSection(["what i'm exploring", 'learning one concept']);
  const journey = findSection(['my journey', 'the journey is']);
  const contact = findSection(["let's connect", 'every journey starts']);

  [[about,'about'],[work,'work'],[skills,'skills'],[journey,'journey'],[contact,'contact']].forEach(([el,id]) => {
    if (el && !el.id) el.id = id;
    if (el) el.classList.add('fx-section');
  });

  // Add a dedicated Skills navigation item using the existing Interests destination.
  const navLinks = $$('header a, nav a, .navbar a, .site-header a');
  const interestLink = navLinks.find(a => /interest|explor/i.test(a.textContent));
  if (interestLink && skills) {
    interestLink.textContent = 'Skills';
    interestLink.setAttribute('href', '#skills');
  } else if (skills) {
    const nav = $('header nav, nav, .navbar nav, .site-header nav');
    if (nav) {
      const a = document.createElement('a');
      a.href = '#skills'; a.textContent = 'Skills';
      nav.appendChild(a);
    }
  }

  // Simplify primary navigation to the requested four sections plus Home.
  navLinks.forEach(a => {
    const label = (a.textContent || '').trim().toLowerCase();
    if (label === 'journey') a.classList.add('fx-secondary-nav');
  });
  const navStyle = document.createElement('style');
  navStyle.textContent = '.fx-secondary-nav{display:none!important}';
  document.head.appendChild(navStyle);

  // Make the existing exploration section read as Skills and add practical skill cards.
  if (skills && !$('#fx-skills-content', skills)) {
    const heading = $('h1,h2,h3', skills);
    if (heading) heading.textContent = 'Skills in progress.';
    const intro = document.createElement('p');
    intro.textContent = 'Areas I’m actively learning, practising and exploring through coursework and self-initiated projects.';
    intro.style.maxWidth = '680px';
    const grid = document.createElement('div');
    grid.id = 'fx-skills-content';
    grid.className = 'fx-skills-grid';
    const items = [
      ['01 / FINANCE','Financial fundamentals','Statements, budgeting, ratios and business performance.'],
      ['02 / MARKETS','Market research','Understanding market concepts, charts and financial information.'],
      ['03 / ANALYSIS','Analytical thinking','Comparing information, asking questions and drawing evidence-led conclusions.'],
      ['04 / BUSINESS','Business strategy','Exploring business models, planning and decision-making.'],
      ['05 / MARKETING','Digital marketing','Learning audience research, campaign planning and web analytics.'],
      ['06 / TECHNOLOGY','Web & digital tools','Building digital projects and developing practical technology skills.']
    ];
    items.forEach(([tag,title,desc]) => {
      const card = document.createElement('article');
      card.className = 'fx-skill fx-reveal';
      const small = document.createElement('small'); small.textContent = tag;
      const h = document.createElement('h3'); h.textContent = title;
      const p = document.createElement('p'); p.textContent = desc;
      card.append(small,h,p); grid.appendChild(card);
    });
    skills.append(intro,grid);
  }

  // Add reveal classes to sections, headings, and project tiles.
  const revealTargets = [
    ...$$('main section, main article, main > div'),
    ...$$('.project-card, .work-card, [class*="project-card"], [class*="work-card"]')
  ];
  [...new Set(revealTargets)].forEach(el => {
    if (!el.classList.contains('fx-skill')) el.classList.add('fx-reveal');
  });

  // Card spotlight + subtle 3D tilt for pointer devices.
  const cards = $$('article, .project-card, .work-card, .card, [class*="project-card"], .fx-skill');
  cards.forEach(card => {
    card.classList.add('fx-card');
    card.addEventListener('pointermove', e => {
      if (reduceMotion || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX-r.left)/r.width, y = (e.clientY-r.top)/r.height;
      card.style.setProperty('--mx', (x*100)+'%');
      card.style.setProperty('--my', (y*100)+'%');
      card.style.transform = `perspective(900px) rotateX(${(0.5-y)*4}deg) rotateY(${(x-0.5)*5}deg) translateY(-3px)`;
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });

  // Active navigation state.
  const sectionMap = [about,skills,work,contact].filter(Boolean);
  const anchors = $$('header a, nav a, .navbar a, .site-header a').filter(a => /^#/.test(a.getAttribute('href')||''));
  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        anchors.forEach(a => a.classList.toggle('fx-nav-active', a.getAttribute('href') === '#'+entry.target.id));
      });
    }, {rootMargin:'-35% 0px -55% 0px'});
    sectionMap.forEach(s => navObserver.observe(s));
  }

  // Scroll reveal fallback + IntersectionObserver.
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fx-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {threshold:.12, rootMargin:'0px 0px -35px 0px'});
    $$('.fx-reveal').forEach(el => revealObserver.observe(el));
  } else {
    $$('.fx-reveal').forEach(el => el.classList.add('fx-visible'));
  }

  // GSAP + ScrollTrigger are loaded lazily; page remains functional without them.
  const loadScript = src => new Promise((resolve,reject) => {
    const s = document.createElement('script'); s.src = src; s.async = true;
    s.onload = resolve; s.onerror = reject; document.head.appendChild(s);
  });
  if (!reduceMotion) {
    Promise.all([
      loadScript('https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js'),
      loadScript('https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js')
    ]).then(() => {
      if (!window.gsap) return;
      gsap.registerPlugin(ScrollTrigger);
      const hero = $('main h1') || $('h1');
      if (hero) gsap.fromTo(hero, {y:34,opacity:0,filter:'blur(8px)'}, {
        y:0,opacity:1,filter:'blur(0px)',duration:1.15,ease:'power3.out',delay:.12
      });
      gsap.utils.toArray('.fx-section').forEach(section => {
        const heading = $('h2',section);
        if (!heading) return;
        gsap.fromTo(heading,{y:28,opacity:0},{y:0,opacity:1,duration:.8,ease:'power3.out',
          scrollTrigger:{trigger:section,start:'top 78%',once:true}});
      });
      gsap.utils.toArray('.fx-skill').forEach((card,i) => {
        gsap.fromTo(card,{y:30,opacity:0},{y:0,opacity:1,duration:.65,delay:(i%3)*.08,ease:'power3.out',
          scrollTrigger:{trigger:card,start:'top 90%',once:true}});
      });
      ScrollTrigger.refresh();
    }).catch(() => {
      // Native CSS and IntersectionObserver effects remain active if CDN is unavailable.
    });
  }
})();
