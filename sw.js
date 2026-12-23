const CACHE = "edu-v1";
const ASSETS = ["./", "./index.html", "./style.css", "./script.js", "./manifest.json"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match("./index.html")))
  );
});
/* ===== СЛОВАРИ (7 ЯЗЫКОВ, ВКЛ. КИТАЙСКИЙ) ===== */
export const I18N = {
  ru: {
    h1: "🎓 Учебные видео 1–11 класс", sub: "Видеоролики, конспекты, тесты и тренажёры по школьной программе",
    ph: "Поиск по теме или предмету (нажмите /)...", find: "Найти", allG: "Все классы", allS: "Все предметы",
    resetF: "Сбросить фильтр", points: "очков", streak: "Серия", prog: "Пройдено",
    tabs: { lessons: "📺 Уроки", fav: "⭐ Избранное", plan: "🗓️ План", exam: "🎮 Игры и экзамен", ach: "🏅 Достижения" },
    planT: "🗓️ План на неделю", achT: "🏅 Достижения", histT: "🕘 История просмотров",
    empty: "😕 Ничего не найдено.", favEmpty: "😕 Избранное пусто.", histEmpty: "История пуста",
    noVid: "🎬 Видео пока не добавлено.", watch: "▶ Смотреть видео", openDir: "Открыть напрямую →", fallback: "Не загружается?",
    watched: "✅ Просмотрено", markDone: "Отметить просмотрено", favIn: "★ В избранном", favAdd: "⭐ В избранное",
    tabV: "🎬 Видео", tabN: "📝 Конспект", tabQ: "🧪 Тест", tabM: "📓 Заметки", saveNote: "💾 Сохранить заметку", saved: "Сохранено!", print: "🖨️ Печать", showSol: "Показать решение",
    settings: "Настройки", langL: "🌐 Язык", themeL: "🎨 Тема", musicL: "🎵 Фоновая мелодия", volL: "🔊 Громкость", compactL: "📏 Компактный режим", progL: "💾 Прогресс",
    expB: "Скачать JSON", impB: "Загрузить", resB: "Сбросить", resetConf: "Сбросить весь прогресс?",
    duelTab: "🎮 Игра для компании (2–5 игроков)", examTab: "🧪 Экзамен (10 вопросов)", playersL: "👥 Игроков:", gradeGameL: "🎓 Класс вопросов:", startG: "▶ Начать игру", playAgain: "🔄 Играть снова",
    turn: "ХОД", qWord: "Вопрос", examTitle: "🧪 Экзамен: 10 вопросов", score: "Результат", player: "Игрок", gameOver: "🏆 Игра завершена!", noGame: "Выберите количество игроков и класс, затем нажмите «Начать игру».",
    themes: { dark: "🌙 Тёмная", light: "☀️ Светлая", board: "🧑‍🏫 Доска", sunset: "🌅 Закат", contrast: "◐ Контраст" },
    sortOpts: [["default", "По умолчанию"], ["grade", "По классу"], ["subject", "По предмету"], ["alpha", "По алфавиту"], ["duration", "По длительности"]],
    subjects: { "Математика": "Математика", "Русский язык": "Русский язык", "Окружающий мир": "Окружающий мир", "Английский язык": "Английский язык", "Литературное чтение": "Литературное чтение", "История": "История", "Биология": "Биология", "География": "География", "Алгебра": "Алгебра", "Геометрия": "Геометрия", "Физика": "Физика", "Информатика": "Информатика", "Химия": "Химия", "Литература": "Литература", "Обществознание": "Обществознание" },
    planGradeL: "🎓 Класс плана:", autoPlan: "✨ Авто-план", clearPlan: "🗑️ Очистить",
    planHint: "Выберите класс, затем добавляйте уроки в нужный день или нажмите «Авто-план». Нажмите на урок, чтобы отметить выполненным.",
    pickerTitle: "Выберите урок", pickerPh: "Поиск урока...", addLesson: "+ Урок",
    autoDone: "План составлен!", clearDone: "План очищен!", noPlan: "Нет уроков",
    planConfClear: "Очистить весь план?"
  },
  en: {
    h1: "🎓 Study Videos Grades 1–11", sub: "Video lessons, notes, quizzes and trainers",
    ph: "Search by topic or subject (press /)...", find: "Search", allG: "All grades", allS: "All subjects",
    resetF: "Reset filter", points: "points", streak: "Streak", prog: "Completed",
    tabs: { lessons: "📺 Lessons", fav: "⭐ Favorites", plan: "🗓️ Plan", exam: "🎮 Games & Exam", ach: "🏅 Achievements" },
    planT: "🗓️ Weekly plan", achT: "🏅 Achievements", histT: "🕘 Watch history",
    empty: "😕 Nothing found.", favEmpty: "😕 Favorites is empty.", histEmpty: "History is empty",
    noVid: "🎬 No video yet.", watch: "▶ Watch video", openDir: "Open directly →", fallback: "Not loading?",
    watched: "✅ Watched", markDone: "Mark as watched", favIn: "★ In favorites", favAdd: "⭐ Add to favorites",
    tabV: "🎬 Video", tabN: "📝 Notes", tabQ: "🧪 Quiz", tabM: "📓 My notes", saveNote: "💾 Save note", saved: "Saved!", print: "🖨️ Print", showSol: "Show solution",
    settings: "Settings", langL: "🌐 Language", themeL: "🎨 Theme", musicL: "🎵 Background music", volL: "🔊 Volume", compactL: "📏 Compact mode", progL: "💾 Progress",
    expB: "Download JSON", impB: "Import", resB: "Reset", resetConf: "Reset all progress?",
    duelTab: "🎮 Party game (2–5 players)", examTab: "🧪 Exam (10 questions)", playersL: "👥 Players:", gradeGameL: "🎓 Question grade:", startG: "▶ Start game", playAgain: "🔄 Play again",
    turn: "TURN", qWord: "Question", examTitle: "🧪 Exam: 10 questions", score: "Score", player: "Player", gameOver: "🏆 Game over!", noGame: "Choose players and grade, then press Start.",
    themes: { dark: "🌙 Dark", light: "☀️ Light", board: "🧑‍🏫 Board", sunset: "🌅 Sunset", contrast: "◐ Contrast" },
    sortOpts: [["default", "Default"], ["grade", "By grade"], ["subject", "By subject"], ["alpha", "A-Z"], ["duration", "By duration"]],
    subjects: { "Mathematics": "Mathematics", "Russian Language": "Russian Language", "World Around Us": "World Around Us", "English": "English", "Literature": "Literature", "History": "History", "Biology": "Biology", "Geography": "Geography", "Algebra": "Algebra", "Geometry": "Geometry", "Physics": "Physics", "Computer Science": "Computer Science", "Chemistry": "Chemistry", "Social Studies": "Social Studies" },
    planGradeL: "🎓 Plan grade:", autoPlan: "✨ Auto-plan", clearPlan: "🗑️ Clear",
    planHint: "Select a grade, add lessons to any day or press Auto-plan. Click a lesson to mark it done.",
    pickerTitle: "Choose a lesson", pickerPh: "Search lesson...", addLesson: "+ Lesson",
    autoDone: "Plan generated!", clearDone: "Plan cleared!", noPlan: "No lessons",
    planConfClear: "Clear the whole plan?"
  },
  tt: {
    h1: "🎓 1–11 сыйныф уку видеолары", sub: "Мәктәп программасы буенча видеодәресләр, конспектлар һәм тестлар",
    ph: "Тема яки фән буенча эзләү (/ басыгыз)...", find: "Эзләү", allG: "Барлык сыйныфлар", allS: "Барлык фәннәр",
    resetF: "Фильтрны сбросить", points: "очко", streak: "Серия", prog: "Үтелгән",
    tabs: { lessons: "📺 Дәресләр", fav: "⭐ Сайланма", plan: "🗓️ План", exam: "🎮 Уеннар һәм имтихан", ach: "🏅 Казанышлар" },
    planT: "🗓️ Атналык план", achT: "🏅 Казанышлар", histT: "🕘 Карау тарихы",
    empty: "😕 Бернәрсә дә табылмады.", favEmpty: "😕 Сайланма буш.", histEmpty: "Тарих буш",
    noVid: "🎬 Видео әле өстәлмәгән.", watch: "▶ Видео карау", openDir: "Турыдан-туры ачу →", fallback: "Йөкләнми?",
    watched: "✅ Каралды", markDone: "Каралды дип билгеләү", favIn: "★ Сайланмада", favAdd: "⭐ Сайланмага",
    tabV: "🎬 Видео", tabN: "📝 Конспект", tabQ: "🧪 Тест", tabM: "📓 Язмалар", saveNote: "💾 Язманы саклау", saved: "Сакланды!", print: "🖨️ Бастыру", showSol: "Чишелешен күрсәтү",
    settings: "Көйләүләр", langL: "🌐 Тел", themeL: "🎨 Тема", musicL: "🎵 Фон көе", volL: "🔊 Тавыш", compactL: "📏 Компакт режим", progL: "💾 Прогресс",
    expB: "JSON йөкләү", impB: "Йөкләү", resB: "Сбросить", resetConf: "Барлык прогрессны сбросить итәргә?",
    duelTab: "🎮 Компания уены (2–5 уенчы)", examTab: "🧪 Имтихан (10 сорау)", playersL: "👥 Уенчылар:", gradeGameL: "🎓 Сорау сыйныфы:", startG: "▶ Уенны башлау", playAgain: "🔄 Кабат уйнау",
    turn: "ЙӨРЕШ", qWord: "Сорау", examTitle: "🧪 Имтихан: 10 сорау", score: "Нәтиҗә", player: "Уенчы", gameOver: "🏆 Уен тәмам!", noGame: "Уенчылар санын һәм сыйныфны сайлагыз.",
    themes: { dark: "🌙 Караңгы", light: "☀️ Якты", board: "🧑‍🏫 Такта", sunset: "🌅 Кояш батышы", contrast: "◐ Контраст" },
    sortOpts: [["default", "Гадәти"], ["grade", "Сыйныф буенча"], ["subject", "Фән буенча"], ["alpha", "Әлифба буенча"], ["duration", "Озынлык буенча"]],
    subjects: { "Математика": "Математика", "Русский язык": "Рус теле", "Окружающий мир": "Тирә-як дөнья", "Английский язык": "Инглиз теле", "Литературное чтение": "Әдәби уку", "История": "Тарих", "Биология": "Биология", "География": "География", "Алгебра": "Алгебра", "Геометрия": "Геометрия", "Физика": "Физика", "Информатика": "Информатика", "Химия": "Химия", "Литература": "Әдәбият", "Обществознание": "Җәмгыять белеме" },
    planGradeL: "🎓 План сыйныфы:", autoPlan: "✨ Авто-план", clearPlan: "🗑️ Тазарту",
    planHint: "Сыйныфны сайлагыз, дәресләрне көнгә өстәгез яки «Авто-план» басыгыз.",
    pickerTitle: "Дәрес сайлагыз", pickerPh: "Дәрес эзләү...", addLesson: "+ Дәрес",
    autoDone: "План төзелде!", clearDone: "План тазартылды!", noPlan: "Дәресләр юк",
    planConfClear: "Бөтен планны тазартырга?"
  },
  kk: {
    h1: "🎓 1–11 сынып оқу видеолары", sub: "Мектеп бағдарламасы бойынша видео сабақтар, конспектілер және тесттер",
    ph: "Тақырып немесе пән бойынша іздеу (/ басыңыз)...", find: "Іздеу", allG: "Барлық сыныптар", allS: "Барлық пәндер",
    resetF: "Сүзгіні тазарту", points: "ұпай", streak: "Серия", prog: "Өтілді",
    tabs: { lessons: "📺 Сабақтар", fav: "⭐ Таңдаулы", plan: "🗓️ Жоспар", exam: "🎮 Ойындар және емтихан", ach: "🏅 Жетістіктер" },
    planT: "🗓️ Апталық жоспар", achT: "🏅 Жетістіктер", histT: "🕘 Көру тарихы",
    empty: "😕 Ештеңе табылмады.", favEmpty: "😕 Таңдаулы бос.", histEmpty: "Тарих бос",
    noVid: "🎬 Бейне әлі қосылған жоқ.", watch: "▶ Бейнені көру", openDir: "Тікелей ашу →", fallback: "Жүктелмей ме?",
    watched: "✅ Қаралды", markDone: "Қаралды деп белгілеу", favIn: "★ Таңдаулыда", favAdd: "⭐ Таңдаулыға",
    tabV: "🎬 Бейне", tabN: "📝 Конспект", tabQ: "🧪 Тест", tabM: "📓 Жазбалар", saveNote: "💾 Жазбаны сақтау", saved: "Сақталды!", print: "🖨️ Басып шығару", showSol: "Шешімін көрсету",
    settings: "Баптаулар", langL: "🌐 Тіл", themeL: "🎨 Тақырып", musicL: "🎵 Фондық әуен", volL: "🔊 Дыбыс", compactL: "📏 Ықшам режим", progL: "💾 Прогресс",
    expB: "JSON жүктеу", impB: "Жүктеу", resB: "Тазарту", resetConf: "Барлық прогресті тазарту керек пе?",
    duelTab: "🎮 Топтық ойын (2–5 ойыншы)", examTab: "🧪 Емтихан (10 сұрақ)", playersL: "👥 Ойыншылар:", gradeGameL: "🎓 Сұрақ сыныбы:", startG: "▶ Ойынды бастау", playAgain: "🔄 Қайта ойнау",
    turn: "КЕЗЕК", qWord: "Сұрақ", examTitle: "🧪 Емтихан: 10 сұрақ", score: "Нәтиже", player: "Ойыншы", gameOver: "🏆 Ойын аяқталды!", noGame: "Ойыншылар санын және сыныпты таңдап, бастау батырмасын басыңыз.",
    themes: { dark: "🌙 Қараңғы", light: "☀️ Жарық", board: "🧑‍🏫 Тақта", sunset: "🌅 Күн батысы", contrast: "◐ Контраст" },
    sortOpts: [["default", "Әдепкі"], ["grade", "Сынып бойынша"], ["subject", "Пән бойынша"], ["alpha", "Әліпби бойынша"], ["duration", "Ұзақтық бойынша"]],
    subjects: { "Математика": "Математика", "Русский язык": "Орыс тілі", "Окружающий мир": "Қоршаған орта", "Английский язык": "Ағылшын тілі", "Литературное чтение": "Әдеби оқу", "История": "Тарих", "Биология": "Биология", "География": "География", "Алгебра": "Алгебра", "Геометрия": "Геометрия", "Физика": "Физика", "Информатика": "Информатика", "Химия": "Химия", "Литература": "Әдебиет", "Обществознание": "Қоғамтану" },
    planGradeL: "🎓 Жоспар сыныбы:", autoPlan: "✨ Авто-жоспар", clearPlan: "🗑️ Тазарту",
    planHint: "Сыныпты таңдаңыз, сабақтарды күнге қосыңыз немесе «Авто-жоспар» басыңыз.",
    pickerTitle: "Сабақ таңдаңыз", pickerPh: "Сабақ іздеу...", addLesson: "+ Сабақ",
    autoDone: "Жоспар құрылды!", clearDone: "Жоспар тазартылды!", noPlan: "Сабақтар жоқ",
    planConfClear: "Бүкіл жоспарды тазарту керек пе?"
  },
  de: {
    h1: "🎓 Lernvideos Klasse 1–11", sub: "Videolektionen, Zusammenfassungen, Tests und Trainer für den Lehrplan",
    ph: "Nach Thema oder Fach suchen (/ drücken)...", find: "Suchen", allG: "Alle Klassen", allS: "Alle Fächer",
    resetF: "Filter zurücksetzen", points: "Punkte", streak: "Serie", prog: "Abgeschlossen",
    tabs: { lessons: "📺 Lektionen", fav: "⭐ Favoriten", plan: "🗓️ Plan", exam: "🎮 Spiele & Prüfung", ach: "🏅 Erfolge" },
    planT: "🗓️ Wochenplan", achT: "🏅 Erfolge", histT: "🕘 Verlauf",
    empty: "😕 Nichts gefunden.", favEmpty: "😕 Favoriten leer.", histEmpty: "Verlauf leer",
    noVid: "🎬 Noch kein Video.", watch: "▶ Video ansehen", openDir: "Direkt öffnen →", fallback: "Lädt nicht?",
    watched: "✅ Angesehen", markDone: "Als angesehen markieren", favIn: "★ In Favoriten", favAdd: "⭐ Zu Favoriten",
    tabV: "🎬 Video", tabN: "📝 Notizen", tabQ: "🧪 Quiz", tabM: "📓 Meine Notizen", saveNote: "💾 Notiz speichern", saved: "Gespeichert!", print: "🖨️ Drucken", showSol: "Lösung zeigen",
    settings: "Einstellungen", langL: "🌐 Sprache", themeL: "🎨 Thema", musicL: "🎵 Hintergrundmusik", volL: "🔊 Lautstärke", compactL: "📏 Kompaktmodus", progL: "💾 Fortschritt",
    expB: "JSON herunterladen", impB: "Importieren", resB: "Zurücksetzen", resetConf: "Gesamten Fortschritt zurücksetzen?",
    duelTab: "🎮 Gruppenspiel (2–5 Spieler)", examTab: "🧪 Prüfung (10 Fragen)", playersL: "👥 Spieler:", gradeGameL: "🎓 Klassenstufe:", startG: "▶ Spiel starten", playAgain: "🔄 Nochmal spielen",
    turn: "ZUG", qWord: "Frage", examTitle: "🧪 Prüfung: 10 Fragen", score: "Ergebnis", player: "Spieler", gameOver: "🏆 Spiel beendet!", noGame: "Spieler und Klasse wählen, dann Start drücken.",
    themes: { dark: "🌙 Dunkel", light: "☀️ Hell", board: "🧑‍🏫 Tafel", sunset: "🌅 Sonnenuntergang", contrast: "◐ Kontrast" },
    sortOpts: [["default", "Standard"], ["grade", "Nach Klasse"], ["subject", "Nach Fach"], ["alpha", "A-Z"], ["duration", "Nach Dauer"]],
    subjects: { "Математика": "Mathematik", "Русский язык": "Russisch", "Окружающий мир": "Sachkunde", "Английский язык": "Englisch", "Литературное чтение": "Lesen", "История": "Geschichte", "Биология": "Biologie", "География": "Erdkunde", "Алгебра": "Algebra", "Геометрия": "Geometrie", "Физика": "Physik", "Информатика": "Informatik", "Химия": "Chemie", "Литература": "Literatur", "Обществознание": "Sozialkunde" },
    planGradeL: "🎓 Plan-Klasse:", autoPlan: "✨ Auto-Plan", clearPlan: "🗑️ Leeren",
    planHint: "Klasse wählen, Lektionen zu Tagen hinzufügen oder Auto-Plan drücken.",
    pickerTitle: "Lektion wählen", pickerPh: "Lektion suchen...", addLesson: "+ Lektion",
    autoDone: "Plan erstellt!", clearDone: "Plan geleert!", noPlan: "Keine Lektionen",
    planConfClear: "Gesamten Plan leeren?"
  },
  zh: {
    h1: "🎓 1–11年级学习视频", sub: "学校课程视频、笔记、测试和训练器",
    ph: "按主题或科目搜索 (按 /)...", find: "搜索", allG: "所有年级", allS: "所有科目",
    resetF: "重置筛选", points: "积分", streak: "连续", prog: "已完成",
    tabs: { lessons: "📺 课程", fav: "⭐ 收藏", plan: "🗓️ 计划", exam: "🎮 游戏与考试", ach: "🏅 成就" },
    planT: "🗓️ 每周计划", achT: "🏅 成就", histT: "🕘 观看历史",
    empty: "😕 未找到内容。", favEmpty: "😕 收藏为空。", histEmpty: "历史为空",
    noVid: "🎬 尚未添加视频。", watch: "▶ 观看视频", openDir: "直接打开 →", fallback: "无法加载？",
    watched: "✅ 已观看", markDone: "标记为已观看", favIn: "★ 已收藏", favAdd: "⭐ 加入收藏",
    tabV: "🎬 视频", tabN: "📝 笔记", tabQ: "🧪 测试", tabM: "📓 我的笔记", saveNote: "💾 保存笔记", saved: "已保存！", print: "🖨️ 打印", showSol: "显示解答",
    settings: "设置", langL: "🌐 语言", themeL: "🎨 主题", musicL: "🎵 背景音乐", volL: "🔊 音量", compactL: "📏 紧凑模式", progL: "💾 进度",
    expB: "下载 JSON", impB: "导入", resB: "重置", resetConf: "重置所有进度？",
    duelTab: "🎮 多人游戏 (2–5人)", examTab: "🧪 考试 (10题)", playersL: "👥 玩家数:", gradeGameL: "🎓 题目年级:", startG: "▶ 开始游戏", playAgain: "🔄 再玩一次",
    turn: "回合", qWord: "问题", examTitle: "🧪 考试：10题", score: "成绩", player: "玩家", gameOver: "🏆 游戏结束！", noGame: "选择玩家数和年级，然后点击开始。",
    themes: { dark: "🌙 暗色", light: "☀️ 亮色", board: "🧑‍🏫 黑板", sunset: "🌅 日落", contrast: "◐ 高对比" },
    sortOpts: [["default", "默认"], ["grade", "按年级"], ["subject", "按科目"], ["alpha", "A-Z"], ["duration", "按时长"]],
    subjects: { "Математика": "数学", "Русский язык": "俄语", "Окружающий мир": "自然", "Английский язык": "英语", "Литературное чтение": "阅读", "История": "历史", "Биология": "生物", "География": "地理", "Алгебра": "代数", "Геометрия": "几何", "Физика": "物理", "Информатика": "信息学", "Химия": "化学", "Литература": "文学", "Обществознание": "社会" },
    planGradeL: "🎓 计划年级:", autoPlan: "✨ 自动计划", clearPlan: "🗑️ 清空",
    planHint: "选择年级，将课程添加到某一天，或点击自动计划。点击课程标记完成。",
    pickerTitle: "选择课程", pickerPh: "搜索课程...", addLesson: "+ 课程",
    autoDone: "计划已生成！", clearDone: "计划已清空！", noPlan: "没有课程",
    planConfClear: "清空整个计划？"
  }
};
