'use strict';

/* ===== 66 УРОКОВ ===== */
const RAW = [
  [1,1,"Математика","Mathematics","Счёт от 1 до 10","Counting 1 to 10","Учимся считать предметы и числа","Learn to count objects and numbers","https://www.youtube.com/embed/QnITKMJKcnU"],
  [2,1,"Математика","Mathematics","Сложение и вычитание до 20","Addition and Subtraction to 20","Простые примеры и задачи","Simple addition and subtraction",""],
  [3,1,"Русский язык","Russian Language","Буквы и звуки","Letters and Sounds","Гласные и согласные звуки","Vowels and consonants",""],
  [4,1,"Русский язык","Russian Language","Письмо и каллиграфия","Writing and Calligraphy","Правильное написание букв","Correct letter writing",""],
  [5,1,"Окружающий мир","World Around Us","Времена года","Seasons","Зима, весна, лето и осень","Winter, spring, summer and autumn",""],
  [6,1,"Английский язык","English","Алфавит и первые слова","Alphabet and First Words","Английский алфавит","English alphabet and greetings",""],
  [7,2,"Математика","Mathematics","Таблица умножения","Multiplication Table","Учим таблицу умножения","Learn multiplication by 2 and 3",""],
  [8,2,"Математика","Mathematics","Задачи в два действия","Two-Step Word Problems","Решение составных задач","Solving compound problems",""],
  [9,2,"Русский язык","Russian Language","Безударные гласные","Unstressed Vowels","Проверяемые гласные в корне","Checked unstressed vowels",""],
  [10,2,"Русский язык","Russian Language","Части речи","Parts of Speech","Существительное, прилагательное, глагол","Noun, adjective, verb",""],
  [11,2,"Окружающий мир","World Around Us","Живая и неживая природа","Living and Non-living Nature","Признаки природы","Signs of nature",""],
  [12,2,"Литературное чтение","Literature","Сказки народов мира","Fairy Tales of the World","Русские и зарубежные сказки","Russian and foreign folk tales",""],
  [13,3,"Математика","Mathematics","Площадь и периметр","Area and Perimeter","Площадь и периметр прямоугольника","Area and perimeter of a rectangle",""],
  [14,3,"Математика","Mathematics","Умножение на двузначное","Multiplication by Two-Digit Numbers","Умножение и деление","Multiplication and division",""],
  [15,3,"Русский язык","Russian Language","Состав слова","Word Structure","Корень, приставка, суффикс, окончание","Root, prefix, suffix, ending",""],
  [16,3,"Русский язык","Russian Language","Падежи существительных","Noun Cases","Шесть падежей","Six cases",""],
  [17,3,"Окружающий мир","World Around Us","Круговорот воды в природе","The Water Cycle","Испарение и осадки","Evaporation and precipitation",""],
  [18,3,"Английский язык","English","Числа и цвета","Numbers and Colors","Счёт до 20 и цвета","Counting to 20 and colors",""],
  [19,4,"Математика","Mathematics","Многозначные числа","Multi-Digit Numbers","Чтение и сравнение больших чисел","Comparing large numbers",""],
  [20,4,"Математика","Mathematics","Скорость, время, расстояние","Speed, Time, Distance","Формулы и задачи на движение","Formulas and motion problems",""],
  [21,4,"Русский язык","Russian Language","Спряжение глаголов","Verb Conjugation","I и II спряжение","First and second conjugation",""],
  [22,4,"Русский язык","Russian Language","Однородные члены","Homogeneous Members","Знаки препинания","Punctuation with homogeneous members",""],
  [23,4,"Окружающий мир","World Around Us","Солнечная система","Solar System","Планеты и их особенности","Planets and their features",""],
  [24,4,"Литературное чтение","Literature","Былины и летописи","Epics and Chronicles","Древнерусская литература","Old Russian literature",""],
  [25,5,"Математика","Mathematics","Дроби","Fractions","Обыкновенные дроби","Common fractions",""],
  [26,5,"Математика","Mathematics","Десятичные дроби","Decimal Fractions","Действия с десятичными дробями","Operations with decimals",""],
  [27,5,"Русский язык","Russian Language","Морфемика и орфография","Morphemics and Orthography","Разбор слова по составу","Word parsing and spelling",""],
  [28,5,"История","History","Древний Египет","Ancient Egypt","Цивилизация Древнего Египта","Civilization of Ancient Egypt",""],
  [29,5,"Биология","Biology","Царства живой природы","Kingdoms of Nature","Бактерии, грибы, растения","Bacteria, fungi, plants",""],
  [30,5,"Английский язык","English","Present Simple","Present Simple","Простое настоящее время","Simple present tense",""],
  [31,6,"Математика","Mathematics","Отрицательные числа","Negative Numbers","Координатная прямая","Number line and negatives",""],
  [32,6,"Математика","Mathematics","Пропорции и отношения","Proportions and Ratios","Прямая и обратная пропорциональность","Direct and inverse proportionality",""],
  [33,6,"Русский язык","Russian Language","Причастие и деепричастие","Participle and Gerund","Образование и правописание","Formation and spelling",""],
  [34,6,"Биология","Biology","Клетка","The Cell","Строение клетки","Structure of the cell",""],
  [35,6,"История","History","Древняя Русь","Ancient Rus","Образование государства","Formation of the state",""],
  [36,6,"География","Geography","Атлас и координаты","Atlas and Coordinates","Работа с картой","Map work",""],
  [37,7,"Алгебра","Algebra","Линейные уравнения","Linear Equations","Уравнения с одной переменной","Equations with one variable",""],
  [38,7,"Геометрия","Geometry","Треугольники","Triangles","Виды и свойства треугольников","Types and properties of triangles",""],
  [39,7,"Русский язык","Russian Language","Наречие","Adverbs","Правописание наречий","Spelling of adverbs",""],
  [40,7,"Физика","Physics","Сила и движение","Force and Motion","Законы Ньютона","Newton's laws",""],
  [41,7,"История","History","Средневековье","Middle Ages","Европа и Восток","Europe and the East",""],
  [42,7,"Информатика","Computer Science","Файлы и папки","Files and Folders","Файловая система","File system basics",""],
  [43,8,"Алгебра","Algebra","Квадратные уравнения","Quadratic Equations","Решение квадратных уравнений","Solving quadratic equations",""],
  [44,8,"Геометрия","Geometry","Подобие фигур","Similarity of Figures","Признаки подобия","Criteria for similarity",""],
  [45,8,"Русский язык","Russian Language","Сложносочинённые предложения","Compound Sentences","Знаки препинания в ССП","Punctuation in compound sentences",""],
  [46,8,"Химия","Chemistry","Атомы и молекулы","Atoms and Molecules","Основы строения вещества","Basics of matter",""],
  [47,8,"Физика","Physics","Тепловые явления","Thermal Phenomena","Температура и теплота","Temperature and heat",""],
  [48,8,"Биология","Biology","Кровеносная система","Circulatory System","Строение сердца и сосудов","Heart and vessels",""],
  [49,9,"Алгебра","Algebra","Системы уравнений","Systems of Equations","Решение систем уравнений","Solving systems of equations",""],
  [50,9,"Русский язык","Russian Language","Сложноподчинённые предложения","Complex Sentences","Виды придаточных","Types of subordinate clauses",""],
  [51,9,"География","Geography","Климатические пояса","Climate Zones","Основные климатические пояса","Main climate zones",""],
  [52,9,"Информатика","Computer Science","Алгоритмы","Algorithms","Понятие алгоритма","The concept of an algorithm",""],
  [53,9,"История","History","XIX век","The 19th Century","Ключевые события XIX века","Key events of the 19th century",""],
  [54,9,"Физика","Physics","Электромагнитные явления","Electromagnetic Phenomena","Магнитное поле","Magnetic field",""],
  [55,10,"Алгебра","Algebra","Тригонометрия","Trigonometry","Синус, косинус, тангенс","Sine, cosine, tangent",""],
  [56,10,"Русский язык","Russian Language","Лексика и фразеология","Vocabulary and Phraseology","Слово и его значение","Word meaning",""],
  [57,10,"Физика","Physics","Электродинамика","Electrodynamics","Электрический ток и цепи","Electric current and circuits",""],
  [58,10,"Литература","Literature","Русская классика","Russian Classics","Произведения XIX века","19th-century works",""],
  [59,10,"Химия","Chemistry","Органическая химия","Organic Chemistry","Органические соединения","Organic compounds",""],
  [60,10,"История","History","Первая половина XX века","First Half of the 20th Century","Мировые войны и революции","Wars and revolutions",""],
  [61,11,"Алгебра","Algebra","Производная","Derivative","Понятие и применение производной","Derivative and applications",""],
  [62,11,"Русский язык","Russian Language","Синтаксис и пунктуация","Syntax and Punctuation","Подготовка к ЕГЭ","Exam preparation",""],
  [63,11,"История","History","XX век","The 20th Century","Ключевые события истории","Key events in world history",""],
  [64,11,"Физика","Physics","Квантовая физика","Quantum Physics","Фотоэффект и атом","Photoelectric effect and atom",""],
  [65,11,"Обществознание","Social Studies","Экономика и право","Economics and Law","Рынок, государство и нормы","Market, state and norms",""],
  [66,11,"Литература","Literature","Современная проза","Contemporary Prose","Литература конца XX–XXI века","Late 20th–21st century literature",""]
];
const videosData = RAW.map(r => ({ id:r[0], grade:r[1], subject:r[2], subjEn:r[3], title:r[4], titleEn:r[5], desc:r[6], descEn:r[7], videoUrl:r[8] }));

/* ===== ВОПРОСЫ ===== */
const QUESTION_BANK = [
  {g:1,subj:"Математика",q:"Сколько будет 2 + 3?",opts:["4","5","6","7"],a:1},
  {g:1,subj:"Математика",q:"Какое число идёт после 7?",opts:["6","8","9","10"],a:1},
  {g:1,subj:"Математика",q:"Сколько ног у кошки?",opts:["2","3","4","5"],a:2},
  {g:1,subj:"Русский язык",q:"Какая буква гласная?",opts:["М","А","Т","К"],a:1},
  {g:1,subj:"Окружающий мир",q:"Когда идёт снег?",opts:["Летом","Зимой","Весной","Осенью"],a:1},
  {g:1,subj:"Окружающий мир",q:"Сколько времён года?",opts:["2","3","4","5"],a:2},
  {g:2,subj:"Математика",q:"Сколько будет 2 × 3?",opts:["5","6","7","8"],a:1},
  {g:2,subj:"Математика",q:"Сколько десятков в числе 45?",opts:["4","5","40","45"],a:0},
  {g:2,subj:"Русский язык",q:"Как проверить безударную гласную?",opts:["Подобрать однокоренное слово","Запомнить","Спросить у друга","Не проверять"],a:0},
  {g:2,subj:"Окружающий мир",q:"Что относится к живой природе?",opts:["Камень","Дерево","Вода","Солнце"],a:1},
  {g:3,subj:"Математика",q:"Площадь прямоугольника 3×5?",opts:["8","15","16","30"],a:1},
  {g:3,subj:"Математика",q:"Периметр квадрата со стороной 4?",opts:["8","12","16","20"],a:2},
  {g:3,subj:"Русский язык",q:"Сколько падежей в русском?",opts:["3","5","6","7"],a:2},
  {g:4,subj:"Математика",q:"60 км/ч за 2 часа — сколько км?",opts:["30","60","120","90"],a:2},
  {g:4,subj:"Окружающий мир",q:"Третья планета от Солнца?",opts:["Марс","Земля","Венера","Юпитер"],a:1},
  {g:5,subj:"Математика",q:"Половина числа 18?",opts:["6","8","9","12"],a:2},
  {g:5,subj:"История",q:"Где жили древние египтяне?",opts:["На Ниле","На Волге","На Амазонке","На Енисее"],a:0},
  {g:5,subj:"Биология",q:"Грибы — это...",opts:["Растения","Животные","Царство грибов","Бактерии"],a:2},
  {g:6,subj:"Математика",q:"Противоположное -5?",opts:["-5","0","5","1/5"],a:2},
  {g:6,subj:"История",q:"Кто крестил Русь?",opts:["Ярослав","Владимир","Иван Грозный","Пётр I"],a:1},
  {g:7,subj:"Алгебра",q:"2x = 10, x = ?",opts:["2","5","8","20"],a:1},
  {g:7,subj:"Геометрия",q:"Сумма углов треугольника?",opts:["90°","180°","270°","360°"],a:1},
  {g:7,subj:"Физика",q:"Второй закон Ньютона: F = ?",opts:["m/a","m·a","a/m","m+a"],a:1},
  {g:8,subj:"Алгебра",q:"Дискриминант D = ?",opts:["b²-4ac","b²+4ac","a²-4bc","2b-ac"],a:0},
  {g:8,subj:"Химия",q:"Формула воды?",opts:["CO₂","H₂O","O₂","NaCl"],a:1},
  {g:8,subj:"Физика",q:"Температура в СИ?",opts:["°C","Кельвин","Джоуль","Ватт"],a:1},
  {g:9,subj:"Алгебра",q:"a² - b² = ?",opts:["(a-b)(a+b)","(a-b)²","(a+b)²","a²b²"],a:0},
  {g:9,subj:"История",q:"Отмена крепостного права?",opts:["1812","1861","1905","1917"],a:1},
  {g:10,subj:"Алгебра",q:"sin 30° = ?",opts:["1","1/2","√3/2","0"],a:1},
  {g:10,subj:"Физика",q:"Закон Ома?",opts:["I=U/R","I=U·R","U=I/R","R=U·I"],a:0},
  {g:11,subj:"Алгебра",q:"Производная x²?",opts:["2x","x","x²","2"],a:0},
  {g:11,subj:"История",q:"Конец Второй мировой?",opts:["1941","1945","1939","1953"],a:1},
  {g:11,subj:"Физика",q:"Выбивание электронов светом?",opts:["Фотоэффект","Диффузия","Индукция","Резонанс"],a:0}
];

/* ===== ХРАНИЛИЩЕ ===== */
const K = p => "edu_" + p;
const load = (p, d) => { try { return JSON.parse(localStorage.getItem(K(p))) ?? d; } catch { return d; } };
const save = (p, v) => localStorage.setItem(K(p), JSON.stringify(v));
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));

const LANG_LIST = ["ru","en","tt","kk","de","zh"];
const THEMES = ["dark","light","board","sunset","contrast","ocean","forest","neon","candy","sepia","matrix","autumn"];

const state = {
  lang: localStorage.getItem("siteLang") || "ru",
  theme: localStorage.getItem("siteTheme") || "dark",
  view: "lessons", grade: "all", subject: "all", sort: "default", query: "",
  listMode: localStorage.getItem("edu_listMode") === "1",
  compact: localStorage.getItem("edu_compact") === "1",
  watched: load("watched", []), fav: load("fav", []), history: load("history", []),
  notes: load("notes", {}), points: load("points", 0), achievements: load("ach", []),
  plan: load("plan", {}),
  planGrade: localStorage.getItem("edu_planGrade") || "all",
  streak: load("streak", { n: 0, last: "" }),
  gamePlayers: 2, gameGrade: "all"
};
if (!LANG_LIST.includes(state.lang)) state.lang = "ru";
if (!THEMES.includes(state.theme)) state.theme = "dark";

/* ===== СЛОВАРИ (RU, EN, TT, KK, DE, ZH) ===== */
const I18N = {
  ru: {
    h1:"🎓 Учебные видео 1–11 класс", sub:"Видеоролики, конспекты, тесты и тренажёры по школьной программе",
    ph:"Поиск по теме или предмету (нажмите /)...", find:"Найти", allG:"Все классы", allS:"Все предметы",
    resetF:"Сбросить фильтр", points:"очков", streak:"Серия", prog:"Пройдено",
    tabs:{lessons:"📺 Уроки",fav:"⭐ Избранное",plan:"🗓️ План",exam:"🎮 Игры и экзамен",ach:"🏅 Достижения"},
    planT:"🗓️ План на неделю", achT:"🏅 Достижения", histT:"🕘 История просмотров",
    empty:"😕 Ничего не найдено.", favEmpty:"😕 Избранное пусто.", histEmpty:"История пуста",
    noVid:"🎬 Видео пока не добавлено.", watch:"▶ Смотреть видео", openDir:"Открыть напрямую →", fallback:"Не загружается?",
    watched:"✅ Просмотрено", markDone:"Отметить просмотрено", favIn:"★ В избранном", favAdd:"⭐ В избранное",
    tabV:"🎬 Видео", tabN:"📝 Конспект", tabQ:"🧪 Тест", tabM:"📓 Заметки", saveNote:"💾 Сохранить заметку", saved:"Сохранено!", print:"🖨️ Печать", showSol:"Показать решение",
    settings:"Настройки", langL:"🌐 Язык", themeL:"🎨 Тема", musicL:"🎵 Фоновая мелодия", volL:"🔊 Громкость", compactL:"📏 Компактный режим", progL:"💾 Прогресс",
    expB:"Скачать JSON", impB:"Загрузить", resB:"Сбросить", resetConf:"Сбросить весь прогресс?",
    duelTab:"🎮 Игра для компании (2–5 игроков)", examTab:"🧪 Экзамен (10 вопросов)", playersL:"👥 Игроков:", gradeGameL:"🎓 Класс вопросов:", startG:"▶ Начать игру", playAgain:"🔄 Играть снова",
    turn:"ХОД", qWord:"Вопрос", examTitle:"🧪 Экзамен: 10 вопросов", score:"Результат", player:"Игрок", gameOver:"🏆 Игра завершена!", noGame:"Выберите количество игроков и класс, затем нажмите «Начать игру».",
    themes:{dark:"🌙 Тёмная",light:"☀️ Светлая",board:"🧑‍🏫 Доска",sunset:"🌅 Закат",contrast:"◐ Контраст"},
    sortOpts:[["default","По умолчанию"],["grade","По классу"],["subject","По предмету"],["alpha","По алфавиту"],["duration","По длительности"]],
    subjects:{"Математика":"Математика","Русский язык":"Русский язык","Окружающий мир":"Окружающий мир","Английский язык":"Английский язык","Литературное чтение":"Литературное чтение","История":"История","Биология":"Биология","География":"География","Алгебра":"Алгебра","Геометрия":"Геометрия","Физика":"Физика","Информатика":"Информатика","Химия":"Химия","Литература":"Литература","Обществознание":"Обществознание"},
    planGradeL:"🎓 Класс плана:", autoPlan:"✨ Авто-план", clearPlan:"🗑️ Очистить",
    planHint:"Выберите класс, затем добавляйте уроки в нужный день или нажмите «Авто-план». Нажмите на урок, чтобы отметить выполненным.",
    pickerTitle:"Выберите урок", pickerPh:"Поиск урока...", addLesson:"+ Урок",
    autoDone:"План составлен!", clearDone:"План очищен!", noPlan:"Нет уроков",
    planConfClear:"Очистить весь план?"
  },
  en: {
    h1:"🎓 Study Videos Grades 1–11", sub:"Video lessons, notes, quizzes and trainers",
    ph:"Search by topic or subject (press /)...", find:"Search", allG:"All grades", allS:"All subjects",
    resetF:"Reset filter", points:"points", streak:"Streak", prog:"Completed",
    tabs:{lessons:"📺 Lessons",fav:"⭐ Favorites",plan:"🗓️ Plan",exam:"🎮 Games & Exam",ach:"🏅 Achievements"},
    planT:"🗓️ Weekly plan", achT:"🏅 Achievements", histT:"🕘 Watch history",
    empty:"😕 Nothing found.", favEmpty:"😕 Favorites is empty.", histEmpty:"History is empty",
    noVid:"🎬 No video yet.", watch:"▶ Watch video", openDir:"Open directly →", fallback:"Not loading?",
    watched:"✅ Watched", markDone:"Mark as watched", favIn:"★ In favorites", favAdd:"⭐ Add to favorites",
    tabV:"🎬 Video", tabN:"📝 Notes", tabQ:"🧪 Quiz", tabM:"📓 My notes", saveNote:"💾 Save note", saved:"Saved!", print:"🖨️ Print", showSol:"Show solution",
    settings:"Settings", langL:"🌐 Language", themeL:"🎨 Theme", musicL:"🎵 Background music", volL:"🔊 Volume", compactL:"📏 Compact mode", progL:"💾 Progress",
    expB:"Download JSON", impB:"Import", resB:"Reset", resetConf:"Reset all progress?",
    duelTab:"🎮 Party game (2–5 players)", examTab:"🧪 Exam (10 questions)", playersL:"👥 Players:", gradeGameL:"🎓 Question grade:", startG:"▶ Start game", playAgain:"🔄 Play again",
    turn:"TURN", qWord:"Question", examTitle:"🧪 Exam: 10 questions", score:"Score", player:"Player", gameOver:"🏆 Game over!", noGame:"Choose players and grade, then press Start.",
    themes:{dark:"🌙 Dark",light:"☀️ Light",board:"🧑‍🏫 Board",sunset:"🌅 Sunset",contrast:"◐ Contrast"},
    sortOpts:[["default","Default"],["grade","By grade"],["subject","By subject"],["alpha","A-Z"],["duration","By duration"]],
    subjects:{"Mathematics":"Mathematics","Russian Language":"Russian Language","World Around Us":"World Around Us","English":"English","Literature":"Literature","History":"History","Biology":"Biology","Geography":"Geography","Algebra":"Algebra","Geometry":"Geometry","Physics":"Physics","Computer Science":"Computer Science","Chemistry":"Chemistry","Social Studies":"Social Studies"},
    planGradeL:"🎓 Plan grade:", autoPlan:"✨ Auto-plan", clearPlan:"🗑️ Clear",
    planHint:"Select a grade, add lessons to any day or press Auto-plan. Click a lesson to mark it done.",
    pickerTitle:"Choose a lesson", pickerPh:"Search lesson...", addLesson:"+ Lesson",
    autoDone:"Plan generated!", clearDone:"Plan cleared!", noPlan:"No lessons",
    planConfClear:"Clear the whole plan?"
  },
  tt: {
    h1:"🎓 1–11 сыйныф уку видеолары", sub:"Мәктәп программасы буенча видеодәресләр, конспектлар һәм тестлар",
    ph:"Тема яки фән буенча эзләү (/ басыгыз)...", find:"Эзләү", allG:"Барлык сыйныфлар", allS:"Барлык фәннәр",
    resetF:"Фильтрны сбросить", points:"очко", streak:"Серия", prog:"Үтелгән",
    tabs:{lessons:"📺 Дәресләр",fav:"⭐ Сайланма",plan:"🗓️ План",exam:"🎮 Уеннар һәм имтихан",ach:"🏅 Казанышлар"},
    planT:"🗓️ Атналык план", achT:"🏅 Казанышлар", histT:"🕘 Карау тарихы",
    empty:"😕 Бернәрсә дә табылмады.", favEmpty:"😕 Сайланма буш.", histEmpty:"Тарих буш",
    noVid:"🎬 Видео әле өстәлмәгән.", watch:"▶ Видео карау", openDir:"Турыдан-туры ачу →", fallback:"Йөкләнми?",
    watched:"✅ Каралды", markDone:"Каралды дип билгеләү", favIn:"★ Сайланмада", favAdd:"⭐ Сайланмага",
    tabV:"🎬 Видео", tabN:"📝 Конспект", tabQ:"🧪 Тест", tabM:"📓 Язмалар", saveNote:"💾 Язманы саклау", saved:"Сакланды!", print:"🖨️ Бастыру", showSol:"Чишелешен күрсәтү",
    settings:"Көйләүләр", langL:"🌐 Тел", themeL:"🎨 Тема", musicL:"🎵 Фон көе", volL:"🔊 Тавыш", compactL:"📏 Компакт режим", progL:"💾 Прогресс",
    expB:"JSON йөкләү", impB:"Йөкләү", resB:"Сбросить", resetConf:"Барлык прогрессны сбросить итәргә?",
    duelTab:"🎮 Компания уены (2–5 уенчы)", examTab:"🧪 Имтихан (10 сорау)", playersL:"👥 Уенчылар:", gradeGameL:"🎓 Сорау сыйныфы:", startG:"▶ Уенны башлау", playAgain:"🔄 Кабат уйнау",
    turn:"ЙӨРЕШ", qWord:"Сорау", examTitle:"🧪 Имтихан: 10 сорау", score:"Нәтиҗә", player:"Уенчы", gameOver:"🏆 Уен тәмам!", noGame:"Уенчылар санын һәм сыйныфны сайлагыз.",
    themes:{dark:"🌙 Караңгы",light:"☀️ Якты",board:"🧑‍🏫 Такта",sunset:"🌅 Кояш батышы",contrast:"◐ Контраст"},
    sortOpts:[["default","Гадәти"],["grade","Сыйныф буенча"],["subject","Фән буенча"],["alpha","Әлифба буенча"],["duration","Озынлык буенча"]],
    subjects:{"Математика":"Математика","Русский язык":"Рус теле","Окружающий мир":"Тирә-як дөнья","Английский язык":"Инглиз теле","Литературное чтение":"Әдәби уку","История":"Тарих","Биология":"Биология","География":"География","Алгебра":"Алгебра","Геометрия":"Геометрия","Физика":"Физика","Информатика":"Информатика","Химия":"Химия","Литература":"Әдәбият","Обществознание":"Җәмгыять белеме"},
    planGradeL:"🎓 План сыйныфы:", autoPlan:"✨ Авто-план", clearPlan:"🗑️ Тазарту",
    planHint:"Сыйныфны сайлагыз, дәресләрне көнгә өстәгез яки «Авто-план» басыгыз.",
    pickerTitle:"Дәрес сайлагыз", pickerPh:"Дәрес эзләү...", addLesson:"+ Дәрес",
    autoDone:"План төзелде!", clearDone:"План тазартылды!", noPlan:"Дәресләр юк",
    planConfClear:"Бөтен планны тазартырга?"
  },
  kk: {
    h1:"🎓 1–11 сынып оқу видеолары", sub:"Мектеп бағдарламасы бойынша видео сабақтар, конспектілер және тесттер",
    ph:"Тақырып немесе пән бойынша іздеу (/ басыңыз)...", find:"Іздеу", allG:"Барлық сыныптар", allS:"Барлық пәндер",
    resetF:"Сүзгіні тазарту", points:"ұпай", streak:"Серия", prog:"Өтілді",
    tabs:{lessons:"📺 Сабақтар",fav:"⭐ Таңдаулы",plan:"🗓️ Жоспар",exam:"🎮 Ойындар және емтихан",ach:"🏅 Жетістіктер"},
    planT:"🗓️ Апталық жоспар", achT:"🏅 Жетістіктер", histT:"🕘 Көру тарихы",
    empty:"😕 Ештеңе табылмады.", favEmpty:"😕 Таңдаулы бос.", histEmpty:"Тарих бос",
    noVid:"🎬 Бейне әлі қосылған жоқ.", watch:"▶ Бейнені көру", openDir:"Тікелей ашу →", fallback:"Жүктелмей ме?",
    watched:"✅ Қаралды", markDone:"Қаралды деп белгілеу", favIn:"★ Таңдаулыда", favAdd:"⭐ Таңдаулыға",
    tabV:"🎬 Бейне", tabN:"📝 Конспект", tabQ:"🧪 Тест", tabM:"📓 Жазбалар", saveNote:"💾 Жазбаны сақтау", saved:"Сақталды!", print:"🖨️ Басып шығару", showSol:"Шешімін көрсету",
    settings:"Баптаулар", langL:"🌐 Тіл", themeL:"🎨 Тақырып", musicL:"🎵 Фондық әуен", volL:"🔊 Дыбыс", compactL:"📏 Ықшам режим", progL:"💾 Прогресс",
    expB:"JSON жүктеу", impB:"Жүктеу", resB:"Тазарту", resetConf:"Барлық прогресті тазарту керек пе?",
    duelTab:"🎮 Топтық ойын (2–5 ойыншы)", examTab:"🧪 Емтихан (10 сұрақ)", playersL:"👥 Ойыншылар:", gradeGameL:"🎓 Сұрақ сыныбы:", startG:"▶ Ойынды бастау", playAgain:"🔄 Қайта ойнау",
    turn:"КЕЗЕК", qWord:"Сұрақ", examTitle:"🧪 Емтихан: 10 сұрақ", score:"Нәтиже", player:"Ойыншы", gameOver:"🏆 Ойын аяқталды!", noGame:"Ойыншылар санын және сыныпты таңдап, бастау батырмасын басыңыз.",
    themes:{dark:"🌙 Қараңғы",light:"☀️ Жарық",board:"🧑‍🏫 Тақта",sunset:"🌅 Күн батысы",contrast:"◐ Контраст"},
    sortOpts:[["default","Әдепкі"],["grade","Сынып бойынша"],["subject","Пән бойынша"],["alpha","Әліпби бойынша"],["duration","Ұзақтық бойынша"]],
    subjects:{"Математика":"Математика","Русский язык":"Орыс тілі","Окружающий мир":"Қоршаған орта","Английский язык":"Ағылшын тілі","Литературное чтение":"Әдеби оқу","История":"Тарих","Биология":"Биология","География":"География","Алгебра":"Алгебра","Геометрия":"Геометрия","Физика":"Физика","Информатика":"Информатика","Химия":"Химия","Литература":"Әдебиет","Обществознание":"Қоғамтану"},
    planGradeL:"🎓 Жоспар сыныбы:", autoPlan:"✨ Авто-жоспар", clearPlan:"🗑️ Тазарту",
    planHint:"Сыныпты таңдаңыз, сабақтарды күнге қосыңыз немесе «Авто-жоспар» басыңыз.",
    pickerTitle:"Сабақ таңдаңыз", pickerPh:"Сабақ іздеу...", addLesson:"+ Сабақ",
    autoDone:"Жоспар құрылды!", clearDone:"Жоспар тазартылды!", noPlan:"Сабақтар жоқ",
    planConfClear:"Бүкіл жоспарды тазарту керек пе?"
  },
  de: {
    h1:"🎓 Lernvideos Klasse 1–11", sub:"Videolektionen, Zusammenfassungen, Tests und Trainer für den Lehrplan",
    ph:"Nach Thema oder Fach suchen (/ drücken)...", find:"Suchen", allG:"Alle Klassen", allS:"Alle Fächer",
    resetF:"Filter zurücksetzen", points:"Punkte", streak:"Serie", prog:"Abgeschlossen",
    tabs:{lessons:"📺 Lektionen",fav:"⭐ Favoriten",plan:"🗓️ Plan",exam:"🎮 Spiele & Prüfung",ach:"🏅 Erfolge"},
    planT:"🗓️ Wochenplan", achT:"🏅 Erfolge", histT:"🕘 Verlauf",
    empty:"😕 Nichts gefunden.", favEmpty:"😕 Favoriten leer.", histEmpty:"Verlauf leer",
    noVid:"🎬 Noch kein Video.", watch:"▶ Video ansehen", openDir:"Direkt öffnen →", fallback:"Lädt nicht?",
    watched:"✅ Angesehen", markDone:"Als angesehen markieren", favIn:"★ In Favoriten", favAdd:"⭐ Zu Favoriten",
    tabV:"🎬 Video", tabN:"📝 Notizen", tabQ:"🧪 Quiz", tabM:"📓 Meine Notizen", saveNote:"💾 Notiz speichern", saved:"Gespeichert!", print:"🖨️ Drucken", showSol:"Lösung zeigen",
    settings:"Einstellungen", langL:"🌐 Sprache", themeL:"🎨 Thema", musicL:"🎵 Hintergrundmusik", volL:"🔊 Lautstärke", compactL:"📏 Kompaktmodus", progL:"💾 Fortschritt",
    expB:"JSON herunterladen", impB:"Importieren", resB:"Zurücksetzen", resetConf:"Gesamten Fortschritt zurücksetzen?",
    duelTab:"🎮 Gruppenspiel (2–5 Spieler)", examTab:"🧪 Prüfung (10 Fragen)", playersL:"👥 Spieler:", gradeGameL:"🎓 Klassenstufe:", startG:"▶ Spiel starten", playAgain:"🔄 Nochmal spielen",
    turn:"ZUG", qWord:"Frage", examTitle:"🧪 Prüfung: 10 Fragen", score:"Ergebnis", player:"Spieler", gameOver:"🏆 Spiel beendet!", noGame:"Spieler und Klasse wählen, dann Start drücken.",
    themes:{dark:"🌙 Dunkel",light:"☀️ Hell",board:"🧑‍🏫 Tafel",sunset:"🌅 Sonnenuntergang",contrast:"◐ Kontrast"},
    sortOpts:[["default","Standard"],["grade","Nach Klasse"],["subject","Nach Fach"],["alpha","A-Z"],["duration","Nach Dauer"]],
    subjects:{"Математика":"Mathematik","Русский язык":"Russisch","Окружающий мир":"Sachkunde","Английский язык":"Englisch","Литературное чтение":"Lesen","История":"Geschichte","Биология":"Biologie","География":"Erdkunde","Алгебра":"Algebra","Геометрия":"Geometrie","Физика":"Physik","Информатика":"Informatik","Химия":"Chemie","Литература":"Literatur","Обществознание":"Sozialkunde"},
    planGradeL:"🎓 Plan-Klasse:", autoPlan:"✨ Auto-Plan", clearPlan:"🗑️ Leeren",
    planHint:"Klasse wählen, Lektionen zu Tagen hinzufügen oder Auto-Plan drücken.",
    pickerTitle:"Lektion wählen", pickerPh:"Lektion suchen...", addLesson:"+ Lektion",
    autoDone:"Plan erstellt!", clearDone:"Plan geleert!", noPlan:"Keine Lektionen",
    planConfClear:"Gesamten Plan leeren?"
  },
  zh: {
    h1:"🎓 1–11年级学习视频", sub:"学校课程视频、笔记、测试和训练器",
    ph:"按主题或科目搜索 (按 /)...", find:"搜索", allG:"所有年级", allS:"所有科目",
    resetF:"重置筛选", points:"积分", streak:"连续", prog:"已完成",
    tabs:{lessons:"📺 课程",fav:"⭐ 收藏",plan:"🗓️ 计划",exam:"🎮 游戏与考试",ach:"🏅 成就"},
    planT:"🗓️ 每周计划", achT:"🏅 成就", histT:"🕘 观看历史",
    empty:"😕 未找到内容。", favEmpty:"😕 收藏为空。", histEmpty:"历史为空",
    noVid:"🎬 尚未添加视频。", watch:"▶ 观看视频", openDir:"直接打开 →", fallback:"无法加载？",
    watched:"✅ 已观看", markDone:"标记为已观看", favIn:"★ 已收藏", favAdd:"⭐ 加入收藏",
    tabV:"🎬 视频", tabN:"📝 笔记", tabQ:"🧪 测试", tabM:"📓 我的笔记", saveNote:"💾 保存笔记", saved:"已保存！", print:"🖨️ 打印", showSol:"显示解答",
    settings:"设置", langL:"🌐 语言", themeL:"🎨 主题", musicL:"🎵 背景音乐", volL:"🔊 音量", compactL:"📏 紧凑模式", progL:"💾 进度",
    expB:"下载 JSON", impB:"导入", resB:"重置", resetConf:"重置所有进度？",
    duelTab:"🎮 多人游戏 (2–5人)", examTab:"🧪 考试 (10题)", playersL:"👥 玩家数:", gradeGameL:"🎓 题目年级:", startG:"▶ 开始游戏", playAgain:"🔄 再玩一次",
    turn:"回合", qWord:"问题", examTitle:"🧪 考试：10题", score:"成绩", player:"玩家", gameOver:"🏆 游戏结束！", noGame:"选择玩家数和年级，然后点击开始。",
    themes:{dark:"🌙 暗色",light:"☀️ 亮色",board:"🧑‍🏫 黑板",sunset:"🌅 日落",contrast:"◐ 高对比"},
    sortOpts:[["default","默认"],["grade","按年级"],["subject","按科目"],["alpha","A-Z"],["duration","按时长"]],
    subjects:{"Математика":"数学","Русский язык":"俄语","Окружающий мир":"自然","Английский язык":"英语","Литературное чтение":"阅读","История":"历史","Биология":"生物","География":"地理","Алгебра":"代数","Геометрия":"几何","Физика":"物理","Информатика":"信息学","Химия":"化学","Литература":"文学","Обществознание":"社会"},
    planGradeL:"🎓 计划年级:", autoPlan:"✨ 自动计划", clearPlan:"🗑️ 清空",
    planHint:"选择年级，将课程添加到某一天，或点击自动计划。点击课程标记完成。",
    pickerTitle:"选择课程", pickerPh:"搜索课程...", addLesson:"+ 课程",
    autoDone:"计划已生成！", clearDone:"计划已清空！", noPlan:"没有课程",
    planConfClear:"清空整个计划？"
  }
};

function T() { return I18N[state.lang] || I18N.ru; }
function vTitle(v) { return (state.lang === "en" || state.lang === "zh") ? (v.titleEn || v.title) : v.title; }
function vDesc(v) { return (state.lang === "en" || state.lang === "zh") ? (v.descEn || v.desc) : v.desc; }
function vSubj(v) {
  const key = (state.lang === "en" || state.lang === "zh") ? (v.subjEn || v.subject) : v.subject;
  const map = T().subjects || {};
  return map[key] || key;
}
function gradeLabel(n) {
  if (state.lang === "en") return `Grade ${n}`;
  if (state.lang === "de") return `Klasse ${n}`;
  if (state.lang === "zh") return `${n}年级`;
  if (state.lang === "kk") return `${n} сынып`;
  if (state.lang === "tt") return `${n} сыйныф`;
  return `${n} класс`;
}

/* ===== ЗВУК ===== */
const MELODY = [[261.63,329.63,392,493.88],[220,261.63,329.63,392],[174.61,220,261.63,329.63],[196,246.94,293.66,392]];
let actx, mgain, mtimer, midx = 0;
let musicOn = localStorage.getItem("siteMusicOn") !== "0";
let musicVol = +(localStorage.getItem("siteMusicVolume") ?? 25);

function initAudio() {
  if (actx) return;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  actx = new AC();
  mgain = actx.createGain();
  mgain.gain.value = (musicVol / 100) * 0.25;
  mgain.connect(actx.destination);
}
function beep(f = 523, d = 0.1) {
  initAudio(); if (!actx) return;
  const o = actx.createOscillator(), g = actx.createGain();
  o.frequency.value = f; g.gain.value = 0.08;
  o.connect(g); g.connect(actx.destination);
  o.start(); o.stop(actx.currentTime + d);
}
function startMusic() {
  if (mtimer || !musicOn) return;
  initAudio(); if (!actx) return;
  if (actx.state === "suspended") actx.resume().catch(() => {});
  const step = () => {
    if (!musicOn) return;
    const ch = MELODY[Math.floor(midx / 4) % MELODY.length];
    const f = ch[midx % 4];
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = "sine"; o.frequency.value = f;
    const n = actx.currentTime;
    g.gain.setValueAtTime(0.0001, n);
    g.gain.exponentialRampToValueAtTime(0.2, n + 0.04);
    g.gain.exponentialRampToValueAtTime(0.0001, n + 0.45);
    o.connect(g); g.connect(mgain);
    o.start(n); o.stop(n + 0.5);
    midx++;
    mtimer = setTimeout(step, 430);
  };
  step();
}
function stopMusic() { clearTimeout(mtimer); mtimer = null; }

/* ===== ОЧКИ, ТОСТ, ДОСТИЖЕНИЯ ===== */
function toast(msg) {
  const el = $("toast"); if (!el) return;
  el.textContent = msg; el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 2200);
}
function addPoints(n, msg) {
  state.points += n; save("points", state.points); updateStats(); beep(660);
  if (msg) toast(`+${n} — ${msg}`);
}
function unlock(id) {
  if (!state.achievements.includes(id)) {
    state.achievements.push(id); save("ach", state.achievements);
    addPoints(25, "🏅");
  }
}
function checkStreak() {
  const today = new Date().toISOString().slice(0, 10);
  if (state.streak.last === today) return;
  const y = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  state.streak.n = state.streak.last === y ? state.streak.n + 1 : 1;
  state.streak.last = today;
  save("streak", state.streak);
}
function updateStats() {
  $("ptsVal").textContent = state.points;
  $("streakVal").textContent = state.streak.n;
  $("progVal").textContent = `${state.watched.length}/${videosData.length}`;
  $("progressBar").style.width = (state.watched.length / videosData.length * 100) + "%";
  $("pomoBtn").textContent = `⏱️ ${pomoMin}:${String(pomoSec).padStart(2, "0")}`;
}

/* ===== META ===== */
function getMeta(v) {
  const dur = 6 + ((v.id * 7) % 13);
  let diff;
  if (state.lang === "en") diff = v.grade <= 4 ? "Basic" : v.grade <= 8 ? "Medium" : "Advanced";
  else if (state.lang === "de") diff = v.grade <= 4 ? "Basis" : v.grade <= 8 ? "Mittel" : "Fortgeschritten";
  else if (state.lang === "zh") diff = v.grade <= 4 ? "基础" : v.grade <= 8 ? "中等" : "高级";
  else diff = v.grade <= 4 ? "Базовый" : v.grade <= 8 ? "Средний" : "Продвинутый";

  let notes, formula, quote, exQ, exA, q1, q2, q3, quizOpts;
  if (state.lang === "en") {
    notes = `Lesson "${vTitle(v)}" (${gradeLabel(v.grade)}, ${vSubj(v)}). Study examples and take quiz.`;
    formula = "Key rule: read task and apply algorithm.";
    quote = "Repetition is the mother of learning.";
    exQ = `Task on "${vTitle(v)}"`; exA = "Apply the formula and check.";
    q1 = `«${vTitle(v)}»: which subject?`; q2 = `«${vTitle(v)}»: which grade?`; q3 = "What to do after the lesson?";
    quizOpts = ["Take the quiz", "—", "—", "—"];
  } else if (state.lang === "zh") {
    notes = `课程《${vTitle(v)}》（${gradeLabel(v.grade)}，${vSubj(v)}）。请学习示例并完成测试。`;
    formula = "核心规则：认真读题并应用算法。";
    quote = "温故而知新。";
    exQ = `《${vTitle(v)}》练习`; exA = "套用公式并检查结果。";
    q1 = `《${vTitle(v)}》属于哪个科目？`; q2 = `《${vTitle(v)}》是几年级课程？`; q3 = "看课后应该做什么？";
    quizOpts = ["完成测试", "—", "—", "—"];
  } else {
    notes = `Урок «${vTitle(v)}» (${gradeLabel(v.grade)}, ${vSubj(v)}). Разберите примеры и пройдите тест.`;
    formula = "Ключевое правило: читайте условие и применяйте алгоритм.";
    quote = "Повторение — мать учения.";
    exQ = `Задание по теме «${vTitle(v)}»`; exA = "Примените формулу и проверьте результат.";
    q1 = `«${vTitle(v)}»: какой предмет?`; q2 = `«${vTitle(v)}»: какой класс?`; q3 = "Что сделать после урока?";
    quizOpts = ["Пройти тест", "—", "—", "—"];
  }

  const quiz = [
    { q: q1, opts: [vSubj(v), state.lang === "zh" ? "天文学" : "Astronomy", state.lang === "zh" ? "烹饪" : "Cooking", state.lang === "zh" ? "体育" : "Sport"], ans: 0 },
    { q: q2, opts: [gradeLabel(v.grade), gradeLabel((v.grade % 11) + 1), "1", "11"], ans: 0 },
    { q: q3, opts: quizOpts, ans: 0 }
  ];
  return { dur, diff, notes, formula, quote, examples: [{ q: exQ, a: exA }], quiz };
}

/* ===== ФИЛЬТРЫ И РЕНДЕР ===== */
const SUBJ_PRIO = {"Математика":1,"Алгебра":1,"Геометрия":1,"Mathematics":1,"Algebra":1,"Geometry":1,"Русский язык":2,"Russian Language":2};
const sPrio = v => SUBJ_PRIO[v.subject] || SUBJ_PRIO[v.subjEn] || 99;

function getFiltered() {
  const q = state.query.trim().toLowerCase();
  let list = videosData.filter(v => {
    const gm = state.grade === "all" || v.grade === +state.grade;
    const sm = state.subject === "all" || vSubj(v) === state.subject || v.subject === state.subject;
    const fields = [v.title, v.titleEn, v.desc, v.descEn, v.subject, v.subjEn, vSubj(v)].filter(Boolean).map(s => s.toLowerCase());
    const qm = !q || fields.some(f => f.includes(q));
    return gm && sm && qm;
  });
  if (state.sort === "alpha") list.sort((a, b) => vTitle(a).localeCompare(vTitle(b)));
  else if (state.sort === "subject") list.sort((a, b) => vSubj(a).localeCompare(vSubj(b)) || a.grade - b.grade);
  else if (state.sort === "grade") list.sort((a, b) => a.grade - b.grade || sPrio(a) - sPrio(b));
  else list.sort((a, b) => a.grade - b.grade || sPrio(a) - sPrio(b) || a.id - b.id);
  return list;
}

function cardHTML(v) {
  const m = getMeta(v), done = state.watched.includes(v.id);
  const minWord = state.lang === "zh" ? "分钟" : state.lang === "en" ? "min" : "мин";
  return `<div class="video-thumb"><div class="play-icon">▶</div>${done ? '<span class="badge-done">✓</span>' : ''}<span class="badge-dur">${m.dur} ${minWord}</span></div>
  <div class="video-info"><span class="grade-tag">${gradeLabel(v.grade)} · ${esc(vSubj(v))}</span><h3>${esc(vTitle(v))}</h3><p>${esc(vDesc(v))}</p></div>`;
}

function renderGrid() {
  const list = getFiltered(), g = $("videoGrid");
  if (!g) return;
  g.classList.toggle("list-view", state.listMode);
  if (!list.length) { g.innerHTML = `<div class="empty">${T().empty}</div>`; return; }
  g.innerHTML = "";
  const frag = document.createDocumentFragment();
  list.forEach(v => {
    const c = document.createElement("button");
    c.type = "button"; c.className = "video-card";
    c.innerHTML = cardHTML(v);
    c.onclick = () => openLesson(v);
    frag.appendChild(c);
  });
  g.appendChild(frag);

  const st = $("searchStatus");
  if (!st) return;
  const act = state.query.trim() || state.grade !== "all" || state.subject !== "all";
  st.classList.toggle("visible", !!act);
  if (act) {
    const parts = [];
    if (state.query.trim()) parts.push(`«${state.query.trim()}»`);
    if (state.grade !== "all") parts.push(gradeLabel(+state.grade));
    if (state.subject !== "all") parts.push(state.subject);
    $("searchStatusText").textContent = parts.join(", ");
  }
}

function renderControls() {
  const d = T();
  document.documentElement.lang = state.lang;
  if ($("mainTitle")) $("mainTitle").textContent = d.h1;
  if ($("subtitle")) $("subtitle").textContent = d.sub;
  if ($("searchInput")) $("searchInput").placeholder = d.ph;
  if ($("searchBtn") && $("searchBtn").querySelector("span")) $("searchBtn").querySelector("span").textContent = d.find;
  if ($("resetSearch")) $("resetSearch").textContent = `↺ ${d.resetF}`;
  if ($("resetFiltersBtn")) $("resetFiltersBtn").innerHTML = `<span class="rf-icon">↺</span> ${d.resetF}`;
  if ($("ptsLabel")) $("ptsLabel").textContent = d.points;
  if ($("streakLabel")) $("streakLabel").textContent = d.streak;
  if ($("progLabel")) $("progLabel").textContent = d.prog;
  if ($("footerText")) $("footerText").textContent = d.h1.replace("🎓 ", "") + " © 2025";

  document.querySelectorAll(".mtab").forEach(b => { b.textContent = d.tabs[b.dataset.view] || b.textContent; });

  if ($("planTitle")) $("planTitle").textContent = d.planT;
  if ($("achTitle")) $("achTitle").textContent = d.achT;
  if ($("histTitle")) $("histTitle").textContent = d.histT;
  if ($("tabDuel")) $("tabDuel").textContent = d.duelTab;
  if ($("tabExam")) $("tabExam").textContent = d.examTab;
  if ($("playersLabel")) $("playersLabel").textContent = d.playersL;
  if ($("gradeGameLabel")) $("gradeGameLabel").textContent = d.gradeGameL;
  if ($("startDuelBtn")) $("startDuelBtn").textContent = d.startG;

  const gC = $("gradesContainer");
  if (gC) {
    gC.innerHTML = `<button class="grade-btn ${state.grade === 'all' ? 'active' : ''}" data-grade="all">${d.allG}</button>`;
    for (let g = 1; g <= 11; g++) {
      gC.innerHTML += `<button class="grade-btn ${state.grade === String(g) ? 'active' : ''}" data-grade="${g}">${gradeLabel(g)}</button>`;
    }
  }

  const gs = $("gameGradeSelect");
  if (gs) {
    gs.innerHTML = `<option value="all">${d.allG}</option>` + Array.from({ length: 11 }, (_, i) => `<option value="${i + 1}">${gradeLabel(i + 1)}</option>`).join("");
    gs.value = state.gameGrade;
  }

  const subjs = [...new Set(videosData.map(v => vSubj(v)))];
  const sC = $("subjectsContainer");
  if (sC) {
    sC.innerHTML = `<button class="subj-btn ${state.subject === 'all' ? 'active' : ''}" data-subj="all">${d.allS}</button>`;
    subjs.forEach(s => { sC.innerHTML += `<button class="subj-btn ${state.subject === s ? 'active' : ''}" data-subj="${esc(s)}">${esc(s)}</button>`; });
  }

  const sortSel = $("sortSelect");
  if (sortSel) {
    sortSel.innerHTML = d.sortOpts.map(([v, l]) => `<option value="${v}">${l}</option>`).join("");
    sortSel.value = state.sort;
  }
  const vt = $("viewToggleBtn");
  if (vt) vt.textContent = state.listMode ? "▦" : "☰";

  document.body.classList.toggle("compact", state.compact);
  if ($("videoGrid")) $("videoGrid").classList.toggle("list-view", state.listMode);
  syncSettingsUI();
}

/* ===== МОДАЛКА УРОКА ===== */
let curVideo = null, curTab = "video";
function openLesson(v) {
  curVideo = v; curTab = "video";
  state.history = [v.id, ...state.history.filter(id => id !== v.id)].slice(0, 10);
  save("history", state.history);
  $("videoModal").classList.add("open");
  document.body.style.overflow = "hidden";
  document.querySelectorAll(".lTab").forEach(b => b.classList.toggle("active", b.dataset.ltab === "video"));
  renderLessonModal();
}
function renderLessonModal() {
  const v = curVideo; if (!v) return;
  const d = T();
  $("modalTitle").textContent = `${vTitle(v)} (${gradeLabel(v.grade)}, ${vSubj(v)})`;
  const b = $("modalBody"), m = getMeta(v);

  document.querySelectorAll(".lTab").forEach(btn => {
    const lt = btn.dataset.ltab;
    const names = { video: d.tabV, notes: d.tabN, quiz: d.tabQ, mynotes: d.tabM };
    btn.textContent = names[lt];
  });

  if (curTab === "video") {
    b.innerHTML = v.videoUrl
      ? `<iframe src="${esc(v.videoUrl)}" allowfullscreen allow="autoplay; encrypted-media; fullscreen; picture-in-picture"></iframe>
         <div class="video-fallback"><span>${d.fallback}</span><a href="${esc(v.videoUrl)}" target="_blank" rel="noopener">${d.openDir}</a></div>`
      : `<div class="external-box"><p>${d.noVid}</p></div>`;
    const done = state.watched.includes(v.id), fav = state.fav.includes(v.id);
    const minWord = state.lang === "zh" ? "分钟" : state.lang === "en" ? "min" : "мин";
    b.insertAdjacentHTML("beforeend", `
      <div class="meta-row"><span class="chip">⏱️ ${m.dur} ${minWord}</span><span class="chip">📊 ${m.diff}</span></div>
      <div class="action-row">
        <button class="btn" id="markDoneBtn">${done ? d.watched : d.markDone}</button>
        <button class="btn sec" id="favBtn">${fav ? d.favIn : d.favAdd}</button>
      </div>`);
    $("markDoneBtn").onclick = () => {
      if (!state.watched.includes(v.id)) {
        state.watched.push(v.id); save("watched", state.watched);
        addPoints(10, d.watched); unlock("first");
      }
      updateStats(); renderGrid(); renderLessonModal();
    };
    $("favBtn").onclick = () => {
      state.fav = state.fav.includes(v.id) ? state.fav.filter(x => x !== v.id) : [...state.fav, v.id];
      save("fav", state.fav); unlock("fav"); renderLessonModal();
    };
  } else if (curTab === "notes") {
    b.innerHTML = `<div class="notes-box"><p>${esc(m.notes)}</p><div class="formula-box">${esc(m.formula)}</div><div class="quote-box">«${esc(m.quote)}»</div>
      ${m.examples.map((ex, i) => `<div class="example-item" id="ex${i}"><b>${esc(ex.q)}</b>
        <button class="btn sec" style="margin-left:.5rem" onclick="document.getElementById('ex${i}').classList.toggle('open')">${d.showSol}</button>
        <div class="example-ans">${esc(ex.a)}</div></div>`).join("")}
      <div class="action-row"><button class="btn sec" id="printBtn">${d.print}</button></div></div>`;
    $("printBtn").onclick = () => window.print();
  } else if (curTab === "quiz") {
    b.innerHTML = m.quiz.map((q, qi) => `<div class="quiz-q" data-qi="${qi}"><p><b>${qi + 1}. ${esc(q.q)}</b></p>${q.opts.map((o, oi) => `<button class="quiz-opt" data-oi="${oi}">${esc(o)}</button>`).join("")}</div>`).join("");
    b.querySelectorAll(".quiz-q").forEach(el => {
      const qi = +el.dataset.qi;
      el.querySelectorAll(".quiz-opt").forEach(btn => btn.onclick = () => {
        if (el.dataset.a) return; el.dataset.a = "1";
        const ok = +btn.dataset.oi === m.quiz[qi].ans;
        btn.classList.add(ok ? "correct" : "wrong");
        if (ok) addPoints(5);
        if ([...b.querySelectorAll(".quiz-q")].every(x => x.dataset.a)) unlock("quiz");
      });
    });
  } else if (curTab === "mynotes") {
    b.innerHTML = `<textarea class="note-area" id="myNoteArea">${esc(state.notes[v.id] || "")}</textarea><div class="action-row"><button class="btn" id="saveNoteBtn">${d.saveNote}</button></div>`;
    $("saveNoteBtn").onclick = () => {
      state.notes[v.id] = $("myNoteArea").value;
      save("notes", state.notes);
      toast(d.saved);
    };
  }
}

/* ===== ИГРЫ ===== */
let gameState = null;
function getGameQuestions() {
  const gFilter = state.gameGrade;
  let pool = QUESTION_BANK.filter(q => gFilter === "all" || q.g === +gFilter);
  const lessons = videosData.filter(v => gFilter === "all" || v.grade === +gFilter);
  lessons.forEach(v => {
    pool.push({ g: v.grade, subj: v.subject, q: `${vTitle(v)} — ${vSubj(v)}?`, opts: [vSubj(v), "PE", "Music", "Art"], a: 0 });
  });
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, Math.min(Math.max(10, state.gamePlayers * 4), pool.length));
}
function startMultiplayerGame() {
  const qs = getGameQuestions(), d = T();
  gameState = {
    players: Array.from({ length: state.gamePlayers }, (_, i) => ({ name: `${d.player} ${i + 1}`, score: 0 })),
    questions: qs, qIndex: 0, turn: 0, locked: false
  };
  renderGame();
}
function renderGame() {
  const arena = $("duelArena"); if (!arena) return;
  const d = T();
  if (!gameState) {
    arena.innerHTML = `<p style="text-align:center;color:var(--muted);padding:.6rem">${d.noGame}</p>`;
    return;
  }
  const gs = gameState;
  if (gs.qIndex >= gs.questions.length) {
    const sorted = [...gs.players].map((p, i) => ({ ...p, i })).sort((a, b) => b.score - a.score);
    addPoints(5, d.gameOver); unlock("exam");
    arena.innerHTML = `<div class="game-podium">
      <h2>${d.gameOver}</h2>
      <div class="podium-list">${sorted.map((p, rank) => `<div class="podium-row ${rank === 0 ? "first" : ""}">
        <span>${rank === 0 ? "🥇" : rank === 1 ? "🥈" : rank === 2 ? "🥉" : "#" + (rank + 1)} ${esc(p.name)}</span>
        <span>${p.score}</span></div>`).join("")}</div>
      <button class="btn start-game-btn" id="duelAgainBtn">${d.playAgain}</button>
    </div>`;
    $("duelAgainBtn").onclick = startMultiplayerGame;
    return;
  }
  const q = gs.questions[gs.qIndex], curP = gs.players[gs.turn], total = gs.questions.length;
  arena.innerHTML = `
    <div class="scoreboard">${gs.players.map((p, i) => `<div class="player-card ${i === gs.turn ? "active" : ""}">
      ${i === gs.turn ? `<span class="p-turn">${d.turn}</span>` : ""}
      <div class="p-name">${esc(p.name)}</div><div class="p-score">${p.score}</div></div>`).join("")}</div>
    <div class="game-progress"><div class="game-progress-bar" style="width:${(gs.qIndex / total) * 100}%"></div></div>
    <div class="game-turn-info"><span>${d.qWord} ${gs.qIndex + 1} / ${total}</span><span>${esc(curP.name)}</span></div>
    <div class="game-question">${esc(q.q)}</div>
    <div class="game-options">${q.opts.map((o, oi) => `<button class="game-opt" data-oi="${oi}"><span class="opt-letter">${"ABCD"[oi]}</span><span>${esc(o)}</span></button>`).join("")}</div>`;
  arena.querySelectorAll(".game-opt").forEach(btn => {
    btn.onclick = () => {
      if (gs.locked) return; gs.locked = true;
      const ok = +btn.dataset.oi === q.a;
      btn.classList.add(ok ? "correct" : "wrong");
      if (!ok) arena.querySelector(`.game-opt[data-oi="${q.a}"]`)?.classList.add("correct");
      if (ok) { curP.score += 10; beep(880, 0.12); } else beep(220, 0.18);
      arena.querySelectorAll(".game-opt").forEach(b => b.disabled = true);
      setTimeout(() => { gs.locked = false; gs.qIndex++; gs.turn = (gs.turn + 1) % gs.players.length; renderGame(); }, 900);
    };
  });
}
function buildExam() {
  const box = $("examBox"); if (!box) return;
  const d = T();
  const pool = [...QUESTION_BANK];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const qs = pool.slice(0, 10);
  let answered = 0, right = 0;
  box.innerHTML = `<div class="game-question" style="margin-bottom:1rem">${d.examTitle}</div>` +
    qs.map((q, i) => `<div class="quiz-q" data-i="${i}"><p><b>${i + 1}. ${esc(q.q)}</b></p>${q.opts.map((o, oi) => `<button class="quiz-opt" data-oi="${oi}">${esc(o)}</button>`).join("")}</div>`).join("") +
    `<div id="examRes" style="font-weight:800;margin-top:.8rem;font-size:1.05rem"></div>`;
  box.querySelectorAll(".quiz-q").forEach(el => {
    const i = +el.dataset.i;
    el.querySelectorAll(".quiz-opt").forEach(btn => btn.onclick = () => {
      if (el.dataset.a) return; el.dataset.a = "1";
      const ok = +btn.dataset.oi === qs[i].a;
      btn.classList.add(ok ? "correct" : "wrong");
      if (ok) right++;
      if (++answered === qs.length) {
        $("examRes").textContent = `${d.score}: ${right}/10 (+${right * 10})`;
        addPoints(right * 10, d.score); unlock("exam");
      }
    });
  });
}

/* ===== POMODORO ===== */
let pomoMin = 25, pomoSec = 0, pomoTimer = null, pomoRun = false, pomoMode = "work";
function togglePomo() {
  if (pomoRun) { clearInterval(pomoTimer); pomoRun = false; return; }
  pomoRun = true;
  pomoTimer = setInterval(() => {
    if (pomoSec === 0) {
      if (pomoMin === 0) {
        clearInterval(pomoTimer); pomoRun = false; beep(880, 0.4); toast("⏱️");
        if (pomoMode === "work") { addPoints(15, "Pomodoro"); unlock("pomo"); pomoMode = "rest"; pomoMin = 5; }
        else { pomoMode = "work"; pomoMin = 25; }
        updateStats(); return;
      }
      pomoMin--; pomoSec = 59;
    } else pomoSec--;
    updateStats();
  }, 1000);
}

/* ===== ВКЛАДКИ, ИЗБРАННОЕ, ПЛАН, ДОСТИЖЕНИЯ ===== */
function switchView(v) {
  state.view = v;
  document.querySelectorAll(".mtab").forEach(b => b.classList.toggle("active", b.dataset.view === v));
  document.querySelectorAll(".view").forEach(s => s.classList.toggle("active", s.id === "view-" + v));
  if (v === "fav") renderFav();
  if (v === "plan") renderPlan();
  if (v === "ach") renderAch();
  if (v === "exam") { renderGame(); buildExam(); }
}
function renderFav() {
  const g = $("favGrid"); if (!g) return;
  const d = T();
  const list = videosData.filter(v => state.fav.includes(v.id));
  if (!list.length) { g.innerHTML = `<div class="empty">${d.favEmpty}</div>`; return; }
  g.innerHTML = ""; g.classList.toggle("list-view", state.listMode);
  list.forEach(v => { const c = document.createElement("button"); c.className = "video-card"; c.innerHTML = cardHTML(v); c.onclick = () => openLesson(v); g.appendChild(c); });
}

const PLAN_DAYS = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];
function planDayLabel(key) {
  const idx = PLAN_DAYS.indexOf(key);
  if (state.lang === "en") return ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][idx] || key;
  if (state.lang === "de") return ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"][idx] || key;
  if (state.lang === "zh") return ["周一", "周二", "周三", "周四", "周五", "周六", "周日"][idx] || key;
  if (state.lang === "tt") return ["Дш", "Си", "Чш", "Пн", "Җм", "Шм", "Як"][idx] || key;
  if (state.lang === "kk") return ["Дс", "Сс", "Ср", "Бс", "Жм", "Сн", "Жс"][idx] || key;
  return key;
}

function renderPlan() {
  const g = $("planGrid"); if (!g) return;
  const d = T();
  if ($("planTitle")) $("planTitle").textContent = d.planT;
  if ($("planGradeLabel")) $("planGradeLabel").textContent = d.planGradeL;
  if ($("autoPlanBtn")) $("autoPlanBtn").textContent = d.autoPlan;
  if ($("clearPlanBtn")) $("clearPlanBtn").textContent = d.clearPlan;
  if ($("planHint")) $("planHint").textContent = d.planHint;

  const gradeSel = $("planGradeSelect");
  if (gradeSel) {
    gradeSel.innerHTML = `<option value="all">${d.allG}</option>` + Array.from({ length: 11 }, (_, i) => `<option value="${i + 1}">${gradeLabel(i + 1)}</option>`).join("");
    gradeSel.value = state.planGrade;
    gradeSel.onchange = e => {
      state.planGrade = e.target.value;
      localStorage.setItem("edu_planGrade", state.planGrade);
      renderPlan();
    };
  }

  g.innerHTML = "";
  PLAN_DAYS.forEach(k => {
    const div = document.createElement("div");
    div.className = "plan-day";
    const arr = (state.plan[k] || []).filter(id => {
      const v = videosData.find(x => x.id === id);
      if (!v) return false;
      return state.planGrade === "all" || v.grade === +state.planGrade;
    });
    div.innerHTML = `<h4>${planDayLabel(k)}</h4>` + (arr.length ? arr.map(id => {
      const v = videosData.find(x => x.id === id);
      const done = (state.plan[k + "_done"] || []).includes(id);
      const gTag = state.lang === "zh" ? `${v.grade}年` : `${v.grade}кл`;
      return `<div class="plan-chip ${done ? "done" : ""}" data-d="${k}" data-id="${id}">
        <span class="chip-info"><span class="chip-grade">${gTag}</span> ${esc(vTitle(v))}</span>
        <span class="chip-x" data-remove="${id}" data-d="${k}" title="Удалить">✕</span>
      </div>`;
    }).join("") : `<div style="font-size:.75rem;color:var(--muted);padding:.2rem 0">${d.noPlan}</div>`) +
    `<button class="btn sec plan-add-btn" data-add="${k}">${d.addLesson}</button>`;
    g.appendChild(div);
  });
}

function openPlanPicker(day) {
  const modal = $("planPickerModal"); if (!modal) return;
  modal.classList.add("open");
  document.body.style.overflow = "hidden";
  if ($("planPickerTitle")) $("planPickerTitle").textContent = T().pickerTitle;
  if ($("pickerSearch")) $("pickerSearch").placeholder = T().pickerPh;
  if ($("pickerSearch")) $("pickerSearch").value = "";
  const gSel = $("pickerGradeSelect");
  if (gSel) {
    gSel.innerHTML = `<option value="all">${T().allG}</option>` + Array.from({ length: 11 }, (_, i) => `<option value="${i + 1}">${gradeLabel(i + 1)}</option>`).join("");
    gSel.value = state.planGrade;
  }

  function renderPicker() {
    const gVal = gSel ? gSel.value : "all";
    const q = ($("pickerSearch") ? $("pickerSearch").value : "").trim().toLowerCase();
    const list = $("planPickerList"); if (!list) return;
    const existing = state.plan[day] || [];
    const items = videosData.filter(v => {
      if (gVal !== "all" && v.grade !== +gVal) return false;
      if (!q) return true;
      return [v.title, v.titleEn, v.subject, v.subjEn].filter(Boolean).some(s => s.toLowerCase().includes(q));
    }).sort((a, b) => a.grade - b.grade || sPrio(a) - sPrio(b) || a.id - b.id);

    if (!items.length) { list.innerHTML = `<div class="empty">${T().empty}</div>`; return; }
    list.innerHTML = items.map(v => {
      const added = existing.includes(v.id);
      return `<button type="button" class="picker-item ${added ? "added" : ""}" data-pid="${v.id}" ${added ? "disabled" : ""}>
        <span>${esc(vTitle(v))} <small style="color:var(--muted)">(${esc(vSubj(v))})</small></span>
        <span class="pi-grade">${added ? "✓" : gradeLabel(v.grade)}</span>
      </button>`;
    }).join("");

    list.onclick = e => {
      const btn = e.target.closest(".picker-item");
      if (!btn || btn.disabled) return;
      const id = +btn.dataset.pid;
      if (!state.plan[day]) state.plan[day] = [];
      if (!state.plan[day].includes(id)) {
        state.plan[day].push(id);
        save("plan", state.plan);
        renderPicker(); renderPlan(); beep(660);
      }
    };
  }

  if (gSel) gSel.onchange = renderPicker;
  if ($("pickerSearch")) $("pickerSearch").oninput = renderPicker;
  renderPicker();
}

function autoGeneratePlan() {
  const pool = videosData.filter(v => state.planGrade === "all" || v.grade === +state.planGrade);
  if (!pool.length) return;
  const picked = [];
  if (state.planGrade === "all") {
    const byGrade = {};
    pool.forEach(v => { (byGrade[v.grade] = byGrade[v.grade] || []).push(v); });
    for (let g = 1; g <= 11; g++) {
      (byGrade[g] || []).sort((a, b) =>
        (state.watched.includes(a.id) ? 1 : 0) - (state.watched.includes(b.id) ? 1 : 0) ||
        sPrio(a) - sPrio(b) || a.id - b.id
      );
    }
    for (let round = 0; round < 2; round++) {
      for (let g = 1; g <= 11; g++) {
        if (byGrade[g] && byGrade[g][round]) picked.push(byGrade[g][round]);
      }
    }
  } else {
    const sorted = [...pool].sort((a, b) =>
      (state.watched.includes(a.id) ? 1 : 0) - (state.watched.includes(b.id) ? 1 : 0) ||
      sPrio(a) - sPrio(b) || a.id - b.id
    );
    picked.push(...sorted.slice(0, Math.min(sorted.length, 14)));
  }
  state.plan = {};
  picked.forEach((v, idx) => {
    const day = PLAN_DAYS[idx % 7];
    if (!state.plan[day]) state.plan[day] = [];
    state.plan[day].push(v.id);
  });
  save("plan", state.plan);
  renderPlan();
  toast(T().autoDone);
}

function clearPlan() {
  if (!confirm(T().planConfClear || "Очистить план?")) return;
  state.plan = {};
  save("plan", state.plan);
  renderPlan();
  toast(T().clearDone);
}

function renderAch() {
  const g = $("achGrid"); if (!g) return;
  const d = T();
  let list;
  if (state.lang === "en") {
    list = { first:["First Step","Watch 1 lesson","🎯"], five:["High Five","Watch 5 lessons","✋"], fav:["Collector","Add to favorites","⭐"], quiz:["Expert","Pass quiz","🧪"], exam:["Examiner","Finish exam/game","📜"], pomo:["Hard Worker","Complete Pomodoro","🍅"] };
  } else if (state.lang === "zh") {
    list = { first:["第一步","观看1个课程","🎯"], five:["高五","观看5个课程","✋"], fav:["收藏家","添加到收藏","⭐"], quiz:["专家","通过测试","🧪"], exam:["考官","完成考试或游戏","📜"], pomo:["勤奋者","完成番茄钟","🍅"] };
  } else if (state.lang === "de") {
    list = { first:["Erster Schritt","1 Lektion ansehen","🎯"], five:["High Five","5 Lektionen ansehen","✋"], fav:["Sammler","Zu Favoriten hinzufügen","⭐"], quiz:["Experte","Quiz bestehen","🧪"], exam:["Prüfer","Prüfung/Spiel beenden","📜"], pomo:["Fleißig","Pomodoro abschließen","🍅"] };
  } else {
    list = { first:["Первый шаг","Просмотреть 1 урок","🎯"], five:["Пятёрка","Просмотреть 5 уроков","✋"], fav:["Коллекционер","Добавить в избранное","⭐"], quiz:["Знаток","Пройти тест","🧪"], exam:["Экзаменатор","Сдать экзамен/игру","📜"], pomo:["Трудяга","Завершить Pomodoro","🍅"] };
  }
  g.innerHTML = Object.entries(list).map(([id, [n, desc, ic]]) => `<div class="ach-card ${state.achievements.includes(id) ? "unlocked" : ""}"><div style="font-size:1.6rem">${ic}</div><b>${n}</b><div style="font-size:.78rem;color:var(--muted)">${desc}</div></div>`).join("");
  const h = $("histList"); if (!h) return;
  h.innerHTML = "";
  if (!state.history.length) { h.innerHTML = `<div class="empty">${d.histEmpty}</div>`; return; }
  state.history.forEach(id => {
    const v = videosData.find(x => x.id === id); if (!v) return;
    h.innerHTML += `<div class="hist-item" data-id="${id}"><span>${esc(vTitle(v))} (${gradeLabel(v.grade)})</span><span>▶</span></div>`;
  });
  h.onclick = e => { const el = e.target.closest(".hist-item"); if (el) { const v = videosData.find(x => x.id === +el.dataset.id); if (v) openLesson(v); } };
}

/* ===== ТЕМЫ И ЯЗЫКИ ===== */
function applyTheme(th) {
  if (!THEMES.includes(th)) th = "dark";
  state.theme = th;
  document.documentElement.setAttribute("data-theme", th);
  localStorage.setItem("siteTheme", th);
  syncSettingsUI();
}

function syncSettingsUI() {
  const d = T();
  if ($("settingsTitle")) $("settingsTitle").textContent = d.settings;
  if ($("langLabel")) $("langLabel").textContent = d.langL;
  if ($("themeLabel")) $("themeLabel").textContent = d.themeL;
  if ($("musicLabel")) $("musicLabel").textContent = d.musicL;
  if ($("volLabel")) $("volLabel").textContent = d.volL;
  if ($("compactLabel")) $("compactLabel").textContent = d.compactL;
  if ($("progSaveLabel")) $("progSaveLabel").textContent = d.progL;
  if ($("exportBtn")) $("exportBtn").textContent = d.expB;
  if ($("importLabel")) $("importLabel").textContent = d.impB;
  if ($("resetProgBtn")) $("resetProgBtn").textContent = d.resB;

  // Подпись переключателя приветствия
  if ($("splashLabel")) {
    const splashLabels = {
      ru: "👋 Приветствие при входе",
      en: "👋 Splash greeting on load",
      tt: "👋 Керүдә сәламләү",
      kk: "👋 Кіруде сәлемдесу",
      de: "👋 Begrüßung beim Start",
      zh: "👋 启动问候"
    };
    $("splashLabel").textContent = splashLabels[state.lang] || splashLabels.ru;
  }

  document.querySelectorAll("#settingsLangGroup .opt-btn").forEach(b => b.classList.toggle("active", b.dataset.lang === state.lang));
  document.querySelectorAll("#settingsThemeGroup .opt-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.theme === state.theme);
    b.textContent = (d.themes && d.themes[b.dataset.theme]) || b.dataset.theme;
  });

  if ($("musicToggle")) $("musicToggle").checked = musicOn;
  if ($("musicVolume")) $("musicVolume").value = musicVol;
  if ($("musicVolumeVal")) $("musicVolumeVal").textContent = musicVol + "%";
  if ($("compactToggle")) $("compactToggle").checked = state.compact;
  if ($("splashToggle")) $("splashToggle").checked = localStorage.getItem("siteSplashOn") !== "0";
}

function applyLanguage(lang) {
  if (!LANG_LIST.includes(lang)) lang = "ru";
  state.lang = lang;
  localStorage.setItem("siteLang", lang);
  renderControls(); renderGrid();
  if (state.view === "fav") renderFav();
  if (state.view === "plan") renderPlan();
  if (state.view === "ach") renderAch();
  if (state.view === "exam") { renderGame(); buildExam(); }
  if ($("videoModal") && $("videoModal").classList.contains("open")) renderLessonModal();
  syncSettingsUI();
}

function resetAllFilters() {
  state.query = ""; state.grade = "all"; state.subject = "all"; state.sort = "default";
  if ($("searchInput")) $("searchInput").value = "";
  renderControls(); renderGrid();
}

/* ===== ЗАСТАВКА «ПРИВЕТ!» НА ЯЗЫКЕ СИСТЕМЫ ===== */
function initSplashScreen() {
  const splash = document.getElementById("splashScreen");
  const splashText = document.getElementById("splashText");
  if (!splash || !splashText) return;

  // Если пользователь отключил приветствие в настройках — убираем заставку
  if (localStorage.getItem("siteSplashOn") === "0") {
    if (splash.parentNode) splash.parentNode.removeChild(splash);
    return;
  }

  const greetings = {
    ru: "Привет", en: "Hello", de: "Hallo", tt: "Сәлам", kk: "Сәлем", zh: "你好",
    uk: "Привіт", be: "Прывітанне", fr: "Bonjour", es: "Hola", it: "Ciao",
    pt: "Olá", pl: "Cześć", nl: "Hallo", sv: "Hej", fi: "Hei", no: "Hei",
    da: "Hej", cs: "Ahoj", el: "Γεια σου", he: "שלום", ar: "مرحبا",
    hi: "नमस्ते", ja: "こんにちは", ko: "안녕하세요", vi: "Xin chào", id: "Halo", th: "สวัสดี"
  };

  const raw = (navigator.languages && navigator.languages[0]) || navigator.language || "en";
  const sysLang = raw.split("-")[0].toLowerCase();
  const siteLang = (localStorage.getItem("siteLang") || "ru").toLowerCase();
  const word = greetings[sysLang] || greetings[siteLang] || "Hello";

  const letters = Array.from(word);
  splashText.innerHTML = "";

  letters.forEach((ch, i) => {
    const span = document.createElement("span");
    span.className = "splash-letter";
    span.textContent = ch;
    span.style.setProperty("--delay", `${i * 70}ms`);
    splashText.appendChild(span);
  });

  const excl = document.createElement("span");
  excl.className = "splash-excl";
  excl.textContent = "!";
  excl.style.setProperty("--delay", `${letters.length * 70 + 80}ms`);
  splashText.appendChild(excl);

  // Декоративные кольца в цветах темы
  if (!splash.querySelector(".splash-ring")) {
    const r1 = document.createElement("span");
    r1.className = "splash-ring";
    const r2 = document.createElement("span");
    r2.className = "splash-ring ring-2";
    splash.insertBefore(r2, splashText);
    splash.insertBefore(r1, splashText);
  }

  splash.hidden = false;

  let closed = false;
  function hideSplash() {
    if (closed) return;
    closed = true;
    splash.classList.add("hidden");
    setTimeout(() => { if (splash.parentNode) splash.parentNode.removeChild(splash); }, 700);
  }

  const timer = setTimeout(hideSplash, 2500);
  splash.addEventListener("click", () => { clearTimeout(timer); hideSplash(); });
  document.addEventListener("keydown", () => { clearTimeout(timer); hideSplash(); }, { once: true });
}

/* ===== ИНИЦИАЛИЗАЦИЯ ===== */
document.addEventListener("DOMContentLoaded", () => {
  initSplashScreen();
  applyTheme(state.theme);
  checkStreak();
  renderControls();
  renderGrid();
  updateStats();
  renderGame();
  syncSettingsUI();

  if ($("mainTabs")) $("mainTabs").onclick = e => { const b = e.target.closest(".mtab"); if (b) switchView(b.dataset.view); };
  if ($("gradesContainer")) $("gradesContainer").onclick = e => {
    const b = e.target.closest(".grade-btn"); if (!b) return;
    state.grade = b.dataset.grade; renderControls(); renderGrid();
  };
  if ($("subjectsContainer")) $("subjectsContainer").onclick = e => {
    const b = e.target.closest(".subj-btn"); if (!b) return;
    state.subject = b.dataset.subj; renderControls(); renderGrid();
  };
  if ($("sortSelect")) $("sortSelect").onchange = e => { state.sort = e.target.value; renderGrid(); };
  if ($("viewToggleBtn")) $("viewToggleBtn").onclick = () => {
    state.listMode = !state.listMode;
    localStorage.setItem("edu_listMode", state.listMode ? "1" : "0");
    renderControls(); renderGrid();
  };
  if ($("searchInput")) {
    $("searchInput").addEventListener("input", e => { state.query = e.target.value.slice(0, 100); renderGrid(); });
    $("searchInput").addEventListener("keydown", e => {
      if (e.key === "Enter") { e.preventDefault(); state.query = $("searchInput").value.slice(0, 100); renderGrid(); }
    });
  }
  if ($("searchBtn")) $("searchBtn").onclick = () => {
    if ($("searchInput")) state.query = $("searchInput").value.slice(0, 100);
    renderGrid();
  };
  if ($("resetSearch")) $("resetSearch").onclick = resetAllFilters;
  if ($("resetFiltersBtn")) $("resetFiltersBtn").onclick = resetAllFilters;
  if ($("randomBtn")) $("randomBtn").onclick = () => {
    const l = getFiltered(); if (l.length) openLesson(l[Math.floor(Math.random() * l.length)]);
  };

  if ($("closeModalBtn")) $("closeModalBtn").onclick = () => {
    $("videoModal").classList.remove("open"); document.body.style.overflow = "";
  };
  if ($("videoModal")) $("videoModal").onclick = e => { if (e.target === $("videoModal")) $("closeModalBtn").click(); };
  document.querySelectorAll(".lTab").forEach(b => b.onclick = () => {
    curTab = b.dataset.ltab;
    document.querySelectorAll(".lTab").forEach(x => x.classList.toggle("active", x === b));
    renderLessonModal();
  });

  if ($("playerCountBtns")) $("playerCountBtns").onclick = e => {
    const b = e.target.closest(".cfg-btn"); if (!b) return;
    state.gamePlayers = +b.dataset.players;
    document.querySelectorAll("#playerCountBtns .cfg-btn").forEach(x => x.classList.toggle("active", x === b));
  };
  if ($("gameGradeSelect")) $("gameGradeSelect").onchange = e => { state.gameGrade = e.target.value; };
  if ($("startDuelBtn")) $("startDuelBtn").onclick = startMultiplayerGame;
  document.querySelectorAll(".etab").forEach(b => b.onclick = () => {
    document.querySelectorAll(".etab").forEach(x => x.classList.toggle("active", x === b));
    const isDuel = b.dataset.etab === "duel";
    if ($("duelBox")) $("duelBox").style.display = isDuel ? "block" : "none";
    if ($("examBox")) $("examBox").style.display = isDuel ? "none" : "block";
    if (!isDuel) buildExam();
  });

  if ($("pomoBtn")) $("pomoBtn").onclick = togglePomo;

  if ($("settingsBtn")) $("settingsBtn").onclick = () => { syncSettingsUI(); $("settingsModal").classList.add("open"); };
  if ($("closeSettingsBtn")) $("closeSettingsBtn").onclick = () => $("settingsModal").classList.remove("open");
  if ($("settingsModal")) $("settingsModal").onclick = e => { if (e.target === $("settingsModal")) $("settingsModal").classList.remove("open"); };
  if ($("settingsLangGroup")) $("settingsLangGroup").onclick = e => {
    const b = e.target.closest(".opt-btn"); if (b) applyLanguage(b.dataset.lang);
  };
  if ($("settingsThemeGroup")) $("settingsThemeGroup").onclick = e => {
    const b = e.target.closest(".opt-btn"); if (b) applyTheme(b.dataset.theme);
  };

  if ($("musicToggle")) $("musicToggle").onchange = e => {
    musicOn = e.target.checked;
    localStorage.setItem("siteMusicOn", musicOn ? "1" : "0");
    if (musicOn) startMusic(); else stopMusic();
  };
  if ($("musicVolume")) $("musicVolume").oninput = e => {
    musicVol = +e.target.value;
    localStorage.setItem("siteMusicVolume", musicVol);
    if ($("musicVolumeVal")) $("musicVolumeVal").textContent = musicVol + "%";
    if (mgain && actx) mgain.gain.setTargetAtTime((musicVol / 100) * 0.25, actx.currentTime, 0.05);
  };
  if ($("compactToggle")) $("compactToggle").onchange = e => {
    state.compact = e.target.checked;
    localStorage.setItem("edu_compact", state.compact ? "1" : "0");
    renderControls(); renderGrid();
  };

  // Исправлено: обработчик splashToggle вынесен на верхний уровень
  if ($("splashToggle")) {
    $("splashToggle").checked = localStorage.getItem("siteSplashOn") !== "0";
    $("splashToggle").onchange = e => {
      localStorage.setItem("siteSplashOn", e.target.checked ? "1" : "0");
    };
  }

  if ($("exportBtn")) $("exportBtn").onclick = () => {
    const data = { watched: state.watched, fav: state.fav, notes: state.notes, points: state.points, ach: state.achievements, plan: state.plan };
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
    a.download = "study-progress.json"; a.click();
  };
  if ($("importFile")) $("importFile").onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const data = JSON.parse(r.result);
        if (data.watched) { state.watched = data.watched; save("watched", state.watched); }
        if (data.fav) { state.fav = data.fav; save("fav", state.fav); }
        if (data.notes) { state.notes = data.notes; save("notes", state.notes); }
        if (data.points) { state.points = data.points; save("points", state.points); }
        if (data.ach) { state.achievements = data.ach; save("ach", state.achievements); }
        if (data.plan) { state.plan = data.plan; save("plan", state.plan); }
        updateStats(); renderGrid(); renderFav(); renderPlan(); renderAch();
        toast(T().saved);
      } catch (err) { toast("JSON error"); }
    };
    r.readAsText(f);
  };
  if ($("resetProgBtn")) $("resetProgBtn").onclick = () => {
    if (!confirm(T().resetConf)) return;
    ["watched","fav","history","notes","points","ach","plan","streak"].forEach(k => localStorage.removeItem(K(k)));
    location.reload();
  };

  if ($("autoPlanBtn")) $("autoPlanBtn").onclick = autoGeneratePlan;
  if ($("clearPlanBtn")) $("clearPlanBtn").onclick = clearPlan;
  if ($("planGrid")) {
    $("planGrid").onclick = e => {
      const rm = e.target.closest("[data-remove]");
      if (rm) {
        e.stopPropagation();
        const day = rm.dataset.d, id = +rm.dataset.remove;
        state.plan[day] = (state.plan[day] || []).filter(x => x !== id);
        if (state.plan[day + "_done"]) state.plan[day + "_done"] = state.plan[day + "_done"].filter(x => x !== id);
        save("plan", state.plan); renderPlan(); return;
      }
      const add = e.target.closest("[data-add]");
      if (add) { openPlanPicker(add.dataset.add); return; }
      const chip = e.target.closest(".plan-chip");
      if (chip) {
        const day = chip.dataset.d, id = +chip.dataset.id, key = day + "_done";
        const arr = state.plan[key] || [];
        state.plan[key] = arr.includes(id) ? arr.filter(x => x !== id) : [...arr, id];
        save("plan", state.plan); renderPlan();
      }
    };
  }

  if ($("closePlanPickerBtn")) $("closePlanPickerBtn").onclick = () => {
    $("planPickerModal").classList.remove("open"); document.body.style.overflow = "";
  };
  if ($("planPickerModal")) $("planPickerModal").onclick = e => {
    if (e.target === $("planPickerModal")) $("closePlanPickerBtn").click();
  };

  document.addEventListener("keydown", e => {
    if (e.target.matches("input,textarea")) { if (e.key === "Escape") e.target.blur(); return; }
    if (e.key === "/") { e.preventDefault(); if ($("searchInput")) $("searchInput").focus(); }
    else if (e.key === "Escape") {
      if ($("planPickerModal") && $("planPickerModal").classList.contains("open")) $("closePlanPickerBtn").click();
      else if ($("videoModal") && $("videoModal").classList.contains("open")) $("closeModalBtn").click();
      else if ($("settingsModal") && $("settingsModal").classList.contains("open")) $("closeSettingsBtn").click();
    }
  });

  if (musicOn) {
    const start = () => { startMusic(); window.removeEventListener("pointerdown", start); window.removeEventListener("keydown", start); };
    window.addEventListener("pointerdown", start, { once: true });
    window.addEventListener("keydown", start, { once: true });
  }
});
/* ===== ЛОКАЛИЗАЦИЯ 12 ТЕМ ===== */
(function extendThemeLabels() {
  const extra = {
    ru: { ocean:"🌊 Океан", forest:"🌲 Лес", neon:"⚡ Неон", candy:"🍬 Конфета", sepia:"📜 Сепия", matrix:"🟩 Матрица", autumn:"🍂 Осень" },
    en: { ocean:"🌊 Ocean", forest:"🌲 Forest", neon:"⚡ Neon", candy:"🍬 Candy", sepia:"📜 Sepia", matrix:"🟩 Matrix", autumn:"🍂 Autumn" },
    tt: { ocean:"🌊 Океан", forest:"🌲 Урман", neon:"⚡ Неон", candy:"🍬 Кәнфит", sepia:"📜 Сепия", matrix:"🟩 Матрица", autumn:"🍂 Көз" },
    kk: { ocean:"🌊 Мұхит", forest:"🌲 Орман", neon:"⚡ Неон", candy:"🍬 Кәмпит", sepia:"📜 Сепия", matrix:"🟩 Матрица", autumn:"🍂 Күз" },
    de: { ocean:"🌊 Ozean", forest:"🌲 Wald", neon:"⚡ Neon", candy:"🍬 Bonbon", sepia:"📜 Sepia", matrix:"🟩 Matrix", autumn:"🍂 Herbst" },
    zh: { ocean:"🌊 海洋", forest:"🌲 森林", neon:"⚡ 霓虹", candy:"🍬 糖果", sepia:"📜 复古", matrix:"🟩 矩阵", autumn:"🍂 秋天" }
  };
  Object.keys(extra).forEach(lang => {
    if (I18N[lang] && I18N[lang].themes) {
      Object.assign(I18N[lang].themes, extra[lang]);
    }
  });
})();