'use strict';

const videosData = [
  { id: 1,  grade: 1,  subject: "Математика",       title: "Счёт от 1 до 10",        desc: "Учимся считать предметы и числа",                    videoUrl: "https://vkvideo.ru/video807613205_456239041", videoType: "" },
  { id: 2,  grade: 1,  subject: "Русский язык",     title: "Буквы и звуки",          desc: "Гласные и согласные звуки",                          videoUrl: "", videoType: "" },
  { id: 3,  grade: 1,  subject: "Окружающий мир",   title: "Времена года",           desc: "Зима, весна, лето и осень",                          videoUrl: "", videoType: "" },
  { id: 4,  grade: 2,  subject: "Математика",       title: "Таблица умножения",      desc: "Учим таблицу умножения на 2 и 3",                    videoUrl: "", videoType: "" },
  { id: 5,  grade: 2,  subject: "Русский язык",     title: "Безударные гласные",     desc: "Проверяемые безударные гласные в корне",             videoUrl: "", videoType: "" },
  { id: 6,  grade: 3,  subject: "Математика",       title: "Площадь и периметр",     desc: "Как найти площадь и периметр прямоугольника",        videoUrl: "", videoType: "" },
  { id: 7,  grade: 4,  subject: "Окружающий мир",   title: "Солнечная система",      desc: "Планеты и их особенности",                           videoUrl: "", videoType: "" },
  { id: 8,  grade: 5,  subject: "Математика",       title: "Дроби",                  desc: "Обыкновенные дроби и действия с ними",               videoUrl: "", videoType: "" },
  { id: 9,  grade: 5,  subject: "История",          title: "Древний Египет",         desc: "Цивилизация Древнего Египта",                        videoUrl: "", videoType: "" },
  { id: 10, grade: 6,  subject: "Биология",         title: "Клетка",                 desc: "Строение растительной и животной клетки",            videoUrl: "", videoType: "" },
  { id: 11, grade: 7,  subject: "Физика",           title: "Сила и движение",        desc: "Законы Ньютона простыми словами",                    videoUrl: "", videoType: "" },
  { id: 12, grade: 7,  subject: "Геометрия",        title: "Треугольники",           desc: "Виды треугольников и их свойства",                   videoUrl: "", videoType: "" },
  { id: 13, grade: 8,  subject: "Химия",            title: "Атомы и молекулы",       desc: "Основы строения вещества",                           videoUrl: "", videoType: "" },
  { id: 14, grade: 8,  subject: "Алгебра",          title: "Квадратные уравнения",   desc: "Решение квадратных уравнений",                       videoUrl: "", videoType: "" },
  { id: 15, grade: 9,  subject: "География",        title: "Климатические пояса",    desc: "Основные климатические пояса Земли",                 videoUrl: "", videoType: "" },
  { id: 16, grade: 9,  subject: "Информатика",      title: "Алгоритмы",              desc: "Понятие алгоритма и его свойства",                   videoUrl: "", videoType: "" },
  { id: 17, grade: 10, subject: "Физика",           title: "Электродинамика",        desc: "Электрический ток и цепи",                           videoUrl: "", videoType: "" },
  { id: 18, grade: 10, subject: "Литература",       title: "Русская классика",       desc: "Обзор произведений XIX века",                        videoUrl: "", videoType: "" },
  { id: 19, grade: 11, subject: "Математика",       title: "Производная",            desc: "Понятие производной и её применение",                videoUrl: "", videoType: "" },
  { id: 20, grade: 11, subject: "История",          title: "XX век",                 desc: "Ключевые события мировой истории",                   videoUrl: "", videoType: "" }
];

const state = { grade: "all", query: "" };

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function detectVideoType(video) {
  if (!video.videoUrl) return "";
  if (video.videoType) return video.videoType;
  return /\.(mp4|webm|ogg)(\?.*)?$/i.test(video.videoUrl) ? "mp4" : "iframe";
}

function debounce(fn, delay = 200) {
  let timer = null;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

function getFilteredVideos() {
  const query = state.query.trim().toLowerCase();
  return videosData.filter(v => {
    const gradeMatch = state.grade === "all" || v.grade === Number(state.grade);
    const searchMatch =
      !query ||
      v.title.toLowerCase().includes(query) ||
      v.desc.toLowerCase().includes(query) ||
      v.subject.toLowerCase().includes(query);
    return gradeMatch && searchMatch;
  });
}

const grid = document.getElementById("videoGrid");

function renderVideos(list) {
  grid.innerHTML = "";

  if (list.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty";
    empty.textContent = "😕 Ничего не найдено. Попробуйте изменить запрос или выбрать другой класс.";
    grid.appendChild(empty);
    return;
  }

  const fragment = document.createDocumentFragment();

    list.forEach((v, i) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "video-card";
    card.style.animationDelay = `${i * 30}ms`;
    card.setAttribute("aria-label", `${v.title} — ${v.grade} класс, ${v.subject}`);

    card.innerHTML = `
      <div class="video-thumb">
        <div class="play-icon" aria-hidden="true">▶</div>
      </div>
      <div class="video-info">
        <span class="grade-tag">${v.grade} класс · ${escapeHtml(v.subject)}</span>
        <h3>${escapeHtml(v.title)}</h3>
        <p>${escapeHtml(v.desc)}</p>
      </div>
    `;

    card.addEventListener("click", () => openModal(v));
    fragment.appendChild(card);
  });

  grid.appendChild(fragment);
}
renderVideos(getFilteredVideos());