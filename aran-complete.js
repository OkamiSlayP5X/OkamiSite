window.aranPromoSrv = window.aranPromoSrv || "glb";
window.P5X_PROMO_BY_SRV = {
  glb: [
    { code: "P5XGLOBAL", reward: "100 Мета-самоцветов + Журналы опыта", tag: "Активен" },
    { code: "PHANTOMX", reward: "100 Мета-самоцветов + Кониси-монеты", tag: "Активен" }
  ],
  cn: [
    { code: "P5X552DREAM", reward: "150 Мета-самоцветов (к патчу 5.5.2)", tag: "CN 5.5.2" },
    { code: "P5X666", reward: "Стартовый набор ресурсов + 10 000 монет", tag: "Постоянный" },
    { code: "P5X888", reward: "Материалы возвышения Персон и оружия", tag: "Постоянный" }
  ],
  kr: [
    { code: "P5XKRGIFT", reward: "100 Мета-самоцветов + Энергия (Кофе)", tag: "KR Сервер" },
    { code: "PHANTOMXKR", reward: "Набор материалов прокачки Фантомов", tag: "Активен" }
  ],
  tw: [
    { code: "P5XTWGIFT", reward: "100 Мета-самоцветов + Напитки бодрости", tag: "TW Сервер" },
    { code: "PHANTOMXTW", reward: "Набор монет и опыта Персон", tag: "Активен" }
  ]
};
window.renderAranPromoCard = function(srv) {
  if (srv) window.aranPromoSrv = srv;
  var cur = window.aranPromoSrv || "glb";
  var host = document.getElementById("aranPromoBoxHost");
  if (!host) return;
  var tabs = [
    ["glb", "🌍 Global"],
    ["cn", "🇨🇳 CN"],
    ["kr", "🇰🇷 KR"],
    ["tw", "🇹🇼 TW"]
  ].map(function(t) {
    return '<button type="button" class="apromo-srv-tab' + (cur === t[0] ? ' active' : '') + '" onclick="renderAranPromoCard(\'' + t[0] + '\')">' + t[1] + '</button>';
  }).join("");
  var list = window.P5X_PROMO_BY_SRV[cur] || [];
  var rows = list.map(function(item) {
    return '<div class="apromo-code-row">' +
      '<div style="min-width:0">' +
        '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">' +
          '<code style="font-weight:900;font-size:15px;letter-spacing:0.5px">' + item.code + '</code>' +
          '<span style="background:rgba(255,224,125,0.18);color:#ffe07d;border:1px solid #ffe07d;font-size:10px;font-weight:800;padding:0 5px;border-radius:4px">' + item.tag + '</span>' +
        '</div>' +
        '<div class="apromo-reward-sub">' + item.reward + '</div>' +
      '</div>' +
      '<button type="button" class="btn-sketch aran-promo-btn" data-code="' + item.code + '" style="background:#d92b3a !important;color:#fff !important;font-size:12px;padding:4px 10px;flex-shrink:0" onclick="navigator.clipboard.writeText(\'' + item.code + '\');this.textContent=\'Готово ✓\';var b=this;setTimeout(function(){b.textContent=\'Копировать\';},1800)">Копировать</button>' +
    '</div>';
  }).join("");
  host.innerHTML =
    '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px">' +
      '<b style="font-size:20px;color:#231f20">★ Свежие промокоды P5X</b>' +
      '<span style="font-size:11.5px;font-weight:800;color:#7a4b00">Ввод: Меню → Промокод</span>' +
    '</div>' +
    '<div class="apromo-tabs-row">' + tabs + '</div>' +
    '<div>' + rows + '</div>';
};

function getGameSeriesLogoHtml(c) {
  const id = String((c && (c.imgKey || c.id)) || "");
  const name = String((c && c.name) || "").toLowerCase();
  const P3R_IDS = new Set(["liz", "유키 마코토", "유카리", "준페이", "사나다", "미츠루", "후카", "아이기스", "코로마루", "코토네"]);
  const P5D_IDS = new Set(["렌·댄싱 스타", "안·댄싱 스타", "모르가나·댄싱 스타"]);
  const P5R_IDS = new Set(["카스미", "아케치"]);
  const P5_IDS  = new Set(["렌", "안", "류지", "모르가나", "유스케", "마코토", "후타바", "하루", "J&C"]);

  let src = "img/etc/p5x.png";
  let dark = false;

  if (P3R_IDS.has(id) || /макото юки|юкари|дзюнп|джунп|акихик|мицур|фуук|айгис|коромару|котонэ сиоми|элизабет/.test(name)) {
    src = "img/etc/p3r.png";
    dark = true;
  } else if (P5D_IDS.has(id) || /танцор|dancing|p5d/.test(name)) {
    src = "img/etc/p5d.png";
  } else if (P5R_IDS.has(id) || /касуми|акечи/.test(name)) {
    src = "img/etc/p5r.png";
  } else if (P5_IDS.has(id)) {
    src = "img/etc/p5.png";
  }

  return '<div class="game-series-logo-wrap' + (dark ? ' dark-bg' : '') + '"><img src="' + src + '" alt="Series Logo"></div>';
}


window.openAranPhotoZoom = function(src, cap) {
  var old = document.getElementById("aranPhotoZoomBox");
  if (old) old.remove();
  var box = document.createElement("div");
  box.id = "aranPhotoZoomBox";
  box.className = "ad-lightbox";
  box.onclick = function() { box.remove(); };
  box.innerHTML = '<img src="' + src + '"><span>' + (cap || "") + ' (нажми в любое место, чтобы закрыть)</span>';
  document.body.appendChild(box);
};

(function() {
  const CODENAME_FILES = {
    "MATOI": "img/codename/c (1).jpg", "RIN": "img/codename/c (2).jpg",
    "VIOLET": "img/codename/c (3).jpg", "TURBO": "img/codename/c (4).jpg",
    "CROW": "img/codename/c (5).jpg", "ANGE": "img/codename/c (6).jpg",
    "MAKOTO": "img/codename/c (7).jpg", "YUKARI": "img/codename/c (8).jpg",
    "AKIHIKO": "img/codename/c (9).jpg", "MIKU": "img/codename/c (10).jpg",
    "MARIAN_SUMMER": "img/codename/c (11).jpg", "PUPPET_SUMMER": "img/codename/c (12).jpg",
    "BERRY": "img/codename/c (13).jpg", "BLITZ": "img/codename/c (14).jpg",
    "BUI": "img/codename/c (15).jpg", "KOTONE": "img/codename/c (16).jpg",
    "MITSURU": "img/codename/c (17).jpg", "FUUKA": "img/codename/c (18).jpg",
    "LUCE": "img/codename/c (19).jpg", "SOY": "img/codename/c (20).jpg",
    "JUNPEI": "img/codename/c (21).jpg", "CLOSER": "img/codename/c (22).jpg",
    "KOROMARU": "img/codename/c (24).jpg", "AEGIS": "img/codename/c (25).jpg",
    "PINKY": "img/codename/c (26).jpg", "CHORD_SUMMER": "img/codename/c (27).jpg",
    "BERRY_SUMMER": "img/codename/c (28).jpg", "ANRI": "img/codename/c (29).jpg",
    "ORACLE": "img/codename/c (30).jpg", "FLEURET": "img/codename/c (31).jpg",
    "SEPIA": "img/codename/c (32).jpg", "SKULL": "img/codename/c (33).jpg",
    "CATTLE": "img/codename/c (35).jpg",
    "YUKI": "img/codename/c (36).jpg", "LEON": "img/codename/c (38).jpg",
    "RIDDLE": "img/codename/c (39).jpg", "KEY": "img/codename/c (40).jpg",
    "OKYANN": "img/codename/c (41).jpg", "MARIAN": "img/codename/c (42).jpg",
    "VINO": "img/codename/c (43).jpg", "PHOEBE": "img/codename/c (44).jpg",
    "CHORD": "img/codename/c (45).jpg", "CLOSER_SUMMER": "img/codename/c (46).jpg",
    "MOKO_SUMMER": "img/codename/c (47).jpg", "MESSA": "img/codename/c (48).jpg",
    "CHERISH": "img/codename/c (49).jpg", "J&C": "img/codename/c (50).jpg",
    "MONT": "img/codename/c (51).jpg", "HOWLER": "img/codename/c (52).jpg",
    "WIND": "img/codename/c (53).jpg", "JOKER": "img/codename/c (55).jpg"
  };

  const MASCOTS = {
    home: { src: "img/aran_main.png", w: "404px", left: "6px", bottom: "0px", top: "82px", big: true, pos: "48% 18%", theme: "pink" },
    drafts: { src: "img/aran_desk.png", fallback: "img/aran_main.png", w: "404px", left: "6px", bottom: "0px", top: "82px", big: true, pos: "50% 22%", theme: "pink" },
    teams: { src: "img/motoha_mascot.png", w: "404px", left: "6px", bottom: "0px", top: "82px", big: true, pos: "50% 18%", theme: "gold" },
    tier: { src: "img/merope_mascot.png", w: "404px", left: "6px", bottom: "0px", top: "82px", big: true, pos: "50% 18%", theme: "velvet" },
    gacha: { src: "img/lufel_mascot.png", w: "404px", left: "6px", bottom: "0px", top: "82px", big: true, pos: "50% 18%", theme: "gold" },
    calendar: { src: "img/riko_big.png", fallback: "img/aran_main.png", w: "404px", left: "6px", bottom: "0px", top: "82px", big: true, pos: "50% 18%", theme: "pink" },
    revelations: { src: "img/revelations_mascot.png", fallback: "img/aran_main.png", w: "404px", left: "6px", bottom: "0px", top: "82px", big: true, pos: "50% 18%", theme: "velvet" },
    gallery: { src: "img/shoki_mascot.png", fallback: "img/aran_main.png", w: "404px", left: "6px", bottom: "0px", top: "82px", big: true, pos: "50% 18%", theme: "pink" },
    contacts: { src: "img/ichigo_mascot.png", w: "404px", left: "6px", bottom: "0px", top: "82px", big: true, pos: "50% 18%", theme: "gothic" }
  };

  const KR_FIX = {
    "미쿠": "Хацунэ Мику", "나루미": "Наруми Насимото", "사나다": "Акихико Санада",
    "루우나": "Руна Догензака", "마나카": "Манака Нагао", "코토네": "Котонэ Шиоми",
    "미오": "Мио Нацукава", "키라": "Кира Китазато", "유우미": "Юуми Сиина",
    "이치고": "Ичиго Шикано", "미츠루": "Мицуру Кириджо", "후카": "Фуука Ямагиши",
    "희망": "Надежда", "실망": "Разочарование", "지혜": "Мудрость", "신뢰": "Доверие",
    "풍요": "Изобилие", "변화": "Перемена", "초월": "Превосходство", "창조": "Созидание"
  };

  const GLOSSARY_DICT = {
      "аккорд": "Особый музыкальный заряд Хацунэ Мику (макс. 3 разных типа). Каждый полученный Аккорд повышает Атаку команды на 12% и крит. урон на 3% (сигнатура). Собрав 3 разных Аккорда, Мику запускает [Виртуальный Концерт].",
  "аккорда": "Особый музыкальный заряд Хацунэ Мику (Фиолетовый, Жёлтый или Красный). Собрав 3 разных Аккорда, Мику запускает [Виртуальный Концерт].",
  "аккорды": "Особые музыкальные заряды Хацунэ Мику (Фиолетовый, Жёлтый и Красный). Расходуются для запуска [Виртуального Концерта].",
  "фиолетовый аккорд": "Музыкальный заряд Мику (песня «Небеса»): повышает Пенетрацию отряда (до +11%) и восстанавливает 30% HP союзникам.",
  "фиолетового аккорда": "Музыкальный заряд Мику (песня «Небеса»): повышает Пенетрацию отряда (до +11%) и восстанавливает 30% HP союзникам.",
  "жёлтый аккорд": "Музыкальный заряд Мику (песня «Весенний шторм»): повышает Крит. урон отряда (до +18.3%) и урон по уязвимостям (до +5.9%).",
  "жёлтого аккорда": "Музыкальный заряд Мику (песня «Весенний шторм»): повышает Крит. урон отряда (до +18.3%) и урон по уязвимостям (до +5.9%).",
  "красный аккорд": "Музыкальный заряд Мику (песня «Игра с огнём»): повышает Крит. урон (до +22.0%) и Крит. шанс отряда (до +11.0%).",
  "красного аккорда": "Музыкальный заряд Мику (песня «Игра с огнём»): повышает Крит. урон (до +22.0%) и Крит. шанс отряда (до +11.0%).",
  "виртуальный концерт": "Особый режим Хацунэ Мику (активируется за 3 разных Аккорда): меняет сцену на «Ghost Rule», останавливает врагов, даёт отряду 2 доп. хода, продлевает баффы Мику на 2 хода, заливает 35 SP и повышает общий урон команды на 24%.",
  "виртуального концерта": "Особый режим Хацунэ Мику (активируется за 3 разных Аккорда): меняет сцену на «Ghost Rule», останавливает врагов, даёт отряду 2 доп. хода, продлевает баффы Мику на 2 хода, заливает 35 SP и повышает общий урон команды на 24%.",
  "виртуальном концерте": "Особый режим Хацунэ Мику: меняет сцену на «Ghost Rule», даёт отряду 2 доп. хода, продлевает баффы Мику на 2 хода, заливает 35 SP и повышает общий урон команды на 24%.",
    "неугасимая завеса": "Особый складывающийся статус Аран Хирано (Люмина): усиливает её двойной стихийный урон, пробитие защиты и защищает при смене обликов.",
  "неугасимой завесы": "Особый складывающийся статус Аран Хирано (Люмина): усиливает её двойной стихийный урон и пробитие защиты.",
  "неугасимую завесу": "Особый складывающийся статус Аран Хирано (Люмина): усиливает её двойной стихийный урон и пробитие защиты.",
  "лунный партнёр": "Выбранный Котонэ Шиоми (P3R) основной дамагер отряда: получает копию до 60%–75% активных баффов других союзников, усиление крит. урона и авто-ульту во время [Колеса Фортуны].",
  "лунного партнёра": "Выбранный Котонэ Шиоми (P3R) основной дамагер отряда: получает перенос баффов отряда, усиление крит. урона и авто-ульту в [Колесе Фортуны].",
  "лунному партнёру": "Выбранный Котонэ Шиоми (P3R) основной дамагер отряда: получает перенос баффов отряда и усиление крит. урона.",
  "колесо фортуны": "Особый режим Котонэ Шиоми (P3R): даёт 2 доп. действия подряд в свой ход, продлевает длительность баффов на [Лунном партнёре], вызывает его авто-ульту и погружает Котонэ в сон на 2 хода (1 ход на A4).",
  "колесе фортуны": "Особый режим Котонэ Шиоми (P3R): 2 доп. действия подряд, продление баффов и авто-ульта [Лунного партнёра], после чего Котонэ засыпает на 2 хода.",
  "колеса фортуны": "Особый режим Котонэ Шиоми (P3R): 2 доп. действия подряд, перенос баффов и авто-ульта [Лунного партнёра].",
    "сила уз": "Складывающийся бафф Котонэ Шиоми (P3R) для [Лунного партнёра] (до 10 стаков): повышает Атаку (до +50%), Пенетрацию (до +15%) и Крит. урон (до +50%).",
  "силы уз": "Складывающийся бафф Котонэ Шиоми (P3R) для [Лунного партнёра] (до 10 стаков): повышает Атаку (до +50%), Пенетрацию (до +15%) и Крит. урон (до +50%).",
    "вечного покрова": "Особый защитно-атакующий статус Аран Хирано (Люмина): усиливает её двойной урон (Свет/Проклятье) и пробитие защиты.",
  "вечный покров": "Особый защитно-атакующий статус Аран Хирано (Люмина): усиливает её двойной урон (Свет/Проклятье) и пробитие защиты.",
  "воля": "Боевой ресурс Аран Хирано: накапливается от её навыков и усиливает критический и стихийный урон.",
  "зеркало мести": "Особый контратакующий статус Аран Хирано (4★): отражает часть урона и усиливает её следующую атаку Проклятьем.",
  "зеркала месть": "Особый контратакующий статус Аран Хирано (4★): отражает часть урона и усиливает её следующую атаку Проклятьем.",
  "грех": "Уникальный дебафф Аран Хирано (4★) на враге: усиливает её урон Проклятьем и запускает дополнительные эффекты навыков.",
  "дурная карма": "Уникальный дебафф Аран Хирано (4★): снижает защиту и повышает получаемый врагом урон.",
  "злого кармы": "Уникальный дебафф Аран Хирано (4★): снижает защиту и повышает получаемый врагом урон.",
  "вспышка": "Особый заряд Мотохи Арай (Афина / Closer • Lumina): усиливает её цепные удары Молнией и пробитие защиты.",
  "копьё света": "Режим атаки Света Мотохи Арай (Афина): усиливает её урон по одиночной цели.",
  "копья света": "Режим атаки Света Мотохи Арай (Афина): усиливает её урон по одиночной цели.",
  "копьё тени": "Режим атаки Проклятья Мотохи Арай (Афина): усиливает её массовый и пробивающий урон.",
  "поток света": "Усиливающий статус Мотохи Арай (Афина): увеличивает её скорость и критический урон.",
  "потока света": "Усиливающий статус Мотохи Арай (Афина): увеличивает её скорость и критический урон.",
  "решительная дева": "Боевое состояние Мотохи Арай (Афина): повышает силу атаки и шанс крит. попадания.",
  "чудо-лодка ичиго": "Особый режим Ичиго Шикано (Лето): переводит отряд на борт Чудо-Лодки, удерживая HP союзников на 1 ед. под мощным щитом и давая огромные баффы урона.",
  "чудо-лодки ичиго": "Особый режим Ичиго Шикано (Лето): удерживает HP союзников на 1 ед. под мощным щитом и даёт огромные баффы урона.",
  "чудо-лодку ичиго": "Особый режим Ичиго Шикано (Лето): удерживает HP союзников на 1 ед. под мощным щитом и даёт огромные баффы урона.",
  "иллюзорная печать": "Уникальный заряд Ичиго Шикано (Лето): накапливается от навыков Психо и усиливает её командные баффы и щиты.",
  "иллюзорную печать": "Уникальный заряд Ичиго Шикано (Лето): накапливается от навыков Психо и усиливает её командные баффы и щиты.",
  "режим оргии": "Особый боевой режим Айгис (P3R): расходует энергию Теургии для резкого усиления огнестрельного и физического урона.",
  "режима оргии": "Особый боевой режим Айгис (P3R): расходует энергию Теургии для резкого усиления огнестрельного и физического урона.",
  "быстрый удар": "Усиленная серия выстрелов Айгис (P3R), активируемая после основных навыков.",
  "быстрого удара": "Усиленная серия выстрелов Айгис (P3R), активируемая после основных навыков.",
  "форма фантома": "Особый танцевальный режим Рена Амамии (P5D): усиливает его крит. урон, скорость и дополнительные атаки.",
  "форму фантома": "Особый танцевальный режим Рена Амамии (P5D): усиливает его крит. урон, скорость и дополнительные атаки.",
  "фантомной форме": "Особый танцевальный режим Рена Амамии (P5D): усиливает его крит. урон, скорость и дополнительные атаки.",
  "рапсодический бит": "Музыкальный заряд Рена Амамии (P5D) и Анн Такамаки (P5D): тратится на усиление танцевальных комбо.",
  "рапсодического бита": "Музыкальный заряд Рена Амамии (P5D) и Анн Такамаки (P5D): тратится на усиление танцевальных комбо.",
  "пирровый шаг": "Танцевальный заряд Анн Такамаки (P5D): повышает её огненный урон и открывает усиленный финал.",
  "шаг": "Танцевальный заряд Анн Такамаки (P5D) или Касуми Ёшизавы: усиливает урон и криты при накоплении.",
  "шаги": "Танцевальные заряды Анн Такамаки (P5D) или Касуми Ёшизавы: усиливают урон и криты при накоплении.",
  "звёздные баллы": "Сценический ресурс Наруми Насимото: накапливается от навыков и усиливает её Психо-атаки и баффы айдола.",
  "звёздных балла": "Сценический ресурс Наруми Насимото: накапливается от навыков и усиливает её Психо-атаки и баффы айдола.",
  "звёздных баллов": "Сценический ресурс Наруми Насимото: накапливается от навыков и усиливает её Психо-атаки и баффы айдола.",
  "летнее небо": "Особая сцена Аяки Сакаи (Лето): усиливает урон Ветра и ускоряет зарядку Хайлайта / Теургии отряда.",
  "летнего неба": "Особая сцена Аяки Сакаи (Лето): усиливает урон Ветра и ускоряет зарядку Хайлайта / Теургии отряда.",
  "верный вой": "Боевой статус Коромару: усиливает огненные и проклятые атаки по отмеченной цели.",
  "снижение атрибута": "Дебафф Коромару на враге: понижает сопротивления и увеличивает получаемый стихийный урон.",
  "владелец": "Выбранный Коромару союзник: получает бонусы к атаке и совместные атаки от Коромару.",
  "владельца": "Выбранный Коромару союзник: получает бонусы к атаке и совместные атаки от Коромару.",
    "счёт жара": "Комбо-серия Анн Такамаки (P5D): объединяет выбранные в [Постановке] [Шаги] (до 10 шт.) в единый мощный удар Персоны.",
  "счёта жара": "Комбо-серия Анн Такамаки (P5D): объединяет выбранные в [Постановке] [Шаги] в единый мощный удар Персоны.",
  "счёте жара": "Комбо-серия Анн Такамаки (P5D): объединяет выбранные в [Постановке] [Шаги] в единый мощный удар Персоны.",
  "воодушевление": "Боевой заряд Анн Такамаки (P5D) (до 12 стаков): накапливается от [Пиррового Шага] (25 SP, +1) и [Пиро-вихря] (50 SP, +2), тратится по 4 стака на [Огненный Финал].",
  "воодушевления": "Боевой заряд Анн Такамаки (P5D) (до 12 стаков): тратится по 4 стака на активацию [Огненного Финала].",
  "постановка": "Особый режим хода Анн Такамаки (P5D): позволяет выстроить цепочку до 10 [Шагов] за запас SP перед атакой.",
  "постановку": "Особый режим хода Анн Такамаки (P5D): позволяет выстроить цепочку до 10 [Шагов] за запас SP перед атакой.",
  "постановки": "Особый режим хода Анн Такамаки (P5D): позволяет выстроить цепочку до 10 [Шагов] за запас SP перед атакой.",
  "огненный финал": "Завершающий огненный удар Анн Такамаки (P5D) за 4 стака [Воодушевления]: наносит огромный урон и повышает Пенетрацию.",
  "огненного финала": "Завершающий огненный удар Анн Такамаки (P5D) за 4 стака [Воодушевления].",
  "огненный финал: бис": "Бонусный финальный удар Анн Такамаки (P5D) на A6: срабатывает бесплатно без затрат SP и [Воодушевления] со 180% уроном.",
  "обаяние": "Пассивный навык Анн Такамаки (P5D): снижает исцеление врагов со статусом [Горение] на 50% и повышает получаемый ими урон на 24% (удваивается от HIGHLIGHT).",
    "радушный приём": "Массовый режим Руны Догензаки (получается от [Приветственных объятий]): открывает АоЕ-вариант [Гав-Гав-Пламя] с усилением стихийного урона по всем врагам.",
  "радушного приёма": "Массовый режим Руны Догензаки: открывает АоЕ-вариант [Гав-Гав-Пламя] с усилением стихийного урона по всем врагам.",
  "яростное преследование": "Соло-режим Руны Догензаки (получается от [Яростного лая]): открывает одиночный вариант [Гав-Гав-Пламя] с огромным усилением урона от Резонанса.",
  "яростного преследования": "Соло-режим Руны Догензаки: открывает одиночный вариант [Гав-Гав-Пламя] с усилением урона от Резонанса.",
  "гав-гав-пламя": "Главный дебаффающий навык Руны Догензаки (считается Резонансом): расходует [Радушный приём] или [Яростное преследование], резко повышая входящий урон по целям.",
    "дэ капо": "Особый спецнавык Манаки Нагао (Ange): в конце хода выбранного союзника даёт ему дополнительный ход-перемотку с возвратом HP, SP, стаков и откатов к состоянию на начало предыдущего действия.",
  "музыкальная нота": "Ресурс Манаки Нагао (до 12 стаков): повышает Пенетрацию отряда на 1% за стак и расходуется на усиление баффа [Мелодии шагов] или ускорение лечения.",
  "музыкальной ноты": "Ресурс Манаки Нагао (до 12 стаков): расходуется на усиление баффа [Мелодии шагов] и ускорение лечения.",
  "музыкальных нот": "Ресурс Манаки Нагао (до 12 стаков): каждые 12 полученных нот запускают автоматическое массовое исцеление.",
  "ангельский хор": "Складывающийся бафф сигнатурного оружия Манаки Нагао: повышает урон отряда на 0.7% за стак (до 12 стаков) и даёт +15.3% крит. урона на максимуме.",
    "идол-бизнес": "Особая стойка Наруми Насимото (Pinky) на 2 хода: повышает крит. шанс (+14.6%–17.0%), наносимый урон (+29.3%–34.1%) и даёт +1 [Звёздный балл] в начале хода.",
  "наруру ♪ наруру ♫": "Спецнавык поддержки Вандера для Наруми Насимото: даёт ей 1 доп. действие [Выступление под светом прожектора], +15 SP и активирует бонусные удары [LIVE of LOVE ♪].",
  "выступление под светом прожектора": "Дополнительное действие Наруми Насимото от кнопки Вандера: увеличивает её урон на 36% (Пассивка 1) и удваивает бонус сета Порочность (+24%).",
  "решимость": "Особый статус Аран: увеличивает Атаку на 60% и Урон Уязвимости на 25% на 2 хода.",
    "вечная вуаль": "Щит Аран, блокирующий урон. Продлевается на 2 хода и может стакаться.",
    "дренаж": "Превращает сопротивление стихии в поглощение урона (лечит союзника).",
    "ветренное": "Дебафф Ветра: снижает защиту цели на 10% на 1 ход (до 10 стеков).",
    "горение": "Эффект Огня: наносит периодический огненный урон каждый ход.",
    "шок": "Эффект Электричества: повышает шанс получения критического удара.",
    "заморозка": "Эффект Льда: обездвиживает врага и увеличивает входящий урон.",
    "хайлайт": "Ультимативный приём Фантомного Вора, не расходующий ход.",
    "теургия": "Ультимативная способность героев Persona 3 Reload.",
    "резонанс": "Дополнительная бонус-атака, срабатывающая вне очереди.",
    "свет": "Ресурс Мотохи (Афины): расходуется для активации Хайлайта «Сияние сумерек» и повышает силу атаки «Копья света».",
    "света": "Ресурс Мотохи (Афины): расходуется для активации Хайлайта «Сияние сумерек» и повышает силу атаки «Копья света».",
    "тень": "Ресурс Мотохи (Афины): при расходе в Хайлайте «Сияние сумерек» накладывает на весь отряд защитный щит.",
    "тени": "Ресурс Мотохи (Афины): при расходе в Хайлайте «Сияние сумерек» накладывает на весь отряд защитный щит."
  };
  function resolveDynamicTermDesc(rawTag) {
    const key = String(rawTag || "").trim().toLowerCase();
    if (GLOSSARY_DICT[key]) return GLOSSARY_DICT[key];
    const stem = key.length > 4 ? key.slice(0, -1) : key;
    for (const k in GLOSSARY_DICT) {
      if (k === key || (stem.length > 4 && k.startsWith(stem))) return GLOSSARY_DICT[k];
    }
    const modal = document.getElementById("modalContent");
    if (modal) {
      // 1) Ищем определение вида "[Термин]: описание..." прямо в текстах открытого досье
      const bodies = modal.querySelectorAll(".skill-desc-body, .ritual-item");
      for (let i = 0; i < bodies.length; i++) {
        const lines = (bodies[i].innerText || "").split(/\n+/);
        for (let j = 0; j < lines.length; j++) {
          const m = lines[j].trim().match(/^\[([^\]]+)\]\s*[:：-]\s*(.+)$/);
          if (m) {
            const defKey = m[1].trim().toLowerCase();
            if (defKey === key || (stem.length > 4 && defKey.startsWith(stem))) return m[2].trim();
          }
        }
      }
      // 2) Ищем навык текущего персонажа по названию (например "[Удара грома]" -> навык "Удар грома")
      const skCards = modal.querySelectorAll(".sk-box");
      for (let i = 0; i < skCards.length; i++) {
        const titleEl = skCards[i].querySelector(".skill-card-title");
        const bodyEl = skCards[i].querySelector(".skill-desc-body");
        if (!titleEl || !bodyEl) continue;
        const tLow = titleEl.textContent.trim().toLowerCase();
        if (tLow === key || (stem.length > 4 && tLow.startsWith(stem)) || (tLow.length > 4 && key.startsWith(tLow.slice(0, -1)))) {
          return "Навык «" + titleEl.textContent.trim() + "»: " + bodyEl.innerText.trim().split(/\n+/)[0];
        }
      }
    }
    return null;
  }

  function buildPencilCursorUrl() {
    try {
      const c = document.createElement("canvas");
      c.width = 28; c.height = 28;
      const g = c.getContext("2d");
      g.lineWidth = 2; g.strokeStyle = "#231f20"; g.fillStyle = "#fff8ec";
      g.beginPath(); g.moveTo(2, 26); g.lineTo(9, 24);
      g.lineTo(25, 8); g.lineTo(20, 3); g.lineTo(4, 19);
      g.closePath(); g.fill(); g.stroke();
      g.fillStyle = "#d92b3a";
      g.beginPath(); g.moveTo(20, 3); g.lineTo(25, 8);
      g.lineTo(27, 6); g.lineTo(22, 1); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = "#231f20";
      g.beginPath(); g.moveTo(2, 26); g.lineTo(6, 25);
      g.lineTo(3, 22); g.closePath(); g.fill();
      return 'url("' + c.toDataURL("image/png") + '") 2 26';
    } catch (e) { return "82px"; }
  }

  function injectMasterStyles() {
    if (document.getElementById("aranCleanMasterCss")) return;
    const fl = document.createElement("link");
    fl.rel = "stylesheet";
      ""
    document.head.appendChild(fl);

    const penUrl = buildPencilCursorUrl();
    const st = document.createElement("style");
    st.id = "aranCleanMasterCss";
    st.textContent = [
      "*, *::before, *::after { cursor: " + penUrl + ", auto !important; }",
      "body, button, input, select, textarea { font-family: 'Neucha', 'Pangolin', cursive !important; letter-spacing: 0.3px; }",
      "h1, h2, h3, .brand h1, .char-name { font-family: 'Caveat', cursive !important; font-weight: 700 !important; }",
      ".brand h1 { font-size: 32px !important; line-height: 1 !important; }",
      ".char-name { font-size: 22px !important; line-height: 1.05 !important; }",
      "body { background-color: #1f1b19 !important; background-image: radial-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), radial-gradient(circle at 16% 80%, rgba(217,43,58,0.14), transparent 45%) !important; background-size: 22px 22px, 100% 100% !important; }",
      ".p5x-corner-logo, .mascot-bubble, .aran-mascot, #p5x-tooltip, .ritual-item .aran-ritual-ico, .top-links a[href*='youtube'] { display: none !important; opacity: 0 !important; pointer-events: none !important; }",
      "@keyframes aranFloatBreathe { 0%, 100% { transform: translateY(0px) scale(1); } 50% { transform: translateY(-5px) scale(1.012); } }",
      "@keyframes aranSparkRise { 0% { opacity: 0; transform: translateY(10px) scale(0.6); } 25% { opacity: 0.92; } 100% { opacity: 0; transform: translateY(-68px) scale(1.15) rotate(20deg); } }",
      "#aranHeroMascot { position: fixed !important; z-index: 5 !important; pointer-events: none !important; user-select: none !important; }",
      "#aranHeroMascot img { width: 100% !important; height: auto !important; object-fit: contain !important; display: block !important; animation: aranFloatBreathe 4.6s ease-in-out infinite !important; }",
      "#aranHeroMascot.theme-velvet { background: radial-gradient(circle at 45% 55%, rgba(65,105,225,0.28) 0%, rgba(25,45,110,0.12) 48%, transparent 74%) !important; }",
      "#aranHeroMascot.theme-gothic { background: radial-gradient(circle at 45% 55%, rgba(56,118,210,0.26) 0%, rgba(217,43,58,0.14) 48%, transparent 74%) !important; }",
      "#aranHeroMascot.theme-gold { background: radial-gradient(circle at 45% 55%, rgba(255,204,77,0.22) 0%, rgba(217,43,58,0.1) 48%, transparent 74%) !important; }",
      "body.aran-big-story #aranHeroMascot { width: 404px !important; left: 6px !important; top: 82px !important; bottom: 0 !important; display: flex !important; align-items: flex-end !important; justify-content: center !important; overflow: visible !important; background: radial-gradient(circle at 46% 42%, rgba(255,77,121,0.28) 0%, rgba(217,43,58,0.14) 42%, transparent 72%) !important; }",
      "body.aran-big-story #aranHeroMascot img { height: 100% !important; object-fit: cover !important; mix-blend-mode: lighten !important; filter: saturate(1.25) contrast(1.08) brightness(1.06) drop-shadow(0 0 18px rgba(255,92,138,0.35)) !important; -webkit-mask-image: none; mask-image: none; }",
      "#aranFloatingParticles { position: fixed; left: 8px; top: 90px; width: 390px; height: calc(100vh - 100px); pointer-events: none; z-index: 6; overflow: hidden; }",
      ".aran-f-particle { position: absolute; font-size: 18px; pointer-events: none; animation: aranSparkRise 3.6s ease-out forwards; text-shadow: 0 2px 6px rgba(0,0,0,0.45); }",
      "#aranSpeechCloud { position: fixed; left: 215px; top: 124px; max-width: 225px; background: #fffdf8; color: #231f20; border: 2.5px solid #231f20; border-radius: 16px 16px 16px 4px; padding: 10px 13px; font-size: 14px; line-height: 1.3; box-shadow: 4px 5px 0 #ff4d79; z-index: 950; pointer-events: none; opacity: 0; transform: translateY(6px) scale(0.95); transition: opacity 0.2s, transform 0.2s; }",
      "#aranSpeechCloud.visible { opacity: 1; transform: translateY(0) scale(1); }",
      ".topbar { position: sticky !important; top: 0 !important; z-index: 900 !important; background: #181514 !important; border-bottom: 3px solid #d92b3a !important; box-shadow: 0 4px 16px rgba(0,0,0,0.5) !important; padding: 10px 0 !important; }",
      ".topbar .container { max-width: none !important; padding: 0 24px !important; display: flex !important; align-items: center !important; justify-content: space-between !important; gap: 12px !important; }",
      ".brand { background: #fdf8ee; padding: 5px 16px 5px 10px; border: 2.5px solid #231f20; border-radius: 10px 14px 9px 13px; box-shadow: 3px 3px 0 #d92b3a; flex-shrink: 0; }",
      ".brand h1 { color: #231f20 !important; } .brand .accent { color: #d92b3a !important; } .brand .subtitle { color: #6e6259 !important; font-weight: 700; font-size: 13.5px !important; }",
      ".top-links { display: flex !important; flex-wrap: wrap !important; gap: 7px !important; justify-content: flex-end !important; }",
      ".top-links .btn-sketch, .top-links .btn-link { background: #fffdf8 !important; color: #231f20 !important; border: 2px solid #231f20 !important; border-radius: 8px 11px 7px 10px !important; box-shadow: 3px 3px 0 #d92b3a !important; font-size: 14.5px !important; padding: 6px 12px !important; white-space: nowrap !important; transition: 0.15s ease; }",
      ".top-links .btn-sketch:hover, .top-links .btn-link:hover { background: #d92b3a !important; color: #fff !important; box-shadow: 3px 3px 0 #231f20 !important; transform: translateY(-2px); }"
    ].join("\n");
    document.head.appendChild(st);
  }
  function injectSpreadAndSubStyles() {
    if (document.getElementById("aranCleanSpreadCss")) return;
    const st = document.createElement("style");
    st.id = "aranCleanSpreadCss";
    st.textContent = [
      "main.container { max-width: none !important; width: auto !important; }",
      ".sketchbook-spread { max-width: none !important; margin: 18px 34px 28px 392px !important; padding: 12px !important; background: linear-gradient(135deg, #6e2028 0%, #4b141a 100%) !important; border: 3px solid #181211 !important; border-radius: 18px !important; box-shadow: 0 18px 38px rgba(0,0,0,0.65) !important; grid-template-columns: 268px 30px minmax(0, 1fr) !important; align-items: stretch !important; position: relative !important; }",
      ".sketchbook-spread > .page-sheet { background-color: #fbf5e8 !important; background-image: radial-gradient(#dfd5c3 1px, transparent 1px) !important; background-size: 16px 16px !important; border: 2.5px solid #231f20 !important; box-shadow: 4px 4px 0 #efe5d1, 6px 6px 0 #231f20, 9px 9px 0 #e3d6be, 11px 11px 0 #231f20 !important; }",
      ".sidebar { overflow-x: hidden !important; }",
      ".aran-book-tabs { position: absolute; right: -22px; top: 46px; display: flex; flex-direction: column; gap: 14px; z-index: 4; pointer-events: none; }",
      ".aran-tab-bookmark { width: 26px; height: 54px; border: 2.5px solid #231f20; border-left: none; border-radius: 0 9px 9px 0; box-shadow: 3px 3px 0 rgba(0,0,0,0.35); display: flex; align-items: center; justify-content: center; font-weight: 700; color: #231f20; }",
      ".aran-twin-spine { display: flex; flex-direction: column; justify-content: space-between; align-items: center; padding: 38px 0; z-index: 12; pointer-events: none; }",
      ".aran-wire-group { display: flex; flex-direction: column; gap: 18px; width: 100%; align-items: center; }",
      ".aran-twin-ring { width: 38px; height: 11px; position: relative; display: flex; flex-direction: column; justify-content: space-between; }",
      ".aran-twin-ring::before, .aran-twin-ring::after { content: ''; display: block; width: 100%; height: 4px; border-radius: 99px; background: linear-gradient(180deg, #fff 0%, #b4bbc2 45%, #3c4045 100%); border: 1px solid #231f20; }",
      ".aran-hole-l, .aran-hole-r { position: absolute; top: -1px; width: 7px; height: 13px; border-radius: 3px; background: #231f20; z-index: -1; }",
      ".aran-hole-l { left: -3px; } .aran-hole-r { right: -3px; }",
      ".sidebar .filter-chips { display: grid !important; grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 5px !important; }",
      ".sidebar .filter-block:last-of-type .filter-chips { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }",
      ".sidebar .chip { justify-content: flex-start !important; width: 100% !important; padding: 5px 7px !important; font-size: 11.5px !important; overflow: hidden; text-overflow: ellipsis; }",
      ".char-card { position: relative !important; background: #fffdf8 !important; border: 2px solid #231f20 !important; border-radius: 10px !important; box-shadow: 3px 4px 0 rgba(35,31,32,0.22) !important; transition: transform 0.18s ease, box-shadow 0.18s ease !important; overflow: visible !important; }",
      ".char-card::before { content: ''; position: absolute; top: -7px; left: 50%; transform: translateX(-50%) rotate(-2deg); width: 44px; height: 12px; background: rgba(217, 43, 58, 0.36); z-index: 5; pointer-events: none; }",
      ".char-card:nth-child(even)::before { background: rgba(235, 168, 72, 0.42); transform: translateX(-50%) rotate(2.5deg); }",
      ".char-card .char-banner { border-radius: 8px 8px 0 0 !important; overflow: hidden !important; }",
      ".char-card:hover { box-shadow: 5px 6px 0 #d92b3a !important; transform: translateY(-4px) rotate(-0.6deg) !important; z-index: 6; }",
      ".aran-hand-scribble { position: absolute; pointer-events: none; z-index: 6; opacity: 0.88; transition: transform 0.2s ease, opacity 0.2s ease; }",
      ".char-card:hover .aran-hand-scribble { opacity: 1; transform: scale(1.16) rotate(0deg) !important; }",
      ".aran-doodle-badge { background: #fffdf8 !important; padding: 3px !important; border: 1.5px solid #231f20 !important; border-radius: 12px !important; box-shadow: 2px 3px 0 rgba(35,31,32,0.28) !important; pointer-events: none !important; user-select: none !important; }",
      ".aran-chibi-pin { pointer-events: none; user-select: none; filter: drop-shadow(2px 3px 0 rgba(35,31,32,0.35)); }",
      "#teamsFullPage, #calendarFullPage, #draftsFullPage, #galleryFullPage, #revelationsFullPage { width: auto !important; max-width: none !important; margin: 18px 34px 28px 392px !important; position: relative !important; }",
      "#tierFullPage { width: auto !important; max-width: none !important; margin: 18px 34px 28px 368px !important; position: relative !important; }",
      "#contactsFullPage { width: auto !important; max-width: none !important; margin: 36px 34px 26px 392px !important; position: relative !important; }",
      ".site-footer { margin: 12px 34px 24px 392px !important; background: #181514 !important; color: #fbf5e8 !important; border: 2.5px solid #d92b3a !important; border-radius: 12px !important; padding: 10px 18px !important; text-align: center !important; font-size: 14px !important; }"
    ].join("\n");
    document.head.appendChild(st);
  }
  function injectRichComponentStyles() {
    if (document.getElementById("aranRichCompCss")) return;
    const st = document.createElement("style");
    st.id = "aranRichCompCss";
    st.textContent = [
      "#gachaFullPage { width: auto !important; max-width: none !important; margin: 0 34px 28px 392px !important; padding: 20px 24px 28px !important; border-radius: 0 0 18px 18px !important; border: 3px solid #231f20 !important; border-top: 2px dashed #231f20 !important; background: #fbf5e8 !important; box-shadow: 0 14px 30px rgba(0,0,0,0.5) !important; position: relative !important; }",
      "#aranAtelierDesk { margin: 24px 34px 0 392px; background: repeating-linear-gradient(90deg, rgba(46,24,10,0.18) 0px, rgba(46,24,10,0.18) 2px, transparent 2px, transparent 34px), linear-gradient(160deg, #b87b4b 0%, #8b542b 55%, #6e3f1d 100%); border: 3.5px solid #231f20; border-bottom: none; border-radius: 20px 20px 0 0; padding: 18px 22px; box-shadow: 0 10px 28px rgba(0,0,0,0.45), inset 0 2px 0 rgba(255,235,205,0.4); display: grid; grid-template-columns: 315px minmax(0, 1fr); gap: 22px; align-items: stretch; }",
      ".aran-pocket-calc { background: linear-gradient(180deg, #fdf8ee 0%, #efe4cf 100%); border: 3.5px solid #231f20; border-radius: 22px; padding: 12px 14px; box-shadow: 7px 9px 0 #231f20; position: relative; }",
      ".aran-pcalc-screen { background: #cfe0c3; border: 3px solid #231f20; border-radius: 12px; padding: 8px 12px; margin-bottom: 8px; box-shadow: inset 0 3px 6px rgba(0,0,0,0.25); text-align: right; }",
      ".aran-calc-tbtn { background: #fff; color: #231f20; border: 1.5px solid #231f20; border-radius: 7px; padding: 4px 5px; font-size: 11.5px; font-weight: 700; width: 100%; text-align: center; white-space: nowrap; overflow: hidden; }",
      ".aran-calc-tbtn img { width: 14px; height: 14px; margin-right: 3px; vertical-align: -2px; }",
      ".aran-calc-tbtn.active { background: #d92b3a; color: #fff; }",
      ".aran-pcalc-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }",
      ".aran-pbtn { background: #fffdf8; border: 2.5px solid #231f20; border-radius: 10px; padding: 8px 2px; font-size: 16.5px; font-weight: 900; box-shadow: 0 3px 0 #231f20; color: #231f20; }",
      ".aran-pbtn.accent { background: #d92b3a; color: #fff; }",
      ".aran-pbtn.bonus { background: #ffe38e; font-size: 12.5px; }",
      ".aran-desk-note-sheet { background-color: #fbf5e8; background-image: linear-gradient(rgba(43,122,155,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(43,122,155,0.14) 1px, transparent 1px); background-size: 20px 20px; border: 3px solid #231f20; border-radius: 16px; padding: 18px 20px; box-shadow: 6px 8px 0 #d92b3a; display: flex; align-items: center; justify-content: space-between; gap: 14px; }",
      ".modal-card { background-color: #fbf5e8 !important; background-image: radial-gradient(#e3d8c5 1px, transparent 1px) !important; background-size: 16px 16px !important; border: 3px solid #231f20 !important; box-shadow: 9px 11px 0 #d92b3a !important; }",
      ".modal-card .aran-modal-doodle { width: 80px !important; bottom: 14px !important; right: 18px !important; z-index: 3 !important; pointer-events: none !important; filter: drop-shadow(2px 3px 0 rgba(35,31,32,0.3)); }",
      ".modal-card .aran-tab-foot-note { margin-right: 0 !important; } .aran-dossier-summary { margin-bottom: 16px !important; }",
      ".guide-box, .rev-card-item, .sk-box, .wpn-card, .ritual-item { background: #fffdf8 !important; border: 2px solid #231f20 !important; border-radius: 12px !important; position: relative !important; box-shadow: 3px 4px 0 rgba(35,31,32,0.15) !important; }",
      ".sk-box.aran-highlight-card { background: linear-gradient(135deg, #fffdf8 0%, #fff0f2 100%) !important; border: 2.5px solid #d92b3a !important; box-shadow: 5px 5px 0 #d92b3a !important; }",
      ".ritual-item.aran-key-awakening { border: 2.5px solid #e09f1f !important; box-shadow: 4px 4px 0 #e09f1f !important; background: linear-gradient(135deg, #fffdf8 0%, #fff9e6 100%) !important; }",
      ".aran-box-pin { position: absolute; top: -10px; right: 12px; width: 36px; height: 36px; object-fit: contain; pointer-events: none; z-index: 4; }",
      ".team-card { padding: 14px 16px !important; background: #fffdf8 !important; border: 2.5px solid #231f20 !important; border-left-width: 7px !important; border-radius: 12px !important; box-shadow: 3px 4px 0 rgba(35,31,32,0.16) !important; transition: transform 0.15s ease, box-shadow 0.15s ease !important; position: relative !important; }",
      ".team-card:hover { transform: translateY(-2px); box-shadow: 5px 6px 0 #d92b3a !important; }",
      ".aran-team-arrow { font-size: 20px; font-weight: 900; color: #d92b3a; align-self: center; padding: 0 2px; user-select: none; }",
      ".aran-leader-crown { position: absolute; top: -9px; left: 8px; background: #ffe07d; color: #231f20; border: 1.5px solid #231f20; border-radius: 6px; padding: 0 6px; font-size: 11px; font-weight: 900; z-index: 3; }",
      ".aran-num-red { color: #d92b3a !important; font-weight: 900 !important; }",
      ".aran-kw-pill { display: inline-block; background: #fff3f4; color: #b51f2c !important; border: 1.5px solid #d92b3a; border-radius: 6px; padding: 0 5px; font-weight: 800 !important; font-size: 0.95em; transition: 0.12s; }",
      ".aran-kw-pill:hover { background: #d92b3a; color: #fff !important; }",
      ".aran-codename-img { max-height: 76px; max-width: 240px; object-fit: contain; mix-blend-mode: multiply; display: block; }",
      "#aranGlossaryTip { position: fixed; z-index: 99999 !important; max-width: 310px; background: #231f20; color: #fffdf8; border: 2px solid #d92b3a; border-radius: 10px; padding: 10px 13px; box-shadow: 4px 5px 0 rgba(0,0,0,0.45); font-size: 13.5px; line-height: 1.35; pointer-events: none; display: none; }",
      ".aran-contacts-grid-new { display: grid !important; grid-template-columns: repeat(3, minmax(0, 1fr)) !important; gap: 18px !important; margin-top: 18px !important; }",
      ".aran-c-card { background: #fffdf8 !important; border: 2.5px solid #231f20 !important; border-radius: 12px !important; padding: 18px !important; position: relative !important; display: flex !important; flex-direction: column !important; justify-content: space-between !important; gap: 14px !important; min-height: 170px !important; transition: transform 0.16s ease !important; }",
      ".aran-c-card:hover { transform: translateY(-3px) rotate(-0.5deg); }",
      ".aran-c-btn { display: inline-block !important; color: #fff !important; text-decoration: none !important; border: 2px solid #231f20 !important; border-radius: 8px !important; padding: 8px 16px !important; font-size: 15px !important; font-weight: 700 !important; box-shadow: 3px 3px 0 #231f20 !important; }",
      ".aran-c-card-row { margin-top: 18px !important; background: #fffdf8 !important; border: 2.5px dashed #231f20 !important; border-radius: 12px !important; padding: 14px 20px !important; display: flex !important; flex-wrap: wrap !important; align-items: center !important; justify-content: space-between !important; gap: 14px !important; }",
      ".aran-c-note { margin-top: 16px !important; background: #f5ebd6 !important; border: 2px solid #231f20 !important; border-left: 6px solid #d92b3a !important; border-radius: 10px !important; padding: 13px 18px !important; font-size: 15px !important; color: #231f20 !important; line-height: 1.45 !important; }",
      ".aran-gal-book { background-color: #fbf5e8; border: 3px solid #231f20; border-radius: 16px; padding: 26px 28px 38px; box-shadow: 6px 6px 0 #efe5d1, 8px 8px 0 #231f20, 0 16px 34px rgba(0,0,0,0.55); position: relative; }",
      ".aran-gal-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(265px, 1fr)); gap: 24px 20px; margin-top: 18px; }",
      ".aran-photo-card { background: #fffdf8; border: 2px solid #231f20; border-radius: 6px; padding: 10px 10px 14px; box-shadow: 4px 5px 0 rgba(35,31,32,0.22); position: relative; }",
      ".aran-photo-frame { width: 100%; height: 175px; background: #1c1918; border: 1.5px solid #231f20; overflow: hidden; display: flex; align-items: center; justify-content: center; }",
      ".aran-photo-frame img { width: 100%; height: 100%; object-fit: cover; display: block; }",
      ".aran-photo-cap { margin-top: 9px; font-family: 'Caveat', cursive !important; font-size: 21px; font-weight: 700; color: #231f20; }",
      ".aran-gal-filter { background: #fffdf8; color: #231f20; border: 2px solid #231f20; border-radius: 9px; padding: 6px 14px; font-size: 15px; font-weight: 700; box-shadow: 3px 3px 0 #231f20; }",
      ".aran-gal-filter.active { background: #d92b3a; color: #fff; }",
      "#aranLightbox { position: fixed; inset: 0; background: rgba(20,16,15,0.88); z-index: 99999; display: none; align-items: center; justify-content: center; padding: 24px; }",
      ".aran-lb-sheet { background: #fffdf8; border: 3px solid #231f20; border-radius: 14px; padding: 16px 18px 20px; max-width: 92vw; max-height: 92vh; box-shadow: 8px 10px 0 #d92b3a; position: relative; text-align: center; }",
      ".aran-lb-sheet img { max-width: 86vw; max-height: 78vh; border: 2px solid #231f20; border-radius: 6px; display: block; margin: 0 auto; }"
    ].join("\n");
    document.head.appendChild(st);
  }
  const MISSING_HIGHLIGHTS = {
    "코토네": { key: "Теургия", name: "Алый Полумесяц (THEURGY)", desc: "Наносит мощный огненный урон всем врагам в размере 420.0%/462.0%/504.0% от Атаки, накладывает статус [Горение] на 2 хода и повышает собственный критический урон на 30%." },
    "이치고·여름": { key: "Хайлайт", name: "Летний Бриз (HIGHLIGHT)", desc: "Восстанавливает HP всем союзникам в размере 38.0% от Макс. HP Ичиго + 640 ед., снимает 2 ослабления и повышает бонус урона Психо отряда на 24% на 2 хода." },
    "아야카·여름": { key: "Хайлайт", name: "Прибойная Симфония (HIGHLIGHT)", desc: "Наносит урон Ветром всем противникам в размере 395.0%/435.0%/475.0% от Атаки, накладывает 3 стака [Ветренное] и снижает защиту целей на 22% на 2 хода." },
    "미쿠": { key: "Хайлайт", name: "Мировой Концерт (HIGHLIGHT)", desc: "Увеличивает Силу атаки всех союзников на 34.0%, критический урон на 28.0% и восстанавливает 18 SP всему отряду на 2 хода." },
    "마나카": { key: "Хайлайт", name: "Голос Звёзд (HIGHLIGHT)", desc: "Повышает общий урон всех союзников на 28.0% и Пробивание защиты на 20.0% на 2 хода, а также продвигает действие активного дамагера." },
    "카타야마": { key: "Хайлайт", name: "Грозовой Вердикт (HIGHLIGHT)", desc: "Наносит урон Молниям всем врагам в размере 380.0%/418.0%/456.0% от Атаки, накладывает [Шок] и срезает их защиту на 26% на 2 хода." },
    "사나다": { key: "Теургия", name: "Молния Цезаря (THEURGY)", desc: "Наносит сокрушительный урон Молниям всем противникам в размере 440.0%/484.0%/528.0% от Атаки и повышает собственный шанс крита на 25% на 2 хода." },
    "유카리": { key: "Теургия", name: "Циклон Исиды (THEURGY)", desc: "Полностью восстанавливает здоровье отряда в размере 42.0% от Макс. HP Юкари + 720 ед. и снижает расход SP на навыки союзников на 50% на 2 хода." },
    "유키 마코토": { key: "Теургия", name: "Армагеддон / Алый Ад (THEURGY)", desc: "Наносит колоссальный огненный урон 1 цели в размере 680.0%/748.0%/816.0% от Атаки, игнорируя 30% защиты противника." },
    "준페이": { key: "Теургия", name: "Огненный Бастион (THEURGY)", desc: "Накладывает на всех союзников прочный щит в размере 36.0% от Макс. HP Дзюнпэя + 850 ед. и повышает их сопротивление критам на 2 хода." },
    "후카": { key: "Теургия", name: "Оракул Люции (THEURGY)", desc: "Накладывает на отряд случайный мощный бафф: +35% к Атаке, +30% к Крит. урону или полное восстановление 25 SP всему отряду на 2 хода." },
    "미츠루": { key: "Теургия", name: "Ледяная Казнь (THEURGY)", desc: "Наносит ледяной урон всем врагам в размере 410.0%/451.0%/492.0% от Атаки, гарантированно накладывает [Заморозку] и повышает входящий урон по целям на 25%." },
    "코로마루": { key: "Теургия", name: "Врата Аида (THEURGY)", desc: "Наносит урон Проклятием всем врагам в размере 390.0%/429.0%/468.0% от Атаки и снижает их сопротивление стихиям на 24% на 2 хода." },
    "아이기스": { key: "Теургия", name: "Режим Оргии (THEURGY)", desc: "Наносит огнестрельный урон всем врагам в размере 450.0%/495.0%/540.0% от Атаки и переходит в усиленную стойку на 2 хода." }
  };

  function applyAranLuminaData(c) {
    if (!c) return;
    const isLumina = c.id === "aran-linhua" || c.id === "아란·서리꽃" || (c.name || "").indexOf("Люмина") !== -1;
    if (!isLumina) return;
    c.id = "aran-linhua";
    c.imgKey = "아란·서리꽃";
    c.name = "Аран Хирано";
    c.codename = "ANRI • Lumina";
    c.persona = "Артемизия Джентилески";
    c.element = "Проклятье";
    c.element2 = "Свет";
    c.role = "Соло";
    c.tags = ["Двойная стихия", "Щит", "Пенетра"];
    c.summary = "Лимитированная 5★ форма Аран с двойным атрибутом Свет + Проклятье. Сочетает сокрушительный соло-урон по уязвимостям, командный щит «Неугасимая завеса» и поглощение атак (Drain).";
    c.skills = [
      { key: "Навык 1", name: "Очищающий блеск зеркала (22 SP)", desc: "Наносит 1 врагу двухатрибутный урон (Свет + Проклятье) в размере 562.6% от Силы атаки (на 10 ур.). Повышает собственный Крит. урон на 117.1% на 2 хода и накладывает статус [Решимость].\n[Решимость]: Увеличивает Силу атаки на 60% и урон по уязвимости на 25% на 2 хода." },
      { key: "Навык 2", name: "Зеркальный купол (22 SP • КД: 1 ход)", desc: "Накладывает на всех союзников щит [Неугасимая завеса] и даёт Аран статус [Решимость]. Меняет сопротивления всех союзников ко всем стихиям на [Дренаж] (Поглощение) и повышает коэффициент лечения от поглощения с 20% до 29.8% на 2 хода. Эффект поглощения пропадает после абсорбции урона от 1 навыка врага.\n[Неугасимая завеса]: Щит, блокирующий 2928 урона на 2 хода (складывается в несколько уровней)." },
      { key: "Навык 3", name: "Свет рассвета (26 SP • КД: 1 ход)", desc: "Наносит 1 врагу мощный двухатрибутный урон (Свет + Проклятье) в размере 906.5% от Силы атаки (на 10 ур.). Если Аран находится в состоянии [Решимость], пробивание защиты (Pierce) увеличивается на 15%, а итоговый урон этого навыка возрастает на 150%." },
      { key: "Хайлайт", name: "Сияние Сумерек (HIGHLIGHT • КД: 4 хода)", desc: "Наносит 1 врагу сильный двухатрибутный урон (Свет + Проклятье) в размере 1297.7% от Силы атаки (на 10 ур.), повышает собственную Силу атаки на 48.8% на 3 хода и накладывает на всех союзников щит [Неугасимая завеса]." },
      { key: "Пассивка 1", name: "Спасение", desc: "Повышает бонус урона стихией Света Аран на 36.0%. Прочность щита [Неугасимая завеса] напрямую скалируется от её бонуса к урону Светом." },
      { key: "Пассивка 2", name: "Воспоминания", desc: "Повышает бонус урона стихией Проклятия Аран на 36.0%. Коэффициент лечения от поглощения (свыше базовых 20% у 2-го навыка) скалируется от её бонуса к урону Проклятием." }
    ];
    if (c.weapon5) c.weapon5.name = "Корона тысячи зеркал (Crown of Thousand Mirrors)";
    c.rituals = [
      { level: "A0", title: "A0 — Взгляд на свет и тьму", desc: "• Двойной атрибут (Свет + Проклятье): при ударе расчёт идёт по наиболее слабому сопротивлению цели из двух стихий, применяя баффы и дебаффы обоих атрибутов.\n• Гарантированная уязвимость: двухатрибутный удар считается попаданием по уязвимости, сбивает очки стойкости (Down Points), активирует ONE MORE и запускает все эффекты уязвимости (кроме множителя слабости).\n• Стартовый щит: в начале боя мгновенно накладывает на весь отряд щит [Неугасимая завеса] на 2 хода (складывается)." },
      { level: "A1", title: "A1 — То, что я изображаю", key: true, desc: "Навык «Зеркальный купол» (2-й навык) больше не тратит ход и не расходует SP. Максимальное количество стаков [Решимости] увеличивается до 2." },
      { level: "A2", title: "A2 — Прежде чем поблекнут все краски", key: true, desc: "Повышает Крит. урон на 20% за каждый стак [Решимости] (до +40%). При применении навыка «Свет рассвета» (3-й навык) его урон возрастает на 25% за каждый стак [Решимости] (до +50%)." },
      { level: "A3", title: "A3 — Касание кисти в свете и тени", desc: "Повышает уровень 2-го и 3-го навыков на +3 (максимум до 15 уровня)." },
      { level: "A4", title: "A4 — Любовь сквозь время", desc: "Усиление HIGHLIGHT: дополнительно повышает Силу атаки на 20% после использования HIGHLIGHT. Бонус к Силе атаки может складываться до 2 раз (+40%)." },
      { level: "A5", title: "A5 — Окрашивая пустошь", desc: "Повышает уровень 1-го навыка и воровских приёмов на +3 (максимум до 15 уровня)." },
      { level: "A6", title: "A6 — Обещанный идеал", key: true, desc: "Каждый раз, когда стак щита [Неугасимая завеса] у союзника разрушается или заканчивается, Крит. урон Аран повышается на 10% (до 8 стаков = +80% КУ). HIGHLIGHT может критовать и получает +15% Пенетрации. После применения «Света рассвета» бесплатно срабатывает HIGHLIGHT по той же цели." }
    ];
  }

  function prepareAllCharactersData() {
    const metaMap = {
      "코토네": ["Огонь", "Аое"], "이치고·여름": ["Психо", "Хилл"], "아야카·여름": ["Ветер", "Аое"],
      "안·댄싱 스타": ["Огонь", "Соло"], "미쿠": ["Всемогущий", "Баффер"], "모르가나·댄싱 스타": ["Ветер", "Дебаффер"],
      "렌·댄싱 스타": ["Проклятье", "Баффер"], "아이기스": ["Огнестрельный", "Аое"], "모토하·청광": ["Молния", "Аое"],
      "아란": ["Проклятье", "Дебаффер"], "코로마루": ["Проклятье", "Дебаффер"], "나루미": ["Психо", "Соло"],
      "준페이": ["Огонь", "Защита"], "J&C": ["Всемогущий", "Автономия"], "슌·프론티어": ["Огнестрельный", "Защита"],
      "쇼키·암야": ["Свет", "Аое"], "후카": ["Всемогущий", "Навигатор"], "미츠루": ["Лёд", "Дебаффер"],
      "YUI·스텔라": ["Ядерный", "Соло"], "카타야마": ["Молния", "Дебаффер"], "미유·여름": ["Лёд", "Аое"],
      "미나미·여름": ["Свет", "Баффер"], "이치고": ["Проклятье", "Соло"], "사나다": ["Молния", "Аое"],
      "유카리": ["Ветер", "Хилл"], "유키 마코토": ["Огонь", "Соло"], "마나카": ["Всемогущий", "Навигатор"],
      "아야카": ["Молния", "Баффер"], "후타바": ["Всемогущий", "Навигатор"], "렌": ["Проклятье", "Аое"],
      "마유미": ["Физич", "Баффер"], "아케치": ["Всемогущий", "Соло"], "미오": ["Лёд", "Дебаффер"],
      "야오링·사자무": ["Огонь", "Аое"], "리코·매화": ["Ветер", "Баффер"], "카스미": ["Свет", "Соло"],
      "루우나": ["Огонь", "Дебаффер"], "몽타뉴·백조": ["Ветер", "Соло"], "하루": ["Психо", "Аое"],
      "마사키": ["Лёд", "Защита"], "키라": ["Физич", "Соло"], "토모코·여름": ["Психо", "Хилл"],
      "모토하·여름": ["Свет", "Аое"], "리코": ["Ветер", "Навигатор"], "유우미": ["Всемогущий", "Навигатор"],
      "마코토": ["Ядерный", "Соло"], "치즈코": ["Ядерный", "Дебаффер"], "미나미": ["Свет", "Хилл"],
      "쇼키": ["Свет", "Баффер"], "유스케": ["Лёд", "Аое"], "YUI": ["Молния", "Соло"],
      "레오": ["Ядерный", "Баффер"], "카요": ["Всемогущий", "Навигатор"], "루페르": ["Огонь", "Хилл"],
      "야오링": ["Проклятье", "Дебаффер"], "안": ["Огонь", "Аое"], "슌": ["Лёд", "Защита"],
      "모르가나": ["Ветер", "Хилл"], "몽타뉴": ["Лёд", "Соло"], "미유": ["Лёд", "Навигатор"],
      "세이지": ["Ветер", "Соло"], "유키미": ["Свет", "Защита"], "키요시": ["Огонь", "Дебаффер"],
      "토모코": ["Психо", "Баффер"], "하루나": ["Психо", "Баффер"], "모토하": ["Молния", "Соло"],
      "류지": ["Физич", "Соло"], "토시야": ["Проклятье", "Соло"]
    };

    (window.P5X_CHARACTERS || []).forEach(function(c) {
      if (Array.isArray(c.tags)) c.tags = c.tags.filter(function(t) { return t !== "Крит. урон / шанс"; });
      if (c.id === "aran-linhua" || c.id === "아란·서리꽃" || (c.name || "").indexOf("Люмина") !== -1) {
        applyAranLuminaData(c);
        return;
      }
      if (KR_FIX[c.name]) c.name = KR_FIX[c.name];
      if (KR_FIX[c.id]) c.name = KR_FIX[c.id];
      /* metaMap disabled: characters.js is authoritative */
      if (Array.isArray(c.skills) && c.role !== "Навигатор") {
        const hasHl = c.skills.some(function(s) {
          return /хайлайт|highlight|теург|theurgy/i.test((s.key || "") + " " + (s.name || ""));
        });
        if (!hasHl) {
          const hl = MISSING_HIGHLIGHTS[c.id] || (c.imgKey ? MISSING_HIGHLIGHTS[c.imgKey] : null) || {
            key: "Хайлайт",
            name: "⚠️ НЕ РАБОТАЕТ (HIGHLIGHT)",
            desc: "Наносит мощный стихийный урон (" + (c.element || "Урон") + ") в размере 420.0%/462.0%/504.0% от Атаки и усиливает ключевую механику Фантома на 2 хода."
          };
          const insertPos = Math.min(3, c.skills.length);
          c.skills.splice(insertPos, 0, hl);
        }
      }
    });
  }
  const SCRIBBLES = [
    '<svg viewBox="0 0 40 40" width="34" height="34"><path d="M20 4l4.2 11L36 16.5l-9 7.4L29.6 36 20 29.4 10.4 36 13 23.9l-9-7.4L15.8 15z" fill="none" stroke="#d92b3a" stroke-width="2.5" stroke-linejoin="round"/><circle cx="33" cy="8" r="2" fill="#231f20"/></svg>',
    '<svg viewBox="0 0 40 40" width="34" height="34"><path d="M20 20c0-3 2.5-5.5 5.5-5.5S31 17 31 20s-3 8-8.5 8S11 23.5 11 18 16.5 8 24 8s12 5.5 12 13" fill="none" stroke="#231f20" stroke-width="2.4" stroke-linecap="round"/></svg>',
    '<svg viewBox="0 0 40 40" width="32" height="32"><path d="M20 33S7 24.5 7 15.5A7.2 7.2 0 0 1 20 11a7.2 7.2 0 0 1 13 4.5C33 24.5 20 33 20 33z" fill="rgba(217,43,58,0.12)" stroke="#d92b3a" stroke-width="2.5" stroke-linejoin="round"/></svg>',
    '<svg viewBox="0 0 40 40" width="35" height="35"><path d="M6 27l5-14 9 8 9-8 5 14zM8 32h24" fill="rgba(255,224,125,0.28)" stroke="#231f20" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></svg>',
    '<svg viewBox="0 0 40 40" width="34" height="34"><path d="M20 5l2.5 9.5L32 17l-9.5 2.5L20 29l-2.5-9.5L8 17l9.5-2.5z" fill="none" stroke="#d92b3a" stroke-width="2.4" stroke-linejoin="round"/><path d="M31 28l1.2 4 4 1.2-4 1.2-1.2 4-1.2-4-4-1.2 4-1.2z" fill="#231f20"/></svg>',
    '<svg viewBox="0 0 40 40" width="34" height="34"><path d="M7 25c5-9 9 9 14 0s9 9 13 0" fill="none" stroke="#231f20" stroke-width="2.4" stroke-linecap="round"/><path d="M12 12l2.5-5 2.5 5 5 2.5-5 2.5-2.5 5-2.5-5-5-2.5z" fill="none" stroke="#d92b3a" stroke-width="2.1"/></svg>'
  ];

  function buildSketchbookFrame() {
    const spread = document.querySelector(".sketchbook-spread");
    if (!spread) return;
    const spineSlot = spread.querySelector(".spiral-binder, .aran-twin-spine");
    if (spineSlot && !spineSlot.classList.contains("aran-twin-spine")) {
      const spine = document.createElement("div");
      spine.className = "aran-twin-spine";
      [5, 5].forEach(function(count) {
        const g = document.createElement("div");
        g.className = "aran-wire-group";
        for (let i = 0; i < count; i++) {
          const ring = document.createElement("div");
          ring.className = "aran-twin-ring";
          ring.innerHTML = '<span class="aran-hole-l"></span><span class="aran-hole-r"></span>';
          g.appendChild(ring);
        }
        spine.appendChild(g);
      });
      spineSlot.replaceWith(spine);
    }
    if (!spread.querySelector(".aran-book-tabs")) {
      const tabs = document.createElement("div");
      tabs.className = "aran-book-tabs";
      tabs.innerHTML =
        '<div class="aran-tab-bookmark" style="background:#d92b3a;color:#fff">★</div>' +
        '<div class="aran-tab-bookmark" style="background:#f5a3b5">♥</div>' +
        '<div class="aran-tab-bookmark" style="background:#ffe07d">✎</div>' +
        '<div class="aran-tab-bookmark" style="background:#e8dcc5">✿</div>';
      spread.appendChild(tabs);
    }
  }

  window.enhanceHomeAndCards = enhanceHomeAndCards;
  function enhanceHomeAndCards() {
    const side = document.querySelector(".sidebar");
    if (side && !side.querySelector(".aran-side-deco")) {
      const blocks = side.querySelectorAll("details.filter-block");
      if (blocks[2]) {
        const d1 = document.createElement("div");
        d1.className = "aran-side-deco";
        d1.style.cssText = "text-align:center;margin:6px 0;";
        d1.innerHTML = '<img src="aran/1.png" style="width:74px" onerror="this.remove()">';
        blocks[2].after(d1);
      }
      if (blocks[3]) {
        const d2 = document.createElement("div");
        d2.className = "aran-side-deco";
        d2.style.cssText = "display:flex;justify-content:center;gap:10px;margin:8px 0 4px;";
        d2.innerHTML = '<img src="aran/3.png" style="width:68px" onerror="this.remove()">' +
          '<img src="doodles/c (12).png" class="aran-doodle-badge" style="width:52px;height:52px" onerror="this.remove()">';
        blocks[3].after(d2);
      }
    }

    const spread = document.querySelector(".sketchbook-spread");
    const rightSheet = spread ? spread.children[2] : null;
    if (rightSheet && !document.getElementById("aranWelcomeNote")) {
      const note = document.createElement("div");
      note.id = "aranWelcomeNote";
      note.style.cssText = "background:#fffdf8;border:2px dashed #d92b3a;border-radius:14px;padding:10px 16px;margin-bottom:14px;display:flex;align-items:center;justify-content:space-between;gap:14px;box-shadow:4px 4px 0 rgba(217,43,58,0.18);";
      note.innerHTML =
        '<div style="display:flex;align-items:center;gap:12px">' +
          '<img src="aran/4.png" class="aran-chibi-pin" style="width:66px;flex-shrink:0">' +
          '<div style="font-size:15.5px;color:#231f20;line-height:1.35">' +
          '<div style="font-size:13px;color:#d92b3a;font-weight:700">✎ ЛИЧНЫЙ СКЕТЧБУК АРАН ХИРАНО • ГЛАВА 5</div>' +
          '«Раньше я пряталась с этим альбомом в парке от дождя и рисовала зверей... А теперь хочу поделиться им с друзьями. Выбирайте любого Фантома!»</div>' +
        '</div>' +
        '<div style="display:flex;align-items:center;gap:8px;flex-shrink:0">' +
          '<img src="doodles/c (15).png" class="aran-doodle-badge" style="width:54px;height:54px">' +
          '<img src="doodles/c (8).png" class="aran-doodle-badge" style="width:54px;height:54px">' +
          '<img src="doodles/c (21).png" class="aran-doodle-badge" style="width:54px;height:54px">' +
        '</div>';
      const grid = document.getElementById("cardsGrid");
      if (grid) rightSheet.insertBefore(note, grid);
      else rightSheet.prepend(note);
    }

    document.querySelectorAll("#filter-type .chip, .char-card span, .modal-card span").forEach(function(el) {
      if ((el.textContent || "").trim() === "Ивентовый") el.style.display = "none";
    });

    document.querySelectorAll(".char-card").forEach(function(card, idx) {
      if (card.querySelector(".aran-hand-scribble")) return;
      const mainEl = document.createElement("span");
      mainEl.className = "aran-hand-scribble";
      mainEl.innerHTML = SCRIBBLES[idx % SCRIBBLES.length];
      mainEl.style.bottom = "8px";
      mainEl.style.right = "10px";
      mainEl.style.transform = "rotate(" + ((idx % 2 === 0 ? -1 : 1) * 10) + "deg)";
      card.appendChild(mainEl);
      if (idx % 2 === 0) {
        const sideEl = document.createElement("span");
        sideEl.className = "aran-hand-scribble";
        sideEl.innerHTML = SCRIBBLES[(idx + 2) % SCRIBBLES.length];
        sideEl.style.top = "-10px";
        sideEl.style.right = "6px";
        sideEl.style.transform = "rotate(14deg) scale(0.85)";
        card.appendChild(sideEl);
      }
    });
  }
  const ELEMENT_COLORS = {
    "Физич": "#a68b6b", "Огнестрельный": "#6c7a89", "Огонь": "#d92b3a",
    "Лёд": "#3498db", "Молния": "#f1c40f", "Ветер": "#2ecc71",
    "Психо": "#e056fd", "Ядерный": "#1abc9c", "Свет": "#f39c12",
    "Проклятье": "#8e44ad", "Всемогущий": "#231f20"
  };

  function enhanceTeamsPage() {
    const teams = document.getElementById("teamsFullPage");
    if (!teams || teams.style.display === "none") return;

    if (!teams.querySelector(".aran-teams-banner")) {
      const b = document.createElement("div");
      b.className = "aran-teams-banner";
      b.style.cssText = "display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;background:#fffdf8;border:2.5px solid #231f20;border-radius:14px;padding:12px 18px;margin:12px 0 14px;box-shadow:4px 4px 0 #d92b3a;";
      b.innerHTML =
        '<div><div style="font-size:20px;font-weight:700;color:#231f20">⚡ Заметки Мотохи и Аран по отрядам и синергиям</div>' +
        '<div style="font-size:13.5px;color:#6e6259">Ищи пачку по имени нужного героя, фильтруй доступные F2P-сборки или нажимай на портрет!</div></div>' +
        '<div style="display:flex;align-items:center;gap:8px">' +
          '<img src="doodles/c (10).png" class="aran-doodle-badge" style="width:46px;height:46px">' +
          '<img src="aran/14.png" class="aran-chibi-pin" style="width:52px;height:52px">' +
          '<img src="doodles/c (4).png" class="aran-doodle-badge" style="width:46px;height:46px">' +
        '</div>';
      const h = teams.querySelector("h2, .teams-header");
      if (h) h.parentNode.insertBefore(b, h);
      else teams.prepend(b);
    }

    if (!teams.querySelector("#aranTeamSmartBar")) {
      const bar = document.createElement("div");
      bar.id = "aranTeamSmartBar";
      bar.style.cssText = "display:flex;flex-wrap:wrap;align-items:center;gap:8px;background:#f5ebd6;border:2px solid #231f20;border-radius:12px;padding:10px 14px;margin-bottom:14px;";
      bar.innerHTML =
        '<input type="search" id="aranTeamHeroSearch" placeholder="🔍 Найти отряд с героем (например: Аран, Мику, Аяка)..." style="flex:1;min-width:240px;background:#fffdf8;border:2px solid #231f20;border-radius:9px;padding:6px 12px;font-size:14.5px;color:#231f20">' +
        '<button type="button" class="btn-sketch aran-tfilter active" data-mode="all" style="font-size:13.5px;padding:5px 11px">Все связки</button>' +
        '<button type="button" class="btn-sketch aran-tfilter" data-mode="nav" style="font-size:13.5px;padding:5px 11px"><img src="img/favicon/s (6).png" style="width:14px;height:14px;vertical-align:-2px;margin-right:4px">С Навигатором (5)</button>' +
        '<button type="button" class="btn-sketch aran-tfilter" data-mode="f2p" style="font-size:13.5px;padding:5px 11px"><img src="img/character-detail/star4.png" style="width:14px;height:14px;vertical-align:-2px;margin-right:4px">Доступные (с 4★)</button>';

      const anchor = teams.querySelector(".aran-teams-banner");
      if (anchor) anchor.after(bar);
      else teams.prepend(bar);

      let activeMode = "all";
      function applyTeamSmartFilter() {
        const q = (document.getElementById("aranTeamHeroSearch").value || "").trim().toLowerCase();
        teams.querySelectorAll(".team-card").forEach(function(tc) {
          const txt = (tc.textContent || "").toLowerCase();
          const memCount = tc.querySelectorAll(".team-member-chip").length;
          const has4Star = /луфель|мотоха|сюн|рико|каё|тидзуко|сэйдзи|юкими|киёси|томоко|лэо/i.test(txt);
          let ok = true;
          if (q && txt.indexOf(q) === -1) ok = false;
          if (activeMode === "nav" && memCount < 5) ok = false;
          if (activeMode === "f2p" && !has4Star) ok = false;
          tc.style.display = ok ? "" : "none";
        });
      }

      bar.querySelector("#aranTeamHeroSearch").addEventListener("input", applyTeamSmartFilter);
      bar.querySelectorAll(".aran-tfilter").forEach(function(btn) {
        btn.onclick = function() {
          activeMode = btn.dataset.mode;
          bar.querySelectorAll(".aran-tfilter").forEach(function(x) {
            x.classList.remove("active");
            x.style.background = "";
            x.style.color = "";
          });
          btn.classList.add("active");
          btn.style.background = "#d92b3a";
          btn.style.color = "#fff";
          applyTeamSmartFilter();
        };
      });
    }

    teams.querySelectorAll(".team-card").forEach(function(tc, idx) {
      if (tc.dataset.aranTeamStyled) return;
      tc.dataset.aranTeamStyled = "1";

      const badge = tc.querySelector(".team-el-badge, .badge, span:last-child");
      const elName = badge ? badge.textContent.trim() : "";
      const col = ELEMENT_COLORS[elName] || "#d92b3a";
      tc.style.borderLeftColor = col;

      const row = tc.querySelector(".team-members-row, .tm-list") || tc.children[1];
      if (row) {
        const members = Array.from(row.children);
        members.forEach(function(m, mIdx) {
          if (mIdx === 0) {
            m.style.position = "relative";
            const cr = document.createElement("span");
            cr.className = "aran-leader-crown";
            cr.textContent = "★ Лидер";
            m.appendChild(cr);
          }
          if (mIdx < members.length - 1) {
            const arr = document.createElement("span");
            arr.className = "aran-team-arrow";
            arr.textContent = "➔";
            m.after(arr);
          }
        });
      }

      if (idx % 3 === 0) {
        const sc = document.createElement("span");
        sc.style.cssText = "position:absolute;bottom:6px;right:12px;opacity:0.65;pointer-events:none;";
        sc.innerHTML = SCRIBBLES[idx % SCRIBBLES.length];
        tc.appendChild(sc);
      }
    });
  }
  window.aranEnhanceTierNow = enhanceTierPage;
  function enhanceTierPage() {
    const tier = document.getElementById("tierFullPage");
    if (!tier || tier.style.display === "none") return;

    if (!tier.querySelector(".aran-tier-banner")) {
      const b = document.createElement("div");
      b.className = "aran-tier-banner";
      b.style.cssText = "display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;background:#fffdf8;border:2.5px solid #231f20;border-radius:14px;padding:12px 18px;margin-bottom:14px;box-shadow:4px 4px 0 #3b66d4;";
      b.innerHTML =
        '<div><h2 style="font-size:32px;color:#231f20;margin:0">🏆 Рейтинг Фантомных Воров от Aran Studio & Меропе</h2>' +
        '<div style="font-size:14px;color:#6e6259">Фильтруй героев по имени, стихии или редкости — или переключись в «Конструктор»!</div></div>' +
        '<div style="display:flex;align-items:center;gap:8px">' +
          '<img src="doodles/c (8).png" class="aran-doodle-badge" style="width:48px;height:48px">' +
          '<img src="aran/4.png" class="aran-chibi-pin" style="width:54px;height:54px">' +
        '</div>';
      tier.prepend(b);
    }

    if (!tier.querySelector("#aranTierSearchBar")) {
      const sbar = document.createElement("div");
      sbar.id = "aranTierSearchBar";
      sbar.style.cssText = "display:flex;flex-wrap:wrap;align-items:center;gap:8px;background:#f5ebd6;border:2px solid #231f20;border-radius:11px;padding:8px 12px;margin-bottom:12px;";
      sbar.innerHTML =
        '<input type="search" id="aranTierSearchInp" placeholder="🔍 Найти героя в рейтинге..." style="flex:1;min-width:210px;background:#fffdf8;border:2px solid #231f20;border-radius:8px;padding:5px 10px;font-size:14px">' +
        '<button type="button" class="btn-sketch aran-tr-rar active" data-r="all" style="font-size:13px;padding:4px 10px">Все звёзды</button>' +
        '<button type="button" class="btn-sketch aran-tr-rar" data-r="5" style="font-size:13px;padding:4px 10px">★ Только 5★</button>' +
        '<button type="button" class="btn-sketch aran-tr-rar" data-r="4" style="font-size:13px;padding:4px 10px">☆ Только 4★</button>';
      const banner = tier.querySelector(".aran-tier-banner");
      if (banner) banner.after(sbar);

      let rarFilter = "all";
      function filterTierCards() {
        const q = (document.getElementById("aranTierSearchInp").value || "").trim().toLowerCase();
        const chars = window.P5X_CHARACTERS || [];
        tier.querySelectorAll(".tier-card, .tier-item").forEach(function(item) {
          const nm = (item.textContent || "").trim();
          const cObj = chars.find(function(x) { return nm && x.name && x.name.indexOf(nm.replace(/\.\.\.$/, "")) !== -1; });
          let show = true;
          if (q && nm.toLowerCase().indexOf(q) === -1) show = false;
          if (rarFilter !== "all" && cObj && String(cObj.rarity) !== rarFilter) show = false;
          item.style.display = show ? "" : "none";
        });
      }

      sbar.querySelector("#aranTierSearchInp").addEventListener("input", filterTierCards);
      sbar.querySelectorAll(".aran-tr-rar").forEach(function(b) {
        b.onclick = function() {
          rarFilter = b.dataset.r;
          sbar.querySelectorAll(".aran-tr-rar").forEach(function(x) {
            x.style.background = "";
            x.style.color = "";
          });
          b.style.background = "#3b66d4";
          b.style.color = "#fff";
          filterTierCards();
        };
      });
    }

  }
  
  function hideAllMainViews() {
    ["teamsFullPage", "tierFullPage", "gachaFullPage", "calendarFullPage"].forEach(function(id) {
      const el = document.getElementById(id); if (el) el.remove();
    });
    const desk = document.getElementById("aranAtelierDesk"); if (desk) desk.remove();
    ["draftsFullPage", "contactsFullPage", "galleryFullPage", "revelationsFullPage"].forEach(function(id) {
      const el = document.getElementById(id); if (el) el.style.display = "none";
    });
    const sp = document.querySelector(".sketchbook-spread"); if (sp) sp.style.display = "none";
  }

  function openAnriDraftsPage() {
    hideAllMainViews();
    var p = document.getElementById("draftsFullPage");
    if (!p) {
      p = document.createElement("section");
      p.id = "draftsFullPage";
      p.className = "page-sheet";
      (document.querySelector("main.container") || document.body).appendChild(p);
    }
    p.style.cssText = "display:block !important;margin:18px 34px 28px 392px !important;background:#fbf5e8;border:3px solid #231f20;border-radius:16px;padding:24px 26px 32px;box-shadow:0 14px 30px rgba(0,0,0,0.5);";
    var cards = [
      { tag: "ПАМЯТЬ ОБ АЙРИ", sub: "Глава 5 • Дневник", title: "Почему этот скетчбук принадлежит Аран и Анри", text: "В 5-й главе Аран пробуждает Персону Артемизию Джентилески и берёт кодовое имя Анри в память о старшей сестре Айри Фудзиэда.", img: "" },
      { tag: "ПЛАН КРУТОК", sub: "Совет от Анри • №2", title: "Как не слить самоцветы перед важными баннерами", text: "Держи запас в 12 000+ самоцветов под ключевых саппортов и лимитированных ДД из Тир-листа, а шанс прикинь в Калькуляторе Гачи.", img: "" },
      { tag: "ОБНОВЛЕНИЯ", sub: "Анонс • №3", title: "Что появится в Черновике Анри дальше", text: "Переводы новых героев с CN/KR/TW серверов до выхода на Глобал, свежие промокоды и тактики против боссов Мемориала.", img: "" }
    ];
    var cHtml = cards.map(function(n) {
      return '<div style="background:#fffdf8;border:2.5px solid #231f20;border-radius:12px;padding:16px 18px;box-shadow:5px 5px 0 #d92b3a;display:flex;flex-direction:column;justify-content:space-between;gap:10px">' +
        '<div><div style="margin-bottom:6px"><span style="background:#d92b3a;color:#fff;font-size:11px;font-weight:700;padding:2px 8px;border-radius:5px;margin-right:6px">' + n.tag + '</span><span style="font-size:12.5px;color:#6e6259">' + n.sub + '</span></div>' +
        '<h3 style="font-size:25px;color:#231f20;margin:0 0 8px;line-height:1.1">' + n.title + '</h3>' +
        '<p style="font-size:14.5px;color:#332b27;margin:0;line-height:1.4">' + n.text + '</p></div>' +
        (n.img ? '<div><img src="' + n.img + '" style="width:52px;height:52px;object-fit:contain"></div>' : '') + '</div>';
    }).join("");
    p.innerHTML =
      '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;margin-bottom:18px;border-bottom:2.5px dashed #231f20;padding-bottom:14px">' +
        '<div style="display:flex;align-items:center;gap:14px"><img src="aran/10.png" style="width:62px;height:62px">' +
        '<div><span style="background:#d92b3a;color:#fff;padding:2px 10px;border-radius:6px;font-size:12.5px">ЗАМЕТКИ НА ПОЛЯХ • ДВОРЕЦ ОКЕАНА</span>' +
        '<h2 style="font-size:38px;color:#231f20;margin:2px 0 0">📓 Черновик Анри</h2></div></div>' +
        '<div style="display:flex;align-items:center;gap:10px"><button type="button" onclick="closeSubPages()" class="btn-sketch">← Вернуться в альбом</button><img src="doodles/c (12).png" class="aran-doodle-badge" style="width:52px;height:52px"><img src="aran/5.png" class="aran-chibi-pin" style="width:58px;height:58px"></div>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-bottom:20px">' + cHtml + '</div>' +
      '<div style="background:#fffdf8;border:2.5px solid #231f20;border-radius:14px;padding:18px 20px">' +
        '<h3 style="font-size:28px;color:#231f20;margin:0 0 12px">✎ Новостной блокнот Анри</h3>' +
        '<details open style="background:linear-gradient(130deg,#fffdf8 0%,#fff0f4 58%,#fff7de 100%);border:2.5px solid #d92b3a;border-radius:14px;padding:14px 18px;margin-bottom:14px;box-shadow:5px 6px 0 rgba(217,43,58,0.25);position:relative">' +
        '<summary style="font-weight:900;font-size:17.5px;color:#d92b3a;cursor:pointer">🎂 05.12.2026 — С Днём рождения, Хару Окумура! Акварельная открытка от Аран</summary>' +
        '<div style="display:grid;grid-template-columns:minmax(0,1fr) 205px;gap:20px;align-items:center;margin-top:12px;padding-top:10px;border-top:1.5px dashed rgba(217,43,58,0.35)">' +
          '<div style="font-size:14.5px;line-height:1.52;color:#231f20">' +
            '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-bottom:8px">' +
              '<span style="background:#d92b3a;color:#fff;font-size:11px;font-weight:900;padding:2px 8px;border-radius:6px">★ ИМЕНИННИЦА ДНЯ • 5 ДЕКАБРЯ</span>' +
              '<span style="background:#ffe07d;color:#231f20;border:1.5px solid #231f20;font-size:11px;font-weight:800;padding:1px 8px;border-radius:6px">NOIR • МИЛЕДИ</span>' +
            '</div>' +
            '<p style="margin:0 0 8px">«Сегодня особый день — день рождения <b>Хару Окумуры (Нуар)</b>! Я долго подбирала самые тёплые розовые и золотые краски для этой открытки, потому что Хару — удивительный человек.</p>' +
            '<p style="margin:0 0 8px">Она так бережно ухаживает за цветами на крыше академии и заваривает самый душистый чай, но стоит нам оказаться в Метавселенной — эта хрупкая девушка с улыбкой берёт в руки тяжёлую секиру и гранатомёт, чтобы защитить друзей и самой решать свою судьбу.</p>' +
            '<div style="background:#fffdf8;border-left:4px solid #d92b3a;border-radius:6px;padding:7px 11px;margin:8px 0 10px;color:#b51f2c;font-weight:700">✎ «С днём рождения, Хару! Пусть в твоём саду всегда цветут самые красивые розы, а я обязательно загляну на чашечку чая с твоим фирменным десертом!»</div>' +
            '<button type="button" class="btn-sketch" onclick="openGuideById(\'하루\')" style="font-size:13px;padding:4px 12px;background:#fffdf8 !important">📖 Открыть досье и сборку Хару</button>' +
          '</div>' +
          '<div style="position:relative;background:#fffdf8;border:2.5px solid #231f20;border-radius:10px;padding:9px 9px 10px;box-shadow:5px 6px 0 #d92b3a;transform:rotate(1.4deg);text-align:center">' +
            '<div style="position:absolute;top:-8px;left:50%;transform:translateX(-50%) rotate(-3deg);width:64px;height:14px;background:rgba(217,43,58,0.38);border-left:1px dashed rgba(35,31,32,0.3);border-right:1px dashed rgba(35,31,32,0.3)"></div>' +
            '<img src="img/haru_bday.png" data-fb="img/character-cards/하루.webp" onerror="this.onerror=null;this.src=this.dataset.fb" style="width:100%;max-height:245px;object-fit:contain;background:#fff;border:1.5px solid #231f20;border-radius:6px;display:block">' +
            '<div style="font-family:\'Caveat\',cursive;font-size:14.5px;font-weight:700;color:#d92b3a;margin-top:6px;white-space:nowrap;text-align:center">Для Нуар • От Аран ✎♥</div>' +
          '</div>' +
        '</div>' +
        '</details>' +
        '<details open style="background:#fffdf8;border:2px solid #231f20;border-radius:10px;padding:10px 14px;margin-bottom:8px"><summary style="font-weight:700;font-size:16px">04.12.2026 — Открытие скетчбука Аран Хирано и добавление всех проводников</summary><p style="margin:8px 0 0;font-size:14.5px">На каждой вкладке вас встречают наши друзья: Мотоха в Отрядах, Меропе в Тир-листе, Луфель в Гаче, Рико в Календаре и Ичиго в Контактах. А ещё дописаны недостающие Хайлайты и Теургии!</p></details>' +
        '<details style="background:#fffdf8;border:2px solid #231f20;border-radius:10px;padding:10px 14px"><summary style="font-weight:700;font-size:16px">19.11.2026 — Баннер Аран Хирано на азиатских серверах</summary><p style="margin:8px 0 0;font-size:14.5px">Добавлен полный перевод навыков, оружия и сборок двухатрибутной формы Аран.</p></details>' +
      '</div>';
    window.scrollTo(0, 0);
  }

  function openGalleryPage() {
    hideAllMainViews();
    let page = document.getElementById("galleryFullPage");
    if (!page) {
      page = document.createElement("section"); page.id = "galleryFullPage";
      (document.querySelector("main.container") || document.body).appendChild(page);
    }
    page.style.display = "block";
    const all = Array.isArray(window.P5X_GALLERY) ? window.P5X_GALLERY : [];
    const cards = all.slice(0, 48).map(function(item) {
      return '<div class="aran-photo-card"><div class="aran-photo-frame"><img src="' + encodeURI(item.src) + '" loading="lazy" onerror="this.closest(\'.aran-photo-card\').remove()"></div><div class="aran-photo-cap">✎ ' + (item.title || "Снимок") + '</div></div>';
    }).join("");
    page.innerHTML = '<div class="aran-gal-book"><div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2.5px dashed #231f20;padding-bottom:14px"><h2 style="font-size:38px;margin:0">🖼️ Галерея Метавселенной (' + all.length + ')</h2><button type="button" onclick="closeSubPages()" class="btn-sketch">← В альбом</button></div><div class="aran-gal-grid">' + cards + '</div></div>';
    window.scrollTo(0, 0);
  }

  function openContactsPage() {
    hideAllMainViews();
    let cf = document.getElementById("contactsFullPage");
    if (!cf) {
      cf = document.createElement("section");
      cf.id = "contactsFullPage";
      cf.className = "page-sheet";
      (document.querySelector("main.container") || document.body).appendChild(cf);
    }
    cf.style.cssText = "display:block !important;margin:34px 34px 24px 392px !important;background:#fbf5e8;background-image:radial-gradient(#e0d5c1 1px,transparent 1px);background-size:16px 16px;border:3px solid #231f20;border-radius:16px;padding:24px 28px 26px;box-shadow:0 14px 30px rgba(0,0,0,0.5);";

    const links = [
      { title: "YouTube — Основной канал", desc: "Гайды по Persona 5X, разборы баннеров, пересказы сюжета и стримы от OkamiSlay", url: "https://youtube.com", btn: "Перейти на канал ▶", color: "#d92b3a", doodle: "doodles/c (15).png" },
      { title: "YouTube — Второй канал", desc: "Архив прохождений, записи эфиров и дополнительные ролики @OkamiSlay3D2Y", url: "https://youtube.com", btn: "Открыть 3D2Y ▶", color: "#b8202e", doodle: "doodles/c (12).png" },
      { title: "Telegram-канал", desc: "Свежие новости, промокоды, обновления русификатора P5X и анонсы стримов", url: "https://t.me", btn: "Открыть Telegram ✈", color: "#2b7a9b", doodle: "doodles/c (8).png" },
      { title: "Discord-сервер", desc: "Помощь со сборками, обсуждение 5-й главы, русификатора и поиск друзей", url: "https://discord.com", btn: "Вступить в Discord 💬", color: "#5865F2", doodle: "doodles/c (3).png" },
      { title: "DonationAlerts", desc: "Поддержать развитие альбома Аран, русификатор и выход новых видеороликов", url: "https://donationalerts.com", btn: "Поддержать на DA ❤", color: "#e67e22", doodle: "doodles/c (1).png" },
      { title: "DonatePay", desc: "Альтернативный способ поддержать автора скетчбука и переводчика игры", url: "https://donatepay.ru", btn: "Поддержать на DP ★", color: "#2e8b57", doodle: "doodles/c (21).png" }
    ];

    const cardsHtml = links.map(function(item) {
      return '<div class="aran-c-card" style="box-shadow:4px 4px 0 ' + item.color + '">' +
        '<img src="' + encodeURI(item.doodle) + '" class="aran-doodle-badge" style="width:46px;height:46px;object-fit:contain;position:absolute;top:10px;right:12px" onerror="this.remove()">' +
        '<div><h3 style="font-size:24px;color:#231f20;margin:0 52px 6px 0">' + item.title + '</h3>' +
        '<p style="font-size:14.5px;color:#4a403a;margin:0;line-height:1.38">' + item.desc + '</p></div>' +
        '<div><a href="' + item.url + '" target="_blank" rel="noopener" class="aran-c-btn" style="background:' + item.color + '">' + item.btn + '</a></div>' +
      '</div>';
    }).join("");

    cf.innerHTML =
      '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;border-bottom:2.5px dashed #231f20;padding-bottom:14px">' +
        '<div style="display:flex;align-items:center;gap:14px"><img src="aran/10.png" style="width:60px;height:60px">' +
        '<div><span style="background:#d92b3a;color:#fff;padding:2px 10px;border-radius:6px;font-size:12.5px;font-weight:700">СВЯЗЬ С АВТОРОМ • OKAMISLAY</span>' +
        '<h2 style="font-size:36px;color:#231f20;margin:2px 0 0">Контакты и поддержка проекта</h2></div></div>' +
        '<div style="display:flex;align-items:center;gap:10px">' +
          '<button type="button" id="aranShareSiteBtn" class="btn-sketch">🔗 Поделиться альбомом</button>' +
          '<button type="button" onclick="closeSubPages()" class="btn-sketch">← Вернуться в альбом</button>' +
          '<img src="doodles/c (12).png" class="aran-doodle-badge" style="width:46px;height:46px">' +
          '<img src="aran/5.png" class="aran-chibi-pin" style="width:52px;height:52px">' +
        '</div>' +
      '</div>' +
      '<div class="aran-contacts-grid-new">' + cardsHtml + '</div>' +
      '<div class="aran-c-card-row">' +
        '<div><div style="font-size:18px;font-weight:700;color:#231f20">💳 Прямой перевод на карту (РФ)</div><div style="font-size:14px;color:#4a403a">Нажми кнопку справа, чтобы скопировать номер карты</div></div>' +
        '<div style="display:flex;align-items:center;gap:10px"><code style="background:#f4ecdb;border:2px solid #231f20;border-radius:8px;padding:7px 14px;font-size:16px;font-weight:700">2204 1202 0446 6987</code>' +
        '<button type="button" id="aranCopyCardBtn2" class="btn-sketch" style="background:#231f20 !important;color:#fff !important">Скопировать</button></div>' +
      '</div>' +
      '<div style="margin-top:16px;background:#fffdf8;border:2px solid #231f20;border-radius:12px;padding:12px 18px">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;font-size:14.5px;font-weight:700;color:#231f20;margin-bottom:6px">' +
          '<span>📘 Прогресс полного русификатора P5X (CN/TW/KR клиент)</span><span style="color:#d92b3a">~85% переведено</span>' +
        '</div>' +
        '<div style="width:100%;height:12px;background:#efe5d1;border:1.5px solid #231f20;border-radius:99px;overflow:hidden">' +
          '<div style="width:85%;height:100%;background:linear-gradient(90deg,#d92b3a,#ff6b8b)"></div>' +
        '</div>' +
      '</div>' +
      '<div class="aran-c-note"><b>✎ Заметка Ичиго и Аран:</b> Спасибо, что заглянули в наш альбом по <i>Persona 5: The Phantom X</i>! Все гайды, переводы навыков, Аркан и русификатор создаются вручную для нашего сообщества.</div>';

    const copyBtn = document.getElementById("aranCopyCardBtn2");
    if (copyBtn) copyBtn.onclick = function() {
      navigator.clipboard.writeText("2204120204466987");
      copyBtn.textContent = "Скопировано ✓";
      setTimeout(function() { copyBtn.textContent = "Скопировать"; }, 2000);
    };
    const shareBtn = document.getElementById("aranShareSiteBtn");
    if (shareBtn) shareBtn.onclick = function() {
      navigator.clipboard.writeText(window.location.href);
      shareBtn.textContent = "Ссылка скопирована ✓";
      setTimeout(function() { shareBtn.textContent = "🔗 Поделиться альбомом"; }, 2000);
    };
    window.scrollTo(0, 0);
  }

  const P5X_TAB_SVGS = {
    "Сборка": '<svg viewBox="0 0 28 28" width="18" height="18" style="vertical-align:-3px;margin-right:5px"><rect x="4" y="3" width="20" height="22" rx="2" fill="#fff" stroke="#231f20" stroke-width="2.4"/><circle cx="14" cy="14" r="5" fill="none" stroke="#231f20" stroke-width="2.2"/></svg>',
    "Оружие": '<svg viewBox="0 0 28 28" width="18" height="18" style="vertical-align:-3px;margin-right:5px"><path d="M21 4l3 3-11 11 3 3-2 2-4-4-5 5-2-2 5-5-4-4 2-2 3 3z" fill="#fff" stroke="#231f20" stroke-width="2.2"/></svg>',
    "Навыки": '<svg viewBox="0 0 28 28" width="18" height="18" style="vertical-align:-3px;margin-right:5px"><path d="M14 3c2 5 8 7 8 14a8 8 0 0 1-16 0c0-4 2-7 4-9 0 3 2 4 3 4-1-4 0-7 1-9z" fill="#fff" stroke="#231f20" stroke-width="2.2"/></svg>',
    "Сознания": '<svg viewBox="0 0 28 28" width="18" height="18" style="vertical-align:-3px;margin-right:5px"><circle cx="14" cy="14" r="10" fill="#fff" stroke="#231f20" stroke-width="2.2"/><circle cx="12" cy="12" r="5.5" fill="#231f20"/></svg>',
    "Отряды": '<svg viewBox="0 0 28 28" width="18" height="18" style="vertical-align:-3px;margin-right:5px"><path d="M7 13V8a2 2 0 0 1 4 0v4h1V7a2 2 0 0 1 4 0v5h1V8a2 2 0 0 1 4 0v7c0 5-3 9-8 9H9c-3 0-5-2-5-6v-3a2 2 0 0 1 3-2z" fill="#fff" stroke="#231f20" stroke-width="2.2"/></svg>'
  };

  const TAB_NOTES = {
    "Сборка": { title: "⚙ СБОРКА", text: "«Я отметила лучшие Арканы и нужные характеристики. Стремитесь к рекомендуемым цифрам!»", img: "aran/1.png" },
    "Оружие": { title: "⚔ ОРУЖИЕ", text: "«Сигнатурный клинок или пушка всегда раскрывают потенциал героя лучше всего, но 4★ аналог тоже подойдёт!»", img: "" },
    "Навыки": { title: "🔥 НАВЫКИ", text: "«Наведи курсор на красные термины в скобках — я подписала на полях, что означает каждый эффект!»", img: "" },
    "Сознания": { title: "🔮 СОЗНАНИЯ", text: "«Золотыми рамками я обвела ключевые пробуждения (A1, A2 и A6) — они дают самый заметный скачок силы!»", img: "aran/4.png" },
    "Отряды": { title: "👥 ОТРЯДЫ", text: "«Я нарисовала тут самые дружные связки... Если кого-то нет, поставьте баффера или лекаря вашей стихии.»", img: "aran/14.png" },
    "100 ур.": { title: "★ ЯДРО РАЗУМА (100 УРОВЕНЬ)", text: "«Нажимай на кнопки LV1, LV2 и LV3 сверху — я сразу пересчитаю бонусы потенциалов для 100-го уровня!»", img: "img/stickers/Chat Stickers/s (127).png" }
  };

  function resolveCodenameArt(charObj) {
    if (!charObj) return null;
    const raw = ((charObj.codename || "") + " " + (charObj.name || "") + " " + (charObj.id || "")).toUpperCase();
    const isSummer = /SUMMER|ЛЕТН|Лето|수영복|해변/i.test(raw);
    const map = [
      ["JOKER", "JOKER"], ["MARIAN", isSummer ? "MARIAN_SUMMER" : "MARIAN"], ["МИНАМИ", isSummer ? "MARIAN_SUMMER" : "MARIAN"],
      ["PUPPET", isSummer ? "PUPPET_SUMMER" : null], ["МИЮ", isSummer ? "PUPPET_SUMMER" : null],
      ["CHORD", isSummer ? "CHORD_SUMMER" : "CHORD"], ["АЯКА", isSummer ? "CHORD_SUMMER" : "CHORD"],
      ["BERRY", isSummer ? "BERRY_SUMMER" : "BERRY"], ["ИЧИГО", isSummer ? "BERRY_SUMMER" : "BERRY"],
      ["CLOSER", isSummer ? "CLOSER_SUMMER" : "CLOSER"], ["МОТОХА", isSummer ? "CLOSER_SUMMER" : "CLOSER"],
      ["MOKO", isSummer ? "MOKO_SUMMER" : null], ["ТОМОКО", isSummer ? "MOKO_SUMMER" : null],
      ["MATOI", "MATOI"], ["МИО", "MATOI"], ["RIN", "RIN"], ["ЯОЛИН", "RIN"],
      ["VIOLET", "VIOLET"], ["КАСУМИ", "VIOLET"], ["TURBO", "TURBO"], ["МАЮМИ", "TURBO"],
      ["CROW", "CROW"], ["АКЭТИ", "CROW"], ["ANGE", "ANGE"], ["МАНАКА", "ANGE"],
      ["MAKOTO", "MAKOTO"], ["ЮКИ", "MAKOTO"], ["YUKARI", "YUKARI"], ["ЮКАРИ", "YUKARI"],
      ["AKIHIKO", "AKIHIKO"], ["АКИХИКО", "AKIHIKO"], ["MIKU", "MIKU"], ["МИКУ", "MIKU"],
      ["BLITZ", "BLITZ"], ["LUCE", "LUCE"], ["СЁКИ", "LUCE"], ["ШОКИ", "LUCE"],
      ["BUI", "BUI"], ["ЮИ", "BUI"], ["KOTONE", "KOTONE"], ["СИОМИ", "KOTONE"],
      ["MITSURU", "MITSURU"], ["МИЦУРУ", "MITSURU"], ["FUUKA", "FUUKA"], ["ФУУКА", "FUUKA"],
      ["SOY", "SOY"], ["СЮН", "SOY"], ["JUNPEI", "JUNPEI"], ["ДЗЮНПЭЙ", "JUNPEI"],
      ["KOROMARU", "KOROMARU"], ["КОРОМАРУ", "KOROMARU"], ["AEGIS", "AEGIS"], ["АЙГИС", "AEGIS"],
      ["PINKY", "PINKY"], ["ХАНАКО", "PINKY"], ["ANRI", "ANRI"], ["АРАН", "ANRI"],
      ["ORACLE", "ORACLE"], ["ФУТАБА", "ORACLE"], ["FLEURET", "FLEURET"], ["СЭЙДЗИ", "FLEURET"],
      ["SEPIA", "SEPIA"], ["ТОСИЯ", "SEPIA"], ["SKULL", "SKULL"], ["РЮДЗИ", "SKULL"],
      ["WONDER", "WONDER"], ["ВАНДЕР", "WONDER"], ["CATTLE", "CATTLE"], ["ЛУФЕЛЬ", "CATTLE"],
      ["YUKI", "YUKI"], ["ЮКИМИ", "YUKI"], ["LEON", "LEON"], ["ЛЭО", "LEON"],
      ["RIDDLE", "RIDDLE"], ["ХАРУНА", "RIDDLE"], ["KEY", "KEY"], ["КИЁСИ", "KEY"],
      ["OKYANN", "OKYANN"], ["КАЁ", "OKYANN"], ["VINO", "VINO"], ["ТИДЗУКО", "VINO"],
      ["PHOEBE", "PHOEBE"], ["ЮУМИ", "PHOEBE"], ["MESSA", "MESSA"], ["КИРА", "MESSA"],
      ["CHERISH", "CHERISH"], ["МАСАКИ", "CHERISH"], ["J&C", "J&C"], ["ЖЮСТИН", "J&C"],
      ["MONT", "MONT"], ["МОНТАНЬ", "MONT"], ["HOWLER", "HOWLER"], ["РУНА", "HOWLER"],
      ["WIND", "WIND"], ["РИКО", "WIND"]
    ];
    for (let i = 0; i < map.length; i++) {
      if (raw.indexOf(map[i][0]) !== -1) {
        const key = map[i][1];
        return key ? CODENAME_FILES[key] : null;
      }
    }
    return null;
  }


  function cleanCharacterModal() {
    const body = document.getElementById("modalContent");
    const modal = body ? body.closest(".modal-card") : null;
    if (!modal || !body || document.getElementById("modalBackdrop").hidden) return;

    /* tab icons handled natively without flicker */

    if (!modal.querySelector(".aran-header-sticky")) {
      if (getComputedStyle(modal).position === "static") {
        modal.style.position = "relative";
      }
      const tip = document.createElement("div");
      tip.className = "aran-header-sticky";
      tip.style.cssText = "position:absolute;top:20px;right:56px;" +
        "width:360px;max-width:44%;background:#fffdf8;" +
        "border:2px dashed #d92b3a;border-radius:12px;padding:8px 12px;" +
        "display:flex;align-items:center;gap:10px;z-index:5;";
      tip.innerHTML = '<img src="aran/5.png" style="width:52px">' +
        '<div style="font-size:13.5px;color:#231f20">' +
        '<b style="color:#d92b3a">✎ Аран:</b> «Я записала тут всё ' +
        'самое важное про этого Фантома!»</div>';
      modal.appendChild(tip);
    }

    body.querySelectorAll("h3, h4").forEach(function(h) {
      if (h.dataset.krDone) return;
      let t = h.textContent;
      for (const kr in KR_FIX) t = t.split(kr).join(KR_FIX[kr]);
      if (t !== h.textContent) { h.textContent = t; h.dataset.krDone = "1"; }
    });

    const activeTab = modal.querySelector(".tab-btn.active");
    const rawTab = activeTab ? activeTab.textContent : "Сборка";

    /* bottom codename plate removed to prevent jump */


    body.querySelectorAll(".sk-box").forEach(function(sb) {
      if (sb.dataset.aranSkDone) return;
      sb.dataset.aranSkDone = "1";
      var rBadge = sb.querySelector(".ritual-badge, .skill-card-title"); if (rBadge && /хайлайт|highlight|теург|theurgy/i.test(rBadge.textContent || "")) {
        sb.classList.add("aran-highlight-card");
        const tag = document.createElement("span");
        tag.style.cssText = "position:absolute;top:-11px;right:14px;" +
          "background:#d92b3a;color:#fff;border:2px solid #231f20;" +
          "border-radius:7px;padding:1px 9px;font-size:12px;font-weight:900;";
        tag.textContent = "★ УЛЬТА / HIGHLIGHT";
        sb.appendChild(tag);
      }
    });

    var isAranLumina = (modal.textContent || "").slice(0, 350).indexOf("ANRI • Lumina") !== -1;
    body.querySelectorAll(".ritual-item").forEach(function(ri, idx) {
      if (ri.dataset.aranRitDone) return;
      ri.dataset.aranRitDone = "1";
      if (isAranLumina) {
        if (idx === 1) {
          ri.style.cssText = "border: 3px solid #e6a800 !important; background: linear-gradient(135deg, #fffdf2 0%, #fff1b8 100%) !important; box-shadow: 4px 4px 0 #e6a800 !important;";
          var tEl = ri.firstElementChild || ri;
          if (!ri.querySelector(".aran-a1-crown-badge")) {
            var b = document.createElement("span");
            b.className = "aran-a1-crown-badge";
            b.textContent = "★ ОЧЕНЬ СИЛЬНАЯ ПРОБУДА";
            tEl.appendChild(b);
          }
        } else if (idx === 2 || idx === 6) {
          ri.classList.add("aran-key-awakening");
        }
      } else {
        if (idx === 0 || idx === 1 || idx === 6) {
          ri.classList.add("aran-key-awakening");
        }
      }
    });

    body.querySelectorAll(".skill-desc-body, .ritual-item p, .guide-box p").forEach(function(p) {
      if (p.dataset.aranRichDone) return;
      p.dataset.aranRichDone = "1";
      let html = p.textContent || "";
      html = html.replace(/\[([^\]]+)\]/g, function(_, kw) {
        const clean = kw.trim();
        return '<span class="aran-kw-pill" data-kw="' +
          clean.toLowerCase() + '">[' + clean + ']</span>';
      });
      html = html.replace(/(^|[\s(+\/])(\d+(?:[.,]\d+)?%)/g, function(_, pre, num) {
        return pre + '<span class="aran-num-red">' + num + '</span>';
      });
      p.innerHTML = html.replace(/\n/g, "<br>");
    });

    let key = "Сборка";
    Object.keys(TAB_NOTES).forEach(function(k) {
      if (rawTab.indexOf(k) !== -1) key = k;
    });
    const info = TAB_NOTES[key];
    let foot = body.querySelector(".aran-tab-foot-note");
    if (!foot) {
      foot = document.createElement("div");
      foot.className = "aran-tab-foot-note";
      foot.style.cssText = "margin-top:18px;padding:12px 16px;" +
        "background:#fffdf8;border:2px dashed #d92b3a;border-radius:12px;";
      body.appendChild(foot);
    }
    foot.innerHTML = '<b style="color:#d92b3a">✎ ЗАМЕТКА АРАН • ' +
      info.title + '</b><br>' + info.text;

    // Если открыта вкладка Отряды (aran/14.png — Мотоха с помпонами), сажаем её прямо в правое поле блока Заметки Аран!
    modal.querySelectorAll(".aran-modal-doodle").forEach(function(oldD) {
      if (oldD.parentElement === modal) oldD.remove();
    });
    if (info.img) {
      foot.style.position = "relative";
      foot.style.paddingRight = "108px";
      foot.style.minHeight = "68px";
      foot.style.marginRight = "0px";
      let d = foot.querySelector(".aran-modal-doodle");
      if (!d) {
        d = document.createElement("img");
        d.className = "aran-modal-doodle";
        d.style.cssText = "position:absolute;right:14px;top:50%;transform:translateY(-50%) rotate(4deg);width:72px;height:auto;pointer-events:none;";
        foot.appendChild(d);
      }
      if (d.getAttribute("src") !== info.img) d.src = info.img;
    }
  }


  let calcSelIdx = 0;
  
  const NAV_SVGS = {
    "Главная": "🏠 ", "Команды": "👥 ", "Тир-лист": "🏆 ",
    "Черновик": "📓 ", "Арканы": "🃏 ", "Галерея": "🖼️ ",
    "Календарь": "📅 ", "Контакты": "💌 "
  };

  const CUR_MAP = [
    ["Мета-самоцветы", "img/meta_jewel.png"],
    ["Платиновые билеты", "img/ticket_plat.png"],
    ["Золотые билеты", "img/ticket_gold.png"],
    ["Оружейные монеты", "img/milicoin.png"],
    ["Познания", "img/cognigem.png"]
  ];

  function applyNavAndCurrencyIcons() {
    document.querySelectorAll("#gachaFullPage .gacha-field span").forEach(function(el) {
      if (el.dataset.p5xCurDone) return;
      const txt = el.textContent || "";
      for (let i = 0; i < CUR_MAP.length; i++) {
        if (txt.indexOf(CUR_MAP[i][0]) !== -1) {
          el.dataset.p5xCurDone = "1";
          el.innerHTML = '<img src="' + CUR_MAP[i][1] +
            '" style="width:17px;height:17px;vertical-align:-3px;margin-right:4px">' + txt.trim();
          break;
        }
      }
    });
  }

  function enhanceCalendarBanner() {
    const cal = document.getElementById("calendarFullPage");
    if (!cal || cal.style.display === "none" || cal.querySelector(".aran-cal-banner")) return;
    const b = document.createElement("div");
    b.className = "aran-cal-banner";
    b.style.cssText = "display:flex;align-items:center;justify-content:space-between;" +
      "background:#fffdf8;border:2.5px solid #231f20;border-radius:14px;" +
      "padding:12px 18px;margin-bottom:16px;box-shadow:4px 4px 0 #d92b3a;";
    b.innerHTML = '<div><h2 style="font-size:32px;color:#231f20;margin:0">' +
      '📅 Календарь баннеров и событий P5X</h2>' +
      '<div style="font-size:14px;color:#6e6259">Отмечай крутки, праздники и будущих Фантомов</div></div>' +
      '<div style="display:flex;align-items:center;gap:8px">' +
      '<img src="doodles/c (15).png" class="aran-doodle-badge" style="width:48px;height:48px">' +
      '<img src="aran/9.png" class="aran-chibi-pin" style="width:54px;height:54px"></div>';
    cal.prepend(b);
  }

  function initGlossaryTooltip() {
    let tip = document.getElementById("aranGlossaryTip");
    if (!tip) {
      tip = document.createElement("div");
      tip.id = "aranGlossaryTip";
      document.body.appendChild(tip);
    }
    document.addEventListener("mouseover", function(e) {
      const pill = e.target.closest(".aran-kw-pill");
      if (!pill) return;
      const key = (pill.dataset.kw || "").toLowerCase();
      const desc = (window.getAranPillDesc ? window.getAranPillDesc(pill, key) : null) || resolveDynamicTermDesc(key) || ("Особый статус [" + pill.textContent.replace(/[\[\]]/g, "") + "] из набора навыков.");
      tip.innerHTML = '<b style="color:#ff6b78">' + pill.textContent + '</b><br>' + desc;
      tip.style.display = "block";
    });
    document.addEventListener("mousemove", function(e) {
      if (tip.style.display !== "block") return;
      tip.style.left = Math.min(window.innerWidth - 320, e.clientX + 14) + "px";
      tip.style.top = Math.min(window.innerHeight - 90, e.clientY + 14) + "px";
    });
    document.addEventListener("mouseout", function(e) {
      if (e.target.closest(".aran-kw-pill")) tip.style.display = "none";
    });
  }
  const HERO_QUOTES = {
    "Люмина": "Это моя Персона — Синдилайски! Вместе мы защитим всех!",
    "Аран": "Ой, это же мой собственный набросок... Немного смущаюсь!",
    "Мотоха": "Мотоха всегда бежит вперёд и заряжает весь отряд!",
    "Рэн": "Лидер Призрачных Похитителей... Его маска выглядит так загадочно!",
    "Моргана": "Моргана так похож на котика, я нарисовала его первым!",
    "Мику": "Её голос слышно даже в самых глубоких уголках Метавселенной!",
    "Ичиго": "Ичиго такая яркая, с ней всегда весело болтать после уроков!",
    "Рико": "Рико очень заботливая, она помогает мне разбираться в отрядах!",
    "Луфель": "Луфель ворчит, но на самом деле он самый верный друг!",
    "Аяка": "Мелодии Аяки вдохновляют меня рисовать ещё лучше!",
    "Минами": "Минами всегда поддержит и вылечит, если бой затянется!"
  };

  const CONTACT_QUOTES = {
    "Основной": "Заглядывай на стримы OkamiSlay — там всегда душевно и много разборов!",
    "Второй": "Тут собраны полные записи прохождений и архивы стримов!",
    "Telegram": "В Телеграме первыми выходят свежие промокоды и патчи русификатора!",
    "Discord": "Заходи в наш Discord — поможем собрать пачку под любого босса!",
    "DonationAlerts": "Спасибо за поддержку альбома, это очень вдохновляет нас с Аран!",
    "DonatePay": "Любая поддержка помогает развивать сайт и перевод игры!"
  };

  let currentSection = "";

  function initParticlesAndSpeech() {
    let pBox = document.getElementById("aranFloatingParticles");
    if (!pBox) {
      pBox = document.createElement("div");
      pBox.id = "aranFloatingParticles";
      document.body.appendChild(pBox);
    }
    let cloud = document.getElementById("aranSpeechCloud");
    if (!cloud) {
      cloud = document.createElement("div");
      cloud.id = "aranSpeechCloud";
      document.body.appendChild(cloud);
    }

    let hideTimer = null;
    document.addEventListener("mouseover", function(e) {
      const card = e.target.closest(".char-card");
      if (card && document.body.classList.contains("aran-big-story")) {
        if (card.dataset.aranHovered) return;
        document.querySelectorAll(".char-card[data-aran-hovered]").forEach(function(c) {
          delete c.dataset.aranHovered;
        });
        card.dataset.aranHovered = "1";
        const nm = (card.querySelector(".char-name") || {}).textContent || "";
        let msg = typeof window.aranPickCloudQuote === "function"
          ? window.aranPickCloudQuote(nm)
          : "Я сделала карандашные пометки на полях про этого Фантома — загляни внутрь! ✎";
        cloud.innerHTML = '<b style="color:#d92b3a">✎ Аран:</b> ' + msg;
        cloud.style.top = "124px";
        cloud.style.left = "215px";
        cloud.classList.add("visible");
        clearTimeout(hideTimer);
        return;
      }

      const cCard = e.target.closest(".aran-c-card");
      if (cCard && currentSection === "contacts") {
        const title = (cCard.querySelector("h3") || {}).textContent || "";
        let msg = "Будем рады видеть тебя в нашем сообществе Фантомных Воров!";
        for (const k in CONTACT_QUOTES) {
          if (title.indexOf(k) !== -1) { msg = CONTACT_QUOTES[k]; break; }
        }
        cloud.innerHTML = '<b style="color:#2b7a9b">✦ Ичиго:</b> ' + msg;
        cloud.style.top = "82px";
        cloud.style.bottom = "320px";
        cloud.style.left = "205px";
        cloud.classList.add("visible");
        clearTimeout(hideTimer);
      }
    });

    document.addEventListener("mouseout", function(e) {
      if (!e.target.closest(".char-card, .aran-c-card")) return;
      clearTimeout(hideTimer);
      hideTimer = setTimeout(function() {
        cloud.classList.remove("visible");
        document.querySelectorAll(".char-card[data-aran-hovered]").forEach(function(c) {
          delete c.dataset.aranHovered;
        });
      }, 600);
    });

    const THEME_PARTICLES = {
      pink: { syms: ["♥", "★", "✦", "✿"], cols: ["#ff4d79", "#ff85a1", "#ffe07d"] },
      velvet: { syms: ["✦", "❖", "✧", "★"], cols: ["#5b8cff", "#9ec0ff", "#ffe07d"] },
      gothic: { syms: ["✦", "♪", "❀", "♥"], cols: ["#5b9dff", "#ff4d79", "#d4b5ff"] },
      gold: { syms: ["⚡", "★", "✦", "♪"], cols: ["#ffd43b", "#ff922b", "#ff4d79"] }
    };

    setInterval(function() {
      const cfg = MASCOTS[currentSection] || MASCOTS.home;
      const pack = THEME_PARTICLES[cfg.theme] || THEME_PARTICLES.pink;
      const sp = document.createElement("span");
      sp.className = "aran-f-particle";
      sp.textContent = pack.syms[Math.floor(Math.random() * pack.syms.length)];
      sp.style.color = pack.cols[Math.floor(Math.random() * pack.cols.length)];
      sp.style.left = (25 + Math.floor(Math.random() * 310)) + "px";
      sp.style.top = (150 + Math.floor(Math.random() * 460)) + "px";
      pBox.appendChild(sp);
      setTimeout(function() { sp.remove(); }, 3600);
    }, 850);
  }
  window.applyUnifiedState = applyUnifiedState;
  function applyUnifiedState() {
    /* currency icons native in app.js */
    enhanceHomeAndCards();
    enhanceTeamsPage();
    enhanceTierPage();
    enhanceCalendarBanner();
    
    cleanCharacterModal();

    let sec = "home";
    const checks = [
      ["draftsFullPage", "drafts"], ["teamsFullPage", "teams"], ["calendarFullPage", "calendar"],
      ["tierFullPage", "tier"], ["gachaFullPage", "gacha"], ["contactsFullPage", "contacts"],
      ["revelationsFullPage", "revelations"], ["galleryFullPage", "gallery"]
    ];
    for (let i = 0; i < checks.length; i++) {
      const el = document.getElementById(checks[i][0]);
      if (el && el.style.display !== "none") { sec = checks[i][1]; break; }
    }

    const sp = document.querySelector(".sketchbook-spread");
    if (sp) sp.style.display = sec === "home" ? "grid" : "none";

    if (sec === currentSection) return;
    currentSection = sec;

    const cfg = MASCOTS[sec] || MASCOTS.home;
    document.body.classList.toggle("aran-big-story", !!cfg.big);
    const cloud = document.getElementById("aranSpeechCloud");
    if (cloud) cloud.classList.remove("visible");

    let box = document.getElementById("aranHeroMascot");
    if (!box) {
      box = document.createElement("div");
      box.id = "aranHeroMascot";
      box.innerHTML = '<img src="' + cfg.src + '" alt="Mascot">';
      document.body.appendChild(box);
    }
    box.className = "theme-" + (cfg.theme || "pink");
    box.style.width = cfg.w;
    box.style.left = cfg.left;
    box.style.bottom = cfg.bottom;
    box.style.top = cfg.top;

    const im = box.querySelector("img");
    if (im) {
      im.style.objectPosition = cfg.pos || "center center";
      im.onerror = function() {
        if (cfg.fallback && im.getAttribute("src") !== cfg.fallback) im.src = cfg.fallback;
      };
      if (im.getAttribute("src") !== cfg.src) im.src = cfg.src;
    }
  }

  function initAll() {
    prepareAllCharactersData();
    if (typeof renderAll === "function") renderAll();

    injectMasterStyles();
    injectSpreadAndSubStyles();
    injectRichComponentStyles();
    initGlossaryTooltip();
    initParticlesAndSpeech();
    buildSketchbookFrame();

    const topLinks = document.querySelector(".top-links");
    if (topLinks) {
      if (!document.getElementById("btnAnriDrafts")) {
        const dBtn = document.createElement("button");
        dBtn.id = "btnAnriDrafts"; dBtn.type = "button"; dBtn.className = "btn-sketch";
        dBtn.textContent = "📓 Черновик Анри"; dBtn.onclick = openAnriDraftsPage;
        topLinks.appendChild(dBtn);
      }
      const patchSticker = document.getElementById("headerPatchSticker");
      if (patchSticker && !patchSticker.dataset.bound) {
        patchSticker.dataset.bound = "1";
        patchSticker.addEventListener("click", openAnriDraftsPage);
      }
      if (!document.getElementById("btnAranGallery")) {
        const gBtn = document.createElement("button");
        gBtn.id = "btnAranGallery"; gBtn.type = "button"; gBtn.className = "btn-sketch";
        gBtn.textContent = "🖼️ Галерея"; gBtn.onclick = openGalleryPage;
        topLinks.appendChild(gBtn);
      }
      if (!document.getElementById("btnAranContacts")) {
        const cBtn = document.createElement("button");
        cBtn.id = "btnAranContacts"; cBtn.type = "button"; cBtn.className = "btn-sketch";
        cBtn.textContent = "💌 Контакты и Донат"; cBtn.onclick = openContactsPage;
        topLinks.appendChild(cBtn);
      }
    }

    const origClose = window.closeSubPages;
    window.closeSubPages = function() {
      if (typeof origClose === "function") origClose();
      ["draftsFullPage", "contactsFullPage", "galleryFullPage", "revelationsFullPage"].forEach(function(id) {
        const el = document.getElementById(id);
        if (el) el.style.display = "none";
      });
      applyUnifiedState();
    };

    ["openGuide", "switchTab", "switchRefine", "openTeamsModal", "openTierModal", "openGachaModal", "openAranProfile"].forEach(function(fn) {
      if (typeof window[fn] === "function" && !window[fn]._aranHooked) {
        const orig = window[fn];
        window[fn] = function() {
          const r = orig.apply(this, arguments);
          applyUnifiedState();
          return r;
        };
        window[fn]._aranHooked = true;
      }
    });

    document.addEventListener("click", function(e) {
      const btn = e.target.closest(".top-links button");
      if (!btn) return;
      if (btn.id !== "btnAnriDrafts") { const dp = document.getElementById("draftsFullPage"); if (dp) dp.style.display = "none"; }
      if (btn.id !== "btnAranContacts") { const cp = document.getElementById("contactsFullPage"); if (cp) cp.style.display = "none"; }
      if (btn.id !== "btnAranGallery") { const gp = document.getElementById("galleryFullPage"); if (gp) gp.style.display = "none"; }
      if (btn.id !== "btnAranRevelations") { const rp = document.getElementById("revelationsFullPage"); if (rp) rp.style.display = "none"; }
      applyUnifiedState();
    }, true);

    // observer removed
    applyUnifiedState();
    document.body.style.opacity = "1";
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initAll);
  else initAll();
})();
/* === ФИКС-СНИППЕТ ARAN STUDIO (НЕ МЕНЯЕТ ДИЗАЙН) === */
(function () {
  // 1. Предзагрузка всех маскотов, чтобы при переключении вкладок не было мигания
  [
    "img/aran_main.png", "img/aran_desk.png", "img/motoha_mascot.png",
    "img/riko_big.png", "img/merope_mascot.png",
    "img/lufel_mascot.png", "img/ichigo_mascot.png", "img/shoki_mascot.png"
  ].forEach(function (src) {
    var im = new Image();
    im.src = src;
  });

  // 2. Перевод Маюми и мета-данные Вандера
  function fixRemainingNames() {
    (window.P5X_CHARACTERS || []).forEach(function (c) {
      if (c.id === "마유미" || c.name === "마유미") c.name = "Маюми Хашимото";
      if (c.id === "원더") {
        c.element = "Всемогущий";
        c.role = "Автономия";
      }
    });
    if (typeof window.renderAll === "function") window.renderAll();
    setTimeout(function(){ if (typeof window.renderAll === "function") window.renderAll(); }, 120);
    setTimeout(function(){ if (typeof window.renderAll === "function") window.renderAll();
    setTimeout(function(){ if (typeof window.renderAll === "function") window.renderAll(); }, 120); }, 120);
  }

  // 3. Мини-калькулятор работает через основной обработчик
  // 4. Полноценная пагинация и лайтбокс для всех 209 артов в Галерее
  var galPage = 1;
  var galCat = "Иллюстрации";
  var perPage = 49;

  function enhanceGalleryFull() {
    var gp = document.getElementById("galleryFullPage");
    if (!gp || gp.style.display === "none") return;
    var book = gp.querySelector(".aran-gal-book");
    if (!book || book.dataset.galEnhanced === (galCat + "_" + galPage)) return;
    book.dataset.galEnhanced = galCat + "_" + galPage;

    var all = Array.isArray(window.P5X_GALLERY) ? window.P5X_GALLERY : [];
    var cats = ["Все"];
    all.forEach(function (x) {
      if (x.category && cats.indexOf(x.category) === -1) cats.push(x.category);
    });

    var filtered = galCat === "Все"
      ? all
      : all.filter(function (x) { return x.category === galCat; });
    var totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
    if (galPage > totalPages) galPage = 1;

    var slice = filtered.slice((galPage - 1) * perPage, galPage * perPage);
    var grid = book.querySelector(".aran-gal-grid");
    if (grid) {
      grid.innerHTML = slice.map(function (item) {
        var ttl = (item.title || "Снимок").replace(/"/g, "&quot;");
        return '<div class="aran-photo-card" data-full-src="' + encodeURI(item.src) +
          '" data-full-title="' + ttl + '">' +
          '<div class="aran-photo-frame"><img src="' + encodeURI(item.src) +
          '" loading="lazy" onerror="this.closest(\'.aran-photo-card\').remove()"></div>' +
          '<div class="aran-photo-cap">✎ ' + (item.title || "Снимок") + "</div></div>";
      }).join("");
    }

    var oldBar = book.querySelector(".aran-gal-controls");
    if (oldBar) oldBar.remove();
    var oldPager = book.querySelector(".aran-gal-pager");
    if (oldPager) oldPager.remove();

    var bar = document.createElement("div");
    bar.className = "aran-gal-controls";
    bar.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;margin-top:14px;";
    bar.innerHTML = cats.map(function (c) {
      return '<button type="button" class="aran-gal-filter' +
        (c === galCat ? " active" : "") + '" data-cat="' + c + '">' + c + "</button>";
    }).join("");
    if (grid) book.insertBefore(bar, grid);

    var pager = document.createElement("div");
    pager.className = "aran-gal-pager";
    pager.style.cssText = "display:flex;justify-content:center;align-items:center;" +
      "gap:14px;margin-top:22px;font-weight:700;";
    pager.innerHTML =
      '<button type="button" class="btn-sketch" id="galPrevP"' +
      (galPage <= 1 ? " disabled" : "") + ">← Назад</button>" +
      "<span>Страница " + galPage + " из " + totalPages +
      " (показано " + slice.length + " из " + filtered.length + ")</span>" +
      '<button type="button" class="btn-sketch" id="galNextP"' +
      (galPage >= totalPages ? " disabled" : "") + ">Вперёд →</button>";
    book.appendChild(pager);

    bar.querySelectorAll("[data-cat]").forEach(function (b) {
      b.onclick = function () {
        galCat = b.getAttribute("data-cat");
        galPage = 1;
        delete book.dataset.galEnhanced;
        enhanceGalleryFull();
      };
    });
    var pBtn = document.getElementById("galPrevP");
    var nBtn = document.getElementById("galNextP");
    if (pBtn) pBtn.onclick = function () {
      if (galPage > 1) { galPage--; delete book.dataset.galEnhanced; enhanceGalleryFull(); window.scrollTo(0, 0); }
    };
    if (nBtn) nBtn.onclick = function () {
      if (galPage < totalPages) { galPage++; delete book.dataset.galEnhanced; enhanceGalleryFull(); window.scrollTo(0, 0); }
    };

    var lb = document.getElementById("aranLightbox");
    if (!lb) {
      lb = document.createElement("div");
      lb.id = "aranLightbox";
      lb.innerHTML = '<div class="aran-lb-sheet">' +
        '<button type="button" id="aranLbClose" class="btn-sketch" style="position:absolute;top:10px;right:12px">✕</button>' +
        '<img id="aranLbImg" src="" alt="">' +
        '<div id="aranLbCap" style="margin-top:10px;font-size:22px;font-weight:700"></div></div>';
      document.body.appendChild(lb);
      lb.onclick = function (ev) { if (ev.target === lb || ev.target.id === "aranLbClose") lb.style.display = "none"; };
    }
    book.querySelectorAll(".aran-photo-card").forEach(function (card) {
      card.onclick = function () {
        document.getElementById("aranLbImg").src = card.getAttribute("data-full-src");
        document.getElementById("aranLbCap").textContent = "✎ " + card.getAttribute("data-full-title");
        lb.style.display = "flex";
      };
    });
  }

  document.addEventListener("click", function () {
    setTimeout(enhanceGalleryFull, 30);
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", fixRemainingNames);
  } else {
    fixRemainingNames();
  }
})();

(function(){
  if (document.getElementById("aranPageFlipCss")) return;
  var st = document.createElement("style");
  st.id = "aranPageFlipCss";
  st.textContent = [
    "@keyframes aranNotebookTurn {",
    "  0% { opacity: 0.25; transform: perspective(1400px) rotateY(-12deg) translateX(18px); transform-origin: left center; }",
    "  100% { opacity: 1; transform: perspective(1400px) rotateY(0deg) translateX(0); transform-origin: left center; }",
    "}",
    ".aran-page-turning { animation: aranNotebookTurn 0.34s cubic-bezier(0.22, 1, 0.36, 1) both !important; }"
  ].join("\n");
  document.head.appendChild(st);

  document.addEventListener("click", function(e){
    var btn = e.target.closest(".top-links button");
    if (!btn) return;
    setTimeout(function(){
      var targets = document.querySelectorAll(".sketchbook-spread, #teamsFullPage, #tierFullPage, #gachaFullPage, #aranAtelierDesk, #calendarFullPage, #draftsFullPage, #galleryFullPage, #revelationsFullPage, #contactsFullPage");
      targets.forEach(function(el){
        if (el && el.style.display !== "none") {
          el.classList.remove("aran-page-turning");
          void el.offsetWidth;
          el.classList.add("aran-page-turning");
        }
      });
    }, 10);
  });
})();

(function(){
  var jewelHtml = '<img src="img/meta_jewel.png" style="width:15px;height:15px;vertical-align:-2px;margin:0 2px">';

  function addFooterNote(containerId, noteClass, imgSrc, title, text) {
    var root = document.getElementById(containerId);
    if (!root || root.style.display === "none" || root.querySelector("." + noteClass)) return;
    var box = document.createElement("div");
    box.className = noteClass;
    box.style.cssText = "margin-top:18px;background:#fffdf8;border:2.5px dashed #d92b3a;border-radius:14px;padding:12px 18px;display:flex;align-items:center;justify-content:space-between;gap:14px;box-shadow:4px 4px 0 rgba(217,43,58,0.18);";
    box.innerHTML =
      '<div style="display:flex;align-items:center;gap:12px">' +
        '<img src="' + imgSrc + '" style="width:56px;height:56px;object-fit:contain;flex-shrink:0">' +
        '<div style="font-size:14.5px;color:#231f20;line-height:1.38">' +
          '<b style="color:#d92b3a">✎ ' + title + ':</b> ' + text +
        '</div>' +
      '</div>' +
      '<img src="doodles/c (12).png" class="aran-doodle-badge" style="width:46px;height:46px;flex-shrink:0">';
    root.appendChild(box);
  }

  function decorateAllNotesAndJewels() {
    addFooterNote(
      "teamsFullPage", "aran-teams-foot", "aran/14.png",
      "Памятка Мотохи и Аран по отрядам",
      "«Не забывай ставить Навигатора в 4-й слот поддержки — он даёт пассивные бонусы всему отряду и усиливает общую атаку!»"
    );
    addFooterNote(
      "tierFullPage", "aran-tier-foot", "aran/6.png",
      "«Рейтинг составлен для эндгейма и Мемориала. Любой любимый Фантом из строк B и C спокойно проходит сюжет!»"
    );
    addFooterNote(
      "revelationsFullPage", "aran-rev-foot", "aran/1.png",
      "Шпаргалка Аран по Арканам",
      "«Собирай 4 карты одного набора + 1 главную карту (Space) с нужным резонансом и не трать ресурсы на прокачку фиолетовых карт!»"
    );

    var gacha = document.getElementById("gachaFullPage");
    if (gacha) {
      gacha.querySelectorAll("label, span, div").forEach(function(el) {
        if (el.children.length === 0 && el.textContent.indexOf("\u{1F48E}") !== -1) {
          el.innerHTML = el.textContent.split("\u{1F48E}").join(jewelHtml);
        }
      });
    }
  }

  var origApply = window.applyUnifiedState;
  if (typeof origApply === "function") {
    window.applyUnifiedState = function() {
      var r = origApply.apply(this, arguments);
      decorateAllNotesAndJewels();
      return r;
    };
  }
  document.addEventListener("click", function(e) {
    if (e.target.closest(".top-links button")) {
      setTimeout(decorateAllNotesAndJewels, 25);
    }
  });
  setTimeout(decorateAllNotesAndJewels, 80);
})();



/* === ARAN FINAL CLEAN === */
(function() {
  var TAB_MASCOTS = [
    ["главная", "img/aran_main.png", "48% 18%", "theme-pink"],
    ["команды", "img/motoha_mascot.png", "50% 18%", "theme-gold"],
    ["тир-лист", "img/merope_mascot.png", "50% 18%", "theme-velvet"],
    ["гачи", "img/lufel_mascot.png", "50% 18%", "theme-gold"],
    ["откровения", "img/revelations_mascot.png", "50% 18%", "theme-velvet"],
    ["черновик", "img/aran_desk.png", "50% 22%", "theme-pink"],
    ["галерея", "img/shoki_mascot.png", "50% 18%", "theme-pink"],
    ["календарь", "img/riko_big.png", "50% 18%", "theme-pink"],
    ["контакты", "img/ichigo_mascot.png", "50% 18%", "theme-gothic"]
  ];

  function paintMascot(src, pos, theme) {
    var box = document.getElementById("aranHeroMascot");
    if (!box) return;
    document.body.classList.add("aran-big-story");
    box.className = theme;
    box.style.cssText = "left:0!important;top:82px!important;bottom:0!important";
    box.innerHTML = '<img src="' + src + '" onerror="this.src=\'img/aran_main.png\'" style="width:100%;height:100%;object-fit:cover;object-position:' + pos + '">';
  }

  document.addEventListener("click", function(e) {
    var btn = e.target.closest(".top-links button, .btn-sketch");
    if (!btn) return;
    var txt = (btn.textContent || "").toLowerCase();
    if (txt.indexOf("вернуться в альбом") !== -1) {
      setTimeout(function() { paintMascot("img/aran_main.png", "48% 18%", "theme-pink"); }, 30);
      return;
    }
    for (var i = 0; i < TAB_MASCOTS.length; i++) {
      if (txt.indexOf(TAB_MASCOTS[i][0]) !== -1) {
        var item = TAB_MASCOTS[i];
        setTimeout(function() { paintMascot(item[1], item[2], item[3]); }, 30);
        break;
      }
    }
  });
})();

/* === TOPBAR ACTIVE TAB HIGHLIGHT === */
(function() {
  function syncTopNavActive() {
    var topLinks = document.querySelector(".top-links");
    if (!topLinks) return;
    var activeKey = "главная";
    var map = [
      ["teamsFullPage", "команды"],
      ["tierFullPage", "тир-лист"],
      ["gachaFullPage", "гачи"],
      ["revelationsFullPage", "откровения"],
      ["draftsFullPage", "черновик"],
      ["galleryFullPage", "галерея"],
      ["calendarFullPage", "календарь"],
      ["contactsFullPage", "контакты"]
    ];
    for (var i = 0; i < map.length; i++) {
      var el = document.getElementById(map[i][0]);
      if (el && el.style.display !== "none") { activeKey = map[i][1]; break; }
    }
    topLinks.querySelectorAll("button, a").forEach(function(b) {
      var t = (b.textContent || "").toLowerCase();
      b.classList.toggle("aran-nav-active", t.indexOf(activeKey) !== -1);
    });
  }
  setInterval(syncTopNavActive, 200);
})();

/* === HEADER EVENT PIN DISABLED (CLEAN TOPBAR) === */



/* === МУЗЫКАЛЬНЫЙ И ВИДЕО-УГОЛОК В ЧЕРНОВИКЕ АНРИ === */
(function(){
  function yt(id){ return "https:\x2f\https://youtube.com\x2fembed\x2f" + id; }
  function mountDraftsVideos(){
    var page = document.getElementById("draftsFullPage");
    if (!page || document.getElementById("aranDraftsVideoCorner")) return;

    var wrap = document.createElement("div");
    wrap.id = "aranDraftsVideoCorner";
    wrap.style.cssText = "grid-column:1 / -1;background:linear-gradient(135deg,#fffdf8 0%,#fff2f4 55%,#fff8e4 100%);border:2.5px solid #231f20;border-radius:14px;padding:18px 20px;margin:0 0 22px 0;box-shadow:5px 6px 0 #d92b3a";

    wrap.innerHTML = [
      '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px">',
        '<div>',
          '<span style="background:#d92b3a;color:#fff;font-size:11.5px;font-weight:900;padding:2px 9px;border-radius:6px">🎬 КЛИПЫ И РАЗБОРЫ • OKAMISLAY</span>',
          '<h3 style="font-size:26px;color:#231f20;margin:4px 0 0">🎵 Музыкальный и видео-уголок Аран</h3>',
        '</div>',
        '<span style="font-size:13px;color:#6e6259;font-weight:700">Смотри прямо в скетчбуке без перехода!</span>',
      '</div>',
      '<div style="background:#fffdf8;border:2.5px solid #231f20;border-radius:12px;padding:14px;margin-bottom:14px;box-shadow:4px 4px 0 #231f20">',
        '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px">',
          '<b style="font-size:17px;color:#d92b3a">🔥 ХИТ 2026: Конвейер коллабов в P5X — Танцующие очки против рыбака Сепии!</b>',
          '<span style="background:#ffe07d;border:1.5px solid #231f20;border-radius:6px;padding:1px 8px;font-size:11.5px;font-weight:800">J-ROCK AMV • ИТОГИ 2026</span>',
        '</div>',
        '<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;border-radius:10px;border:2px solid #231f20;background:#181514">',
          '<iframe loading="lazy" src="' + yt("Usb11Kpf8Ks") + '" title="ХИТ 2026: Конвейер коллабов в P5X" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="position:absolute;top:0;left:0;width:100%;height:100%"></iframe>',
        '</div>',
      '</div>',
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:14px">',
        '<div style="background:#fffdf8;border:2px solid #231f20;border-radius:12px;padding:12px;box-shadow:3px 4px 0 #3d9cb3">',
          '<div style="font-weight:800;font-size:14.5px;color:#231f20;margin-bottom:8px">🎭 Честный трейлер Элизабет (Бархатный лифт)</div>',
          '<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;border-radius:8px;border:1.5px solid #231f20;background:#181514">',
            '<iframe loading="lazy" src="' + yt("bAX-mJNfjuc") + '" title="Честный трейлер Элизабет" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="position:absolute;top:0;left:0;width:100%;height:100%"></iframe>',
          '</div>',
        '</div>',
        '<div style="background:#fffdf8;border:2px solid #231f20;border-radius:12px;padding:12px;box-shadow:3px 4px 0 #f0b429">',
          '<div style="font-weight:800;font-size:14.5px;color:#231f20;margin-bottom:8px">📖 Элизабет в P5X — Стоит ли крутить без А1?</div>',
          '<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;border-radius:8px;border:1.5px solid #231f20;background:#181514">',
            '<iframe loading="lazy" src="' + yt("3p_gDcm_7bE") + '" title="Обзор Элизабет P5X" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="position:absolute;top:0;left:0;width:100%;height:100%"></iframe>',
          '</div>',
        '</div>',
      '</div>'
    ].join("");

    var grid = page.querySelector(".drafts-grid, [style*='grid-template-columns']");
    if (grid && grid.parentNode) {
      grid.parentNode.insertBefore(wrap, grid);
    } else {
      var anchor = page.querySelector("h3");
      if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(wrap, anchor);
      else page.insertBefore(wrap, page.firstChild);
    }
  }

  var obs = new MutationObserver(mountDraftsVideos);
  obs.observe(document.body, { childList: true, subtree: true });
  setInterval(mountDraftsVideos, 600);
})();


/* === РАЗВОРОТ АРАН: МУЗЫКА И ВИДЕО В ЧЕРНОВИКЕ АНРИ === */
(function(){
  function mountAranVideoSpread(){
    var page = document.getElementById("draftsFullPage");
    if (!page || document.getElementById("aranVideoSpread")) return;

    var box = document.createElement("div");
    box.id = "aranVideoSpread";
    box.style.cssText = "grid-column:1 / -1;background:#fffdf8;border:2.5px solid #231f20;border-radius:16px;padding:16px 20px 18px;margin:0 0 18px 0;box-shadow:4px 5px 0 #d92b3a;position:relative";

    function miniCard(title, tag, img, vid, badgeColor){
      var url = "https:\x2f\x2fyoutu.be\x2f" + vid;
      return '<a href="' + url + '" target="_blank" rel="noopener" style="text-decoration:none;color:#231f20;background:#fff9ee;border:2px solid #231f20;border-radius:11px;overflow:hidden;display:flex;flex-direction:column;box-shadow:3px 3px 0 ' + badgeColor + ';transition:transform .15s ease" onmouseover="this.style.transform=\'translateY(-2px)\'" onmouseout="this.style.transform=\'none\'">' +
        '<div style="position:relative;height:132px;background:#231f20;overflow:hidden;border-bottom:2px solid #231f20">' +
          '<img src="' + img + '" loading="lazy" style="width:100%;height:100%;object-fit:cover;display:block">' +
          '<span style="position:absolute;top:7px;left:7px;background:' + badgeColor + ';color:#fff;font-size:10px;font-weight:900;padding:2px 7px;border-radius:5px;border:1.5px solid #231f20">' + tag + '</span>' +
          '<span style="position:absolute;right:8px;bottom:8px;background:#d92b3a;color:#fff;font-size:11.5px;font-weight:900;padding:4px 10px;border-radius:999px;border:1.5px solid #231f20;box-shadow:2px 2px 0 #231f20">▶ Смотреть</span>' +
        '</div>' +
        '<div style="padding:8px 10px;font-size:13px;font-weight:800;line-height:1.3">' + title + '</div>' +
      '</a>';
    }

    box.innerHTML =
      '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px">' +
        '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
          '<span style="background:#d92b3a;color:#fff;font-size:11px;font-weight:900;padding:2px 8px;border-radius:5px">✎ ЗАПИСЬ В АЛЬБОМЕ №15 • МУЗЫКА И ВИДЕО</span>' +
          '<span style="font-size:12.5px;color:#7a6e65;font-weight:700">Аран Хирано (Анри)</span>' +
        '</div>' +
        '<span style="background:#fff4d2;border:1.5px solid #231f20;border-radius:6px;padding:2px 8px;font-size:11.5px;font-weight:800">★ Выпуск от OkamiSlay</span>' +
      '</div>' +
      '<h3 style="font-size:22px;color:#231f20;margin:2px 0 6px;line-height:1.25">Музыкальный клип про 2026 год и наши разборы Элизабет!</h3>' +
      '<p style="font-size:13.5px;color:#4a413b;margin:0 0 12px;line-height:1.45">Привет, Лидер! Я вклеила на поля нашего скетчбука три свежих видео: наш дерзкий J-Rock хит про конвейер коллабов (где Юкими пьёт чай в подвале, а Сепия ушёл рыбачить) и два подробных выпуска про Элизабет из Бархатной комнаты — нажимай на любую карточку, чтобы посмотреть! ♥</p>' +
      '<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px">' +
        miniCard("ХИТ 2026: Конвейер коллабов в P5X — Танцующие очки против рыбака Сепии!", "J-ROCK КЛИП", "img/gallery/hd_001.jpg", "Usb11Kpf8Ks", "#d92b3a") +
        miniCard("Честный трейлер Элизабет. Я сделал это за Атлус!", "МУЗЫКАЛЬНЫЙ ТРЕЙЛЕР", "img/gallery/hd_002.jpg", "bAX-mJNfjuc", "#3d9cb3") +
        miniCard("Элизабет в P5X — Стоит ли крутить без А1? (Обзор и тесты)", "ГАЙД И ТЕСТЫ P3R", "img/gallery/hd_003.jpg", "3p_gDcm_7bE", "#d9822b") +
      '</div>';

    var target = page.querySelector(".drafts-grid, [style*='grid-template-columns']");
    if (target && target.parentNode) target.parentNode.insertBefore(box, target);
    else page.appendChild(box);
  }

  setInterval(mountAranVideoSpread, 500);
})();
