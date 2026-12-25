let calServer = "cn";
let calYear = 2026;
let calMonth = 11;
let calFilterChar = "";

function parseLocalYMD(str) {
  const p = String(str).split("-").map(Number);
  return new Date(p[0], p[1] - 1, p[2], 12, 0, 0);
}
function addLocalDays(dt, days) {
  return new Date(dt.getFullYear(), dt.getMonth(), dt.getDate() + days, 12, 0, 0);
}
function fmtDateRu(dt) {
  const d = String(dt.getDate()).padStart(2, "0");
  const m = String(dt.getMonth() + 1).padStart(2, "0");
  return d + "." + m + "." + dt.getFullYear();
}
function shiftCalMonth(delta) {
  calMonth += delta;
  if (calMonth < 0) { calMonth = 11; calYear--; }
  if (calMonth > 11) { calMonth = 0; calYear++; }
  openCalendarModal();
}
function selectCalCharFilter(val) {
  calFilterChar = val || "";
  openCalendarModal();
}
function findCharByCalKey(key) {
  if (key === "aran-linhua") return (window.P5X_CHARACTERS || []).find(c => /люмина|lumina|aran-hirano/i.test((c.name||"") + (c.id||""))); return (window.P5X_CHARACTERS || []).find(c => c.id === key || c.imgKey === key);
}
function getCharCardImg(ch) {
  if (!ch) return "";
  const key = ch.imgKey || ch.id;
  return "img/character-cards/" + key + ".webp";
}

const MONTHS_RU = ["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"];
const DAYS_RU = ["Пн","Вт","Ср","Чт","Пт","Сб","Вс"];
const P5X_BANNER_EVENTS = [
  ["cn","2026-12-24","5.6.1","Патч 5.6.1: Элизабет (P3R) + Бафф Масаки Ашия (100 ур.)","elizabeth",21,"Старт 24.12.2026 • до 14.01.2027 • 21 день",false],
  ["cn","2024-04-12","1.0","Рен Амамия (Joker)","joker",13,"Релиз CN • Коллаб P5",false],
  ["cn","2024-04-25","1.1","Юи (BUI)","YUI",14,"Лимитированный баннер",false],
  ["cn","2024-05-09","1.2","Минами Миясита (Marian)","미나미",14,"5★ Свет • Хилл",false],
  ["cn","2024-05-23","1.3.1","Юсуке Китагава (Fox)","유스케",14,"Коллаб P5",false],
  ["cn","2024-06-20","1.3.3","Макото Нииджима (Queen) и Тидзуко (4★)","마코토",14,"Коллаб P5 • +Vino 4★",false],
  ["cn","2024-07-04","1.4","Юми Сиина (Phoebe)","유우미",14,"5★ Навигатор",false],
  ["cn","2024-07-18","2.0","Аяка Сакаи (Chord) и Рико (4★)","아야카",14,"Глава 3 • +Wind 4★",false],
  ["cn","2024-08-01","2.1.1","Мотоха Арай — Лето (Tropical Closer)","모토하·여름",14,"Летний ивент",false],
  ["cn","2024-08-15","2.1.2","Томоко Ноге — Лето (Seaside Moko)","토모코·여름",14,"Летний ивент",false],
  ["cn","2024-09-12","2.2","Кира Китазато (Messa)","키라",14,"Глава 3 • Часть 2",false],
  ["cn","2024-09-26","2.3.1","Футаба Сакура (Oracle)","후타바",14,"Коллаб P5 • 0.5 Годовщина",false],
  ["cn","2024-10-10","2.3.2","Масаки Ашия (Cherish)","마사키",14,"5★ Лёд • Защита",false],
  ["cn","2024-10-24","2.3.3","Хару Окумура (Noir)","하루",14,"Коллаб P5",false],
  ["cn","2024-11-21","3.0.1","Котонэ Монтань (Frostgale Mont)","몽타뉴·백조",14,"Глава 4 • Дворец 4",false],
  ["cn","2024-12-05","3.0.2","Руна Догензака (Howler)","루우나",14,"5★ Огонь • Дебаффер",false],
  ["cn","2024-12-19","3.1","Касуми Ёшизава (Violet)","카스미",15,"Коллаб P5R",false],
  ["cn","2025-01-03","3.2.1","Рико Танемура (Tempest Wind)","리코·매화",20,"Глава 5 • Сюжет",false],
  ["cn","2025-01-23","3.3.1","Яолин Ли (Firecracker Rin)","야오링·사자무",21,"Китайский Новый год",false],
  ["cn","2025-02-27","3.4.2","Мио Нацукава (Matoi)","미오",14,"5★ Лёд • Дебаффер",false],
  ["cn","2025-03-13","3.5","Горо Акечи (Crow)","아케치",14,"Коллаб P5R",false],
  ["cn","2025-03-27","3.5.1","Маюми Хашимото (Turbo)","마유미",14,"5★ Физика • Баффер",false],
  ["cn","2025-04-10","4.0.0","Манака Нагао (ANGE) и Шоки (4★)","마나카",19,"1-я Годовщина CN • Глава 4",false],
  ["cn","2025-04-29","4.1.1","Макото Юки (P3R)","유키 마코토",23,"Коллаб Persona 3 Reload",false],
  ["cn","2025-05-22","4.1.2","Юкари Такеба (P3R)","유카리",21,"Коллаб Persona 3 Reload",false],
  ["cn","2025-06-12","4.1.3","Акихико Санада (P3R)","사나다",21,"Коллаб Persona 3 Reload",false],
  ["cn","2025-07-03","4.2.1","Ичиго Шикано (Berry)","이치고",21,"Глава 4 • Часть 2",false],
  ["cn","2025-07-24","4.3.1","Минами Миясита — Лето (Beachflower)","미나미·여름",20,"2-й Летний ивент",false],
  ["cn","2025-08-13","4.3.2","Мию Сахара — Лето (Wavecatcher)","미유·여름",22,"2-й Летний ивент",false],
  ["cn","2025-09-04","4.4.1","Куми Катаяма (Blitz)","카타야마",21,"Глава 4 • Часть 3",false],
  ["cn","2025-09-25","4.5.1","Юи (Призма)","YUI·스텔라",22,"Глава 4 • Часть 4",false],
  ["cn","2025-10-17","4.6.1","Мицуру Кириджо (P3R)","미츠루",20,"CN 1.5 Годовщина • P3R",false],
  ["cn","2025-11-06","4.6.2","Фуука Ямагиши (P3R)","후카",20,"Коллаб P3R • Навигатор",false],
  ["cn","2025-11-26","4.7.1","Шоки (Tenebre) и Сюн (Gunslinger Soy)","쇼키·암야",29,"Финал Главы 4 • Двойной баннер",false],
  ["cn","2025-12-25","4.7.2","Жюстина и Каролина (Justine & Caroline)","J&C",21,"Новогодний спецбаннер",false],
  ["cn","2026-01-15","4.7.3","Джунпей Иори (P3R)","준페이",21,"Коллаб Persona 3 Reload",false],
  ["cn","2026-02-05","4.8.1","Наруми Насимото (Pinky)","나루미",28,"Ивент Валентина",false],
  ["cn","2026-03-05","4.8.2","Коромару (P3R)","코로마루",27,"Коллаб Persona 3 Reload",false],
  ["cn","2026-04-01","5.0.1","Мотоха (Radiant Closer) и Аран (4★)","모토하·청광",21,"Глава 5 • 2-я Годовщина CN",false],
  ["cn","2026-04-22","5.0.2","Айгис (P3R)","아이기스",21,"Финал коллаба P3R",false],
  ["cn","2026-05-13","5.1.1","Рен Амамия (Joker Starlight)","렌·댄싱 스타",21,"Коллаб P5: Dancing in Starlight",false],
  ["cn","2026-06-03","5.1.2","Моргана (Mona Starlight)","모르가나·댄싱 스타",21,"Коллаб P5: Dancing in Starlight",false],
  ["cn","2026-06-24","5.2.1","Хацунэ Мику (Hatsune Miku)","미쿠",21,"Глобальный спец-коллаб",false],
  ["cn","2026-07-15","5.2.2","Анн Такамаки (Panther Starlight)","안·댄싱 스타",28,"Коллаб P5: Dancing in Starlight",false],
  ["cn","2026-08-12","5.3.1","Аяка Сакаи — Лето (Summer Chord)","아야카·여름",21,"3-й Летний ивент",false],
  ["cn","2026-09-02","5.3.2","Ичиго Шикано — Лето (Summer Berry)","이치고·여름",21,"3-й Летний ивент • Ч.2",false],
  ["cn","2026-09-23","5.4.1","Котонэ Шиоми (Persona 3 Portable)","코토네",28,"Коллаб P3P • 30-летие Persona",false],
  ["cn","2026-11-19","5.5.1","Аран Хирано (Люмина)","aran-linhua",21,"Текущий баннер CN (19.11 – 10.12, чт 07:00 МСК)",false],
  ["cn","2026-12-10","5.5.2","Патч 5.5.2: Сюжет + Бафф Касуми (100 ур.)","카스미",14,"«Фантомные Воры, храните свои мечты» (10.12 – 24.12): без нового 5★, Mindscape Касуми и ивенты",true],
  ["cn","2026-12-17","5.5.2","Томоко (Лето), Котонэ (Метель) и Касуми — Реран","토모코·여름",7,"Тройной реран лимиток второй недели патча 5.5.2 (17.12 – 24.12)",true],
  ["glb","2025-06-25","1.0","Рен Амамия (Joker)","joker",29,"Релиз Global • Коллаб P5",false],
  ["glb","2025-07-10","1.1","Юи (BUI)","YUI",14,"Лимитированный баннер",false],
  ["glb","2025-07-24","1.2","Минами Миясита (Marian)","미나미",11,"5★ Свет • Хилл",false],
  ["glb","2025-08-04","1.3","Юсуке Китагава (Fox) и Макото (Queen)","유스케",17,"Коллаб P5 • Двойной баннер",false],
  ["glb","2025-08-21","1.4","Юми Сиина (Phoebe)","유우미",14,"5★ Навигатор",false],
  ["glb","2025-09-04","2.0","Аяка Сакаи (Chord) и Рико (4★)","아야카",18,"Глава 3 • Ч.1",false],
  ["glb","2025-09-04","2.0","Рен Амамия (Joker) — Реран","joker",18,"Реран #1 (через 71 день)",true],
  ["glb","2025-09-22","2.1","Мотоха Арай — Лето (Tropical Closer)","모토하·여름",17,"Летний ивент • Ч.1",false],
  ["glb","2025-10-09","2.2","Томоко Ноге — Лето (Seaside Moko)","토모코·여름",14,"Летний ивент • Ч.2",false],
  ["glb","2025-10-16","2.2","Минами Миясита (Marian) — Реран","미나미",14,"Реран #1 (через 98 дней)",true],
  ["glb","2025-10-23","2.3","Кира Китазато (Messa)","키라",14,"Глава 3 • Ч.2",false],
  ["glb","2025-10-30","2.3","Юи (BUI) — Реран","YUI",14,"Реран #1 (через 112 дней)",true],
  ["glb","2025-11-06","2.4","Футаба Сакура (Oracle)","후타바",19,"Коллаб P5 • Навигатор",false],
  ["glb","2025-11-13","2.4","Юсуке (Fox) и Макото (Queen) — Реран","유스케",14,"Реран #1 (через 112/101 дн.)",true],
  ["glb","2025-11-25","2.5","Масаки Ашия (Cherish)","마사키",11,"Режим Tycoon",false],
  ["glb","2025-12-06","2.6","Хару Окумура (Noir)","하루",19,"Коллаб P5 • Психо АоЕ",false],
  ["glb","2025-12-25","2.7","Жюстина и Каролина (Justine & Caroline)","J&C",14,"Half-Anniversary Global",false],
  ["glb","2025-12-28","2.7","Селектор-реран (все лимитки до Phoebe)","joker",14,"Casting Call до Phoebe (129 дн.)",true],
  ["glb","2026-01-08","3.0","Котонэ Монтань (Frostgale Mont)","몽타뉴·백조",14,"Глава 3 • Ч.3 • Режим Астролябия",false],
  ["glb","2026-01-22","3.1","Руна Догензака (Howler)","루우나",14,"Открытие Акихабары",false],
  ["glb","2026-01-29","3.1","Аяка Сакаи (Chord) — Реран","아야카",14,"Реран #1 (через 147 дней)",true],
  ["glb","2026-02-05","3.2","Касуми Ёшизава (Violet)","카스미",8,"Финал Главы 3",false],
  ["glb","2026-02-13","3.2.2","Рико Танемура (Tempest Wind)","리코·매화",20,"5★ Ветер • Баффер",false],
  ["glb","2026-02-20","3.2.2","Тропическая Мотоха и Летняя Томоко — Реран","모토하·여름",14,"Двойной летний реран (151/134 дн.)",true],
  ["glb","2026-03-05","3.3","Яолин Ли (Firecracker Rin)","야오링·사자무",14,"Phoebe добавлена в Стандарт",false],
  ["glb","2026-03-11","3.3","Кира Китазато (Messa) — Реран","키라",14,"Реран #1 (через 139 дней)",true],
  ["glb","2026-03-19","3.4","Мио Нацукава (Matoi)","미오",14,"Коллаб P5R • Ч.1",false],
  ["glb","2026-03-25","3.4","Футаба (Oracle) и Хару (Noir) — Реран","후타바",14,"Двойной реран (139/109 дн.)",true],
  ["glb","2026-04-02","3.5","Горо Акечи (Crow)","아케치",14,"2-я годовщина CN",false],
  ["glb","2026-04-08","3.5","Масаки Ашия (Cherish) — Реран","마사키",14,"Реран #1 (через 134 дня)",true],
  ["glb","2026-04-14","3.6","Котонэ Монтань (Frostgale) — Реран","몽타뉴·백조",14,"Реран #1 (через 96 дней)",true],
  ["glb","2026-04-16","3.6","Маюми Хашимото (Turbo)","마유미",14,"Коллаб P5R • Ч.2",false],
  ["glb","2026-04-30","4.0","Манака Нагао (ANGE)","마나카",21,"Глава 4 • Ч.1 • Навигатор",false],
  ["glb","2026-05-11","4.0","Близнецы (J&C) и Лууна (Howler) — Реран","J&C",14,"Двойной реран (137/109 дн.)",true],
  ["glb","2026-05-21","4.1","Макото Юки (P3R)","유키 마코토",14,"Коллаб P3R • Ч.1 • Тартар",false],
  ["glb","2026-05-27","4.1","Рико Танемура (Шторм) — Реран","리코·매화",14,"Реран #1 (через 111 дней)",true],
  ["glb","2026-06-04","4.2","Юкари Такеба (P3R)","유카리",7,"Коллаб P3R • Ч.2",false],
  ["glb","2026-06-11","4.3","Акихико Санада (P3R)","사나다",14,"Коллаб P3R • Ч.3",false],
  ["glb","2026-06-25","4.4","Хацунэ Мику (Hatsune Miku)","미쿠",21,"1-я Годовщина Global + Селектор до Noir",false],
  ["glb","2026-07-02","4.4","Мио (Matoi) и Огненная Яолин — Реран","미오",14,"Двойной реран (139/119 дн.)",true],
  ["glb","2026-07-16","4.5","Минами Миясита — Лето (Beachflower)","미나미·여름",14,"Летний ивент Global",false],
  ["glb","2026-07-23","4.5","Касуми Ёшизава (Violet) — Реран","카스미",14,"Реран #1 (через 126 дней)",true],
  ["glb","2026-07-30","4.6","Мию Сахара — Лето (Wavecatcher)","미유·여름",14,"Летний ивент • Ч.2",false],
  ["glb","2026-07-30","4.6","Маюми Хашимото (Turbo) — Реран","마유미",14,"Реран #1 (через 119 дней)",true],
  ["glb","2026-08-13","4.7","Ичиго Шикано (Berry)","이치고",14,"Глава 4 • Ч.2",false],
  ["glb","2026-08-20","4.7","Горо Акечи (Crow) — Реран","아케치",14,"Реран #1 (через 126 дней)",true],
  ["glb","2026-08-27","4.8","Юи (Призма)","YUI·스텔라",13,"5★ Ядерный • Соло",false],
  ["glb","2026-09-03","4.8","Манака Нагао (ANGE) — Реран","마나카",14,"Реран #1 (через 126 дней)",true],
  ["glb","2026-09-14","4.9","Макото Юки, Юкари и Акихико — Реран","유키 마코토",14,"Тройной реран P3R (116/102/95 дн.)",true],
  ["glb","2026-09-24","4.10","Котонэ Шиоми (P3P)","코토네",21,"30-летие Persona • Синхро-патч",false],
  ["glb","2026-10-15","4.11","Куми Катаяма (Blitz)","카타야마",14,"Коллаб P3R • Ч.4",false],
  ["glb","2026-10-29","4.12","Мицуру Кириджо (P3R)","미츠루",14,"Коллаб P3R • Ч.5",false],
  ["glb","2026-11-12","4.13","Фуука Ямагиши (P3R)","후카",14,"Финал Главы 4",false],
  ["glb","2026-11-12","4.13","Шоки (Ночь) и Шун (Рубеж)","쇼키·암야",14,"Двойной дебют патча 4.13 (12.11 – 26.11)",false],
  ["glb","2026-11-19","4.13","Летняя Минами и Летняя Мию — Реран","미나미·여름",14,"Двойной летний реран (127/112 дн.)",true],
  ["glb","2026-11-26","4.14","Джунпей Иори (P3R)","준페이",14,"Текущий баннер Global • Коллаб P3R (26.11 – 10.12)",false],
  ["glb","2026-11-26","4.14","Жюстина и Каролина, Юсуке и Летняя Томоко — Реран","J&C",14,"Тройной реран Global (26.11 – 10.12)",true],
    ["glb","2026-12-24","5.1","Элизабет (P3R) — Visions in Velvet","elizabeth",21,"Синхро-релиз Global • 24.12.2026 – 14.01.2027",false],
  ["glb","2026-12-10","5.0.1","Мотоха Арай — Щитоносец","모토하·청광",28,"Текущий баннер Global • 10.12.2026 – 06.01.2027",false],
  ["glb","2026-12-16","5.0.1","Ичиго Шикано — Реран","이치고",14,"Реран Global • 16.12.2026 – 30.12.2026",true],
  ["kr","2026-09-24","5.0.1","Котонэ Шиоми (P3R) и рераны","코토네",28,"KR • 24.09.2026 – 22.10.2026",false],
  ["kr","2026-11-25","5.5.1","Аран Хирано (Люмина) и реран Футабы","aran-linhua",21,"KR • 25.11.2026 – 16.12.2026",false],
  ["kr","2026-12-17","5.5.2","Ичиго Шикано — Лето, Касуми и Котонэ — рераны","이치고·여름",14,"KR • 17.12.2026 – 31.12.2026",true],
  ["kr","2026-12-24","5.6.1","Элизабет (P3R)","elizabeth",21,"Текущий баннер KR • 24.12.2026 – 14.01.2027",false],
  ["kr","2026-08-20","5.4.1","Аяка Сакаи — Лето и рераны","아야카·여름",21,"KR • 20.08.2026 – 10.09.2026",false],
  ["kr","2026-09-10","5.4.2","Ичиго Шикано — Лето","이치고·여름",21,"KR • 10.09.2026 – 01.10.2026",false],
  ["kr","2026-07-23","5.3.1","Анн (Starlight) и рераны Джунпея и Коромару","안·댄싱 스타",28,"KR • 23.07.2026 – 20.08.2026",false],
  ["kr","2026-06-25","5.2.1","Хацунэ Мику","미쿠",21,"KR • 25.06.2026 – 16.07.2026",false],
  ["kr","2026-04-30","5.0.2","Айгис (P3R)","아이기스",28,"KR • 30.04.2026 – 28.05.2026",false],
  ["kr","2026-04-09","5.0.1","Мотоха Арай — Щитоносец","모토하·청광",21,"KR • 09.04.2026 – 30.04.2026",false]
];
function getAranDoodleSvg(seed) {
  const pics = [
    '<svg viewBox="0 0 60 60" width="44" height="44" style="opacity:.22"><path d="M30 8 L35 23 L51 23 L38 32 L43 48 L30 38 L17 48 L22 32 L9 23 L25 23 Z" fill="none" stroke="#d92b3a" stroke-width="2.5" stroke-linejoin="round"/></svg>',
    '<svg viewBox="0 0 60 60" width="44" height="44" style="opacity:.22"><path d="M16 24 L18 12 L27 20 L33 20 L42 12 L44 24 C48 31 46 44 30 46 C14 44 12 31 16 24 Z" fill="none" stroke="#2b2623" stroke-width="2.4"/><circle cx="24" cy="31" r="2" fill="#d92b3a"/><circle cx="36" cy="31" r="2" fill="#d92b3a"/></svg>',
    '<svg viewBox="0 0 60 60" width="44" height="44" style="opacity:.22"><path d="M30 46 C14 35 10 20 20 15 C26 12 30 18 30 21 C30 18 34 12 40 15 C50 20 46 35 30 46 Z" fill="none" stroke="#d92b3a" stroke-width="2.4"/></svg>'
  ];
  return pics[seed % pics.length];
}


const P5X_BIRTHDAYS = {
  "01-05": { key: "이치고", name: "Ичиго Шикано" },
  "01-12": { key: "카타야마", name: "Куми Катаяма" },
  "01-15": { key: "루우나", name: "Руна Догензака" },
  "01-16": { key: "준페이", name: "Джунпей Иори" },
  "01-28": { key: "유스케", name: "Юсуке Китагава" },
  "02-19": { key: "후타바", name: "Футаба Сакура" },
  "03-25": { key: "카스미", name: "Касуми Ёшизава" },
  "04-23": { key: "마코토", name: "Макото Нииджима" },
  "04-28": { key: "카요", name: "Каё Томияма" },
  "05-08": { key: "joker", name: "Рен Амамия и Мицуру" },
  "06-02": { key: "아케치", name: "Горо Акечи" },
  "06-06": { key: "리코", name: "Рико Танемура" },
  "06-12": { key: "하루나", name: "Харуна Нисимори" },
  "06-21": { key: "유우미", name: "Юуми Сиина (Фиби)" },
  "07-03": { key: "류지", name: "Рюдзи Сакамото" },
  "09-09": { key: "세이지", name: "Сэйдзи Сиратори" },
  "09-22": { key: "사나다", name: "Акихико Санада" },
  "10-19": { key: "유카리", name: "Юкари Такеба" },
  "11-03": { key: "유키미", name: "Юкими Фуджикава" },
  "11-05": { key: "YUI", name: "Юи Мацуката" },
  "11-09": { key: "미오", name: "Мио Нацукава" },
  "11-12": { key: "안", name: "Анн Такамаки" },
  "11-21": { key: "쇼키", name: "Шоки Икенами" },
  "11-29": { key: "키라", name: "Кира Китазато" },
  "12-05": { key: "하루", name: "Хару Окумура" },
  "12-22": { key: "후카", name: "Фуука Ямагиши" }
};
function getBirthdayForDate(m, d) {
  const mm = String(m + 1).padStart(2, "0");
  const dd = String(d).padStart(2, "0");
  return P5X_BIRTHDAYS[mm + "-" + dd] || null;
}

function getSpecialHolidayBadge(server, m, d) {
  if (m === 0 && d === 1) return "🎍 Новый год";
  if (m === 1 && d === 14) return "💝 День св. Валентина";
  if (m === 9 && d === 31) return "🎃 Хэллоуин";
  if (m === 11 && d === 25) return server === "glb" ? "🎂 Half-Anni GLB" : "🎄 Рождество";
  if (server === "cn" && m === 3 && d === 12) return "🎂 Годовщина CN";
  if (server === "glb" && m === 5 && d === 25) return "🎂 Годовщина GLB";
  return "";
}

function buildParsedEvents(server) {
  return P5X_BANNER_EVENTS.filter(e => Array.isArray(e) ? e[0] === server : e.server === server).map(e => {
    if (!Array.isArray(e)) e = [e.server, e.date, e.ver, e.title, e.charKey, e.days || 21, e.sub || "", false];
    const start = parseLocalYMD(e[1]);
    const days = e[5] || 14;
    const end = addLocalDays(start, days - 1);
    return {
      srv: e[0], dateStr: e[1], ver: e[2], title: e[3], charKey: e[4],
      days: days, note: e[6], isRerun: !!e[7], start: start, end: end,
      startFmt: fmtDateRu(start), endFmt: fmtDateRu(addLocalDays(start, days))
    };
  });
}

function buildCharDossierHtml(allEvents) {
  if (!calFilterChar) return "";
  const matched = allEvents.filter(ev => ev.charKey === calFilterChar);
  if (!matched.length) return "";
  const ch = findCharByCalKey(calFilterChar);
  const imgUrl = getCharCardImg(ch);
  const rows = matched.map(ev => {
    const tag = ev.isRerun
      ? '<span class="cal-ev-badge rerun">🔄 РЕРАН • v' + ev.ver + '</span>'
      : '<span class="cal-ev-badge">★ ВЫХОД • v' + ev.ver + '</span>';
    const jumpFn = "calYear=" + ev.start.getFullYear() + ";calMonth=" + ev.start.getMonth() + ";openCalendarModal()";
    return '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;padding:7px 10px;background:#fffdf8;border:1.5px solid #231f20;border-radius:8px;margin-bottom:6px">' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' + tag + '<b>' + ev.title + '</b><span style="color:#5c524c;font-size:13px">(' + ev.startFmt + ' – ' + ev.endFmt + ', ' + ev.days + ' дн. • ' + ev.note + ')</span></div>' +
      '<button type="button" class="btn-sketch" style="padding:3px 10px;font-size:12px" onclick="' + jumpFn + '">📅 К дате</button>' +
    '</div>';
  }).join("");
  const ava = imgUrl ? '<img src="' + imgUrl + '" style="width:64px;height:80px;object-fit:cover;object-position:top center;border-radius:8px;border:2px solid #231f20;flex-shrink:0" onerror="this.remove()">' : "";
  return '<div style="background:#fffdf8;border:2.5px solid #2b7a9b;border-radius:12px;padding:12px 16px;margin-bottom:14px;box-shadow:4px 4px 0 #2b7a9b;display:flex;gap:14px;align-items:flex-start;flex-wrap:wrap">' +
    ava + '<div style="flex:1;min-width:240px">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">' +
        '<b style="font-size:16px;color:#231f20">📋 Хронология и рераны: ' + (ch ? ch.name : calFilterChar) + ' (' + (calServer === "glb" ? "Global" : "CN") + ')</b>' +
        '<button type="button" class="btn-sketch" style="padding:2px 9px;font-size:12px" onclick="selectCalCharFilter(\'\')">✕ Сбросить</button>' +
      '</div>' + rows +
    '</div></div>';
}
function renderCalendarGrid(events, today) {
  const firstDay = new Date(calYear, calMonth, 1, 12, 0, 0);
  const startOffset = (firstDay.getDay() + 6) % 7;
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  const totalCells = Math.ceil((startOffset + daysInMonth) / 7) * 7;

  let gridHtml = DAYS_RU.map(d => '<div class="cal-dow">' + d + '</div>').join("");

  for (let i = 0; i < totalCells; i++) {
    const dayNum = i - startOffset + 1;
    if (dayNum < 1 || dayNum > daysInMonth) {
      gridHtml += '<div class="cal-cell empty">' + getAranDoodleSvg(i + calMonth) + '</div>';
      continue;
    }
    const cellDate = new Date(calYear, calMonth, dayNum, 12, 0, 0);
    const isToday = cellDate.getFullYear() === today.getFullYear() && cellDate.getMonth() === today.getMonth() && cellDate.getDate() === today.getDate();
    const active = events.filter(ev => cellDate >= ev.start && cellDate <= ev.end);
    const hol = getSpecialHolidayBadge(calServer, calMonth, dayNum);
    const isDimmed = calFilterChar && !active.some(ev => ev.charKey === calFilterChar);

    let cellInner = '<div class="cal-day-num"><span>' + dayNum + '</span>' + (isToday ? '<span class="cal-today-tag">СЕГОДНЯ</span>' : '') + '</div>';
    if (hol) cellInner += '<div class="cal-holiday-pill">' + hol + '</div>';
    const bday = getBirthdayForDate(calMonth, dayNum);
    if (bday) {
      const bCh = findCharByCalKey(bday.key);
      const bImg = getCharCardImg(bCh);
      const bClick = bCh ? ' onclick="openGuideById(\'' + bCh.id + '\')" style="cursor:pointer"' : '';
      cellInner += '<div class="cal-bday-pill"' + bClick + ' title="День рождения! Нажми, чтобы открыть гайд">' +
        (bImg ? '<img src="' + bImg + '" onerror="this.remove()">' : '🎂') +
        '<span>🎂 ' + bday.name + '</span></div>';
    }

    if (active.length) {
      const ev = active[0];
      const isStart = cellDate.getTime() === ev.start.getTime();
      const isEnd = cellDate.getTime() === ev.end.getTime();
      const ch = findCharByCalKey(ev.charKey);
      const imgUrl = getCharCardImg(ch);

      if (isStart) {
        const badgeCls = ev.isRerun ? "cal-ev-badge rerun" : "cal-ev-badge";
        const badgeTxt = (ev.isRerun ? "🔄 РЕРАН v" : "★ v") + ev.ver;
        cellInner += '<div class="cal-ev-start' + (ev.isRerun ? " is-rerun" : "") + '">' +
          (imgUrl ? '<img src="' + imgUrl + '" class="cal-ev-ava" onerror="this.remove()">' : '') +
          '<div class="cal-ev-info"><span class="' + badgeCls + '">' + badgeTxt + '</span><b>' + ev.title + '</b></div></div>';
      } else {
        const barLabel = isEnd ? ("🏁 Финал: " + ev.title) : ((ev.isRerun ? "🔄 " : "▶ ") + ev.title);
        cellInner += '<div class="cal-ev-bar' + (ev.isRerun ? " rerun" : "") + (isEnd ? " end" : "") + '">' + barLabel + '</div>';
      }
      if (active.length > 1) {
        const extra = active[1];
        const extraStart = cellDate.getTime() === extra.start.getTime();
        cellInner += '<div class="cal-ev-bar' + (extra.isRerun ? " rerun" : "") + '" style="margin-top:3px">' + (extraStart ? (extra.isRerun ? "🔄 Старт: " : "★ Старт: ") : "+ ") + extra.title + '</div>';
      }
    }
    gridHtml += '<div class="cal-cell' + (isToday ? " today" : "") + (isDimmed ? " dimmed" : "") + '">' + cellInner + '</div>';
  }
  return gridHtml;
}
function openCalendarModal() {
  if (typeof closeSubPages === "function") closeSubPages();
  ["draftsFullPage", "contactsFullPage", "galleryFullPage", "revelationsFullPage"].forEach(function(id) { var el = document.getElementById(id); if (el) el.style.display = "none"; });
  const spread = document.querySelector(".sketchbook-spread");
  if (spread) spread.style.display = "none";

  let page = document.getElementById("calendarFullPage");
  if (!page) {
    page = document.createElement("section");
    page.id = "calendarFullPage";
    page.className = "page-sheet";
    (document.querySelector("main.container") || document.body).appendChild(page);
  }
  page.style.display = "block"; if (typeof applyUnifiedState === "function") applyUnifiedState();

  const _now = new Date(); const today = new Date(_now.getFullYear(), _now.getMonth(), _now.getDate(), 12, 0, 0);
  const allEvents = buildParsedEvents(calServer);
  const gridHtml = renderCalendarGrid(allEvents, today);

  const monthStart = new Date(calYear, calMonth, 1, 12, 0, 0);
  const monthEnd = new Date(calYear, calMonth + 1, 0, 12, 0, 0);
  const monthEvents = allEvents.filter(ev => ev.end >= monthStart && ev.start <= monthEnd);

  const uniqueKeys = Array.from(new Set(allEvents.map(e => e.charKey)));
  const charOptions = ['<option value="">🔎 Все персонажи (хронология и рераны)</option>'].concat(
    uniqueKeys.map(k => {
      const ch = findCharByCalKey(k);
      const label = ch ? ch.name : k;
      return '<option value="' + k + '"' + (calFilterChar === k ? " selected" : "") + '>' + label + '</option>';
    })
  ).join("");

  const cardsHtml = monthEvents.length ? monthEvents.map(ev => {
    const ch = findCharByCalKey(ev.charKey);
    const imgUrl = getCharCardImg(ch);
    const openFn = ch ? ("openGuideById('" + ch.id + "')") : "";
    const gachaFn = "closeSubPages();selectGachaBannerTarget('" + ev.title.replace(/'/g, "") + "','" + ev.dateStr + "'," + ev.days + ",1)";
    const typePill = ev.isRerun
      ? '<span class="cal-ev-badge rerun">🔄 РЕРАН • Патч ' + ev.ver + '</span>'
      : '<span class="cal-ev-badge">★ ДЕБЮТ • Патч ' + ev.ver + '</span>';
    return '<div class="cal-summary-card' + (ev.isRerun ? " is-rerun" : "") + '">' +
      (imgUrl ? '<img src="' + imgUrl + '" onerror="this.remove()">' : '') + (ev.charKey === "쇼키·암야" ? '<img src="img/character-cards/슌·프론티어.webp" style="margin-left:-10px" onerror="this.remove()">' : '') +
      '<div style="flex:1">' + typePill + '<div style="font-weight:900;font-size:15px">' + ev.title + '</div>' +
        '<div style="font-size:12.5px;color:#5c524c">📅 ' + ev.startFmt + ' — ' + ev.endFmt + ' (' + ev.days + ' дн.) • ' + ev.note + '</div>' +
        '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">' +
          (ch ? '<button class="btn-sketch" style="padding:4px 10px;font-size:12px" onclick="' + openFn + '">📖 Открыть гайд</button>' : '') +
          '<button class="btn-sketch" style="padding:4px 10px;font-size:12px;background:#ffe8eb;border-color:#d92b3a" onclick="' + gachaFn + '"><img src=\'img/meta_jewel.png\' style=\'width:14px;height:14px;vertical-align:-2px;margin-right:4px\'>Накопить к баннеру</button>' +
        '</div></div></div>';
  }).join("") : '<div class="hand-note">В этом месяце нет запланированных баннеров.</div>';

  page.innerHTML =
    '<div class="tape-strip"></div>' +
    '<div class="cal-page-top">' +
      '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">' +
        '<button class="btn-sketch" onclick="closeSubPages()">← Назад в альбом</button>' +
        '<h2 style="font-size:21px;font-weight:900">📅 Календарь баннеров и реранов P5X</h2>' +
      '</div>' +
      '<div class="cal-toolbar">' +
        '<div class="cal-srv-switch">' +
          '<button class="cal-srv-btn ' + (calServer === "glb" ? "active" : "") + '" onclick="calServer=\'glb\';calYear=2026;calMonth=11;openCalendarModal()">🌍 Global</button>' +
          '<button class="cal-srv-btn ' + (calServer === "kr" ? "active" : "") + '" onclick="calServer=\'kr\';calYear=2026;calMonth=11;openCalendarModal()">🇰🇷 Корея (KR)</button>' +
          '<button class="cal-srv-btn ' + (calServer === "cn" ? "active" : "") + '" onclick="calServer=\'cn\';calYear=2026;calMonth=11;openCalendarModal()">🇨🇳 Китай (CN)</button>' +
        '</div>' +
        '<select style="background:#fffdf8;border:2px solid #231f20;border-radius:8px;padding:6px 10px;font-size:13.5px;font-weight:700" onchange="selectCalCharFilter(this.value)">' + charOptions + '</select>' +
        '<div class="cal-nav-group">' +
          '<button class="btn-sketch" style="padding:5px 11px" onclick="shiftCalMonth(-1)">◀</button>' +
          '<span class="cal-month-title">' + MONTHS_RU[calMonth] + ' ' + calYear + '</span>' +
          '<button class="btn-sketch" style="padding:5px 11px" onclick="shiftCalMonth(1)">▶</button>' +
          '<button class="btn-sketch" style="padding:5px 11px" onclick="calYear=' + today.getFullYear() + ';calMonth=' + today.getMonth() + ';openCalendarModal()">Сегодня</button>' +
        '</div>' +
      '</div>' +
    '</div>' +
    (function() {
      const nowActive = allEvents.filter(ev => today >= ev.start && today <= ev.end && !ev.isRerun);
      if (!nowActive.length) return "";
      const cur = nowActive[0];
      const endMskMs = Date.UTC(cur.end.getFullYear(), cur.end.getMonth(), cur.end.getDate(), 4, 0, 0);
      const diffMs = Math.max(0, endMskMs - Date.now());
      const leftDays = Math.ceil(diffMs / 86400000);
      const cObj = findCharByCalKey(cur.charKey);
      const cImg = getCharCardImg(cObj);
      return '<div class="cal-live-now-card">' +
        '<div style="display:flex;gap:6px;flex-shrink:0"><img src="' + (cImg || "img/character-cards/아란·서리꽃.webp") + '" class="cal-live-ava" onerror="this.src=\'img/character-cards/아란·서리꽃.webp\'">' +
        '' + '</div>' +
        '<div style="flex:1"><div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:4px">' +
          '<span style="background:#d92b3a;color:#fff;font-size:11.5px;font-weight:900;padding:2px 9px;border-radius:6px">🔥 ИДЁТ ПРЯМО СЕЙЧАС</span>' +
          '<span style="background:#ffe07d;color:#231f20;border:1.5px solid #231f20;font-size:12px;font-weight:800;padding:1px 8px;border-radius:6px">⏳ Осталось ' + leftDays + ' дн.</span>' +
        '</div><div style="font-size:19px;font-weight:900;color:#231f20">' + cur.title + ' <span style="font-size:13.5px;color:#6e6259">(' + cur.startFmt + ' – ' + cur.endFmt + ')</span></div>' +
        '<div style="font-size:13.5px;color:#4a403a;margin-top:2px">' + cur.note + '</div></div>' +
        '<div style="display:flex;flex-direction:column;gap:6px">' +
          (cObj ? '<button class="btn-sketch" style="font-size:13px;padding:5px 12px" onclick="openGuideById(\'' + cObj.id + '\')">📖 Досье героя</button>' : '') +
          '<button class="btn-sketch" style="font-size:13px;padding:5px 12px;background:#ffe07d !important" onclick="closeSubPages();openGachaModal()">🧮 Посчитать крутки</button>' +
        '</div></div>';
    })() +
    
    (function() {
      if (calServer !== "glb") return "";
      const ch5Start = new Date(2026, 11, 10, 4, 59, 0);
      const ch5End = new Date(2026, 11, 30, 23, 59, 0);
      const nowMs = Date.now();
      if (nowMs > ch5End.getTime()) return "";
      const isLive = nowMs >= ch5Start.getTime();
      const targetMs = isLive ? ch5End.getTime() : ch5Start.getTime();
      const daysLeft = Math.max(1, Math.ceil((targetMs - nowMs) / 86400000));
      const badgeTop = isLive
        ? '<span class="ch5-badge-live">🔥 ГЛАВА 5 В ИГРЕ • ОСТАЛОСЬ ' + daysLeft + ' ДН.</span>'
        : '<span class="ch5-badge-soon">✨ АНОНС ГЛАВЫ 5 • СТАРТ ЧЕРЕЗ ' + daysLeft + ' ДН. (10 ДЕКАБРЯ)</span>';
      return '<div class="ch5-spotlight-banner">' +
        '<div class="ch5-avas">' +
          '<img src="img/character-cards/모토하·청광.webp" title="Мотоха Арай (Афина)">' +
          '<img src="img/character-cards/아란.webp" title="Аран Хирано (4★)" style="margin-left:-12px;transform:rotate(4deg)">' +
        '</div>' +
        '<div style="flex:1;min-width:230px">' +
          '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:5px">' +
            badgeTop +
            '<span class="ch5-patch-pill">ПАТЧ 5.0.1 • 10.12 – 30.12.2026</span>' +
          '</div>' +
          '<div style="font-size:20px;font-weight:900;color:#231f20;line-height:1.2">★ Глава 5: Мотоха Арай (Афина) и Аран Хирано (4★)</div>' +
          '<div style="font-size:13.5px;color:#4a3f3a;margin-top:3px">Главное сюжетное обновление Global! Воительница света Афина и дебаффер Аран вступают в отряд.</div>' +
          '<div style="margin-top:6px;background:rgba(255,253,248,0.88);border-left:3.5px solid #d92b3a;border-radius:6px;padding:4px 10px;font-size:13px;color:#b51f2c;font-weight:700">✎ Заметка Аран: Моя лучшая подруга Мотоха наконец-то выходит в образе Афины, и мы вступаем в Главу 5 вместе! Я уже оставила для неё самую красивую страницу в альбоме ♥</div>' +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px">' +
          '<button class="btn-sketch" style="font-size:12.5px;padding:5px 10px;background:#fffdf8 !important" onclick="openGuideById(\'모토하·청광\')">⚡ Досье Афины</button>' +
          '<button class="btn-sketch" style="font-size:12.5px;padding:5px 10px;background:#fff0f4 !important;border-color:#d92b3a" onclick="openGuideById(\'아란\')">✎ Досье Аран</button>' +
        '</div>' +
      '</div>';
    })() +
    '<div style="display:flex;align-items:center;gap:14px;background:linear-gradient(120deg,#fffdf8 0%,#ffe9ec 55%,#fff4d2 100%);border:2.5px solid #231f20;border-radius:14px;padding:10px 16px;margin-bottom:14px;box-shadow:4px 4px 0 #d92b3a"><img src="aran/10.png" style="width:62px;height:62px;object-fit:contain;flex-shrink:0"><div style="flex:1"><div style="display:inline-block;background:#d92b3a;color:#fff;font-size:11px;font-weight:900;padding:2px 8px;border-radius:5px;margin-bottom:4px">✦ ЛИЧНЫЙ ДНЕВНИК РИКО И АРАН • РАСПИСАНИЕ БАННЕРОВ</div><div style="font-size:14px;color:#231f20;line-height:1.35">«Я сверила все даты выходов и реранов для <b>Китая (CN)</b>, <b>Кореи (KR)</b> и <b>Global</b>! Выбирай нужный сервер, фильтруй любимых героев и жми <b>Накопить к баннеру</b>, чтобы сразу посчитать гемы.»</div></div><img src="doodles/c (12).png" style="width:46px;height:46px;flex-shrink:0"></div>' + buildCharDossierHtml(allEvents) +
    '<div class="cal-grid">' + gridHtml + '</div>' +
    '<div class="guide-section"><h3>Ближайшие и активные баннеры (' + MONTHS_RU[calMonth] + ' ' + calYear + ')</h3><div class="cal-summary-list">' + cardsHtml + '</div></div>' +
    '<div style="margin-top:18px;background:#fffdf8;border:2.5px dashed #d92b3a;border-radius:14px;padding:12px 18px;display:flex;align-items:center;justify-content:space-between;gap:14px;box-shadow:4px 4px 0 rgba(217,43,58,0.18)">' +
      '<div style="display:flex;align-items:center;gap:12px"><img src="aran/10.png" style="width:56px;height:56px;object-fit:contain;flex-shrink:0"><div style="font-size:14.5px;color:#231f20;line-height:1.38"><b style="color:#d92b3a">✎ Памятка Рико и Аран по расписанию:</b> «Крупные обновления и новые баннеры стартуют по четвергам в 07:00 МСК, а дни рождения героев отмечены в ячейках — нажимай на иконку, чтобы открыть досье!»</div></div>' +
      '<img src="doodles/c (12).png" class="aran-doodle-badge" style="width:46px;height:46px;flex-shrink:0"></div>' +
    '';
  window.scrollTo(0, 0);
}
const _origCloseSubPages = window.closeSubPages;
window.closeSubPages = function() {
  const el = document.getElementById("calendarFullPage");
  if (el) el.remove();
  if (typeof _origCloseSubPages === "function") _origCloseSubPages();
};

window.addEventListener("DOMContentLoaded", function() {
  const nav = document.querySelector(".top-links");
  if (nav && !document.getElementById("calNavBtn")) {
    const b = document.createElement("button");
    b.id = "calNavBtn";
    b.className = "btn-sketch";
    b.textContent = "📅 Календарь";
    b.onclick = function() { window.openCalendarModal(); };
    nav.insertBefore(b, nav.lastElementChild);
  }
});

(function() {
  if (document.getElementById("calGridFixCss")) return;
  const s = document.createElement("style");
  s.id = "calGridFixCss";
  s.textContent = [
        ".ch5-spotlight-banner { position: relative; display: flex; flex-wrap: wrap; align-items: center; gap: 16px; background: linear-gradient(125deg, #fffdf6 0%, #fff2cc 48%, #ffe4ec 100%); border: 3px solid #231f20; border-radius: 16px; padding: 14px 18px; margin-bottom: 16px; box-shadow: 6px 6px 0 #d92b3a, inset 0 0 24px rgba(255,215,102,0.45); }",
    ".ch5-avas { display: flex; align-items: center; flex-shrink: 0; }",
    ".ch5-avas img { width: 66px; height: 82px; object-fit: cover; object-position: top center; border-radius: 10px; border: 2.5px solid #231f20; box-shadow: 3px 4px 0 #d92b3a; transform: rotate(-3deg); background: #fff; }",
    ".ch5-badge-live { background: #d92b3a; color: #fff; font-size: 11.5px; font-weight: 900; padding: 2px 10px; border-radius: 6px; letter-spacing: 0.4px; }",
    ".ch5-badge-soon { background: #231f20; color: #ffe07d; border: 1.5px solid #e09f1f; font-size: 11.5px; font-weight: 900; padding: 2px 10px; border-radius: 6px; letter-spacing: 0.4px; }",
    ".ch5-patch-pill { background: #ffe07d; color: #231f20; border: 1.5px solid #231f20; font-size: 11.5px; font-weight: 900; padding: 1px 8px; border-radius: 6px; }",
    ".cal-page-top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 14px; padding-bottom: 10px; border-bottom: 2px dashed #c4b9a8; }",
    ".cal-toolbar { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }",
    ".cal-srv-switch { display: inline-flex; border: 2px solid #231f20; border-radius: 8px; overflow: hidden; }",
    ".cal-srv-btn { border: none; background: #fffdf8; padding: 6px 12px; font-weight: 800; font-size: 13px; }",
    ".cal-srv-btn.active { background: #d92b3a; color: #fff; }",
    ".cal-nav-group { display: inline-flex; align-items: center; gap: 6px; }",
    ".cal-month-title { min-width: 135px; text-align: center; font-weight: 900; font-size: 17px; }",
    ".cal-live-now-card { display: flex; flex-wrap: wrap; align-items: center; gap: 14px; background: linear-gradient(125deg, #fffdf8 0%, #ffe8ec 65%, #fff6d6 100%); border: 2.5px solid #231f20; border-left: 8px solid #d92b3a; border-radius: 14px; padding: 12px 16px; margin-bottom: 14px; box-shadow: 5px 5px 0 rgba(217,43,58,0.24); }",
    ".cal-live-ava { width: 62px; height: 76px; object-fit: cover; object-position: top center; border-radius: 10px; border: 2px solid #231f20; box-shadow: 3px 3px 0 #d92b3a; transform: rotate(-2deg); flex-shrink: 0; }",
    ".cal-bday-pill { display: flex; align-items: center; gap: 5px; background: linear-gradient(90deg, #fff4d4, #ffe6f0); border: 1.5px solid #e09f1f; border-radius: 99px; padding: 2px 7px 2px 3px; margin-bottom: 4px; font-size: 10.5px; font-weight: 800; color: #7a4b00; box-shadow: 1px 2px 0 rgba(224,159,31,0.28); transition: transform 0.15s; }",
    ".cal-bday-pill:hover { transform: scale(1.04); background: #ffe07d; }",
    ".cal-bday-pill img { width: 22px; height: 22px; border-radius: 50%; object-fit: cover; object-position: top center; border: 1.5px solid #231f20; flex-shrink: 0; }",
    ".cal-ev-start { position: relative !important; }",
    ".cal-ev-start::before { content: ''; position: absolute; top: -6px; left: 50%; transform: translateX(-50%) rotate(-2deg); width: 36px; height: 9px; background: rgba(217,43,58,0.45); border-radius: 2px; }",
    ".cal-ev-start.is-rerun::before { background: rgba(43,122,155,0.45); transform: translateX(-50%) rotate(2deg); }",
    ".cal-grid { display: grid !important; grid-template-columns: repeat(7, minmax(0, 1fr)) !important; gap: 8px !important; margin-bottom: 18px !important; }",
    ".cal-dow { background: #231f20; color: #fbf5e8; text-align: center; font-weight: 900; padding: 6px 4px; border-radius: 7px; font-size: 13.5px; }",
    ".cal-cell { min-height: 112px; background: #fffdf8; border: 2px solid #2b2623; border-radius: 9px; padding: 6px; display: flex; flex-direction: column; justify-content: space-between; box-shadow: 2px 3px 0 rgba(35,31,32,0.16); transition: opacity .15s; }",
    ".cal-cell.empty { background: rgba(255,253,248,0.45); border-style: dashed; align-items: center; justify-content: center; }",
    ".cal-cell.today { border-color: #d92b3a; box-shadow: 3px 4px 0 #d92b3a; background: #fff7f8; }",
    ".cal-cell.dimmed { opacity: 0.28; }",
    ".cal-day-num { display: flex; justify-content: space-between; align-items: center; font-weight: 900; font-size: 14px; margin-bottom: 4px; }",
    ".cal-today-tag { background: #d92b3a; color: #fff; font-size: 9.5px; padding: 1px 5px; border-radius: 4px; }",
    ".cal-holiday-pill { background: #fff3cd; border: 1px solid #d97706; color: #92400e; font-size: 10.5px; font-weight: 800; padding: 1px 5px; border-radius: 5px; margin-bottom: 4px; text-align: center; }",
    ".cal-ev-start { display: flex; gap: 6px; align-items: center; background: #ffe8eb; border: 1.5px solid #d92b3a; border-radius: 7px; padding: 4px; }",
    ".cal-ev-start.is-rerun { background: #e6f4f8; border-color: #2b7a9b; }",
    ".cal-ev-ava { width: 34px; height: 42px; object-fit: cover; object-position: top center; border-radius: 5px; border: 1px solid #231f20; flex-shrink: 0; }",
    ".cal-ev-info { min-width: 0; font-size: 11px; line-height: 1.2; }",
    ".cal-ev-info b { display: block; overflow: hidden; text-overflow: ellipsis; }",
    ".cal-ev-badge { display: inline-block; background: #d92b3a; color: #fff; font-size: 9.5px; font-weight: 900; padding: 1px 5px; border-radius: 4px; margin-bottom: 2px; }",
    ".cal-ev-badge.rerun { background: #2b7a9b; }",
    ".cal-ev-bar { background: #f3ece0; border: 1px solid #b8aa96; border-radius: 5px; padding: 2px 5px; font-size: 10.5px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }",
    ".cal-ev-bar.rerun { background: #e6f4f8; border-color: #74c2d4; color: #1b556e; }",
    ".cal-ev-bar.end { border-color: #d92b3a; font-weight: 900; }",
    ".cal-summary-list { display: grid; grid-template-columns: repeat(auto-fit, minmax(310px, 1fr)); gap: 12px; }",
    ".cal-summary-card { display: flex; gap: 12px; align-items: center; background: #fffdf8; border: 2px solid #231f20; border-radius: 10px; padding: 10px 12px; box-shadow: 3px 3px 0 #d92b3a; }",
    ".cal-summary-card.is-rerun { box-shadow: 3px 3px 0 #2b7a9b; border-color: #2b7a9b; }",
    ".cal-summary-card img { width: 64px; height: 80px; object-fit: cover; object-position: top center; border-radius: 7px; border: 1.5px solid #231f20; flex-shrink: 0; }"
  ].join("\n");
  document.head.appendChild(s);
})();




