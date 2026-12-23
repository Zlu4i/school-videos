'use strict';
/* ===== РАСШИРЕННЫЙ ПАКЕТ (все фичи) ===== */
(function () {
  if (window.__extrasLoaded) return;
  window.__extrasLoaded = true;

  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
  const K = p => "edu_" + p;
  const load = (p, d) => { try { return JSON.parse(localStorage.getItem(K(p))) ?? d; } catch { return d; } };
  const save = (p, v) => localStorage.setItem(K(p), JSON.stringify(v));
  const lang = () => (localStorage.getItem("siteLang") || "ru").toLowerCase();

  /* ===== ТРЕКЕР АКТИВНОСТИ (перехват save watched) ===== */
  const origSet = localStorage.setItem.bind(localStorage);
  let lastWatchedLen = (load("watched", []) || []).length;
  localStorage.setItem = function (key, value) {
    if (key === "edu_watched") {
      try {
        const arr = JSON.parse(value);
        if (Array.isArray(arr) && arr.length > lastWatchedLen) {
          const diff = arr.length - lastWatchedLen;
          lastWatchedLen = arr.length;
          const today = new Date().toISOString().slice(0, 10);
          const act = load("activity", {});
          act[today] = (act[today] || 0) + diff;
          save("activity", act);
          renderHeatmap();
          renderDailyGoal();
        }
      } catch (e) {}
    }
    return origSet(key, value);
  };

  /* ===== КОНФЕТТИ ===== */
  let cCanvas, cCtx, cParts = [], cRAF = null;
  function initConfetti() {
    cCanvas = document.createElement("canvas");
    cCanvas.id = "confettiCanvas";
    document.body.appendChild(cCanvas);
    cCtx = cCanvas.getContext("2d");
    sizeConfetti();
    window.addEventListener("resize", sizeConfetti);
  }
  function sizeConfetti() { if (cCanvas) { cCanvas.width = innerWidth; cCanvas.height = innerHeight; } }
  function burst() {
    if (!cCanvas) return;
    const cols = ["#7c3aed","#06b6d4","#ec4899","#fbbf24","#22c55e","#f472b6","#f97316"];
    for (let i = 0; i < 140; i++) cParts.push({
      x: Math.random() * cCanvas.width, y: -20,
      vx: (Math.random() - .5) * 8, vy: Math.random() * 3 + 2,
      s: Math.random() * 8 + 4, c: cols[Math.floor(Math.random() * cols.length)],
      r: Math.random() * Math.PI * 2, rs: (Math.random() - .5) * .2, life: 1
    });
    cCanvas.style.opacity = "1";
    if (!cRAF) loopConfetti();
  }
  function loopConfetti() {
    cCtx.clearRect(0, 0, cCanvas.width, cCanvas.height);
    cParts = cParts.filter(p => p.y < cCanvas.height + 30 && p.life > 0);
    cParts.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.vy += .12; p.r += p.rs; p.life -= .003;
      cCtx.save(); cCtx.translate(p.x, p.y); cCtx.rotate(p.r);
      cCtx.globalAlpha = Math.min(1, p.life); cCtx.fillStyle = p.c;
      cCtx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * .6); cCtx.restore();
    });
    if (cParts.length) cRAF = requestAnimationFrame(loopConfetti);
    else { cCanvas.style.opacity = "0"; cRAF = null; }
  }

  /* ===== ДНЕВНАЯ ЦЕЛЬ ===== */
  function getTarget() { return +load("dailyGoal", 2); }
  function getToday() { return (load("activity", {})[new Date().toISOString().slice(0, 10)]) || 0; }
  function renderDailyGoal() {
    const ring = $("dailyGoalRing"); if (!ring) return;
    const t = getTarget(), c = getToday();
    const p = Math.min(1, c / Math.max(1, t));
    const circle = ring.querySelector(".progress-circle");
    if (circle) {
      const circ = 2 * Math.PI * 20;
      circle.style.strokeDasharray = circ;
      circle.style.strokeDashoffset = circ * (1 - p);
    }
    const txt = ring.querySelector(".ring-text");
    if (txt) txt.textContent = `${c}/${t}`;
    ring.title = `Сегодня: ${c} из ${t} уроков`;
  }
  function initDailyGoal() {
    const header = document.querySelector("header"); if (!header) return;
    header.insertAdjacentHTML("afterbegin", `<div class="daily-goal" id="dailyGoalRing" title="Дневная цель">
      <svg viewBox="0 0 50 50" width="44" height="44">
        <circle cx="25" cy="25" r="20" fill="none" stroke="currentColor" stroke-width="4" opacity=".15"/>
        <circle class="progress-circle" cx="25" cy="25" r="20" fill="none" stroke="var(--accent)" stroke-width="4" stroke-linecap="round" transform="rotate(-90 25 25)"/>
      </svg><span class="ring-text">0/${getTarget()}</span></div>`);
    renderDailyGoal();
  }

  /* ===== СЛУЧАЙНАЯ ЦИТАТА ===== */
  const QUOTES = [
    { ru: "Ученье — свет, а неученье — тьма.", en: "Learning is light, ignorance is darkness." },
    { ru: "Терпение и труд всё перетрут.", en: "Patience and labor will grind everything." },
    { ru: "Корень учения горек, да плод его сладок.", en: "The root of learning is bitter, its fruit is sweet." },
    { ru: "Повторение — мать учения.", en: "Repetition is the mother of learning." },
    { ru: "Век живи — век учись.", en: "Live and learn." },
    { ru: "Знание — сила.", en: "Knowledge is power." },
    { ru: "Не стыдно не знать, стыдно не учиться.", en: "It is not shameful not to know, it is shameful not to learn." }
  ];
  function initQuote() {
    const header = document.querySelector("header"); if (!header) return;
    const q = QUOTES[Math.floor(Math.random() * QUOTES.length)];
    header.insertAdjacentHTML("beforeend", `<p class="daily-quote">💡 ${esc(lang() === "en" ? q.en : q.ru)}</p>`);
  }

  /* ===== СЕГОДНЯ В ИСТОРИИ ===== */
  const HIST = {
    "1-1": "В 1995 году в России введён в оборот новый Гражданский кодекс.",
    "2-14": "В 2005 году запущен YouTube.",
    "3-8": "В 1917 году в России началась Февральская революция.",
    "4-12": "В 1961 году Юрий Гагарин совершил первый полёт в космос.",
    "5-9": "В 1945 году — День Победы.",
    "6-6": "В 1944 году — высадка союзников в Нормандии.",
    "7-20": "В 1969 году человек впервые ступил на Луну.",
    "8-6": "В 1945 году — атомная бомбардировка Хиросимы.",
    "9-1": "В 1939 году началась Вторая мировая война.",
    "10-4": "В 1957 году запущен первый искусственный спутник Земли.",
    "11-7": "В 1917 году — Октябрьская революция.",
    "12-31": "Канун Нового года — время подводить итоги."
  };
  function initToday() {
    const header = document.querySelector("header"); if (!header) return;
    const d = new Date();
    const key = `${d.getMonth() + 1}-${d.getDate()}`;
    const fact = HIST[key] || "Сегодня отличный день, чтобы узнать что-то новое!";
    header.insertAdjacentHTML("beforeend", `<div class="today-history">📅 Сегодня в истории: ${esc(fact)}</div>`);
  }

  /* ===== ЗВУКИ ДЛЯ УЧЁБЫ ===== */
  let actx = null, curSound = null, nodes = [];
  function stopSound() {
    nodes.forEach(n => { try { n.stop && n.stop(); n.disconnect && n.disconnect(); } catch (e) {} });
    nodes = []; curSound = null; updateSoundUI();
  }
  function playSound(type) {
    if (curSound === type) { stopSound(); return; }
    stopSound();
    if (!actx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      actx = new AC();
    }
    if (actx.state === "suspended") actx.resume();
    const master = actx.createGain(); master.gain.value = .15; master.connect(actx.destination);
    nodes.push(master);
    if (type === "rain" || type === "library" || type === "cafe") {
      const buf = actx.createBuffer(1, 2 * actx.sampleRate, actx.sampleRate);
      const data = buf.getChannelData(0);
      if (type === "cafe") {
        let b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,b6=0;
        for (let i=0;i<buf.length;i++){
          const w = Math.random()*2-1;
          b0=.99886*b0+w*.0555179; b1=.99332*b1+w*.0750759; b2=.969*b2+w*.153852;
          b3=.8665*b3+w*.3104856; b4=.55*b4+w*.5329522; b5=-.7616*b5-w*.016898;
          data[i]=(b0+b1+b2+b3+b4+b5+b6+w*.5362)*.11; b6=w*.115926;
        }
      } else for (let i=0;i<buf.length;i++) data[i]=Math.random()*2-1;
      const src = actx.createBufferSource(); src.buffer = buf; src.loop = true;
      const f = actx.createBiquadFilter(); f.type = "lowpass";
      f.frequency.value = type==="rain"?1200:type==="cafe"?500:300;
      src.connect(f); f.connect(master); src.start(); nodes.push(src);
    } else if (type === "lofi") {
      const chords = [[261.63,329.63,392],[220,261.63,329.63],[174.61,220,261.63],[196,246.94,293.66]];
      let idx = 0;
      const playChord = () => {
        const ch = chords[idx++ % chords.length], now = actx.currentTime;
        ch.forEach(fr => {
          const o = actx.createOscillator(), g = actx.createGain();
          o.type = "sine"; o.frequency.value = fr;
          g.gain.setValueAtTime(.0001, now);
          g.gain.exponentialRampToValueAtTime(.15, now + .5);
          g.gain.exponentialRampToValueAtTime(.0001, now + 4);
          o.connect(g); g.connect(master); o.start(now); o.stop(now + 4.2);
        });
      };
      playChord();
      const iv = setInterval(playChord, 4000);
      nodes.push({ stop: () => clearInterval(iv) });
    }
    curSound = type; updateSoundUI();
  }
  function updateSoundUI() {
    document.querySelectorAll(".sound-btn").forEach(b => b.classList.toggle("active", b.dataset.sound === curSound));
  }
  function initSoundscapes() {
    const body = document.querySelector(".settings-body"); if (!body) return;
    const card = document.createElement("div");
    card.className = "setting-card full";
    card.innerHTML = `<div class="setting-card-title">🎧 Атмосфера для учёбы</div>
      <div class="soundscapes">
        <button type="button" class="sound-btn" data-sound="rain">🌧️ Дождь</button>
        <button type="button" class="sound-btn" data-sound="cafe">☕ Кафе</button>
        <button type="button" class="sound-btn" data-sound="library">📚 Библиотека</button>
        <button type="button" class="sound-btn" data-sound="lofi">🎵 Lofi</button>
      </div>`;
    const grid = body.querySelector(".settings-grid");
    if (grid) grid.appendChild(card); else body.appendChild(card);
    card.addEventListener("click", e => { const b = e.target.closest(".sound-btn"); if (b) playSound(b.dataset.sound); });

    // Дислексия
    const dysl = document.createElement("div"); dysl.className = "setting-card";
    dysl.innerHTML = `<div class="setting-card-title">🔤 Чтение</div>
      <div class="setting-row"><label for="dyslexiaToggle">🔤 Шрифт для дислексии</label><input type="checkbox" id="dyslexiaToggle"></div>
      <div class="setting-row"><label for="dailyGoalInput">🎯 Цель уроков в день</label><input type="number" id="dailyGoalInput" min="1" max="20" value="${getTarget()}" style="width:60px;padding:.2rem;background:var(--bg-2);border:1px solid var(--border);border-radius:6px;color:var(--text)"></div>`;
    if (grid) grid.appendChild(dysl); else body.appendChild(dysl);
    $("dyslexiaToggle").checked = localStorage.getItem("edu_dyslexia") === "1";
    $("dyslexiaToggle").onchange = e => {
      document.body.classList.toggle("dyslexia", e.target.checked);
      localStorage.setItem("edu_dyslexia", e.target.checked ? "1" : "0");
    };
    $("dailyGoalInput").onchange = e => {
      const v = Math.max(1, Math.min(20, +e.target.value || 2));
      save("dailyGoal", v); renderDailyGoal();
    };
    if (localStorage.getItem("edu_dyslexia") === "1") document.body.classList.add("dyslexia");
  }

  /* ===== ГЕНЕРАЦИЯ ВКЛАДОК ===== */
  function addTab(id, label, title) {
    const tabs = document.querySelector(".main-tabs"); if (!tabs) return;
    tabs.insertAdjacentHTML("beforeend", `<button class="mtab" data-view="${id}">${label}</button>`);
    const main = document.querySelector("main"); if (!main) return;
    main.insertAdjacentHTML("beforeend", `<section id="view-${id}" class="view"><h2 class="sec-title">${title}</h2><div class="extras-grid" id="grid-${id}"></div></section>`);
  }
  function switchTab(id) { const b = document.querySelector(`.mtab[data-view="${id}"]`); if (b) b.click(); }

  /* ===== ПАЛИТРА Ctrl+K ===== */
  function initPalette() {
    const modal = document.createElement("div");
    modal.id = "paletteModal"; modal.className = "palette-modal";
    modal.innerHTML = `<div class="palette-content">
      <input type="text" id="paletteInput" class="palette-input" placeholder="Поиск уроков, действий..." autocomplete="off">
      <div id="paletteResults" class="palette-results"></div>
      <div class="palette-footer">↑↓ — выбор · Enter — открыть · Esc — закрыть</div></div>`;
    document.body.appendChild(modal);
    const input = $("paletteInput"), res = $("paletteResults");
    let idx = 0, items = [];

    function open() { modal.classList.add("open"); input.value = ""; input.focus(); render(""); }
    function close() { modal.classList.remove("open"); }

    function render(q) {
      q = q.toLowerCase().trim();
      const cards = document.querySelectorAll(".video-card");
      const lessons = Array.from(cards).map(c => ({
        title: c.querySelector("h3")?.textContent || "",
        sub: c.querySelector(".grade-tag")?.textContent || "",
        el: c
      }));
      if (!q) {
        items = [
          { icon: "🎲", title: "Случайный урок", act: () => { close(); $("randomBtn")?.click(); } },
          { icon: "🎮", title: "Игры", act: () => { close(); switchTab("games"); } },
          { icon: "📚", title: "Учёба", act: () => { close(); switchTab("study"); } },
          { icon: "🔥", title: "Мотивация", act: () => { close(); switchTab("motivation"); } },
          { icon: "⚙️", title: "Настройки", act: () => { close(); $("settingsBtn")?.click(); } },
          ...lessons.slice(0, 8).map(l => ({ icon: "📺", title: l.title, sub: l.sub, act: () => { close(); l.el.click(); } }))
        ];
      } else {
        items = lessons.filter(l => (l.title + " " + l.sub).toLowerCase().includes(q)).slice(0, 10).map(l => ({ icon: "📺", title: l.title, sub: l.sub, act: () => { close(); l.el.click(); } }));
      }
      idx = 0;
      res.innerHTML = items.length ? items.map((it, i) => `<div class="palette-item ${i===0?"selected":""}" data-i="${i}"><span class="palette-icon">${it.icon}</span><div class="palette-text">${esc(it.title)}${it.sub?`<small>${esc(it.sub)}</small>`:""}</div></div>`).join("") : `<div class="palette-empty">Ничего не найдено</div>`;
      res.querySelectorAll(".palette-item").forEach(el => el.onclick = () => { items[+el.dataset.i].act(); close(); });
    }
    function sel() { res.querySelectorAll(".palette-item").forEach((el, i) => { el.classList.toggle("selected", i === idx); if (i === idx) el.scrollIntoView({ block: "nearest" }); }); }
    input.addEventListener("input", e => render(e.target.value));
    input.addEventListener("keydown", e => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowDown") { e.preventDefault(); idx = Math.min(items.length - 1, idx + 1); sel(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); idx = Math.max(0, idx - 1); sel(); }
      else if (e.key === "Enter") { e.preventDefault(); if (items[idx]) { items[idx].act(); close(); } }
    });
    modal.addEventListener("click", e => { if (e.target === modal) close(); });
    document.addEventListener("keydown", e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); open(); } });
  }

  /* ===== ТЕПЛОВАЯ КАРТА ===== */
  function renderHeatmap() {
    const c = $("heatmapContainer"); if (!c) return;
    const act = load("activity", {});
    const today = new Date();
    const cur = new Date(today); cur.setDate(cur.getDate() - 365);
    while (cur.getDay() !== 1) cur.setDate(cur.getDate() - 1);
    const weeks = []; let week = []; let max = 0;
    Object.values(act).forEach(v => { if (v > max) max = v; });
    while (cur <= today) {
      const k = cur.toISOString().slice(0, 10);
      week.push({ k, c: act[k] || 0 });
      if (cur.getDay() === 0) { weeks.push(week); week = []; }
      cur.setDate(cur.getDate() + 1);
    }
    if (week.length) weeks.push(week);
    c.innerHTML = `<div class="heatmap">
      <div class="heatmap-months">${["Янв","Фев","Мар","Апр","Май","Июн","Июл","Авг","Сен","Окт","Ноя","Дек"].map(m => `<span>${m}</span>`).join("")}</div>
      <div class="heatmap-grid">${weeks.map(wk => `<div class="heatmap-week">${wk.map(d => {
        const op = d.c === 0 ? .12 : Math.min(1, .35 + (d.c / Math.max(1, max)) * .65);
        return `<div class="heatmap-day" style="opacity:${op}" title="${d.k}: ${d.c}"></div>`;
      }).join("")}</div>`).join("")}</div>
      <div class="heatmap-legend"><span>Меньше</span><div class="heatmap-day" style="opacity:.12"></div><div class="heatmap-day" style="opacity:.4"></div><div class="heatmap-day" style="opacity:.7"></div><div class="heatmap-day" style="opacity:1"></div><span>Больше</span></div>
    </div>`;
  }

  /* ===== ТРЕНАЖЁР УМНОЖЕНИЯ ===== */
  function initMultTrainer(c) {
    c.innerHTML = `<h3 class="extras-h3">✖️ Тренажёр умножения</h3>
      <p class="extras-hint">Рекорд подряд: <b id="multRec">${load("multRec", 0)}</b></p>
      <div class="mult-game">
        <div class="mult-question" id="multQ">2 × 3 = ?</div>
        <input type="number" id="multA" class="extras-input" placeholder="Ответ" style="text-align:center">
        <div class="mult-feedback" id="multF"></div>
        <div class="mult-stats"><span>✅ Верно: <b id="multOk">0</b></span><span>🔥 Серия: <b id="multS">0</b></span></div>
        <button type="button" class="extras-btn" id="multGo">Начать</button>
      </div>`;
    let a = 0, b = 0, streak = 0, ok = 0, on = false;
    const next = () => { a = Math.floor(Math.random()*10)+2; b = Math.floor(Math.random()*10)+2; $("multQ").textContent = `${a} × ${b} = ?`; $("multA").value = ""; $("multA").focus(); };
    $("multGo").onclick = () => { on = true; streak = 0; ok = 0; $("multOk").textContent = 0; $("multS").textContent = 0; $("multF").textContent = ""; $("multF").className = "mult-feedback"; $("multGo").textContent = "Заново"; next(); };
    $("multA").addEventListener("keydown", e => {
      if (e.key !== "Enter" || !on) return;
      const v = parseInt($("multA").value); if (isNaN(v)) return;
      if (v === a * b) {
        ok++; streak++; $("multOk").textContent = ok; $("multS").textContent = streak;
        $("multF").textContent = "✅ Верно!"; $("multF").className = "mult-feedback correct";
        const rec = load("multRec", 0); if (streak > rec) { save("multRec", streak); $("multRec").textContent = streak; if (streak % 5 === 0) burst(); }
        setTimeout(next, 500);
      } else {
        streak = 0; $("multS").textContent = 0;
        $("multF").textContent = `❌ Правильно: ${a * b}`; $("multF").className = "mult-feedback wrong";
        setTimeout(() => { on = false; $("multGo").textContent = "Начать заново"; }, 1500);
      }
    });
  }

  /* ===== ФОРМУЛЬНЫЙ КАЛЬКУЛЯТОР ===== */
  function initFormulaCalc(c) {
    c.innerHTML = `<h3 class="extras-h3">🧮 Формульный калькулятор</h3>
      <p class="extras-hint">Выберите формулу и введите числа</p>
      <select id="fcSel" class="extras-input">
        <option value="circle">Площадь круга (S = πr²)</option>
        <option value="quad">Корни квадратного уравнения (ax²+bx+c=0)</option>
        <option value="speed">Скорость (v = S / t)</option>
        <option value="ohm">Закон Ома (I = U / R)</option>
        <option value="rect">Площадь прямоугольника (S = a · b)</option>
        <option value="pyth">Гипотенуза (c = √(a²+b²))</option>
      </select>
      <div id="fcInputs" class="extras-row" style="margin-top:.5rem"></div>
      <button type="button" class="extras-btn" id="fcGo" style="margin-top:.5rem">Рассчитать</button>
      <div id="fcRes" class="formula-result" style="display:none"></div>`;

    const inputs = {
      circle: [["r", "Радиус r"]],
      quad: [["a", "a"], ["b", "b"], ["c", "c"]],
      speed: [["s", "Расстояние S"], ["t", "Время t"]],
      ohm: [["u", "Напряжение U"], ["r", "Сопротивление R"]],
      rect: [["a", "Сторона a"], ["b", "Сторона b"]],
      pyth: [["a", "Катет a"], ["b", "Катет b"]]
    };
    const render = () => {
      const t = $("fcSel").value;
      $("fcInputs").innerHTML = inputs[t].map(([k, l]) => `<input type="number" data-k="${k}" placeholder="${l}" class="extras-input" style="max-width:120px">`).join("");
    };
    $("fcSel").onchange = () => { render(); $("fcRes").style.display = "none"; };
    $("fcGo").onclick = () => {
      const t = $("fcSel").value;
      const vals = {};
      $("fcInputs").querySelectorAll("input").forEach(i => vals[i.dataset.k] = parseFloat(i.value));
      const r = $("fcRes"); r.style.display = "block";
      let out = "";
      try {
        if (t === "circle") out = `S = π · ${vals.r}² = <b>${(Math.PI * vals.r * vals.r).toFixed(2)}</b>`;
        else if (t === "quad") {
          const { a, b, c } = vals, d = b * b - 4 * a * c;
          out = d < 0 ? `D = ${d} → корней нет` : `D = ${d}<br>x₁ = <b>${((-b + Math.sqrt(d)) / (2 * a)).toFixed(2)}</b>, x₂ = <b>${((-b - Math.sqrt(d)) / (2 * a)).toFixed(2)}</b>`;
        } else if (t === "speed") out = `v = ${vals.s} / ${vals.t} = <b>${(vals.s / vals.t).toFixed(2)}</b>`;
        else if (t === "ohm") out = `I = ${vals.u} / ${vals.r} = <b>${(vals.u / vals.r).toFixed(3)}</b> А`;
        else if (t === "rect") out = `S = ${vals.a} · ${vals.b} = <b>${(vals.a * vals.b).toFixed(2)}</b>`;
        else if (t === "pyth") out = `c = √(${vals.a}² + ${vals.b}²) = <b>${Math.hypot(vals.a, vals.b).toFixed(2)}</b>`;
      } catch (e) { out = "Ошибка ввода"; }
      r.innerHTML = out;
    };
    render();
  }

  /* ===== ИСПРАВЬ ОШИБКИ ===== */
  const FIX_TASKS = [
    { text: "М..л..ко — вкусный продукт.", slots: { "м": "о", "л": "о" }, choices: ["о", "а"] },
    { text: "С..бака громко лает.", slots: { "с": "о" }, choices: ["о", "а"] },
    { text: "Вч..ра шёл дождь.", slots: { "вч": "е" }, choices: ["е", "и"] },
    { text: "Мы пошли в л..с за грибами.", slots: { "л": "е" }, choices: ["е", "и"] },
    { text: "На ст..ле лежит книга.", slots: { "ст": "о" }, choices: ["о", "а"] },
    { text: "К..рова даёт молоко.", slots: { "к": "о" }, choices: ["о", "а"] }
  ];
  function initFixGame(c) {
    c.innerHTML = `<h3 class="extras-h3">📝 Исправь ошибки</h3>
      <p class="extras-hint">Выберите правильную букву вместо пропуска</p>
      <div id="fixCard" class="fix-card"></div>
      <div id="fixChoice" class="fix-choices"></div>
      <div id="fixRes" class="extras-hint" style="margin-top:.5rem"></div>`;
    let idx = 0, done = 0;
    const render = () => {
      const t = FIX_TASKS[idx % FIX_TASKS.length];
      let html = t.text;
      let i = 0;
      html = html.replace(/[А-Яа-я]+\.\./g, m => {
        const key = m.slice(0, -2).toLowerCase();
        const slot = t.slots[key] || "?";
        return `<span>${esc(m.slice(0, -2))}<span class="fix-slot" data-slot="${i++}" data-correct="${slot}">?</span></span>`;
      });
      $("fixCard").innerHTML = html;
      $("fixChoice").innerHTML = t.choices.map(ch => `<button class="fix-choice" data-ch="${ch}">${ch.toUpperCase()}</button>`).join("");
      $("fixChoice").onclick = e => {
        const b = e.target.closest(".fix-choice"); if (!b) return;
        const ch = b.dataset.ch;
        const slot = $("fixCard").querySelector(".fix-slot:not(.answered)");
        if (!slot) return;
        const ok = slot.dataset.correct === ch;
        slot.textContent = ok ? ch : `${ch} (${slot.dataset.correct})`;
        slot.classList.add("answered");
        slot.style.color = ok ? "#22c55e" : "#ef4444";
        slot.style.borderColor = ok ? "#22c55e" : "#ef4444";
        if ([...$("fixCard").querySelectorAll(".fix-slot")].every(s => s.classList.contains("answered"))) {
          done++; $("fixRes").textContent = `Готово! Пройдено заданий: ${done}`;
          setTimeout(() => { idx++; render(); }, 1200);
        }
      };
    };
    render();
  }

  /* ===== ГРАФОПОСТРОИТЕЛЬ ===== */
  function initGrapher(c) {
    c.innerHTML = `<h3 class="extras-h3">📈 Графопостроитель</h3>
      <p class="extras-hint">Введите: x^2, sin(x), 2*x+3, abs(x), sqrt(x), 1/x</p>
      <div class="extras-row">
        <input type="text" id="graphExpr" class="extras-input" placeholder="y = x^2" value="x^2">
        <button type="button" class="extras-btn" id="graphGo">Построить</button>
      </div>
      <canvas id="graphCanvas" width="500" height="320"></canvas>
      <div id="graphErr" class="extras-hint"></div>`;
    const cv = $("graphCanvas"), ctx = cv.getContext("2d");
    function draw(expr) {
      const W = cv.width, H = cv.height;
      ctx.fillStyle = getComputedStyle(document.body).getPropertyValue("--bg-2").trim() || "#111";
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = "rgba(255,255,255,.1)";
      ctx.lineWidth = 1;
      for (let x = 0; x <= W; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      for (let y = 0; y <= H; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
      ctx.strokeStyle = "rgba(255,255,255,.3)";
      ctx.beginPath(); ctx.moveTo(0, H / 2); ctx.lineTo(W, H / 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(W / 2, 0); ctx.lineTo(W / 2, H); ctx.stroke();
      try {
        const f = new Function("x", `with(Math) return ${expr};`);
        const scale = 30, cx = W / 2, cy = H / 2;
        ctx.strokeStyle = getComputedStyle(document.body).getPropertyValue("--accent").trim() || "#7c3aed";
        ctx.lineWidth = 2.5; ctx.beginPath();
        let started = false;
        for (let px = 0; px < W; px++) {
          const x = (px - cx) / scale;
          let y; try { y = f(x); } catch { continue; }
          if (!isFinite(y)) { started = false; continue; }
          const py = cy - y * scale;
          if (py < -1000 || py > H + 1000) { started = false; continue; }
          if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py);
        }
        ctx.stroke();
        $("graphErr").textContent = `Построено: y = ${expr}`;
      } catch (e) { $("graphErr").textContent = "Ошибка выражения"; }
    }
    $("graphGo").onclick = () => draw($("graphExpr").value);
    draw("x^2");
  }

  /* ===== ВИСЕЛИЦА ===== */
  const HANG_WORDS = [
    { w: "АЛГЕБРА", h: "Математика, 7 класс" }, { w: "ГЛАГОЛ", h: "Русский язык, 6 класс" },
    { w: "ФОТОСИНТЕЗ", h: "Биология, 6 класс" }, { w: "КИСЛОРОД", h: "Химия, 8 класс" },
    { w: "ГРАВИТАЦИЯ", h: "Физика, 7 класс" }, { w: "МАТЕРИК", h: "География, 6 класс" },
    { w: "АЛГОРИТМ", h: "Информатика, 9 класс" }, { w: "СТОЛИЦА", h: "География, 7 класс" }
  ];
  function initHangman(c) {
    c.innerHTML = `<h3 class="extras-h3">🪢 Виселица</h3>
      <p class="extras-hint" id="hmHint"></p>
      <div id="hmWord" class="hangman-word"></div>
      <div id="hmKb" class="hangman-keyboard"></div>
      <div id="hmRes" class="extras-hint" style="text-align:center;margin-top:.5rem"></div>`;
    let cur, guessed, wrong;
    const render = () => {
      cur = HANG_WORDS[Math.floor(Math.random() * HANG_WORDS.length)];
      guessed = new Set(); wrong = 0;
      $("hmHint").textContent = `Подсказка: ${cur.h} · Ошибок: 0/6`;
      $("hmRes").textContent = "";
      const w = cur.w;
      $("hmWord").innerHTML = [...w].map(ch => `<div class="hangman-letter" data-ch="${ch}">${guessed.has(ch) ? ch : "_"}</div>`).join("");
      const alphabet = "АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ";
      $("hmKb").innerHTML = [...alphabet].map(ch => `<button class="hangman-key" data-ch="${ch}">${ch}</button>`).join("");
    };
    $("hmKb").onclick = e => {
      const b = e.target.closest(".hangman-key"); if (!b || b.disabled) return;
      const ch = b.dataset.ch;
      const ok = cur.w.includes(ch);
      b.disabled = true;
      b.classList.add(ok ? "right" : "wrong");
      if (ok) {
        guessed.add(ch);
        $("hmWord").querySelectorAll(".hangman-letter").forEach(l => { if (l.dataset.ch === ch) l.textContent = ch; });
        if ([...cur.w].every(c => guessed.has(c))) { $("hmRes").textContent = "🎉 Угадано!"; setTimeout(render, 1500); }
      } else {
        wrong++;
        $("hmHint").textContent = `Подсказка: ${cur.h} · Ошибок: ${wrong}/6`;
        if (wrong >= 6) { $("hmRes").textContent = `😕 Слово было: ${cur.w}`; setTimeout(render, 2000); }
      }
    };
    render();
  }

  /* ===== РЕАКЦИЯ ===== */
  function initReaction(c) {
    c.innerHTML = `<h3 class="extras-h3">⚡ Скорость реакции</h3>
      <p class="extras-hint">Нажмите, когда экран станет зелёным. Рекорд: <b id="reactRec">${load("reactRec", 0)}</b> мс</p>
      <div class="reaction-zone idle" id="reactZone">Нажмите, чтобы начать</div>
      <div id="reactRes" class="extras-hint" style="text-align:center;margin-top:.5rem"></div>`;
    const z = $("reactZone");
    let state = "idle", startT = 0, timer = null;
    z.onclick = () => {
      if (state === "idle") {
        state = "wait";
        z.className = "reaction-zone wait"; z.textContent = "Ждите...";
        timer = setTimeout(() => {
          state = "go"; startT = performance.now();
          z.className = "reaction-zone go"; z.textContent = "ЖМИ!";
        }, 1000 + Math.random() * 2500);
      } else if (state === "wait") {
        clearTimeout(timer); state = "idle";
        z.className = "reaction-zone idle"; z.textContent = "Рано! Нажмите, чтобы начать";
      } else if (state === "go") {
        const ms = Math.round(performance.now() - startT);
        state = "idle"; z.className = "reaction-zone idle"; z.textContent = `Ваше время: ${ms} мс. Нажмите ещё раз`;
        $("reactRes").textContent = `${ms} мс`;
        const rec = load("reactRec", 0); if (!rec || ms < rec) { save("reactRec", ms); $("reactRec").textContent = ms; burst(); }
      }
    };
  }

  /* ===== ГЕОГРАФИЯ ===== */
  const COUNTRIES = [
    { n: "Россия", x: 70, y: 20 }, { n: "Китай", x: 75, y: 45 }, { n: "Индия", x: 68, y: 55 },
    { n: "Бразилия", x: 30, y: 65 }, { n: "США", x: 20, y: 35 }, { n: "Египет", x: 55, y: 45 },
    { n: "Австралия", x: 82, y: 78 }, { n: "Франция", x: 48, y: 30 }
  ];
  function initGeo(c) {
    c.innerHTML = `<h3 class="extras-h3">🗺️ Найди страну</h3>
      <p class="extras-hint">Найдите: <b id="geoQ"></b></p>
      <div class="geo-map" id="geoMap"></div>
      <div id="geoRes" class="extras-hint" style="text-align:center"></div>`;
    let ask = null;
    const render = () => {
      ask = COUNTRIES[Math.floor(Math.random() * COUNTRIES.length)];
      $("geoQ").textContent = ask.n;
      $("geoRes").textContent = "";
      $("geoMap").innerHTML = COUNTRIES.map((c, i) => `<button class="geo-country" data-i="${i}" style="left:${c.x}%;top:${c.y}%">?</button>`).join("");
    };
    $("geoMap").onclick = e => {
      const b = e.target.closest(".geo-country"); if (!b || b.classList.contains("right") || b.classList.contains("wrong")) return;
      const c = COUNTRIES[+b.dataset.i];
      if (c.n === ask.n) { b.classList.add("right"); b.textContent = c.n; $("geoRes").textContent = "✅ Верно!"; setTimeout(render, 1200); }
      else { b.classList.add("wrong"); b.textContent = c.n; $("geoRes").textContent = `❌ Это ${c.n}`; }
    };
    render();
  }

  /* ===== СОЛНЕЧНАЯ СИСТЕМА ===== */
  const PLANETS = [
    { n: "Меркурий", c: "#a8a29e", d: 30, s: 3, info: "Самая близкая к Солнцу и самая маленькая планета. Год — 88 земных суток." },
    { n: "Венера", c: "#fbbf24", d: 50, s: 4, info: "Вторая планета, самая горячая — около 465°C. Вращается обратно." },
    { n: "Земля", c: "#3b82f6", d: 72, s: 4.5, info: "Наш дом. Единственная известная планета с жизнью." },
    { n: "Марс", c: "#dc2626", d: 96, s: 4, info: "Красная планета. Здесь находится самая высокая гора — Олимп." },
    { n: "Юпитер", c: "#f97316", d: 130, s: 8, info: "Крупнейшая планета. Большое красное пятно — гигантский шторм." },
    { n: "Сатурн", c: "#fde68a", d: 165, s: 7, info: "Знаменит кольцами из льда и камня." },
    { n: "Уран", c: "#67e8f9", d: 200, s: 6, info: "Вращается «на боку». Имеет кольца." },
    { n: "Нептун", c: "#2563eb", d: 235, s: 6, info: "Самая дальняя планета. Здесь дуют сильнейшие ветры." }
  ];
  function initSolar(c) {
    c.innerHTML = `<h3 class="extras-h3">🪐 Солнечная система</h3>
      <p class="extras-hint">Кликните по планете — узнаете факт</p>
      <canvas id="solarCanvas" width="520" height="300"></canvas>
      <div class="solar-info" id="solarInfo">Кликните по планете</div>`;
    const cv = $("solarCanvas"), ctx = cv.getContext("2d");
    let t = 0, last = 0, positions = [];
    function loop(now) {
      if (!document.body.contains(cv)) return;
      t += (now - last) / 1000; last = now;
      const W = cv.width, H = cv.height;
      ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.arc(W / 2, H / 2, 18, 0, Math.PI * 2); ctx.fill();
      positions = [];
      PLANETS.forEach((p, i) => {
        const ang = t * (0.4 / (i + 1)) + i;
        const x = W / 2 + Math.cos(ang) * p.d;
        const y = H / 2 + Math.sin(ang) * p.d * 0.35;
        ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(x, y, p.s, 0, Math.PI * 2); ctx.fill();
        positions.push({ x, y, p });
      });
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
    cv.onclick = e => {
      const r = cv.getBoundingClientRect(), sx = cv.width / r.width, sy = cv.height / r.height;
      const mx = (e.clientX - r.left) * sx, my = (e.clientY - r.top) * sy;
      for (const pos of positions) {
        if (Math.hypot(mx - pos.x, my - pos.y) < 14) { $("solarInfo").innerHTML = `<b>${pos.p.n}</b>: ${pos.p.info}`; return; }
      }
    };
  }

  /* ===== БОСС-ФАЙТ ===== */
  const BOSS_QUESTIONS = [
    { q: "Сколько будет 7 × 8?", opts: ["54", "56", "64", "48"], a: 1 },
    { q: "Столица России?", opts: ["Санкт-Петербург", "Москва", "Казань", "Новгород"], a: 1 },
    { q: "H₂O — это...", opts: ["Кислород", "Вода", "Водород", "Соль"], a: 1 },
    { q: "Сумма углов треугольника?", opts: ["90°", "180°", "270°", "360°"], a: 1 },
    { q: "Кто написал «Евгения Онегина»?", opts: ["Лермонтов", "Пушкин", "Гоголь", "Толстой"], a: 1 }
  ];
  function initBoss(c) {
    c.innerHTML = `<h3 class="extras-h3">👹 Босс-файт</h3>
      <p class="extras-hint">Отвечайте верно — босс теряет HP. 3 ошибки — вы проиграли</p>
      <div class="boss-sprite" id="bossSprite">👹</div>
      <div class="boss-hp"><div class="boss-hp-fill" id="bossHp"></div></div>
      <div id="bossQ" style="text-align:center;font-weight:800;margin:.5rem 0">Нажмите «Начать»</div>
      <div id="bossOpts" class="extras-row" style="justify-content:center"></div>
      <div id="bossMsg" class="extras-hint" style="text-align:center;margin-top:.5rem"></div>
      <button type="button" class="extras-btn" id="bossGo" style="display:block;margin:.5rem auto">Начать</button>`;
    let hp = 100, lives = 3, q = null, on = false;
    function pick() { q = BOSS_QUESTIONS[Math.floor(Math.random() * BOSS_QUESTIONS.length)]; $("bossQ").textContent = q.q; $("bossOpts").innerHTML = q.opts.map((o, i) => `<button class="extras-btn sec" data-i="${i}">${o}</button>`).join(""); }
    $("bossGo").onclick = () => { hp = 100; lives = 3; on = true; $("bossHp").style.width = "100%"; $("bossMsg").textContent = ""; $("bossSprite").textContent = "👹"; pick(); };
    $("bossOpts").onclick = e => {
      const b = e.target.closest("button"); if (!b || !on) return;
      if (+b.dataset.i === q.a) {
        hp -= 25; $("bossHp").style.width = Math.max(0, hp) + "%";
        $("bossSprite").classList.add("hit"); setTimeout(() => $("bossSprite").classList.remove("hit"), 300);
        if (hp <= 0) { on = false; $("bossSprite").textContent = "💀"; $("bossMsg").textContent = "🏆 Босс побеждён!"; burst(); return; }
        pick();
      } else {
        lives--; $("bossMsg").textContent = `Ошибка! Жизней осталось: ${lives}`;
        if (lives <= 0) { on = false; $("bossMsg").textContent = "😵 Вы проиграли"; $("bossSprite").textContent = "😈"; }
      }
    };
  }

  /* ===== РУЛЕТКА УРОКОВ ===== */
  function initRoulette(c) {
    c.innerHTML = `<h3 class="extras-h3">🎰 Рулетка уроков</h3>
      <p class="extras-hint">Случайный урок из всех 66</p>
      <div class="roulette"><div class="roulette-strip" id="rlStrip"></div><div class="roulette-center"></div></div>
      <button type="button" class="extras-btn" id="rlGo" style="display:block;margin:.7rem auto">Крутить</button>
      <div class="roulette-result" id="rlRes"></div>`;
    $("rlGo").onclick = () => {
      const cards = document.querySelectorAll(".video-card");
      if (!cards.length) { $("rlRes").textContent = "Нет уроков"; return; }
      const list = Array.from(cards);
      $("rlStrip").innerHTML = list.concat(list, list).map(c => `<div class="roulette-item">${esc(c.querySelector("h3")?.textContent || "")}</div>`).join("");
      $("rlRes").textContent = "";
      setTimeout(() => {
        const idx = Math.floor(Math.random() * list.length);
        const itemW = 110 + 8;
        $("rlStrip").style.transform = `translateX(-${idx * itemW + 200}px)`;
        setTimeout(() => {
          const chosen = list[idx];
          $("rlRes").textContent = `🎯 ${chosen.querySelector("h3")?.textContent || ""}`;
          chosen.click();
        }, 2500);
      }, 50);
    };
  }

  /* ===== ФЛЕШ-КАРТОЧКИ ===== */
  const FLASH = {
    "Математика": [["Формула площади круга", "S = πr²"], ["Дискриминант", "D = b² − 4ac"], ["Пифагор", "a² + b² = c²"]],
    "Русский": [["Что такое глагол?", "Часть речи, обозначающая действие"], ["Падежей в русском", "6"], ["Что такое корень?", "Общая часть родственных слов"]],
    "Физика": [["Закон Ома", "I = U / R"], ["Второй закон Ньютона", "F = m·a"], ["Скорость света", "≈ 300 000 км/с"]],
    "Химия": [["Формула воды", "H₂O"], ["Атом", "Ядро + электроны"], ["Молярный объём газа", "22,4 л/моль"]],
    "Биология": [["Фотосинтез", "Превращение света в энергию"], ["ДНК", "Хранит генетическую информацию"], ["Клетка", "Основная единица жизни"]]
  };
  function initFlashCards(c) {
    c.innerHTML = `<h3 class="extras-h3">🃏 Флеш-карточки</h3>
      <p class="extras-hint">Кликните по карточке, чтобы перевернуть</p>
      <div class="extras-row" style="justify-content:center">
        <select id="fcDeck" class="extras-input" style="max-width:200px">${Object.keys(FLASH).map(k => `<option>${k}</option>`).join("")}</select>
      </div>
      <div class="fc-card" id="fcCard"><div class="fc-inner"><div class="fc-face fc-front" id="fcFront"></div><div class="fc-face fc-back" id="fcBack"></div></div></div>
      <div class="fc-controls">
        <button class="extras-btn sec" id="fcPrev">←</button>
        <button class="extras-btn sec" id="fcKnow">✅ Знаю</button>
        <button class="extras-btn sec" id="fcDont">❌ Не знаю</button>
        <button class="extras-btn sec" id="fcNext">→</button>
      </div>
      <div class="extras-hint" id="fcInfo" style="text-align:center"></div>`;
    let idx = 0;
    const deck = () => FLASH[$("fcDeck").value];
    const show = () => {
      const d = deck(); if (idx >= d.length) idx = 0;
      const [q, a] = d[idx];
      $("fcFront").textContent = q;
      $("fcBack").textContent = a;
      $("fcCard").classList.remove("flipped");
      $("fcInfo").textContent = `Карточка ${idx + 1} из ${d.length}`;
    };
    $("fcCard").onclick = () => $("fcCard").classList.toggle("flipped");
    $("fcDeck").onchange = () => { idx = 0; show(); };
    $("fcPrev").onclick = () => { const d = deck(); idx = (idx - 1 + d.length) % d.length; show(); };
    $("fcNext").onclick = () => { const d = deck(); idx = (idx + 1) % d.length; show(); };
    $("fcKnow").onclick = () => { const d = deck(); idx = (idx + 1) % d.length; show(); burst(); };
    $("fcDont").onclick = () => { const d = deck(); idx = (idx + 1) % d.length; show(); };
    show();
  }

  /* ===== ЕЖЕДНЕВНЫЙ ЧЕЛЛЕНДЖ ===== */
  const CHALLENGES = [
    { q: "Сколько будет 12 × 12?", opts: ["132", "144", "156", "124"], a: 1 },
    { q: "Кто написал «Войну и мир»?", opts: ["Достоевский", "Толстой", "Чехов", "Тургенев"], a: 1 },
    { q: "Формула воды?", opts: ["CO₂", "H₂O", "O₂", "H₂O₂"], a: 1 },
    { q: "Самая большая планета?", opts: ["Сатурн", "Юпитер", "Нептун", "Уран"], a: 1 },
    { q: "Сколько градусов в прямом угле?", opts: ["45°", "90°", "180°", "360°"], a: 1 }
  ];
  function initChallenge(c) {
    const key = "challenge_" + new Date().toISOString().slice(0, 10);
    const done = load(key, false);
    const ch = CHALLENGES[new Date().getDate() % CHALLENGES.length];
    c.innerHTML = `<h3 class="extras-h3">🎯 Челлендж дня</h3>
      <p class="extras-hint">1 вопрос дня. Отвечайте правильно — получите +10 очков</p>
      <div style="font-weight:800;margin-bottom:.5rem">${esc(ch.q)}</div>
      <div id="chOpts" class="extras-row">${ch.opts.map((o, i) => `<button class="extras-btn sec" data-i="${i}">${esc(o)}</button>`).join("")}</div>
      <div id="chRes" class="extras-hint" style="margin-top:.5rem"></div>`;
    if (done) { $("chRes").textContent = "✅ Вы уже прошли сегодняшний челлендж"; $("chOpts").querySelectorAll("button").forEach(b => b.disabled = true); }
    $("chOpts").onclick = e => {
      const b = e.target.closest("button"); if (!b || done) return;
      if (+b.dataset.i === ch.a) {
        $("chRes").textContent = "🎉 Верно! +10 очков";
        $("chOpts").querySelectorAll("button").forEach(x => x.disabled = true);
        save(key, true); burst();
        addExtPoints(10);
      } else {
        $("chRes").textContent = "❌ Неверно. Попробуйте завтра!";
        $("chOpts").querySelectorAll("button").forEach(x => x.disabled = true);
        save(key, true);
      }
    };
  }
  function addExtPoints(n) {
    try {
      const pts = JSON.parse(localStorage.getItem("edu_points") || "0");
      localStorage.setItem("edu_points", JSON.stringify(pts + n));
    } catch (e) {}
  }

  /* ===== ПРОСТЫМИ СЛОВАМИ ===== */
  function initSimpleExplain() {
    const obs = new MutationObserver(muts => {
      muts.forEach(m => m.addedNodes.forEach(node => {
        if (node.nodeType === 1 && node.id === "modalBody") {
          setTimeout(() => {
            const title = $("modalTitle")?.textContent || "";
            const body = $("modalBody");
            if (!body || body.querySelector(".simple-explain")) return;
            const ex = document.createElement("div");
            ex.className = "notes-box simple-explain";
            ex.style.marginTop = ".8rem";
            ex.innerHTML = `<h4>💡 Простыми словами</h4>
              <p>Эта тема «${esc(title.split("(")[0].trim())}» изучает основные понятия, правила и примеры. Постарайтесь понять главную идею, а не заучивать всё сразу. Попробуйте объяснить тему другу — если получится, значит вы поняли.</p>`;
            body.appendChild(ex);
          }, 50);
        }
      }));
    });
    const modalBody = $("modalBody");
    if (modalBody) obs.observe(modalBody, { childList: true });
  }

  /* ===== ТАЙМЛАЙН ИСТОРИИ ===== */
  const TIMELINE = [
    ["862", "Призвание варягов — начало Руси"],
    ["988", "Крещение Руси"],
    ["1147", "Первое упоминание Москвы"],
    ["1380", "Куликовская битва"],
    ["1547", "Иван Грозный — первый царь"],
    ["1613", "Начало династии Романовых"],
    ["1703", "Основание Санкт-Петербурга"],
    ["1812", "Отечественная война"],
    ["1861", "Отмена крепостного права"],
    ["1917", "Октябрьская революция"],
    ["1945", "Победа во Второй мировой"],
    ["1961", "Полёт Гагарина"]
  ];
  function initTimeline(c) {
    c.innerHTML = `<h3 class="extras-h3">📜 Таймлайн истории</h3>
      <p class="extras-hint">Ключевые события России</p>
      <div class="timeline">${TIMELINE.map(([y, t]) => `<div class="tl-item"><div class="tl-year">${y}</div><div class="tl-text">${esc(t)}</div></div>`).join("")}</div>`;
  }

  /* ===== ТАБЛИЦА МЕНДЕЛЕЕВА ===== */
  const ELEMENTS = [
    ["H", "Водород", 1, 1.008], ["He", "Гелий", 2, 4.003], ["Li", "Литий", 3, 6.94], ["Be", "Бериллий", 4, 9.012],
    ["B", "Бор", 5, 10.81], ["C", "Углерод", 6, 12.011], ["N", "Азот", 7, 14.007], ["O", "Кислород", 8, 15.999],
    ["F", "Фтор", 9, 18.998], ["Ne", "Неон", 10, 20.180], ["Na", "Натрий", 11, 22.990], ["Mg", "Магний", 12, 24.305],
    ["Al", "Алюминий", 13, 26.982], ["Si", "Кремний", 14, 28.085], ["P", "Фосфор", 15, 30.974], ["S", "Сера", 16, 32.06],
    ["Cl", "Хлор", 17, 35.45], ["Ar", "Аргон", 18, 39.948], ["K", "Калий", 19, 39.098], ["Ca", "Кальций", 20, 40.078]
  ];
  function initPeriodic(c) {
    c.innerHTML = `<h3 class="extras-h3">🧪 Таблица Менделеева</h3>
      <p class="extras-hint">Первые 20 элементов. Кликните — узнаете подробности</p>
      <div class="periodic">${ELEMENTS.map(([sym, name, num, mass], i) => `<div class="pt-el" data-i="${i}"><b>${sym}</b>${num}</div>`).join("")}</div>
      <div class="pt-info" id="ptInfo">Кликните на элемент</div>`;
    document.querySelector(".periodic").onclick = e => {
      const el = e.target.closest(".pt-el"); if (!el) return;
      const [sym, name, num, mass] = ELEMENTS[+el.dataset.i];
      $("ptInfo").innerHTML = `<b>${name} (${sym})</b> — № ${num}, атомная масса ${mass} а.е.м.`;
    };
  }

  /* ===== СЛОВАРЬ ===== */
  const GLOSSARY = [
    ["Алгоритм", "Последовательность действий для решения задачи"],
    ["Атом", "Мельчайшая частица вещества, состоящая из ядра и электронов"],
    ["Гипотенуза", "Сторона прямоугольного треугольника, лежащая против прямого угла"],
    ["Глагол", "Часть речи, обозначающая действие"],
    ["Дискриминант", "Выражение b² − 4ac для решения квадратного уравнения"],
    ["Клетка", "Основная структурная единица живого организма"],
    ["Корень", "Общая часть однокоренных слов"],
    ["Логарифм", "Показатель степени, в которую нужно возвести основание"],
    ["Молекула", "Соединение атомов, определяющее свойства вещества"],
    ["Падеж", "Форма слова, выражающая его отношение к другим словам"],
    ["Пиксель", "Минимальная единица растрового изображения"],
    ["Площадь", "Числовая характеристика размера поверхности"],
    ["Производная", "Скорость изменения функции"],
    ["Протон", "Положительно заряженная частица ядра атома"],
    ["Фотосинтез", "Процесс образования органических веществ из CO₂ и воды под действием света"],
    ["Электрон", "Отрицательно заряженная частица атома"],
    ["Энтропия", "Мера неопределённости или хаоса в системе"],
    ["Ядро", "Центральная часть атома, содержащая протоны и нейтроны"]
  ];
  function initGlossary(c) {
    c.innerHTML = `<h3 class="extras-h3">📖 Словарь терминов</h3>
      <input type="search" id="glSearch" class="glossary-search" placeholder="Поиск термина...">
      <div class="glossary-list" id="glList"></div>`;
    const render = q => {
      q = q.toLowerCase();
      $("glList").innerHTML = GLOSSARY.filter(([t, d]) => t.toLowerCase().includes(q) || d.toLowerCase().includes(q)).map(([t, d]) => `<div class="glossary-item"><b>${esc(t)}</b> — ${esc(d)}</div>`).join("") || `<div class="glossary-item">Ничего не найдено</div>`;
    };
    $("glSearch").addEventListener("input", e => render(e.target.value));
    render("");
  }

  /* ===== ОБРАТНЫЙ ОТСЧЁТ ===== */
  function initCountdown(c) {
    c.innerHTML = `<h3 class="extras-h3">⏳ Отсчёт до экзамена</h3>
      <p class="extras-hint">Укажите дату — увидите, сколько осталось</p>
      <div class="extras-row">
        <input type="date" id="examDate" class="extras-input" value="${esc(load("examDate", ""))}">
        <button class="extras-btn" id="saveExam">Сохранить</button>
      </div>
      <div id="examCountdown" style="margin-top:.7rem"></div>`;
    function upd() {
      const d = load("examDate", ""); const el = $("examCountdown");
      if (!d) { el.innerHTML = `<p class="extras-hint">Выберите дату</p>`; return; }
      const t = new Date(d + "T00:00:00").getTime() - Date.now();
      if (t < 0) { el.innerHTML = `<p class="extras-hint">Дата прошла 🎉</p>`; return; }
      const days = Math.floor(t / 86400000), h = Math.floor((t % 86400000) / 3600000), m = Math.floor((t % 3600000) / 60000);
      el.innerHTML = `<div class="countdown-row">
        <div class="countdown-item"><b>${days}</b><small>дней</small></div>
        <div class="countdown-item"><b>${h}</b><small>часов</small></div>
        <div class="countdown-item"><b>${m}</b><small>минут</small></div>
      </div>`;
    }
    $("saveExam").onclick = () => { const v = $("examDate").value; if (v) { save("examDate", v); upd(); } };
    upd(); setInterval(upd, 60000);
  }

  /* ===== КАЛЬКУЛЯТОР ОЦЕНОК ===== */
  function initGrades(c) {
    c.innerHTML = `<h3 class="extras-h3">📊 Калькулятор оценок</h3>
      <p class="extras-hint">Введите оценки через запятую: 5, 4, 4, 5, 3</p>
      <textarea id="grInput" class="extras-input" rows="2" style="max-width:100%"></textarea>
      <div id="grRes" style="margin-top:.5rem"></div>`;
    $("grInput").addEventListener("input", e => {
      const vals = e.target.value.split(/[,\s]+/).map(Number).filter(n => n >= 1 && n <= 5);
      const r = $("grRes");
      if (!vals.length) { r.innerHTML = ""; return; }
      const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
      const verdict = avg >= 4.5 ? "🏆 Отличник!" : avg >= 3.5 ? "👍 Хорошо" : avg >= 2.5 ? "😐 Тройка" : "😕 Подтянись";
      r.innerHTML = `<div class="grade-avg">${avg.toFixed(2)}</div><div class="grade-verdict">${verdict}</div>`;
    });
  }

  /* ===== ЛИДЕРБОРД ===== */
  function initLeaderboard(c) {
    const recs = load("leaderboard", {});
    const rows = [
      { n: "Экзамен (лучший)", v: recs.exam || "—" },
      { n: "Тренажёр умножения", v: recs.mult || "—" },
      { n: "Реакция (мс)", v: recs.react || "—" }
    ];
    c.innerHTML = `<h3 class="extras-h3">🏆 Локальный лидерборд</h3>
      <p class="extras-hint">Ваши рекорды в браузере</p>
      <div class="leaderboard">${rows.map(r => `<div class="lb-row"><span>${r.n}</span><span>${r.v}</span></div>`).join("")}</div>`;
  }

  /* ===== ДЫХАТЕЛЬНЫЙ ТАЙМЕР ===== */
  function initBreathing(c) {
    c.innerHTML = `<h3 class="extras-h3">🧘 Дыхание 4-4-4</h3>
      <p class="extras-hint">Вдох 4 сек → задержка 4 → выдох 4</p>
      <div class="breathe-wrap">
        <div class="breathe-circle" id="breatheCircle">Готовы?</div>
        <button type="button" class="extras-btn" id="breatheGo">Начать</button>
      </div>`;
    const el = $("breatheCircle");
    let on = false, tmr = null;
    function step(phase, text) {
      el.textContent = text;
      el.className = "breathe-circle " + phase;
      tmr = setTimeout(() => {
        if (!on) return;
        if (phase === "inhale") step("exhale", "Выдох");
        else if (phase === "exhale") step("inhale", "Вдох");
      }, phase === "inhale" ? 4000 : 4000);
      if (phase === "inhale") tmr = setTimeout(() => { if (on) step("exhale", "Задержка"); }, 4000);
    }
    $("breatheGo").onclick = () => {
      on = !on;
      if (!on) { clearTimeout(tmr); el.textContent = "Стоп"; el.className = "breathe-circle"; $("breatheGo").textContent = "Начать"; return; }
      $("breatheGo").textContent = "Стоп";
      el.className = "breathe-circle inhale"; el.textContent = "Вдох";
      setTimeout(() => { if (on) { el.textContent = "Задержка"; } }, 4000);
      setTimeout(() => { if (on) { el.className = "breathe-circle exhale"; el.textContent = "Выдох"; } }, 8000);
    };
  }

  /* ===== ОБОГАЩЕНИЕ ДОСТИЖЕНИЙ РЕДКОСТЬЮ ===== */
  function initRarityCards() {
    const rarity = { first: "common", five: "rare", fav: "common", quiz: "epic", exam: "legendary", pomo: "rare" };
    document.querySelectorAll("#achGrid .ach-card").forEach(card => {
      const txt = card.querySelector("b")?.textContent || "";
      for (const [id, r] of Object.entries(rarity)) {
        if (card.dataset.id === id || txt.toLowerCase().includes(id)) { card.dataset.rarity = r; break; }
      }
      if (!card.dataset.rarity) card.dataset.rarity = "common";
    });
    // Наблюдатель на перерисовку достижений
    const grid = $("achGrid");
    if (grid) {
      new MutationObserver(() => {
        setTimeout(() => {
          grid.querySelectorAll(".ach-card").forEach(card => {
            const txt = (card.querySelector("b")?.textContent || "").toLowerCase();
            let r = "common";
            if (txt.includes("экзам") || txt.includes("exam")) r = "legendary";
            else if (txt.includes("тест") || txt.includes("quiz")) r = "epic";
            else if (txt.includes("пят") || txt.includes("high")) r = "rare";
            card.dataset.rarity = r;
          });
        }, 50);
      }).observe(grid, { childList: true });
    }
  }

  /* ===== КНОПКИ РЕЖИМОВ ===== */
  function initFloatingButtons() {
    // Режим чтения
    const rb = document.createElement("button");
    rb.className = "reading-toggle"; rb.title = "Режим чтения"; rb.textContent = "📖";
    rb.onclick = () => document.body.classList.toggle("reading-mode");
    document.body.appendChild(rb);

    // Фокус
    const fb = document.createElement("button");
    fb.className = "focus-toggle"; fb.title = "Фокус-режим"; fb.textContent = "🎯";
    fb.onclick = () => document.body.classList.toggle("focus-mode");
    document.body.appendChild(fb);

    // Поделиться
    const sb = document.createElement("button");
    sb.className = "share-btn"; sb.title = "Поделиться"; sb.textContent = "📤";
    sb.onclick = () => {
      const w = (load("watched", []) || []).length;
      const p = (load("points", 0) || 0);
      const txt = `Я прошёл ${w} уроков и набрал ${p} очков на сайте «Учебные видео 1–11 класс»!`;
      if (navigator.clipboard) navigator.clipboard.writeText(txt).then(() => alert("Скопировано: " + txt));
      else alert(txt);
    };
    document.body.appendChild(sb);

    // Рулетка
    const rlb = document.createElement("button");
    rlb.className = "roulette-btn"; rlb.title = "Рулетка уроков"; rlb.textContent = "🎰";
    rlb.onclick = () => { switchTab("games"); setTimeout(() => $("rlGo")?.click(), 300); };
    document.body.appendChild(rlb);
  }

  /* ===== ИНИЦИАЛИЗАЦИЯ ===== */
  function init() {
    initConfetti();
    initDailyGoal();
    initQuote();
    initToday();
    initSoundscapes();
    initPalette();
    initSimpleExplain();
    initFloatingButtons();

    // Вкладка Игры
    addTab("games", "🎮 Игры", "🎮 Игры и тренажёры");
    const gamesGrid = $("grid-games");
    const gameCards = [
      ["🧮 Формульный калькулятор", initFormulaCalc],
      ["✖️ Умножение", initMultTrainer],
      ["📝 Исправь ошибки", initFixGame],
      ["📈 Графопостроитель", initGrapher],
      ["🪢 Виселица", initHangman],
      ["⚡ Реакция", initReaction],
      ["🗺️ География", initGeo],
      ["🪐 Солнечная система", initSolar],
      ["👹 Босс-файт", initBoss],
      ["🎰 Рулетка", initRoulette]
    ];
    gameCards.forEach(([title, fn]) => {
      const card = document.createElement("div");
      card.className = "extras-card";
      gamesGrid.appendChild(card);
      fn(card);
    });

    // Вкладка Учёба
    addTab("study", "📚 Учёба", "📚 Учебные тренажёры");
    const studyGrid = $("grid-study");
    const studyCards = [
      ["🃏 Флеш-карточки", initFlashCards],
      ["🎯 Челлендж дня", initChallenge],
      ["📜 Таймлайн", initTimeline],
      ["🧪 Менделеев", initPeriodic],
      ["📖 Словарь", initGlossary]
    ];
    studyCards.forEach(([t, fn]) => {
      const card = document.createElement("div"); card.className = "extras-card";
      studyGrid.appendChild(card); fn(card);
    });

    // Вкладка Мотивация
    addTab("motivation", "🔥 Мотивация", "🔥 Мотивация и статистика");
    const motGrid = $("grid-motivation");
    // Heatmap
    const heatCard = document.createElement("div");
    heatCard.className = "extras-card"; heatCard.style.gridColumn = "1 / -1";
    heatCard.innerHTML = `<h3 class="extras-h3">🔥 Карта активности</h3><p class="extras-hint">Чем ярче клетка — тем больше уроков в этот день</p><div id="heatmapContainer"></div>`;
    motGrid.appendChild(heatCard);
    renderHeatmap();

    [["📊 Калькулятор оценок", initGrades], ["⏳ Отсчёт до экзамена", initCountdown], ["🏆 Лидерборд", initLeaderboard], ["🧘 Дыхание", initBreathing]].forEach(([t, fn]) => {
      const card = document.createElement("div"); card.className = "extras-card";
      motGrid.appendChild(card); fn(card);
    });

    initRarityCards();

    // Перехват unlock → конфетти
    const origUnlock = window.unlock;
    if (typeof origUnlock === "function") {
      window.unlock = function (id) {
        const ach = load("ach", []);
        const isNew = !ach.includes(id);
        const r = origUnlock.call(this, id);
        if (isNew) burst();
        return r;
      };
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(init, 400));
  } else {
    setTimeout(init, 400);
  }
})();