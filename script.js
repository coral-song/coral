/* ============================================================
   script.js — 사이트 동작 (헤더 스크롤, 메뉴 하이라이트, 소개 등장 효과)
   ============================================================ */

(function () {
  "use strict";

  const header = document.querySelector(".header");
  if (header) {
    header.addEventListener("mousemove", (e) => {
      const rect = header.getBoundingClientRect();
      header.style.setProperty("--x", e.clientX - rect.left + "px");
    });
  }

  function handleHeaderScroll() {
    if (!header) return;
    header.classList.toggle("on", window.scrollY > 40);
  }

  const navLinks = document.querySelectorAll(".nav a");
  const sections = document.querySelectorAll("section[id]");

  function markActiveMenu() {
    if (!navLinks.length || !sections.length) return;
    let current = "";
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= 120) current = section.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === "#" + current);
    });
  }

  const about = document.getElementById("about");
  if (about) {
    if (!("IntersectionObserver" in window)) {
      about.classList.add("show");
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("show");
            io.unobserve(entry.target);
          });
        },
        { threshold: 0.15 }
      );
      io.observe(about);
    }
  }

  window.addEventListener(
    "scroll",
    () => {
      handleHeaderScroll();
      markActiveMenu();
    },
    { passive: true }
  );
  handleHeaderScroll();
  markActiveMenu();
})();