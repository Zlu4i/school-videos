'use strict';
/* ===== SOUNDS2 — 12 дополнительных фоновых звуков ===== */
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

  let actx = null, masterGain = null;
  let currentNodes = [];
  let currentSound = null;

  function initAudio() {
    if (actx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    actx = new AC();
    masterGain = actx.createGain();
    masterGain.gain.value = 0.15;
    masterGain.connect(actx.destination);
  }

  function stopAll() {
    currentNodes.forEach(n => {
      try {
        if (n.stop) n.stop();
        if (n.disconnect) n.disconnect();
      } catch (e) {}
    });
    currentNodes = [];
    currentSound = null;
  }

  function makeNoise(seconds, type) {
    const size = seconds * actx.sampleRate;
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

  function playNoise(type, freq, filterType = "lowpass", gain = 1) {
    const src = actx.createBufferSource();
    src.buffer = makeNoise(4, type);
    src.loop = true;
    const filter = actx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.value = freq;
    const g = actx.createGain();
    g.gain.value = gain;
    src.connect(filter);
    filter.connect(g);
    g.connect(masterGain);
    src.start();
    return { src, gain: g };
  }

  const sounds = {
    ocean: () => {
      const n = playNoise("white", 800, "lowpass", 0.5);
      const lfo = actx.createOscillator();
      const lfoGain = actx.createGain();
      lfo.type = "sine";
      lfo.frequency.value = 0.12;
      lfoGain.gain.value = 0.4;
      lfo.connect(lfoGain);
      lfoGain.connect(n.gain.gain);
      lfo.start();
      currentNodes.push(n.src, lfo);
    },
    fire: () => {
      const n = playNoise("brown", 600, "lowpass", 0.5);
      currentNodes.push(n.src);
      const iv = setInterval(() => {
        if (!actx) return;
        const o = actx.createOscillator(), g = actx.createGain();
        o.type = "square";
        o.frequency.value = 80 + Math.random() * 200;
        g.gain.setValueAtTime(0.3, actx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, actx.currentTime + 0.08);
        o.connect(g);
        g.connect(masterGain);
        o.start();
        o.stop(actx.currentTime + 0.1);
      }, 300 + Math.random() * 500);
      currentNodes.push({ stop: () => clearInterval(iv) });
    },
    thunder: () => {
      const n = playNoise("white", 1500, "lowpass", 0.6);
      currentNodes.push(n.src);
      const iv = setInterval(() => {
        if (!actx) return;
        const now = actx.currentTime;
        const src = actx.createBufferSource();
        src.buffer = makeNoise(2, "brown");
        const f = actx.createBiquadFilter();
        f.type = "lowpass";
        f.frequency.value = 200;
        const g = actx.createGain();
        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(0.8, now + 0.3);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 2.5);
        src.connect(f);
        f.connect(g);
        g.connect(masterGain);
        src.start(now);
        src.stop(now + 3);
      }, 8000 + Math.random() * 8000);
      currentNodes.push({ stop: () => clearInterval(iv) });
    },
    forest: () => {
      const n = playNoise("pink", 700, "lowpass", 0.4);
      currentNodes.push(n.src);
      const iv = setInterval(() => {
        if (!actx) return;
        const now = actx.currentTime;
        const o = actx.createOscillator(), g = actx.createGain();
        o.type = "sine";
        const base = 2000 + Math.random() * 1500;
        o.frequency.setValueAtTime(base, now);
        o.frequency.linearRampToValueAtTime(base + 400, now + 0.1);
        o.frequency.linearRampToValueAtTime(base - 200, now + 0.2);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(0.15, now + 0.05);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
        o.connect(g);
        g.connect(masterGain);
        o.start(now);
        o.stop(now + 0.35);
      }, 4000 + Math.random() * 5000);
      currentNodes.push({ stop: () => clearInterval(iv) });
    },
    white: () => {
      const n = playNoise("white", 8000, "highpass", 0.3);
      currentNodes.push(n.src);
    },
    pink: () => {
      const n = playNoise("pink", 10000, "lowpass", 0.5);
      currentNodes.push(n.src);
    },
    brown: () => {
      const n = playNoise("brown", 500, "lowpass", 0.7);
      currentNodes.push(n.src);
    },
    fan: () => {
      const n = playNoise("white", 200, "lowpass", 0.6);
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = "sine";
      o.frequency.value = 60;
      g.gain.value = 0.1;
      o.connect(g);
      g.connect(masterGain);
      o.start();
      currentNodes.push(n.src, o);
    },
    stream: () => {
      const n = playNoise("pink", 3000, "highpass", 0.5);
      currentNodes.push(n.src);
    },
    city: () => {
      const n = playNoise("brown", 400, "lowpass", 0.4);
      currentNodes.push(n.src);
      const iv = setInterval(() => {
        if (!actx) return;
        const now = actx.currentTime;
        const o = actx.createOscillator(), g = actx.createGain();
        o.type = "sawtooth";
        o.frequency.value = 300 + Math.random() * 200;
        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(0.15, now + 0.1);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 1);
        o.connect(g);
        g.connect(masterGain);
        o.start(now);
        o.stop(now + 1.1);
      }, 10000 + Math.random() * 15000);
      currentNodes.push({ stop: () => clearInterval(iv) });
    },
    train: () => {
      const n = playNoise("brown", 400, "lowpass", 0.5);
      currentNodes.push(n.src);
      const iv = setInterval(() => {
        if (!actx) return;
        const now = actx.currentTime;
        for (let i = 0; i < 4; i++) {
          const o = actx.createOscillator(), g = actx.createGain();
          o.type = "sine";
          o.frequency.value = 80;
          g.gain.setValueAtTime(0.3, now + i * 0.15);
          g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.15 + 0.1);
          o.connect(g);
          g.connect(masterGain);
          o.start(now + i * 0.15);
          o.stop(now + i * 0.15 + 0.15);
        }
      }, 1200);
      currentNodes.push({ stop: () => clearInterval(iv) });
    },
    space: () => {
      const o1 = actx.createOscillator(), o2 = actx.createOscillator(), g = actx.createGain();
      o1.type = "sine";
      o1.frequency.value = 55;
      o2.type = "sine";
      o2.frequency.value = 82.5;
      g.gain.value = 0.15;
      o1.connect(g);
      o2.connect(g);
      g.connect(masterGain);
      o1.start();
      o2.start();
      currentNodes.push(o1, o2);
    }
  };

  function playSound(type) {
    if (currentSound === type) {
      stopAll();
      updateButtons();
      return;
    }
    stopAll();
    // Останавливаем звук из старой системы, если он играет
    const oldActive = document.querySelector('.soundscapes .sound-btn.active');
    if (oldActive && oldActive.dataset.new !== "1") {
      oldActive.click();
    }
    initAudio();
    if (!actx) return;
    if (actx.state === "suspended") actx.resume();
    if (sounds[type]) {
      sounds[type]();
      currentSound = type;
    }
    updateButtons();
  }

  function updateButtons() {
    document.querySelectorAll(".soundscapes .sound-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.sound === currentSound && b.dataset.new === "1");
    });
  }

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
      // Останавливаем старый активный звук, если играл
      const oldActive = container.querySelector(".sound-btn.active");
      if (oldActive) oldActive.click();
      container.innerHTML = "";
    }

    container.style.cssText = "display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:.5rem";

    container.insertAdjacentHTML("beforeend", SOUND_LIST.map(([id, label]) =>
      `<button type="button" class="sound-btn" data-sound="${id}" data-new="1">${label}</button>`
    ).join(""));

    container.addEventListener("click", e => {
      const b = e.target.closest(".sound-btn");
      if (b) playSound(b.dataset.sound);
    });

    window.addEventListener("beforeunload", stopAll);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(init, 1500));
  } else {
    setTimeout(init, 1500);
  }
})();