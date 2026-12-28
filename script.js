const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const menuButton = $(".menu-toggle");
const nav = $(".nav");
menuButton?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});
$$(".nav a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
  $$(".nav a").forEach(item => item.classList.remove("active"));
  link.classList.add("active");
}));

// Typing headline
const roleNode = $("#typedRole");
const roles = ["Python", "Backend APIs", "Generative AI", "RAG solutions", "SQL"];
let roleIndex = 0, charIndex = 0, deleting = false;
function typeRole() {
  if (!roleNode || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const current = roles[roleIndex];
  roleNode.textContent = current.slice(0, charIndex);
  if (!deleting && charIndex < current.length) charIndex++;
  else if (deleting && charIndex > 0) charIndex--;
  else if (!deleting) { deleting = true; setTimeout(typeRole, 1050); return; }
  else { deleting = false; roleIndex = (roleIndex + 1) % roles.length; }
  setTimeout(typeRole, deleting ? 48 : 92);
}
if (roleNode) setTimeout(typeRole, 500);

// Reveal elements and animate skill indicators when visible
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
$$(".reveal, .skill-card").forEach(el => revealObserver.observe(el));

// Skill category filter
$$("[data-skill-filter]").forEach(button => button.addEventListener("click", () => {
  $$("[data-skill-filter]").forEach(b => b.classList.remove("active"));
  button.classList.add("active");
  const filter = button.dataset.skillFilter;
  $$(".skill-card").forEach(card => {
    card.hidden = filter !== "all" && card.dataset.skill !== filter;
  });
}));

// Project filter
$$("[data-filter]").forEach(button => button.addEventListener("click", () => {
  $$("[data-filter]").forEach(b => b.classList.remove("active"));
  button.classList.add("active");
  const filter = button.dataset.filter;
  $$(".project[data-project]").forEach(project => {
    project.hidden = filter !== "all" && project.dataset.project !== filter;
  });
}));

// Theme switch with local preference
const themeToggle = $("#themeToggle");
const savedTheme = localStorage.getItem("ram-portfolio-theme");
if (savedTheme === "light") document.body.classList.add("light-theme");
themeToggle?.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  const theme = document.body.classList.contains("light-theme") ? "light" : "dark";
  localStorage.setItem("ram-portfolio-theme", theme);
  themeToggle.textContent = theme === "light" ? "☾" : "☼";
  themeToggle.setAttribute("aria-label", theme === "light" ? "Switch to dark theme" : "Switch to light theme");
});
if (themeToggle && savedTheme === "light") themeToggle.textContent = "☾";

// Scroll progress, back-to-top and active section
const progress = $("#scrollProgress");
const backToTop = $("#backToTop");
const sections = $$("main section[id]");
function onScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
  backToTop.classList.toggle("visible", window.scrollY > 500);
  let activeId = "home";
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 160) activeId = section.id;
  });
  $$(".nav a").forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`));
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
backToTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Copy email widget
const toast = $("#toast");
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}
$("#copyEmail")?.addEventListener("click", async event => {
  const email = event.currentTarget.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    showToast("Email address copied");
  } catch {
    showToast(email);
  }
});

$("#year").textContent = new Date().getFullYear();
