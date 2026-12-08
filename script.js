/* ============ EDIT YOUR DATA HERE ============
   Add, remove, or edit entries in PROJECTS, EXPERIENCE, EDUCATION, and CERTS freely.
   Everything below renders itself from these arrays.
   Project screenshots live in the /images folder next to this file. */

const PROFILE = {
  initials: "SP",
  name: "Sebastian Perez",
  nick: "Seb",
  photo: "images/profile.jpg",
  role: "BS Computer Science · 4th Year",
  school: "Holy Angel University",
  grad: "Expected 2027",
  intro: "4th-year Computer Science student at Holy Angel University with a passion for building things with code, from machine learning models to full-stack apps. I was a part-time barista before this, and it taught me to stay fast, sharp, and reliable under pressure, habits I bring into every project.",
  email: "sebastianperezz1124@gmail.com",
  linkedin: "https://linkedin.com/in/sebastian-perez-136a39327",
  github: "https://github.com/sebuu"
};

const EDUCATION = [
  {
    dates: "2023 to 2027 (Expected)",
    title: "Holy Angel University",
    sub: "BS Computer Science",
  }
];

const EXPERIENCE = [
   {
    dates: "Mar 2026 to Apr 2026",
    title: "Servus Technologies",
    sub: "IT Technician · Angeles City, Pampanga",
    desc: "Managed the deployment and testing of enterprise servers for the BPI Branch Tellering Server Upgrade Project, troubleshot BEA machines and Olivetti printers, and collaborated with the team to hit project milestones."
  },
  {
    dates: "Apr 2026 to Oct 2026",
    title: "Espazzio Brew Lounge",
    sub: "Part-Time Barista · Angeles City, Pampanga",
    desc: "Adapted quickly to new menus and recipes, handled POS transactions and cash with strict accuracy, and kept a clean workspace while delivering fast, friendly service."
  },
  {
    dates: "Dec 2024 to Mar 2026",
    title: "HubSpot Coffee",
    sub: "Part-Time Barista · Angeles City, Pampanga",
    desc: "Mastered espresso machine operation and milk steaming, and managed POS transactions with speed, accuracy, and active customer service."
  }
];

const PROJECTS = [
  {
    title: "TANOD", badge: "Undergraduate Thesis",
    img: "images/tanod.png",
    role: "Co-Researcher",
    blurb: "Fine-tuned XLM-RoBERTa to classify Tagalog-English social text as neutral, offensive, or targeted hate speech, then packaged it into a Chrome extension demo.",
    tech: ["Python", "PyTorch", "HuggingFace Transformers", "scikit-learn", "Chrome Extension"],
    link: "https://github.com/rxikou/cs-hate-speech-xlmr"
  },
  {
    title: "BingeBox", badge: "School Project",
    img: "images/bingebox.png",
    role: "Developer",
    blurb: "A personal watchlist for movies and TV: log what you’re watching, rate it, and leave notes, even across rewatches.",
    tech: ["React", "Vite", "Node.js", "Express", "PostgreSQL", "Docker"],
    link: "https://sebuu.github.io/BingeBox_Perez/"
  },
  {
    title: "Warmly", badge: "School Project",
    img: "images/warmly.png",
    role: "QA / Tester",
    blurb: "A mobile wellness app with guided breathing, stretching, and relaxation tools, plus quick-help SMS alerts for menstrual discomfort.",
    tech: ["Flutter", "Dart", "Firebase"],
    link: null
  },
  {
    title: "Traffic Flow Simulation", badge: "School Project",
    img: "images/traffic.png",
    role: "Co-Author",
    blurb: "An agent-based simulation of a signal-controlled intersection, testing how signal timing and lane allocation affect congestion and throughput.",
    tech: ["Python", "Agent-Based Modeling"],
    link: null
  }
];

const CERTS = [
  { title: "Responsive Web Design", issuer: "freeCodeCamp", date: "Sep 2024" },
  { title: "Works with Components of Figma", issuer: "Coursera", date: "Sep 2024" },
  { title: "JavaScript Essentials 1", issuer: "Cisco", date: "Oct 2024" },
  { title: "Endpoint Security", issuer: "Cisco", date: "Aug 2025" },
  { title: "AI Fundamentals with IBM SkillsBuild", issuer: "Cisco", date: "Mar 2026" },
  { title: "Artificial Intelligence Fundamentals", issuer: "IBM SkillsBuild", date: "Mar 2026" },
  { title: "Data Analytics Essentials", issuer: "Cisco", date: "Mar 2026" },
  { title: "AWS Academy Graduate: Cloud Foundations", issuer: "AWS", date: "Mar 2026" }
];

/* ============ render (no need to edit below) ============ */
const NAV = [
  { id: "home", label: "Home", icon: "i-home" },
  { id: "projects", label: "Projects", icon: "i-disc" },
  { id: "certifications", label: "Certifications", icon: "i-badge" },
  { id: "contact", label: "Contact", icon: "i-mail" }
];

function navLinks(container, withLabel) {
  NAV.forEach(n => {
    const a = document.createElement("a");
    a.href = "#" + n.id;
    a.dataset.id = n.id;
    a.innerHTML = `<svg><use href="#${n.icon}"/></svg>${withLabel ? `<span>${n.label}</span>` : ""}`;
    container.appendChild(a);
  });
}
navLinks(document.getElementById("nav"), true);
navLinks(document.getElementById("mobileTabs"), false);

function linkRow(link) {
  return link
    ? `<div class="link-row"><a href="${link}" target="_blank" rel="noopener">View Project<svg><use href="#i-arrow"/></svg></a></div>`
    : `<div class="no-link">Private repository</div>`;
}

const timelineBlock = (heading, items) => `
  <div class="timeline">
    <h2 class="reveal">${heading}</h2>
    ${items.map(e => `
      <div class="tl-item reveal">
        <div class="tl-dates">${e.dates}</div>
        <div class="tl-body">
          <strong>${e.title}</strong>
          <span class="tl-sub">${e.sub}</span>
          ${e.desc ? `<p class="tl-desc">${e.desc}</p>` : ""}
        </div>
      </div>`).join("")}
  </div>`;

const home = `
  <div class="hero-track" id="heroTrack">
    <div class="hero-stage" id="heroStage">
      <div class="hero-copy" id="heroCopy">
        <p class="kicker rise" style="--d:.1s">${PROFILE.role}</p>
        <h1 class="rise" style="--d:.2s">${PROFILE.name}</h1>
        <p class="sub rise" style="--d:.3s">${PROFILE.school} · ${PROFILE.grad}</p>
        <div class="hero-actions rise" style="--d:.4s">
          <a class="icon-btn" href="${PROFILE.github}" target="_blank" rel="noopener" aria-label="GitHub"><svg><use href="#i-github"/></svg></a>
          <a class="icon-btn" href="${PROFILE.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn"><svg><use href="#i-linkedin"/></svg></a>
          <a class="icon-btn" href="mailto:${PROFILE.email}" aria-label="Email"><svg><use href="#i-mail"/></svg></a>
        </div>
      </div>
      <div class="hello-copy" id="helloCopy">
        <p class="kicker">About me</p>
        <h2>Hello, I’m ${PROFILE.nick}</h2>
        <p class="intro">${PROFILE.intro}</p>
      </div>
      <div class="slot slot-start" id="slotStart"></div>
      <div class="slot slot-end" id="slotEnd"></div>
      <figure class="hero-photo rise" id="heroPhoto">
        <img src="${PROFILE.photo}" alt="Portrait of ${PROFILE.name}">
        <a class="talk-pill" href="#contact">Hire Me</a>
      </figure>
      <div class="scroll-hint" id="scrollHint"><span></span>Scroll</div>
    </div>
  </div>
  <div class="timeline-wrap">
    ${timelineBlock("Experience", EXPERIENCE)}
    ${timelineBlock("Education", EDUCATION)}
  </div>`;

const projects = `
  <div class="section-head reveal"><h2>Projects</h2><p>${PROJECTS.length} releases</p></div>
  <div class="project-carousel">
    <button class="carousel-arrow prev" id="prevProj" aria-label="Scroll left"><svg><use href="#i-chev-l"/></svg></button>
    <div class="project-row">
      ${PROJECTS.map((p, i) => `
        <div class="card reveal" style="transition-delay:${i * 70}ms">
          <div class="cover"><img src="${p.img}" alt="${p.title} screenshot" loading="lazy"></div>
          <span class="badge">${p.badge}</span>
          <h3>${p.title}</h3>
          <div class="role">${p.role}</div>
          <p class="blurb">${p.blurb}</p>
          <div class="tech-tags">${p.tech.map(t => `<span>${t}</span>`).join("")}</div>
          ${linkRow(p.link)}
        </div>`).join("")}
    </div>
    <button class="carousel-arrow next" id="nextProj" aria-label="Scroll right"><svg><use href="#i-chev-r"/></svg></button>
  </div>`;

const certifications = `
  <div class="section-head reveal"><h2>Certifications</h2><p>${CERTS.length} credentials</p></div>
  <div class="track-list">
    ${CERTS.map((c, i) => `
      <div class="track-row reveal" style="transition-delay:${i * 40}ms">
        <div class="track-num">${i + 1}</div>
        <div class="track-info"><strong>${c.title}</strong><span>${c.issuer}</span></div>
        <div class="track-date">${c.date}</div>
      </div>`).join("")}
  </div>`;

const contact = `
  <div class="section-head reveal"><h2>Contact</h2><p></p></div>
  <div class="contact-grid">
    <a class="contact-row reveal" href="mailto:${PROFILE.email}">
      <svg><use href="#i-mail"/></svg>
      <div><strong>Email</strong><span>${PROFILE.email}</span></div>
    </a>
    <a class="contact-row reveal" style="transition-delay:60ms" href="${PROFILE.linkedin}" target="_blank" rel="noopener">
      <svg><use href="#i-linkedin"/></svg>
      <div><strong>LinkedIn</strong><span>sebastian-perez-136a39327</span></div>
    </a>
    <a class="contact-row reveal" style="transition-delay:120ms" href="${PROFILE.github}" target="_blank" rel="noopener">
      <svg><use href="#i-github"/></svg>
      <div><strong>GitHub</strong><span>github.com/sebuu</span></div>
    </a>
  </div>`;

document.getElementById("main").innerHTML = `
  <section id="home" class="section">${home}</section>
  <section id="projects" class="section">${projects}</section>
  <section id="certifications" class="section">${certifications}</section>
  <section id="contact" class="section">${contact}</section>
`;

/* helpers */
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

/* projects carousel: eased glide between cards */
const projRow = document.querySelector(".project-row");
const prevBtn = document.getElementById("prevProj"), nextBtn = document.getElementById("nextProj");
let glideId = 0, dest = null;
const maxScroll = () => projRow.scrollWidth - projRow.clientWidth;
function snaps() {
  const c = projRow.children, gap = c.length > 1 ? c[1].offsetLeft - c[0].offsetLeft : c[0].offsetWidth;
  return [...c].map((_, i) => Math.min(i * gap, maxScroll()));
}
function stopGlide() { cancelAnimationFrame(glideId); dest = null; projRow.style.scrollSnapType = ""; }
function glide(to) {
  cancelAnimationFrame(glideId);
  const from = projRow.scrollLeft, dist = to - from, t0 = performance.now();
  const dur = clamp(Math.abs(dist) * 1.6 + 350, 500, 950);
  dest = to; projRow.style.scrollSnapType = "none";
  const frame = now => {
    const t = clamp((now - t0) / dur);
    projRow.scrollLeft = from + dist * ease(t);
    if (t < 1) glideId = requestAnimationFrame(frame); else stopGlide();
  };
  glideId = requestAnimationFrame(frame);
}
function go(dir) {
  const base = dest !== null ? dest : projRow.scrollLeft, s = snaps();
  const to = dir > 0 ? s.find(v => v > base + 2) : [...s].reverse().find(v => v < base - 2);
  if (to !== undefined) glide(to);
}
prevBtn.onclick = () => go(-1);
nextBtn.onclick = () => go(1);
["wheel", "touchstart", "pointerdown"].forEach(ev => projRow.addEventListener(ev, () => { if (dest !== null) stopGlide(); }, { passive: true }));
function updateArrows() { const x = projRow.scrollLeft; prevBtn.disabled = x < 2; nextBtn.disabled = x > maxScroll() - 2; }
projRow.addEventListener("scroll", updateArrows, { passive: true });
addEventListener("resize", updateArrows);
updateArrows();

/* scroll reveal */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); revealObserver.unobserve(e.target); } });
}, { threshold: .12 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

/* scroll spy for nav */
const navEls = document.querySelectorAll("#nav a, #mobileTabs a");
const spy = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) navEls.forEach(a => a.classList.toggle("active", a.dataset.id === e.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
document.querySelectorAll("main > section").forEach(s => spy.observe(s));

/* scroll progress bar */
const progressBar = document.getElementById("scrollProgress");
function updateProgress() {
  const el = document.documentElement;
  const max = el.scrollHeight - el.clientHeight;
  const pct = max > 0 ? (el.scrollTop / max) * 100 : 0;
  progressBar.style.width = pct + "%";
}
window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

/* hero: pinned scroll transition (photo shrinks into the "Hello, I'm Seb" section) */
const homeEl = document.getElementById("home");
const track = document.getElementById("heroTrack"), stage = document.getElementById("heroStage");
const photo = document.getElementById("heroPhoto"), heroCopy = document.getElementById("heroCopy");
const hello = document.getElementById("helloCopy"), hint = document.getElementById("scrollHint");
const slotS = document.getElementById("slotStart"), slotE = document.getElementById("slotEnd");
const helloKids = [...hello.children], photoImg = photo.firstElementChild, photoPill = photo.lastElementChild;
const mqDesktop = matchMedia("(min-width:861px) and (min-height:560px)");
const mqMotion = matchMedia("(prefers-reduced-motion: reduce)");
let pinned = false, geo = null, cur = 0, target = 0, raf = 0;

function measure() {
  const st = stage.getBoundingClientRect(), a = slotS.getBoundingClientRect(), b = slotE.getBoundingClientRect();
  geo = { sx: a.left - st.left, sy: a.top - st.top, ex: b.left - st.left, ey: b.top - st.top, es: b.width / a.width };
  Object.assign(photo.style, { left: geo.sx + "px", top: geo.sy + "px", width: a.width + "px", height: a.height + "px" });
}
function progress() {
  if (pinned) { const r = track.getBoundingClientRect(); return clamp(-r.top / (r.height - stage.offsetHeight)); }
  return clamp((innerHeight * .95 - hello.getBoundingClientRect().top) / (innerHeight * .45));
}
function apply(p) {
  if (mqMotion.matches) return;
  if (!pinned) {
    const k = clamp(-photo.getBoundingClientRect().top / photo.offsetHeight);
    photo.style.transform = `scale(${1 - .06 * k})`;
    helloKids.forEach((el, i) => { const h = ease(clamp(p * 1.5 - i * .25)); el.style.opacity = h; el.style.transform = `translateY(${28 * (1 - h)}px)`; });
    return;
  }
  const e = ease(clamp((p - .08) / .55)), c = ease(clamp(p / .35));
  photo.style.transform = `translate(${(geo.ex - geo.sx) * e}px,${(geo.ey - geo.sy) * e}px) scale(${lerp(1, geo.es, e)})`;
  photoImg.style.transform = `scale(${1.08 - .08 * e})`;
  photoPill.style.opacity = 1 - clamp(p / .15);
  photoPill.style.pointerEvents = p > .1 ? "none" : "";
  heroCopy.style.opacity = 1 - c;
  heroCopy.style.transform = `translateY(${-50 * c}px)`;
  heroCopy.style.pointerEvents = c > .5 ? "none" : "";
  hint.style.opacity = 1 - clamp(p / .08);
  helloKids.forEach((el, i) => { const h = ease(clamp((p - .5 - i * .07) / .28)); el.style.opacity = h; el.style.transform = `translateX(${36 * (1 - h)}px)`; });
}
function tick() {
  cur = pinned ? cur + (target - cur) * .14 : target;
  if (Math.abs(target - cur) < .0004) cur = target;
  apply(cur);
  raf = cur === target ? 0 : requestAnimationFrame(tick);
}
function onScroll() { target = progress(); if (!raf) raf = requestAnimationFrame(tick); }
function setMode() {
  pinned = mqDesktop.matches && !mqMotion.matches;
  homeEl.dataset.mode = pinned ? "pinned" : "static";
  [photo, heroCopy, photoImg, photoPill, ...helloKids].forEach(el => el.removeAttribute("style"));
  if (pinned) measure();
  target = cur = progress();
  apply(cur);
}
addEventListener("scroll", onScroll, { passive: true });
addEventListener("resize", setMode);
addEventListener("load", setMode);
mqMotion.addEventListener("change", setMode);
setMode();
