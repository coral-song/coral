/* ============================================================
   script.js — 사이트 동작 (헤더 스크롤, 메뉴 하이라이트, 등장 효과, 구름과 열기구 층 움직임, 원본 비교)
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

  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 글과 카드가 화면에 들어오면 하나씩 나타남 */
  if (!calm && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.filter((entry) => entry.isIntersecting).forEach((entry, n) => {
        entry.target.style.setProperty("--n", n);
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".below .intro-head, .below .sec-head, .below .work-card, .about-grid article").forEach((el) => {
      el.classList.add("reveal");
      io.observe(el);
    });
  }

  /* 층마다 다른 속도로 움직여 깊이를 만듦 */
  const hero = document.querySelector(".hero");
  const title = document.querySelector(".hero-title");
  const video = document.querySelector(".hero-video");
  const layers = [...document.querySelectorAll("[data-drift]")].map((el) => ({ el, speed: el.dataset.drift, shift: 0 }));
  const landing = document.querySelector(".landing");
  let covered = false;

  function drift() {
    if (!hero) return;
    const y = window.scrollY;
    const vh = window.innerHeight;
    // 구름이 하늘을 다 덮은 뒤에는 영상을 쉬게 함
    const now = y > hero.offsetHeight + vh * 0.2;
    if (now !== covered) {
      covered = now;
      hero.style.visibility = covered ? "hidden" : "";
      if (covered) video.pause();
      else video.play().catch(() => {});
    }
    if (calm) return;
    if (!covered) {
      title.style.translate = `0 ${-y * 0.3}px`;
      title.style.opacity = Math.min(1, 1.6 - (y / hero.offsetHeight) * 3); // 구름 틈으로 글자 조각이 비치지 않게
    }
    if (landing) {
      // 언덕이 다 올라올 때쯤 귤이 땅에 닿음
      const left = (landing.getBoundingClientRect().bottom - vh * 1.05) / Math.min(landing.offsetHeight, vh);
      landing.style.setProperty("--air", Math.max(0, Math.min(1, left)) ** 1.6);
    }
    const tops = layers.map(({ el, shift }) => el.getBoundingClientRect().bottom - shift);
    layers.forEach((layer, i) => {
      if (tops[i] < -vh || tops[i] > vh * 2.5) return;
      const shift = layer.speed.startsWith("hero")
        ? Math.min(y, vh) * (layer.speed === "hero" ? 0.22 : 0.11)
        : Math.max(0, Math.min(vh * 0.55, Math.max(window.innerWidth, 640) * 0.35, tops[i] - vh * 0.45)) * layer.speed;
      layer.shift = shift;
      layer.el.style.translate = `0 ${shift}px`;
    });
  }

  let queued = false;
  function queueDrift() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; drift(); });
  }
  window.addEventListener("resize", queueDrift);
  window.addEventListener("load", drift);
  drift();

  window.addEventListener(
    "scroll",
    () => {
      handleHeaderScroll();
      markActiveMenu();
      queueDrift();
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
