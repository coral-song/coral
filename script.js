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

  /* 별빛 선이 귤 열기구를 한 획씩 그림. 화면에 들어오면 스크롤과 상관없이 한 번만 그려짐 */
  const sketch = document.querySelector(".sketch");
  if (sketch && !calm && "IntersectionObserver" in window) {
    // 한 획씩 [x, y, x, y, ...]. 선 그림(1340x2170)에서 선의 가운데를 따라 딴 점
    const strokes = [[415,145,406,146,393,159,310,198,251,239,234,253,182,305,144,356,101,432,83,474,64,534,48,598,39,683,40,705,47,763,62,832,74,877,105,957,131,1009,182,1089,247,1174,340,1280,376,1316,407,1342,505,1449],[934,148,948,150,958,166,1007,192,1042,215,1094,258,1133,302,1149,325,1166,345,1196,391,1236,466,1251,508,1264,558,1284,640,1288,716,1287,747,1273,830,1257,887,1229,958,1199,1010,1134,1111,1117,1127,1099,1153,1046,1216,1025,1232,1006,1254,976,1278,859,1391,820,1433,809,1449],[637,75,611,74,600,63,588,59,536,50,510,51,482,60,452,74,433,79,410,83,380,82,365,86,346,100,336,120,364,124,384,129,396,134,406,144,412,145,459,145,482,140,508,141,531,136,535,124],[681,85,676,81,648,84,634,76,611,74,596,82,570,88,550,97,541,106,537,115,534,137,550,174,561,193,570,198,584,199,590,195,620,155,667,126,684,109],[683,92,686,114,733,139,738,146,738,142,747,136,750,130,747,112,729,80,711,75],[711,75,728,77,756,67,807,56,835,59,870,70,906,86,979,109,999,122,1007,140,1018,149,1009,143,998,145,962,143,946,149,862,151,791,130,758,126],[641,70,645,54,653,38,662,32,674,31,684,36,696,54,699,67,695,73],[508,142,498,160,465,187,434,218,375,295,344,347,320,402,282,517,271,576,262,652,263,742,267,819,270,837,309,983,349,1101,435,1268,542,1439],[606,173,590,197,587,221,556,298,537,371,515,519,511,598,511,665,513,756,520,805,522,873,532,945,532,974,548,1065,550,1098,590,1308,611,1440],[739,149,743,160,776,213,792,248,814,309,830,374,847,497,846,542,850,600,847,653,849,751,846,771,847,799,839,869,812,1037,792,1131,758,1246,754,1268,741,1305,736,1330,721,1371,703,1439],[864,156,873,174,902,196,937,229,952,248,975,286,995,309,1024,361,1052,428,1078,512,1091,576,1098,687,1093,738,1093,772,1079,855,1069,896,1033,1010,1020,1034,997,1092,953,1172,890,1271,823,1366,801,1393,772,1441],[518,1479,520,1467,550,1458,584,1460,613,1455,662,1457,700,1454,739,1459,766,1457,796,1465,800,1472,798,1486,782,1500,758,1499,728,1502,659,1498,602,1502,566,1499,536,1501,519,1488],[535,1503,537,1583,542,1611,543,1705,555,1890],[604,1503,598,1578,599,1603,593,1647,595,1679,593,1711,594,1744,591,1767,590,1892,588,1903,583,1912],[727,1504,726,1592,731,1682,731,1765,739,1865,742,1873,749,1881],[783,1504,779,1627,775,1656,771,1742,768,1853,765,1871,760,1879],[528,1928,535,1919,552,1910,555,1904,558,1910,575,1915,589,1907,616,1911,717,1910,736,1907,754,1896,769,1908,791,1917,797,1924,799,1933,796,1942,788,1948,759,1945,743,1948,711,1946,669,1949,641,1945,598,1951,576,1945,552,1951,535,1951,528,1945,527,1936],[532,1950,538,2044,535,2087,538,2114,540,2121,546,2127,555,2133,564,2134,604,2132,638,2134,663,2132,712,2133,740,2130,761,2132,774,2129,782,2124,788,2115,791,2102,788,2086,786,1991,790,1949],[545,1995,577,2000,622,1997,664,2002,697,1998,745,1999,783,1992,786,1988],[537,2037,541,2045,582,2049,636,2044,682,2049,717,2043,750,2045,788,2035],[536,2081,536,2091,540,2094,598,2092,629,2094,668,2087,701,2090,754,2089,785,2086,789,2078]];
    const DRAW = 1700; // 그리는 시간(ms)
    const FILL = 700; // 색이 차오르는 시간(ms)
    const steps = [];
    let total = 0;
    strokes.forEach((s) => {
      for (let i = 2; i < s.length; i += 2) {
        const size = Math.hypot(s[i] - s[i - 2], s[i + 1] - s[i - 1]);
        steps.push({ x0: s[i - 2], y0: s[i - 1], x1: s[i], y1: s[i + 1], from: total, size });
        total += size;
      }
    });
    const canvas = sketch.querySelector("canvas");
    const ctx = canvas.getContext("2d");
    const line = new Image();

    const trace = (t) => {
      const now = total * t;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.scale(canvas.width / 1340, canvas.height / 2170);
      if (t < 1) {
        let x, y;
        ctx.lineWidth = 70;
        ctx.lineCap = ctx.lineJoin = "round";
        ctx.beginPath();
        for (const s of steps) {
          if (s.from > now) break;
          const k = Math.min(1, (now - s.from) / s.size);
          x = s.x0 + (s.x1 - s.x0) * k;
          y = s.y0 + (s.y1 - s.y0) * k;
          ctx.moveTo(s.x0, s.y0);
          ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.globalCompositeOperation = "source-in";
        ctx.drawImage(line, 0, 0, 1340, 2170);
        // 선 끝을 따라가는 작은 별빛
        ctx.globalCompositeOperation = "source-over";
        const glow = ctx.createRadialGradient(x, y, 0, x, y, 48);
        glow.addColorStop(0, "rgba(255, 252, 240, 1)");
        glow.addColorStop(0.18, "rgba(235, 243, 255, .85)");
        glow.addColorStop(1, "rgba(160, 200, 255, 0)");
        ctx.fillStyle = glow;
        ctx.fillRect(x - 48, y - 48, 96, 96);
      } else ctx.drawImage(line, 0, 0, 1340, 2170);
    };

    const finish = () => {
      canvas.hidden = true;
      sketch.classList.remove("drawing");
      sketch.classList.add("up");
    };
    line.onerror = finish; // 선 그림을 못 받으면 완성된 귤을 바로 보여 줌
    line.onload = () => {
      const io = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        io.disconnect();
        let begin;
        let whole = false;
        requestAnimationFrame(function step(now) {
          begin = begin ?? now;
          const past = now - begin;
          const t = Math.min(1, past / DRAW);
          const fill = Math.max(0, Math.min(1, (past - DRAW) / FILL));
          if (!whole) trace(t < 1 ? t * t * (3 - 2 * t) * 0.6 + t * 0.4 : 1);
          whole = t === 1;
          sketch.style.setProperty("--fill", fill);
          canvas.style.opacity = Math.min(1, 2 - fill * 2);
          if (fill < 1) requestAnimationFrame(step);
          else finish();
        });
      }, { threshold: 0.3, rootMargin: "0px 0px -35% 0px" }); // 휴대폰 첫 화면 아래쪽에서 미리 그려지지 않게
      io.observe(sketch);
    };
    canvas.hidden = false;
    sketch.classList.add("drawing");
    line.src = canvas.dataset.src;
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

/* 웹툰 칸이 화면 가운데 오면 단행본에서 같은 칸만 또렷하게 남김 (detail.html 웹툰제작) */
(function () {
  "use strict";

  const spot = document.querySelector(".d-toon-spot");
  if (!spot || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const at = entry.target.dataset.at.split(" ");
      ["--x", "--y", "--w", "--h"].forEach((name, i) => spot.style.setProperty(name, at[i] + "%"));
    });
  }, { rootMargin: "-50% 0px -50% 0px" });
  document.querySelectorAll(".d-toon-strip [data-at]").forEach((cut) => io.observe(cut));
})();

/* 축제홍보 : 리플렛 접기와 펴기. 리플렛을 누르면 접은 모습과 안쪽이 번갈아 나옵니다 */
(() => {
  const box = document.querySelector(".d-leaflet");
  if (!box) return;
  const buttons = box.querySelectorAll("button[data-view]");
  const show = (view) => {
    box.dataset.view = view;
    buttons.forEach((b) => b.setAttribute("aria-pressed", b.dataset.view === view));
  };
  buttons.forEach((b) => b.addEventListener("click", () => show(b.dataset.view)));
  box.querySelector(".d-leaf").addEventListener("click", () => show(box.dataset.view === "closed" ? "inside" : "closed"));
})();

/* 축제홍보 : 건물 이름까지 화면에 들어오면 별이 한 번 모임 (detail.html 스티커 모으기) */
(function () {
  const stage = document.querySelector(".is-item6 .d-stamp-stage");
  if (!stage || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  stage.classList.add("is-wait");
  const watch = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    watch.disconnect();
    stage.classList.replace("is-wait", "is-go");
  }, { threshold: 1 });
  watch.observe(stage.querySelector("ul"));
})();

/* 학원 홍보 : PRESS START를 누르거나 장면을 고르면 그 자리에서 영상을 재생 (detail.html 학원 홍보) */
document.querySelectorAll(".is-item7 .d-quest").forEach((quest) => {
  const video = quest.querySelector("video");
  const start = quest.querySelector(".d-quest-screen button");
  // 타이틀 장면은 화면에 보일 때만 움직임
  const watch = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) video.play().catch(() => {});
    else video.pause();
  });
  if (video.loop && !matchMedia("(prefers-reduced-motion: reduce)").matches) watch.observe(video);

  quest.addEventListener("click", (e) => {
    const button = e.target.closest("[data-at]");
    if (!button) return;
    if (start.isConnected) {
      watch.disconnect();
      start.remove();
      video.src = start.dataset.src;
      video.loop = video.muted = false;
      video.controls = true;
    }
    video.currentTime = Number(button.dataset.at);
    video.play().catch(() => {});
    video.focus({ preventScroll: true });
    video.scrollIntoView({ block: "center" });
  });
});
