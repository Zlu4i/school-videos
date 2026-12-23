'use strict';
/* ===== SOUNDS2 v4 — исправлено наложение звуков и пищащая мелодия ===== */
(function () {
  if (window.__sounds2Loaded) return;
  window.__sounds2Loaded = true;

  const SOUND_LIST = [
    ["ocean", "🌊 Океан"],
    ["fire", "🔥 Костёр"],
    ["thunder", "⛈️ Гроза"],
    ["forest", "🌲 Лес"],
    ["white", "💨 Белый шум"],
    ["pink", "🌸 Розовый шум"],
    ["brown", "🟤 Коричневый шум"],
    ["fan", "💻 Вентилятор"],
    ["stream", "🏞️ Ручей"],
    ["city", "🌃 Ночной город"],
    ["train", "🚂 Поезд"],
    ["space", "🌌 Космос"]
  ];

  const BASE_VOLUME = 0.5;

  let actx = null, masterGain = null;
  let currentNodes = [];
  let currentSound = null;
  let hasSoundSelected = false;
  let musicRunning = false, musicNodes = [];

  /* ===== Громкость / состояние ===== */
  function getMasterVolume() {
    const v = +(localStorage.getItem("siteMusicVolume") ?? 25);
    const on = localStorage.getItem("siteMusicOn") !== "0";
    return on ? (v / 100) : 0;
  }

  function ensureAudio() {
    if (!actx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      actx = new AC();
    }
    if (actx.state === "suspended") actx.resume().catch(() => {});
    if (!masterGain) {
      masterGain = actx.createGain();
      masterGain.gain.value = BASE_VOLUME * getMasterVolume();
      masterGain.connect(actx.destination);
    }
    return true;
  }

  function updateVolume() {
    if (masterGain && actx) {
      const target = BASE_VOLUME * getMasterVolume();
      try { masterGain.gain.setTargetAtTime(target, actx.currentTime, 0.08); }
      catch (e) { masterGain.gain.value = target; }
    }
  }

  /* ===== Генератор шума ===== */
  function makeNoise(seconds, type) {
    const size = Math.floor(seconds * actx.sampleRate);
    const buf = actx.createBuffer(1, size, actx.sampleRate);
    const data = buf.getChannelData(0);
    if (type === "white") {
      for (let i = 0; i < size; i++) data[i] = Math.random() * 2 - 1;
    } else if (type === "pink") {
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < size; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + w * 0.0555179;
        b1 = 0.99332 * b1 + w * 0.0750759;
        b2 = 0.969 * b2 + w * 0.153852;
        b3 = 0.8665 * b3 + w * 0.3104856;
        b4 = 0.55 * b4 + w * 0.5329522;
        b5 = -0.7616 * b5 - w * 0.016898;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11;
        b6 = w * 0.115926;
      }
    } else {
      let last = 0;
      for (let i = 0; i < size; i++) {
        const w = Math.random() * 2 - 1;
        last = (last + 0.02 * w) / 1.02;
        data[i] = last * 3.5;
      }
    }
    return buf;
  }

  function noiseLoop(type, freq, filterType, gainVal) {
    if (!ensureAudio()) return null;
    const src = actx.createBufferSource();
    src.buffer = makeNoise(4, type);
    src.loop = true;
    const f = actx.createBiquadFilter();
    f.type = filterType;
    f.frequency.value = freq;
    const g = actx.createGain();
    g.gain.value = gainVal;
    src.connect(f);
    f.connect(g);
    g.connect(masterGain);
    src.start();
    return { src, filter: f, gain: g };
  }

  function crackle(freqLow, freqHigh, dur, gainVal) {
    if (!actx) return;
    const now = actx.currentTime;
    const src = actx.createBufferSource();
    src.buffer = makeNoise(0.3, "white");
    const f = actx.createBiquadFilter();
    f.type = "bandpass";
    f.frequency.value = freqLow + Math.random() * (freqHigh - freqLow);
    f.Q.value = 3;
    const g = actx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(gainVal, now + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    src.connect(f); f.connect(g); g.connect(masterGain);
    src.start(now); src.stop(now + dur + 0.05);
  }

  function chirp(baseFreq, dur, gainVal) {
    if (!actx) return;
    const now = actx.currentTime;
    const src = actx.createBufferSource();
    src.buffer = makeNoise(0.3, "white");
    const f = actx.createBiquadFilter();
    f.type = "bandpass";
    f.frequency.setValueAtTime(baseFreq, now);
    f.frequency.linearRampToValueAtTime(baseFreq + 600, now + dur * 0.4);
    f.frequency.linearRampToValueAtTime(baseFreq - 300, now + dur);
    f.Q.value = 15;
    const g = actx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(gainVal, now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    src.connect(f); f.connect(g); g.connect(masterGain);
    src.start(now); src.stop(now + dur + 0.05);
  }

  function clack(freq, gainVal) {
    if (!actx) return;
    const now = actx.currentTime;
    const src = actx.createBufferSource();
    src.buffer = makeNoise(0.2, "brown");
    const f = actx.createBiquadFilter();
    f.type = "bandpass";
    f.frequency.value = freq;
    f.Q.value = 5;
    const g = actx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(gainVal, now + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
    src.connect(f); f.connect(g); g.connect(masterGain);
    src.start(now); src.stop(now + 0.12);
  }

  /* ===== Сами звуки ===== */
  const sounds = {
    ocean: () => {
      const n = noiseLoop("pink", 700, "lowpass", 0.5);
      if (!n) return;
      const lfo = actx.createOscillator(), lfoG = actx.createGain();
      lfo.type = "sine"; lfo.frequency.value = 0.1; lfoG.gain.value = 0.4;
      lfo.connect(lfoG); lfoG.connect(n.gain.gain); lfo.start();
      const n2 = noiseLoop("white", 400, "lowpass", 0.25);
      const lfo2 = actx.createOscillator(), lfo2G = actx.createGain();
      lfo2.frequency.value = 0.08; lfo2G.gain.value = 0.15;
      lfo2.connect(lfo2G); lfo2G.connect(n2.gain.gain); lfo2.start();
      currentNodes.push(n.src, lfo, n2.src, lfo2);
    },
    fire: () => {
      const n = noiseLoop("brown", 500, "lowpass", 0.35);
      if (!n) return;
      currentNodes.push(n.src);
      const iv = setInterval(() => {
        if (!actx || currentSound !== "fire") return;
        crackle(600, 3000, 0.05 + Math.random() * 0.1, 0.25 + Math.random() * 0.25);
      }, 200 + Math.random() * 600);
      currentNodes.push({ stop: () => clearInterval(iv) });
    },
    thunder: () => {
      const n = noiseLoop("brown", 150, "lowpass", 0.3);
      if (!n) return;
      currentNodes.push(n.src);
      const iv = setInterval(() => {
        if (!actx || currentSound !== "thunder") return;
        const now = actx.currentTime;
        const src = actx.createBufferSource();
        src.buffer = makeNoise(3, "brown");
        const f = actx.createBiquadFilter();
        f.type = "lowpass"; f.frequency.value = 180;
        const g = actx.createGain();
        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(0.7, now + 0.4);
        g.gain.exponentialRampToValueAtTime(0.4, now + 0.8);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 2.5);
        src.connect(f); f.connect(g); g.connect(masterGain);
        src.start(now); src.stop(now + 3);
      }, 8000 + Math.random() * 10000);
      currentNodes.push({ stop: () => clearInterval(iv) });
    },
    forest: () => {
      const n = noiseLoop("pink", 500, "lowpass", 0.3);
      if (!n) return;
      currentNodes.push(n.src);
      const iv = setInterval(() => {
        if (!actx || currentSound !== "forest") return;
        chirp(2800 + Math.random() * 2200, 0.15 + Math.random() * 0.1, 0.25);
        if (Math.random() < 0.35) {
          setTimeout(() => {
            if (!actx || currentSound !== "forest") return;
            chirp(3000 + Math.random() * 1800, 0.12 + Math.random() * 0.08, 0.2);
          }, 180 + Math.random() * 150);
        }
      }, 3500 + Math.random() * 6000);
      currentNodes.push({ stop: () => clearInterval(iv) });
    },
    white: () => {
      const n = noiseLoop("white", 8000, "highpass", 0.25);
      if (n) currentNodes.push(n.src);
    },
    pink: () => {
      const n = noiseLoop("pink", 10000, "lowpass", 0.45);
      if (n) currentNodes.push(n.src);
    },
    brown: () => {
      const n = noiseLoop("brown", 500, "lowpass", 0.6);
      if (n) currentNodes.push(n.src);
    },
    fan: () => {
      const n = noiseLoop("brown", 250, "lowpass", 0.45);
      if (!n) return;
      const am = actx.createOscillator(), amG = actx.createGain();
      am.type = "sine"; am.frequency.value = 60; amG.gain.value = 0.06;
      am.connect(amG); amG.connect(n.gain.gain); am.start();
      currentNodes.push(n.src, am);
    },
    stream: () => {
      const n = noiseLoop("pink", 2500, "highpass", 0.35);
      if (!n) return;
      const lfo = actx.createOscillator(), lfoG = actx.createGain();
      lfo.type = "sine"; lfo.frequency.value = 0.4; lfoG.gain.value = 800;
      lfo.connect(lfoG); lfoG.connect(n.filter.frequency); lfo.start();
      currentNodes.push(n.src, lfo);
    },
    city: () => {
      const n = noiseLoop("brown", 300, "lowpass", 0.35);
      if (!n) return;
      currentNodes.push(n.src);
      const iv = setInterval(() => {
        if (!actx || currentSound !== "city") return;
        const now = actx.currentTime;
        const src = actx.createBufferSource();
        src.buffer = makeNoise(2, "pink");
        const f = actx.createBiquadFilter();
        f.type = "bandpass";
        f.frequency.setValueAtTime(400, now);
        f.frequency.linearRampToValueAtTime(900, now + 1);
        f.frequency.linearRampToValueAtTime(400, now + 2.5);
        f.Q.value = 2;
        const g = actx.createGain();
        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(0.25, now + 0.8);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 2.5);
        src.connect(f); f.connect(g); g.connect(masterGain);
        src.start(now); src.stop(now + 2.6);
      }, 8000 + Math.random() * 12000);
      currentNodes.push({ stop: () => clearInterval(iv) });
    },
    train: () => {
      const n = noiseLoop("brown", 400, "lowpass", 0.4);
      if (!n) return;
      currentNodes.push(n.src);
      const iv = setInterval(() => {
        if (!actx || currentSound !== "train") return;
        clack(900 + Math.random() * 300, 0.4);
        setTimeout(() => { if (actx && currentSound === "train") clack(900 + Math.random() * 300, 0.35); }, 150);
        setTimeout(() => { if (actx && currentSound === "train") clack(900 + Math.random() * 300, 0.4); }, 300);
        setTimeout(() => { if (actx && currentSound === "train") clack(900 + Math.random() * 300, 0.35); }, 450);
      }, 1000);
      currentNodes.push({ stop: () => clearInterval(iv) });
    },
    space: () => {
      const n = noiseLoop("brown", 100, "lowpass", 0.55);
      if (!n) return;
      const lfo = actx.createOscillator(), lfoG = actx.createGain();
      lfo.type = "sine"; lfo.frequency.value = 0.02; lfoG.gain.value = 40;
      lfo.connect(lfoG); lfoG.connect(n.filter.frequency); lfo.start();
      const n2 = noiseLoop("pink", 2000, "bandpass", 0.12);
      const lfo2 = actx.createOscillator(), lfo2G = actx.createGain();
      lfo2.frequency.value = 0.03; lfo2G.gain.value = 0.08;
      lfo2.connect(lfo2G); lfo2G.connect(n2.gain.gain); lfo2.start();
      currentNodes.push(n.src, lfo, n2.src, lfo2);
    }
  };

  /* ===== Остановка всего ===== */
  function stopAll() {
    currentNodes.forEach(n => {
      try { if (n.stop) n.stop(); if (n.disconnect) n.disconnect(); } catch (e) {}
    });
    currentNodes = [];
    currentSound = null;
  }

  /* ===== Запуск конкретного звука ===== */
  function playSound(type) {
    // Повторный клик — выключаем
    if (currentSound === type) {
      stopAll();
      hasSoundSelected = false;
      updateButtons();
      return;
    }
    // Если звук выключен тумблером
    if (localStorage.getItem("siteMusicOn") === "0") {
      if (typeof window.toast === "function") window.toast("🔇 Звук выключен в настройках");
      return;
    }
    // Остановить старый звук из extras.js, если он активен
    const oldActive = document.querySelector('.soundscapes .sound-btn.active:not([data-new="1"])');
    if (oldActive) oldActive.click();

    stopAll();
    ambientStopMusic();  // ← ГЛАВНЫЙ ФИКС: останавливаем эмбиент-пэд
    if (!ensureAudio()) return;
    if (sounds[type]) {
      sounds[type]();
      currentSound = type;
      hasSoundSelected = true;
    }
    updateButtons();
  }

  function updateButtons() {
    document.querySelectorAll(".soundscapes .sound-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.sound === currentSound && b.dataset.new === "1");
    });
  }

  /* ===== Эмбиент-пэд (замена старой мелодии) ===== */
  function ambientStartMusic() {
    if (musicRunning) return;
    if (localStorage.getItem("siteMusicOn") === "0") return;
    if (!ensureAudio()) return;

    // Не запускаем пэд, если пользователь выбрал конкретный звук
    if (hasSoundSelected && currentSound) return;

    const s1 = actx.createBufferSource();
    s1.buffer = makeNoise(8, "brown"); s1.loop = true;
    const f1 = actx.createBiquadFilter(); f1.type = "lowpass"; f1.frequency.value = 250;
    const g1 = actx.createGain(); g1.gain.value = 0.4;
    s1.connect(f1); f1.connect(g1); g1.connect(masterGain); s1.start();

    const s2 = actx.createBufferSource();
    s2.buffer = makeNoise(8, "pink"); s2.loop = true;
    const f2 = actx.createBiquadFilter(); f2.type = "bandpass"; f2.frequency.value = 600; f2.Q.value = 1.5;
    const g2 = actx.createGain(); g2.gain.value = 0.25;
    s2.connect(f2); f2.connect(g2); g2.connect(masterGain); s2.start();
    const lfo = actx.createOscillator(), lfoG = actx.createGain();
    lfo.frequency.value = 0.04; lfoG.gain.value = 400;
    lfo.connect(lfoG); lfoG.connect(f2.frequency); lfo.start();

    const s3 = actx.createBufferSource();
    s3.buffer = makeNoise(8, "white"); s3.loop = true;
    const f3 = actx.createBiquadFilter(); f3.type = "bandpass"; f3.frequency.value = 3000; f3.Q.value = 4;
    const g3 = actx.createGain(); g3.gain.value = 0.08;
    s3.connect(f3); f3.connect(g3); g3.connect(masterGain); s3.start();

    musicNodes = [s1, f1, g1, s2, f2, g2, lfo, lfoG, s3, f3, g3];
    musicRunning = true;
  }

  function ambientStopMusic() {
    musicNodes.forEach(n => {
      try { if (n.stop) n.stop(); if (n.disconnect) n.disconnect(); } catch (e) {}
    });
    musicNodes = [];
    musicRunning = false;
  }

  /* ===== Перехват пиканья и старой мелодии ===== */
  function applyOverrides() {
    // Убить уже запущенную старую пищащую мелодию из script.js
    const origStop = window.stopMusic;
    if (typeof origStop === "function" && origStop !== ambientStopMusic) {
      try { origStop(); } catch (e) {}
    }
    // Глушим beep
    window.beep = function () {};
    // Заменяем startMusic/stopMusic на пэд
    window.startMusic = ambientStartMusic;
    window.stopMusic = ambientStopMusic;
  }

  /* ===== Синхронизация с тумблером и ползунком ===== */
  function bindSettings() {
    const vol = document.getElementById("musicVolume");
    if (vol && !vol.dataset.s2Bound) {
      vol.dataset.s2Bound = "1";
      vol.addEventListener("input", updateVolume);
    }
    const tog = document.getElementById("musicToggle");
    if (tog && !tog.dataset.s2Bound) {
      tog.dataset.s2Bound = "1";
      tog.addEventListener("change", e => {
        const on = e.target.checked;
        if (on) {
          updateVolume();
          if (hasSoundSelected && currentSound) {
            // script.js уже запустил пэд — останавливаем его и перезапускаем выбранный звук
            ambientStopMusic();
            const t = currentSound;
            currentSound = null;
            playSound(t);
          }
          // Иначе пэд играет (script.js его запустил)
        } else {
          // Выключили — всё замолкает
          stopAll();
          ambientStopMusic();
          hasSoundSelected = false;
          updateButtons();
        }
      });
    }
  }

  /* ===== Инициализация ===== */
  function init() {
    let container = document.querySelector(".soundscapes");
    if (!container) {
      const settingsBody = document.querySelector(".settings-body");
      if (!settingsBody) { setTimeout(init, 500); return; }
      const card = document.createElement("div");
      card.className = "setting-card full";
      card.innerHTML = `<div class="setting-card-title">🎧 Звуки для учёбы</div><div class="soundscapes"></div>`;
      const grid = settingsBody.querySelector(".settings-grid");
      if (grid) grid.appendChild(card); else settingsBody.appendChild(card);
      container = card.querySelector(".soundscapes");
    } else {
      // Останавливаем старый звук, если он играет (из extras.js)
      const oldActive = container.querySelector(".sound-btn.active");
      if (oldActive) oldActive.click();
      container.innerHTML = "";
    }

    container.style.cssText = "display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:.5rem";
    container.insertAdjacentHTML("beforeend",
      SOUND_LIST.map(([id, label]) =>
        `<button type="button" class="sound-btn" data-sound="${id}" data-new="1">${label}</button>`
      ).join("")
    );

    container.addEventListener("click", e => {
      const b = e.target.closest(".sound-btn");
      if (b) playSound(b.dataset.sound);
    });

    bindSettings();
    if (!document.getElementById("musicVolume")) setTimeout(bindSettings, 1000);

    window.addEventListener("beforeunload", () => { stopAll(); ambientStopMusic(); });
    window.addEventListener("pagehide", () => { stopAll(); ambientStopMusic(); });
  }

  // Перехватываем пищалку/мелодию сразу при загрузке
  applyOverrides();

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(init, 1500));
  } else {
    setTimeout(init, 1500);
  }
})();