/* ============================================================
   Orbit Studio — demo interactions
   ============================================================ */

/* ---------- Theme toggle (persisted in localStorage) ---------- */
const root = document.documentElement;
const themeBtn = document.getElementById("themeToggle");
const themeIcon = themeBtn.querySelector(".theme-icon");

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  themeIcon.textContent = theme === "dark" ? "☀" : "☾";
}

const savedTheme = localStorage.getItem("orbit-theme");
applyTheme(savedTheme || (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"));

themeBtn.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
  localStorage.setItem("orbit-theme", next);
});

/* ---------- Mobile menu ---------- */
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});

navLinks.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  })
);

/* ---------- Count-up stats ---------- */
const counters = document.querySelectorAll("[data-count]");
const countObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.count);
      const duration = 1400;
      const start = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased);
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      countObserver.unobserve(el);
    });
  },
  { threshold: 0.6 }
);
counters.forEach((c) => countObserver.observe(c));

/* ---------- Work filters ---------- */
const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".work-card");

filters.forEach((btn) => {
  btn.addEventListener("click", () => {
    filters.forEach((f) => f.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    cards.forEach((card) => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

/* ---------- Testimonial carousel ---------- */
const testimonials = [
  {
    quote: "Orbit didn't just design our app — they helped us figure out what our app should be. Absolute legends.",
    author: "Sara Kim",
    role: "Founder, Tempo",
    initial: "S",
  },
  {
    quote: "The rebrand gave us confidence we hadn't felt in years. Every detail felt intentional and, honestly, a bit magical.",
    author: "Marcus Bell",
    role: "CEO, Nova Coffee",
    initial: "M",
  },
  {
    quote: "Fast, thoughtful, and genuinely fun to work with. Our new site converts better than we ever expected.",
    author: "Aisha Rahman",
    role: "Head of Growth, Fieldnotes",
    initial: "A",
  },
];

let current = 0;
const quoteEl = document.getElementById("quote");
const authorEl = document.getElementById("author");
const roleEl = document.getElementById("role");
const avatarEl = document.getElementById("avatar");
const countEl = document.getElementById("quoteCount");

function showQuote(index) {
  current = (index + testimonials.length) % testimonials.length;
  const t = testimonials[current];
  quoteEl.classList.add("fade");
  setTimeout(() => {
    quoteEl.textContent = `"${t.quote}"`;
    authorEl.textContent = t.author;
    roleEl.textContent = t.role;
    avatarEl.textContent = t.initial;
    countEl.textContent = `${current + 1} / ${testimonials.length}`;
    quoteEl.classList.remove("fade");
  }, 220);
}

document.getElementById("nextQuote").addEventListener("click", () => showQuote(current + 1));
document.getElementById("prevQuote").addEventListener("click", () => showQuote(current - 1));

/* ---------- Reveal on scroll ---------- */
document.querySelectorAll(".section-head, .work-card, .service-card, .testimonial, .stats-grid > div").forEach((el) =>
  el.classList.add("reveal")
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

/* ---------- Footer year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
