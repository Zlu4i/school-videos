'use strict';
/* ===== DETAIL.JS — оживляет детализацию ===== */
(function () {
  if (window.__detailLoaded) return;
  window.__detailLoaded = true;

  /* ===== Ripple на кнопки ===== */
  function initRipple() {
    const selector = ".btn, .e2-btn, .sec-btn, .search-box button, .opt-btn, .mtab, .grade-btn, .subj-btn, .ctrl-btn, .e2-input";
    document.addEventListener("pointerdown", e => {
      const el = e.target.closest(selector);
      if (!el || el.disabled) return;
      const rect = el.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const ripple = document.createElement("span");
      ripple.className = "ripple";
      ripple.style.width = ripple.style.height = size + "px";
      ripple.style.left = (e.clientX - rect.left - size / 2) + "px";
      ripple.style.top = (e.clientY - rect.top - size / 2) + "px";
      el.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    }, { passive: true });
  }

  /* ===== Scroll-reveal для карточек ===== */
  function initReveal() {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.05, rootMargin: "0px 0px -40px 0px" });

    const observe = () => {
      document.querySelectorAll(".video-card, .e2-card, .setting-card, .ach-card, .plan-day").forEach(el => {
        if (!el.classList.contains("reveal") && !el.classList.contains("in")) {
          el.classList.add("reveal");
          io.observe(el);
        }
      });
    };
    observe();
    // переодически подхватываем новые карточки
    setInterval(observe, 1500);
  }

  /* ===== Параллакс для орбов на фоне ===== */
  function initParallax() {
    let tx = 0, ty = 0, cx = 0, cy = 0;
    const orbs = () => document.querySelectorAll(".orb");
    document.addEventListener("mousemove", e => {
      tx = (e.clientX / window.innerWidth - 0.5) * 20;
      ty = (e.clientY / window.innerHeight - 0.5) * 20;
    }, { passive: true });
    function loop() {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      orbs().forEach((o, i) => {
        const k = (i + 1) * 0.5;
        o.style.transform = `translate(${cx * k}px, ${cy * k}px)`;
      });
      requestAnimationFrame(loop);
    }
    loop();
  }

  /* ===== Плавное появление шапки ===== */
  function initHeaderFloat() {
    const h1 = document.querySelector("header h1");
    if (!h1) return;
    let lastY = 0;
    window.addEventListener("scroll", () => {
      const y = window.scrollY;
      if (y < 300) {
        const t = y / 300;
        h1.style.transform = `translateY(${t * 8}px)`;
        h1.style.opacity = String(1 - t * 0.3);
      }
      lastY = y;
    }, { passive: true });
  }

  /* ===== Пере-навешивание ripple на новые кнопки (делегирование уже работает) ===== */
  /* Ripple реализован через делегирование, поэтому пере-навешивание не нужно */

  /* ===== Кастомная прокрутка в модалках ===== */
  function initModalScroll() {
    document.addEventListener("wheel", e => {
      const modal = e.target.closest(".modal-body");
      if (!modal) return;
      if (modal.scrollHeight <= modal.clientHeight) return;
      // просто даём браузеру скроллить — ничего специального не делаем
    }, { passive: true });
  }

  /* ===== Старт ===== */
  function init() {
    initRipple();
    initReveal();
    initParallax();
    initHeaderFloat();
    initModalScroll();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(init, 300));
  } else {
    setTimeout(init, 300);
  }
})();