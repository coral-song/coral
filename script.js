/* ============================================================
   script.js — 사이트 동작 (헤더 스크롤, 메뉴 하이라이트, 소개 등장 효과, 원본 비교)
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

/* 원본과 한글판 끌어서 비교 (detail.html 출판편집) */
(function () {
  "use strict";

  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll(".d-cmp").forEach((box) => {
    const input = box.querySelector("input");
    let used = false;
    let start = null;

    const show = (value) => box.style.setProperty("--cut", value + "%");
    const set = (value) => {
      used = true;
      input.value = value; // 0~100을 벗어나면 input이 알아서 자름
      show(input.value);
    };
    const follow = (e) => {
      const rect = box.getBoundingClientRect();
      set(((e.clientX - rect.left) / rect.width) * 100);
    };

    input.addEventListener("input", () => set(input.value));

    box.addEventListener("pointerdown", (e) => {
      if (!e.isPrimary || e.button) return;
      start = { x: e.clientX, y: e.clientY, drag: e.pointerType === "mouse" };
      box.setPointerCapture(e.pointerId);
      if (start.drag) follow(e);
    });
    box.addEventListener("pointermove", (e) => {
      if (!start) return;
      // 손가락은 옆으로 움직일 때만 끌기로 봄 (세로 스크롤을 막지 않기 위해)
      const dx = Math.abs(e.clientX - start.x);
      if (!start.drag && dx > 6 && dx > Math.abs(e.clientY - start.y)) start.drag = true;
      if (start.drag) follow(e);
    });
    box.addEventListener("pointerup", (e) => {
      if (start) follow(e);
      start = null;
    });
    box.addEventListener("pointercancel", () => { start = null; });

    // 처음 화면에 들어오면 선이 한 번 움직여 끌 수 있다는 것을 알려 줌
    if (calm || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      io.disconnect();
      let begin;
      requestAnimationFrame(function step(now) {
        if (used) return;
        begin = begin ?? now;
        const t = Math.min(1, (now - begin) / 1400);
        show(50 + 12 * Math.sin(t * 2 * Math.PI) * (1 - t * 0.4));
        if (t < 1) requestAnimationFrame(step);
        else show(50);
      });
    }, { threshold: 0.6 });
    io.observe(box);
  });
})();
