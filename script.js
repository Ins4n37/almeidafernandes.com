(function () {
  const root = document.documentElement;

  // Theme
  const THEME_KEY = "af_theme";
  const themeToggle = document.getElementById("themeToggle");

  function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);

    const icon = theme === "dark" ? "moon" : "sun";
    themeToggle.innerHTML = `<i data-lucide="${icon}" class="lucide"></i>`;
    if (window.lucide) window.lucide.createIcons();
  }

  const savedTheme = localStorage.getItem(THEME_KEY);
  setTheme(savedTheme === "light" ? "light" : "dark");

  themeToggle?.addEventListener("click", () => {
    const current = root.getAttribute("data-theme");
    setTheme(current === "dark" ? "light" : "dark");
  });

  // Mobile nav
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  function closeMenu() {
    navMenu?.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  }

  navToggle?.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.addEventListener("click", (e) => {
    const target = e.target;
    if (!navMenu || !navToggle) return;
    if (navMenu.classList.contains("is-open")) {
      const clickedInside = navMenu.contains(target) || navToggle.contains(target);
      if (!clickedInside) closeMenu();
    }
  });

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const href = a.getAttribute("href");
      if (!href || href.length < 2) return;
      const el = document.querySelector(href);
      if (!el) return;

      e.preventDefault();
      closeMenu();
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      history.pushState(null, "", href);
    });
  });

  // Reveal animation
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("is-visible");
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  // Scroll spy
  const sections = Array.from(document.querySelectorAll("section[id]"));
  const navLinks = Array.from(document.querySelectorAll("[data-nav]"));

  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
        });
      });
    },
    { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
  );
  sections.forEach((s) => spy.observe(s));

  // Back to top
  const toTop = document.getElementById("toTop");
  window.addEventListener("scroll", () => {
    const show = window.scrollY > 500;
    toTop?.classList.toggle("is-visible", show);
  });
  toTop?.addEventListener("click", () => {
    document.getElementById("topo")?.scrollIntoView({ behavior: "smooth" });
  });

  // Footer year
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  // Contact form validation + mailto
  const form = document.getElementById("contactForm");

  function setError(name, msg) {
    const el = document.querySelector(`[data-error-for="${name}"]`);
    if (el) el.textContent = msg || "";
  }
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || "").trim());
  }

  form?.addEventListener("submit", (e) => {
    e.preventDefault();

    const nome = document.getElementById("nome");
    const email = document.getElementById("email");
    const mensagem = document.getElementById("mensagem");

    let ok = true;
    setError("nome", "");
    setError("email", "");
    setError("mensagem", "");

    if (!nome.value || nome.value.trim().length < 2) {
      setError("nome", "Informe seu nome (mín. 2 caracteres).");
      ok = false;
    }
    if (!email.value || !isValidEmail(email.value)) {
      setError("email", "Informe um e-mail válido.");
      ok = false;
    }
    if (!mensagem.value || mensagem.value.trim().length < 10) {
      setError("mensagem", "Escreva uma mensagem (mín. 10 caracteres).");
      ok = false;
    }
    if (!ok) return;

    const subject = encodeURIComponent(`Contato pelo site — ${nome.value.trim()}`);
    const body = encodeURIComponent(
      `Nome: ${nome.value.trim()}\nE-mail: ${email.value.trim()}\n\nMensagem:\n${mensagem.value.trim()}`
    );

    window.location.href = `mailto:alessandro@almeidafernandes.com?subject=${subject}&body=${body}`;
  });

  // Lucide icons init
  document.addEventListener("DOMContentLoaded", () => {
    if (window.lucide) window.lucide.createIcons();
  });
})();