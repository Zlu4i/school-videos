'use strict';
/* ===== OPTIMIZE.JS — должен грузиться ПЕРВЫМ ===== */
(function () {
  if (window.__optimized) return;
  window.__optimized = true;

  const _setInterval = window.setInterval;
  const _setTimeout = window.setTimeout;

  /* ===== 1. setInterval не работает, пока вкладка скрыта ===== */
  window.setInterval = function (fn, delay, ...args) {
    return _setInterval(function () {
      if (!document.hidden) {
        try { fn.apply(this, args); } catch (e) { console.error(e); }
      }
    }, delay);
  };

  /* ===== 2. Длинные setTimeout не срабатывают в фоне ===== */
  window.setTimeout = function (fn, delay = 0, ...args) {
    if (delay >= 500) {
      return _setTimeout(function reschedule() {
        if (document.hidden) {
          _setTimeout(reschedule, delay);
        } else {
          fn.apply(this, args);
        }
      }, delay);
    }
    return _setTimeout(fn, delay, ...args);
  };

  /* ===== 3. Все тяжёлые события — passive: true ===== */
  const origAdd = EventTarget.prototype.addEventListener;
  const PASSIVE = new Set(["scroll", "wheel", "mousewheel", "touchstart", "touchmove", "touchend", "mousemove", "resize"]);

  EventTarget.prototype.addEventListener = function (type, fn, opts) {
    if (PASSIVE.has(type)) {
      if (opts === undefined || opts === null) {
        opts = { passive: true };
      } else if (typeof opts === "object") {
        opts = Object.assign({ passive: true }, opts);
      } else if (opts === false) {
        opts = { passive: true, capture: false };
      } else if (opts === true) {
        opts = { passive: true, capture: true };
      }
    }
    return origAdd.call(this, type, fn, opts);
  };

  /* ===== 4. Умное троттлингование scroll на window ===== */
  const _origWinAdd = window.addEventListener.bind(window);
  window.addEventListener = function (type, fn, opts) {
    if (type === "scroll" && typeof fn === "function") {
      let scheduled = false, lastEvt = null;
      const wrapped = function (e) {
        lastEvt = e;
        if (scheduled) return;
        scheduled = true;
        requestAnimationFrame(function () {
          scheduled = false;
          try { fn.call(this, lastEvt); } catch (err) { console.error(err); }
        }.bind(this));
      };
      wrapped._orig = fn;
      return _origWinAdd(type, wrapped, opts);
    }
    return _origWinAdd(type, fn, opts);
  };

  /* ===== 5. Пауза при скрытии вкладки ===== */
  function onVisibilityChange() {
    document.documentElement.classList.toggle("page-hidden", document.hidden);
    if (document.hidden) {
      if (window.speechSynthesis) speechSynthesis.pause();
      document.querySelectorAll("audio, video").forEach(function (m) {
        try { m.pause(); } catch (e) {}
      });
    } else {
      if (window.speechSynthesis) speechSynthesis.resume();
    }
  }
  document.addEventListener("visibilitychange", onVisibilityChange);

  /* ===== 6. Определяем слабое устройство ===== */
  const lowEnd = (
    (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) ||
    (navigator.deviceMemory && navigator.deviceMemory <= 2) ||
    (window.matchMedia && matchMedia("(prefers-reduced-data: reduce)").matches)
  );
  if (lowEnd) document.documentElement.classList.add("low-end");

  /* ===== 7. Уважение prefers-reduced-motion ===== */
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.documentElement.classList.add("reduce-motion");
  }

  /* ===== 8. Уменьшение частиц на слабых устройствах ===== */
  if (lowEnd) {
    // Попробуем при старте подождать появления canvas и «пригасить» его
    const killParticles = () => {
      const cv = document.getElementById("e2Particles");
      if (cv) {
        cv.remove();
      } else {
        setTimeout(killParticles, 500);
      }
    };
    setTimeout(killParticles, 1000);
  }

  /* ===== 9. Останавливаем звуки при закрытии/уходе со страницы ===== */
  window.addEventListener("pagehide", function () {
    try {
      if (window.speechSynthesis) speechSynthesis.cancel();
      document.querySelectorAll("audio, video").forEach(function (m) { try { m.pause(); } catch (e) {} });
    } catch (e) {}
  });

  /* ===== 10. Пауза видео, когда модалка закрывается ===== */
  const modalWatcher = new MutationObserver(function () {
    const modal = document.getElementById("videoModal");
    if (!modal || modal.classList.contains("open")) return;
    modal.querySelectorAll("iframe, video").forEach(function (m) {
      try { m.pause && m.pause(); } catch (e) {}
    });
  });
  document.addEventListener("DOMContentLoaded", function () {
    const modal = document.getElementById("videoModal");
    if (modal) modalWatcher.observe(modal, { attributes: true, attributeFilter: ["class"] });
  });

})();