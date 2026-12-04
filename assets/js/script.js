/* ==========================================================================
   Grok Multi-Agent Website — JavaScript
   ========================================================================== */

(function () {
  "use strict";

  // ---------- Theme Toggle ----------
  const themeToggle = document.getElementById("themeToggle");
  const html = document.documentElement;

  // Load saved theme or default to light
  const savedTheme = localStorage.getItem("grok-theme");
  if (savedTheme === "dark") {
    html.classList.remove("theme-light");
    html.classList.add("theme-dark");
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isDark = html.classList.contains("theme-dark");
      if (isDark) {
        html.classList.remove("theme-dark");
        html.classList.add("theme-light");
        localStorage.setItem("grok-theme", "light");
      } else {
        html.classList.remove("theme-light");
        html.classList.add("theme-dark");
        localStorage.setItem("grok-theme", "dark");
      }
    });
  }

  // ---------- Mobile Menu ----------
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.contains("active");
      navLinks.classList.toggle("active");
      navToggle.setAttribute("aria-expanded", !isOpen);
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ---------- Navbar Scroll Effect ----------
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // ---------- Smooth Scroll for Anchor Links ----------
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId === "#") return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // ---------- Active Nav Link on Scroll ----------
  const sections = document.querySelectorAll("section[id]");
  const navItems = document.querySelectorAll(".nav-links a");

  function highlightNav() {
    const scrollPos = window.scrollY + 120;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      const id = section.getAttribute("id");
      if (scrollPos >= top && scrollPos < bottom) {
        navItems.forEach((item) => {
          item.classList.remove("active");
          if (item.getAttribute("href") === "#" + id) {
            item.classList.add("active");
          }
        });
      }
    });
  }

  window.addEventListener("scroll", highlightNav);
  window.addEventListener("load", highlightNav);

  // ---------- FAQ Accordion ----------
  document.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const isOpen = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", !isOpen);
      const answer = btn.nextElementSibling;
      if (answer) {
        answer.hidden = isOpen;
      }
    });
  });

  // ---------- Console Easter Egg ----------
  console.log(
    "%c Grok Multi-Agent Website %c",
    "background: #0ea5e9; color: #fff; padding: 8px 16px; border-radius: 4px; font-weight: bold;",
    "color: #0ea5e9; font-weight: bold;",
    "https://github.com/Can-5/grok-multiagent"
  );
})();
