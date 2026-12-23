'use strict';
/* ===== EXTRA2 (ОЧИЩЕННЫЙ) — только Справка и базовые эффекты ===== */
(function () {
  if (window.__extra2Loaded) return;
  window.__extra2Loaded = true;

  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
  const K = p => "edu_" + p;
  const load = (p, d) => { try { return JSON.parse(localStorage.getItem(K(p))) ?? d; } catch { return d; } };
  const save = (p, v) => localStorage.setItem(K(p), JSON.stringify(v));
  const today = () => new Date().toISOString().slice(0, 10);

  /* ===== ДАННЫЕ СПРАВКИ ===== */
  const FORMULAS = {
    "Математика": [
      ["Площадь круга","S = πr²"],["Длина окружности","C = 2πr"],["Площадь треугольника","S = ½ · a · h"],
      ["Квадратное уравнение","x = (−b ± √(b²−4ac)) / 2a"],["Теорема Пифагора","a² + b² = c²"],
      ["Сумма углов треугольника","180°"],["Объём шара","V = 4/3 · πr³"],["Производная xⁿ","(xⁿ)' = n·xⁿ⁻¹"]
    ],
    "Физика": [
      ["Второй закон Ньютона","F = m·a"],["Закон Ома","I = U / R"],["Скорость","v = S / t"],
      ["Плотность","ρ = m / V"],["Работа","A = F · S"],["Мощность","N = A / t"],
      ["Кинетическая энергия","E = m·v²/2"],["Закон сохранения энергии","E₁ = E₂"]
    ],
    "Химия": [
      ["Молярная масса","M = m / n"],["Молярный объём газа","Vm = 22,4 л/моль"],
      ["Массовая доля","ω = m(в-ва) / m(р-ра) · 100%"],["Закон Авогадро","V ~ n при н.у."]
    ]
  };

  const READLIST = {
    1: ["«Колобок» (рус. нар.)","А. Барто — стихи","К. Чуковский — «Айболит»"],
    2: ["«Сказка о рыбаке и рыбке» — Пушкин","В. Бианки — «Лесная газета»"],
    3: ["«Былины» (сборник)","А. Пушкин — «Сказка о царе Салтане»"],
    4: ["Р. Киплинг — «Маугли»","Л. Толстой — «Кавказский пленник»"],
    5: ["И. Тургенев — «Муму»","М. Лермонтов — «Бородино»"],
    6: ["А. Пушкин — «Дубровский»","Н. Гоголь — «Тарас Бульба»"],
    7: ["Н. Гоголь — «Тарас Бульба»","И. Тургенев — «Записки охотника»"],
    8: ["А. Пушкин — «Капитанская дочка»","М. Лермонтов — «Мцыри»"],
    9: ["А. Грибоедов — «Горе от ума»","А. Пушкин — «Евгений Онегин»"],
    10: ["И. Гончаров — «Обломов»","Ф. Достоевский — «Преступление и наказание»"],
    11: ["М. Булгаков — «Мастер и Маргарита»","Б. Пастернак — «Доктор Живаго»"]
  };

  const EXAM_CHECKLIST = [
    "Прочитать все уроки по предмету","Решить 3 пробных варианта","Разобрать ошибки",
    "Повторить формулы","Пройти тесты и экзамен на сайте","Выспаться перед экзаменом"
  ];

  const HISTORY_DATES = [
    ["862","Призвание варягов"],["988","Крещение Руси"],["1147","Первое упоминание Москвы"],
    ["1380","Куликовская битва"],["1480","Стояние на Угре"],["1547","Иван Грозный — первый царь"],
    ["1613","Романовы на престоле"],["1703","Основание Санкт-Петербурга"],["1709","Полтавская битва"],
    ["1812","Отечественная война"],["1861","Отмена крепостного права"],["1905","Первая революция"],
    ["1914","Первая мировая"],["1917","Октябрьская революция"],["1941","Начало ВОВ"],
    ["1945","Победа во Второй мировой"],["1961","Полёт Гагарина"],["1991","Распад СССР"]
  ];

  const SELF_TOPICS = [
    "Счёт до 10","Таблица умножения","Дроби","Квадратные уравнения","Тригонометрия","Производная",
    "Законы Ньютона","Закон Ома","Формула воды","Падежи","Части речи","Алгоритмы"
  ];

  /* ===== 1. СПРАВОЧНИК ФОРМУЛ ===== */
  function initFormulas(c) {
    let html = "";
    Object.entries(FORMULAS).forEach(([s, list]) => {
      html += `<h4 style="margin:.5rem 0 .3rem;color:var(--accent)">${s}</h4>`;
      html += list.map(([n, f]) => `<div class="e2-card" style="padding:.5rem;margin-bottom:.3rem"><div style="font-size:.85rem;font-weight:700">${n}</div><div style="font-family:monospace;color:var(--accent);font-size:1rem;margin-top:.2rem">${f}</div></div>`).join("");
    });
    c.innerHTML = `<h3 class="e2-h3">📐 Справочник формул</h3><div style="max-height:420px;overflow-y:auto">${html}</div>`;
  }

  /* ===== 2. САМООЦЕНКА ===== */
  function initSelfAssess(c) {
    c.innerHTML = `<h3 class="e2-h3">📋 Что я знаю</h3><p class="e2-hint">Отметь уровень по каждой теме</p><div id="saList" style="display:flex;flex-direction:column;gap:.4rem"></div>`;
    const saved = load("selfAssess", {});
    $("saList").innerHTML = SELF_TOPICS.map(t => {
      const cur = saved[t] || "0";
      return `<div class="e2-card" style="padding:.5rem .7rem;flex-direction:row;justify-content:space-between;align-items:center">
        <span style="font-weight:600">${t}</span>
        <select class="e2-input" style="max-width:170px" data-t="${esc(t)}">
          <option value="0" ${cur==="0"?"selected":""}>Не знаю</option>
          <option value="1" ${cur==="1"?"selected":""}>Слышал</option>
          <option value="2" ${cur==="2"?"selected":""}>Знаю</option>
          <option value="3" ${cur==="3"?"selected":""}>Могу объяснить</option>
        </select></div>`;
    }).join("");
    $("saList").onchange = e => {
      const sel = e.target; if (!sel.dataset.t) return;
      saved[sel.dataset.t] = sel.value; save("selfAssess", saved);
    };
  }

  /* ===== 3. СПИСОК ЛИТЕРАТУРЫ ===== */
  function initReadList(c) {
    const saved = load("readDone", []);
    c.innerHTML = `<h3 class="e2-h3">📚 Список литературы</h3>
      <select id="rlGrade" class="e2-input" style="max-width:200px;margin-bottom:.5rem">${Array.from({length:11}, (_,i) => `<option value="${i+1}">${i+1} класс</option>`).join("")}</select>
      <div id="rlList" style="display:flex;flex-direction:column;gap:.35rem"></div>`;
    function render() {
      const g = $("rlGrade").value;
      $("rlList").innerHTML = (READLIST[g] || []).map(b => {
        const done = saved.includes(b);
        return `<div class="e2-card" style="padding:.5rem .7rem;flex-direction:row;justify-content:space-between;align-items:center;${done?'opacity:.55':''}">
          <span style="font-size:.85rem">${esc(b)}</span>
          <button class="e2-btn sec" data-b="${esc(b)}" style="padding:.25rem .5rem;font-size:.72rem">${done?"✅":"Прочитано?"}</button></div>`;
      }).join("");
      $("rlList").onclick = e => {
        const b = e.target.closest("button"); if (!b) return;
        const name = b.dataset.b;
        const i = saved.indexOf(name);
        if (i >= 0) saved.splice(i, 1); else saved.push(name);
        save("readDone", saved); render();
      };
    }
    $("rlGrade").onchange = render; render();
  }

  /* ===== 4. ЧЕК-ЛИСТ ЭКЗАМЕНА ===== */
  function initExamChecklist(c) {
    const key = "examCheck_" + today();
    const saved = load(key, []);
    c.innerHTML = `<h3 class="e2-h3">📋 Чек-лист экзамена</h3><p class="e2-hint">Отметь выполненное</p>
      <div id="ecList" style="display:flex;flex-direction:column;gap:.35rem">${EXAM_CHECKLIST.map((t, i) => `<label style="display:flex;gap:.5rem;padding:.5rem .7rem;background:var(--card);border-radius:8px;cursor:pointer;align-items:center"><input type="checkbox" data-i="${i}" ${saved.includes(i)?"checked":""}><span>${esc(t)}</span></label>`).join("")}</div>`;
    $("ecList").onchange = e => {
      const i = +e.target.dataset.i;
      const arr = load(key, []);
      if (e.target.checked) { if (!arr.includes(i)) arr.push(i); } else { const idx = arr.indexOf(i); if (idx >= 0) arr.splice(idx, 1); }
      save(key, arr);
    };
  }

  /* ===== 5. ДАТЫ ИСТОРИИ ===== */
  function initHistoryDates(c) {
    c.innerHTML = `<h3 class="e2-h3">📅 Даты истории</h3>
      <input id="hdSearch" class="e2-input" placeholder="Поиск по году или событию...">
      <div id="hdList" style="display:flex;flex-direction:column;gap:.3rem;max-height:400px;overflow-y:auto;margin-top:.5rem"></div>`;
    function render(q = "") {
      q = q.toLowerCase();
      $("hdList").innerHTML = HISTORY_DATES.filter(([y, t]) => y.includes(q) || t.toLowerCase().includes(q)).map(([y, t]) => `<div class="e2-card" style="padding:.45rem .7rem;flex-direction:row;gap:.7rem;align-items:center"><b style="color:var(--accent);min-width:50px">${y}</b><span style="font-size:.88rem">${esc(t)}</span></div>`).join("");
    }
    $("hdSearch").oninput = e => render(e.target.value); render();
  }

  /* ===== БАЗОВЫЕ ГЛОБАЛЬНЫЕ ЭФФЕКТЫ ===== */
  function initCursorTrail() {
    const canvas = document.createElement("div");
    canvas.id = "e2CursorTrail";
    document.body.appendChild(canvas);
    let lx = 0, ly = 0;
    document.addEventListener("mousemove", e => {
      if (Math.hypot(e.clientX - lx, e.clientY - ly) < 30) return;
      lx = e.clientX; ly = e.clientY;
      const dot = document.createElement("div");
      dot.className = "e2-dot";
      dot.style.left = e.clientX + "px"; dot.style.top = e.clientY + "px";
      canvas.appendChild(dot);
      setTimeout(() => { dot.style.opacity = "0"; dot.style.transform = "scale(2)"; }, 50);
      setTimeout(() => dot.remove(), 400);
    }, { passive: true });
  }

  function initParticles() {
    const cv = document.createElement("canvas");
    cv.id = "e2Particles";
    document.body.appendChild(cv);
    const ctx = cv.getContext("2d");
    function size() { cv.width = innerWidth; cv.height = innerHeight; }
    size(); window.addEventListener("resize", size);
    const dots = Array.from({length: 40}, () => ({
      x: Math.random() * cv.width, y: Math.random() * cv.height,
      r: Math.random() * 2 + 1, vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4
    }));
    function loop() {
      if (!document.body.contains(cv)) return;
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.fillStyle = getComputedStyle(document.body).getPropertyValue("--accent").trim() || "#7c3aed";
      dots.forEach(d => {
        d.x += d.vx; d.y += d.vy;
        if (d.x < 0 || d.x > cv.width) d.vx *= -1;
        if (d.y < 0 || d.y > cv.height) d.vy *= -1;
        ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2); ctx.fill();
      });
      requestAnimationFrame(loop);
    }
    loop();
  }

  function initLessonOfDay() {
    const header = document.querySelector("header"); if (!header) return;
    const cards = document.querySelectorAll(".video-card");
    if (!cards.length) return;
    const idx = new Date().getDate() % cards.length;
    const card = cards[idx];
    const title = card.querySelector("h3")?.textContent || "Урок дня";
    header.insertAdjacentHTML("beforeend", `<div class="e2-lesson-of-day" style="margin-top:.7rem;max-width:560px;margin-left:auto;margin-right:auto">
      <div style="flex:1"><b>🎓 Урок дня:</b> <span style="color:var(--accent)">${esc(title)}</span></div>
      <button class="e2-btn" id="lodOpen">Открыть</button></div>`);
    $("lodOpen").onclick = () => card.click();
  }

  function initSeasonalEvent() {
    const d = new Date(), m = d.getMonth() + 1, day = d.getDate();
    let ev = null;
    if (m === 12 && day >= 15) ev = "🎄 Скоро Новый год!";
    else if (m === 10 && day >= 25) ev = "🎃 Хэллоуин!";
    else if (m === 1 && day <= 14) ev = "❄️ Зимние каникулы";
    if (!ev) return;
    const header = document.querySelector("header");
    if (header) header.insertAdjacentHTML("beforeend", `<div style="margin-top:.5rem;padding:.4rem .9rem;background:var(--gradient);color:var(--btn-color);border-radius:10px;font-weight:700;font-size:.85rem;display:inline-block">${ev}</div>`);
  }

  function initExportNotes() {
    const settings = document.querySelector(".settings-body"); if (!settings) return;
    const card = document.createElement("div");
    card.className = "setting-card";
    card.innerHTML = `<div class="setting-card-title">📄 Экспорт</div>
      <div class="e2-row"><button class="e2-btn sec" id="expNotesTxt">Заметки (TXT)</button><button class="e2-btn sec" id="expPlanTxt">План (TXT)</button></div>`;
    const grid = settings.querySelector(".settings-grid");
    if (grid) grid.appendChild(card); else settings.appendChild(card);
    $("expNotesTxt").onclick = () => {
      const notes = load("notes", {});
      let txt = "МОИ ЗАМЕТКИ\n\n";
      Object.entries(notes).forEach(([id, v]) => { if (v) txt += `Урок #${id}:\n${v}\n\n---\n`; });
      dl("notes.txt", txt);
    };
    $("expPlanTxt").onclick = () => {
      const plan = load("plan", {});
      const days = ["Пн","Вт","Ср","Чт","Пт","Сб","Вс"];
      let txt = "ПЛАН НА НЕДЕЛЮ\n\n";
      days.forEach(d => {
        txt += d + ":\n";
        (plan[d] || []).forEach(id => txt += `  • Урок #${id}\n`);
        txt += "\n";
      });
      dl("plan.txt", txt);
    };
  }

  function dl(name, content) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([content], { type: "text/plain" }));
    a.download = name; a.click();
  }

  function initPrintPlan() {
    const planView = document.querySelector("#view-plan"); if (!planView) return;
    const btn = document.createElement("button");
    btn.className = "e2-btn sec"; btn.textContent = "🖨️ Печать"; btn.style.cssText = "margin-left:.5rem";
    const controls = planView.querySelector(".plan-controls");
    if (controls) controls.appendChild(btn);
    btn.onclick = () => window.print();
  }

  function initQRtoLesson() {
    const modalBody = $("modalBody"); if (!modalBody) return;
    const obs = new MutationObserver(() => {
      if (!modalBody.querySelector(".e2-qr-btn") && modalBody.innerHTML.trim()) {
        const btn = document.createElement("button");
        btn.className = "e2-btn sec e2-qr-btn";
        btn.textContent = "📱 QR урока";
        btn.style.marginTop = ".5rem";
        btn.onclick = () => {
          const url = location.href;
          modalBody.insertAdjacentHTML("beforeend", `<div class="e2-center" style="margin-top:.5rem"><img src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(url)}" alt="QR" style="background:#fff;border-radius:10px;padding:6px"></div>`);
        };
        modalBody.appendChild(btn);
      }
    });
    obs.observe(modalBody, { childList: true });
  }

  /* ===== ХЕЛПЕРЫ ===== */
  function addTab(id, label, title) {
    const tabs = document.querySelector(".main-tabs"); if (!tabs) return;
    tabs.insertAdjacentHTML("beforeend", `<button class="mtab" data-view="${id}">${label}</button>`);
    const main = document.querySelector("main"); if (!main) return;
    main.insertAdjacentHTML("beforeend", `<section id="view-${id}" class="view"><h2 class="sec-title">${title}</h2><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:1rem" id="grid-${id}"></div></section>`);
  }

  function addCard(grid, title, initFn) {
    const card = document.createElement("div");
    card.className = "e2-card";
    grid.appendChild(card);
    initFn(card);
  }

  /* ===== ИНИЦИАЛИЗАЦИЯ ===== */
  function init() {
    // Только вкладка Справка
    addTab("ref", "📖 Справка", "📖 Справочник и учебные материалы");
    const ref = $("grid-ref");
    [
      ["📐 Формулы", initFormulas],
      ["📋 Самооценка", initSelfAssess],
      ["📚 Литература", initReadList],
      ["📋 Чек-лист экзамена", initExamChecklist],
      ["📅 Даты истории", initHistoryDates]
    ].forEach(([t, fn]) => addCard(ref, t, fn));

    // Глобальные эффекты
    initCursorTrail();
    initParticles();
    initLessonOfDay();
    initSeasonalEvent();
    initExportNotes();
    initPrintPlan();
    initQRtoLesson();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(init, 600));
  } else {
    setTimeout(init, 600);
  }
})();