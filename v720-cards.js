(function initV720CardsAndTagGuides() {
  var EXACT_CODE_IMG = {
    "MATOI": "img/codename/c (1).jpg", "RIN": "img/codename/c (2).jpg",
    "VIOLET": "img/codename/c (3).jpg", "TURBO": "img/codename/c (4).jpg",
    "CROW": "img/codename/c (5).jpg", "ANGE": "img/codename/c (6).jpg",
    "MAKOTO": "img/codename/c (7).jpg", "YUKARI": "img/codename/c (8).jpg",
    "AKIHIKO": "img/codename/c (9).jpg", "MIKU": "img/codename/c (10).jpg",
    "MARIAN_SUMMER": "img/codename/c (11).jpg", "PUPPET_SUMMER": "img/codename/c (12).jpg",
    "PUPPET": "img/codename/c (12).jpg", "BERRY": "img/codename/c (13).jpg",
    "BLITZ": "img/codename/c (14).jpg", "BUI": "img/codename/c (15).jpg",
    "KOTONE": "img/codename/c (16).jpg", "MITSURU": "img/codename/c (17).jpg",
    "FUUKA": "img/codename/c (18).jpg", "LUCE": "img/codename/c (19).jpg",
    "SOY": "img/codename/c (20).jpg", "JUNPEI": "img/codename/c (21).jpg",
    "CLOSER": "img/codename/c (22).jpg", "KOROMARU": "img/codename/c (24).jpg",
    "AEGIS": "img/codename/c (25).jpg", "PINKY": "img/codename/c (26).jpg",
    "CHORD_SUMMER": "img/codename/c (27).jpg", "BERRY_SUMMER": "img/codename/c (28).jpg",
    "ANRI": "img/codename/c (29).jpg", "ORACLE": "img/codename/c (30).jpg",
    "FLEURET": "img/codename/c (31).jpg", "SEPIA": "img/codename/c (32).jpg",
    "SKULL": "img/codename/c (33).jpg", "CATTLE": "img/codename/c (35).jpg",
    "YUKI": "img/codename/c (36).jpg", "LEON": "img/codename/c (38).jpg",
    "RIDDLE": "img/codename/c (39).jpg", "KEY": "img/codename/c (40).jpg",
    "OKYANN": "img/codename/c (41).jpg", "MARIAN": "img/codename/c (42).jpg",
    "VINO": "img/codename/c (43).jpg", "PHOEBE": "img/codename/c (44).jpg",
    "CHORD": "img/codename/c (45).jpg", "CLOSER_SUMMER": "img/codename/c (46).jpg",
    "MOKO_SUMMER": "img/codename/c (47).jpg", "MOKO": "img/codename/c (47).jpg",
    "MESSA": "img/codename/c (48).jpg", "CHERISH": "img/codename/c (49).jpg",
    "J&C": "img/codename/c (50).jpg", "MONT": "img/codename/c (51).jpg",
    "HOWLER": "img/codename/c (52).jpg", "WIND": "img/codename/c (53).jpg",
    "JOKER": "img/codename/c (55).jpg"
  };

  var TAG_ARAN_NOTES = {
    "Двойная стихия": { short: "Бьёт сразу двумя атрибутами по самому слабому сопротивлению цели и всегда сбивает стойкость.", team: "Ставь бафферов урона по уязвимости (Weak DMG) и срезателей защиты — удар всегда считается попаданием в слабость!" },
    "Щит": { short: "Накладывает защитный барьер на команду или себя, поглощая входящий урон без потери HP.", team: "Незаменим против боссов с ваншот-атаками и отлично сочетается с героями, чьи пассивки усиливаются под щитом." },
    "Пенетра": { short: "Пробивание защиты (Pierce) — игнорирует часть брони и сопротивлений цели при расчёте урона.", team: "Чем выше защита босса в рейде, тем сильнее работает Пенетра. Отлично стакается со срезом защиты от саппортов." },
    "Снятие защиты": { short: "Понижает показатель защиты врагов, увеличивая итоговый урон всей твоей команды.", team: "Один из самых ценных дебаффов в P5X — бери в любую команду под основного ДД, чтобы умножить общий урон отряда." },
    "Бафф критов": { short: "Повышает Крит. шанс и/или Крит. урон союзников, раскрывая пиковый урон основных дамагеров.", team: "Позволяет ДД собирать больше Крит. урона или Силы атаки в Картах Откровения, добирая КШ в бою." },
    "Бафф крит. урона": { short: "Заливает союзникам Крит. урон — главный множитель для финального урона в эндгейме.", team: "Лучше всего раскрывается с дамагерами, у которых уже набран высокий Крит. шанс (75%+)." },
    "Бафф крит. шанса": { short: "Повышает вероятность критического удара для союзников в бою.", team: "Спасает сборки дамагеров с низким базовым шансом крита и помогает стабильно критовать ультой." },
    "Бафф атаки": { short: "Увеличивает Силу атаки (ATK) выбранного союзника или всего отряда.", team: "Универсальное усиление для любого ДД и щитовиков/лекарей, чьи навыки скейлятся от Атаки." },
    "Резонанс": { short: "Внеочередное автоматическое срабатывание способности при выполнении условия или атаке союзника.", team: "Подбирай в отряд героев, которые часто бьют или накладывают нужные триггеры, чтобы Резонанс срабатывал каждый ход." },
    "Преследование": { short: "Дополнительная бонус-атака вслед за ударом или действием союзников.", team: "Отлично работает с активными дамагерами и героями, разгоняющими урон бонус-атак." },
    "Доп. ход": { short: "Позволяет герою совершить второе полноценное действие в рамках одного хода.", team: "Даёт огромный темп: можно за один раунд и наложить бафф/статус, и сразу разрядить основной атакующий навык." },
    "Контратака": { short: "Ответный удар по противнику при получении атаки или провокации.", team: "Ставь против агрессивных боссов с частыми массовыми атаками — герой будет набивать урон даже в ход врага." },
    "Заряд HL": { short: "Ускоряет накопление шкалы HIGHLIGHT (Теургии) или позволяет активировать ульту вне очереди.", team: "Критически важно для героев, у которых основной бурст-урон завязан на частом применении HIGHLIGHT." },
    "Лечение": { short: "Восстанавливает здоровье (HP) союзникам и снимает опасные ослабления.", team: "Основа выживаемости в затяжных боях и на высоких этажах испытаний." },
    "DoT": { short: "Непрерывный урон (Damage over Time) — наносит урон в начале хода противника.", team: "Собирай вокруг героев периодического урона (Ичиго, Кира, Тошия), чтобы стакать эффекты и взрывать их." },
    "Кровотечение": { short: "Фирменный стакающийся DoT-эффект, наносящий урон от Атаки и макс. HP врага каждый ход.", team: "Отлично синергирует с усилителями непрерывного урона (DoT) и дебафферами." },
    "Поджог": { short: "Огненный статус, наносящий периодический урон каждый ход и открывающий бонусы по горящим целям.", team: "Хорошо сочетается с огненными ДД и героями, бьющими по элементальным статусам." },
    "Шок": { short: "Электрический статус, повышающий шанс получения критического удара по цели.", team: "Помогает молния- и крит-отрядам стабильно пробивать критами даже плотных боссов." },
    "Заморозка": { short: "Ледяной статус, снижающий Силу атаки противника и усиливающий ледяные комбинации.", team: "Снижает входящий урон по отряду и открывает бонусы ледяных дамагеров." },
    "Ветреное": { short: "Ветряной статус, снижающий Защиту противника и усиливающий ветряные навыки.", team: "Работает как дополнительный срез защиты для всей команды." },
    "Забывчивость": { short: "Духовный контроль, запрещающий противнику использовать активные навыки.", team: "Срывает опасные касты врагов и активирует Технический урон (Technical) у Психо-героев." },
    "Сон": { short: "Ментальный контроль, усыпляющий противника и открывающий мощный Технический урон.", team: "Идеально под Психо- и Ядерных дамагеров для нанесения повышенного Технического урона." }
  };
  function resolveCodeKey(rawCode, heroId) {
    var c = (rawCode || "").toUpperCase().replace(/[^A-Z0-9&]/g, "");
    var isSummer = (heroId || "").indexOf("여름") !== -1 || (heroId || "").indexOf("바다") !== -1 || c.indexOf("SUMMER") !== -1;
    if (isSummer) {
      if (c.indexOf("MARIAN") !== -1) return "MARIAN_SUMMER";
      if (c.indexOf("PUPPET") !== -1) return "PUPPET_SUMMER";
      if (c.indexOf("CHORD") !== -1) return "CHORD_SUMMER";
      if (c.indexOf("BERRY") !== -1) return "BERRY_SUMMER";
      if (c.indexOf("CLOSER") !== -1) return "CLOSER_SUMMER";
      if (c.indexOf("MOKO") !== -1) return "MOKO_SUMMER";
    }
    var keys = ["JOKER","SKULL","PANTHER","MONA","FOX","QUEEN","NOIR","BLITZ","VIOLET","KOTONE"];
    for (var i = 0; i < keys.length; i++) {
      if (c.indexOf(keys[i]) !== -1) return keys[i];
    }
    if (c.indexOf("J&C") !== -1 || c === "JC") return "J&C";
    return c;
  }

  function renderCodenameBadge(slot) {
    if (slot.dataset.rendered) return;
    slot.dataset.rendered = "1";
    var key = resolveCodeKey(slot.dataset.code || "", slot.dataset.heroid || "");
    var imgPath = EXACT_CODE_IMG[key];
    slot.innerHTML = "";
    if (imgPath) {
      var im = document.createElement("img");
      im.className = "card-code-img";
      im.src = imgPath;
      im.alt = key;
      im.loading = "lazy";
      slot.appendChild(im);
    } else {
      var sp = document.createElement("span");
      sp.className = "p5-graffiti-stamp";
      sp.textContent = key.replace(/_SUMMER$/, "");
      slot.appendChild(sp);
    }
  }

  function enhanceModalTagsAndTeams() {
    var mc = document.getElementById("modalContent");
    if (!mc || typeof window.P5X_CHARACTERS === "undefined") return;
    var nameEl = mc.querySelector(".char-header-card h2, h2");
    if (!nameEl) return;
    var hName = nameEl.textContent.trim();
    var subTxt = (mc.querySelector(".char-header-card") || {}).textContent || "";
    var activeTab = mc.querySelector(".tab-btn.active");
    var hCard = mc.querySelector(".char-header-card");
    if (hCard && hCard.dataset.v751Done === "1") return;
    if (hCard) hCard.dataset.v751Done = "1";

    var hero = window.P5X_CHARACTERS.find(function(x) {
      return (x.displayName === hName || x.name === hName) && (!x.codename || subTxt.indexOf(x.codename) !== -1);
    }) || window.P5X_CHARACTERS.find(function(x) {
      return x.displayName === hName || x.name === hName;
    });
    if (!hero) return;

    if (hero.id === "코토네") {
      mc.querySelectorAll("*").forEach(function(el) {
        if (el.children.length === 0 && el.textContent.indexOf("Алый Полумесяц") !== -1) {
          el.textContent = "«Поворот Колеса Фортуны даёт два хода подряд из будущего и сразу запускает ульту главного дамагера!»";
        }
      });
    }

    var metaRow = mc.querySelector(".char-header-card .resist-row") || mc.querySelector(".resist-row");
    if (metaRow && hero.tags && !metaRow.querySelector(".aran-interactive-tag")) {
      hero.tags.filter(function(tag) { return tag !== hero.role; }).forEach(function(tag) {
        if (tag.indexOf("•") !== -1) return;
        var note = TAG_ARAN_NOTES[tag] || {
          short: "Особая боевая характеристика героя «" + tag + "».",
          team: "Учитывай эту особенность при подборе напарников и Аркан."
        };
        var span = document.createElement("span");
        span.className = "meta-pill aran-interactive-tag";
        span.textContent = "✦ " + tag;
        var pop = document.createElement("span");
        pop.className = "aran-tag-popover";
        var b = document.createElement("b");
        b.textContent = "✎ Шпаргалка Аран • " + tag;
        var txt = document.createElement("span");
        txt.textContent = note.short;
        pop.appendChild(b);
        pop.appendChild(txt);
        span.appendChild(pop);
        metaRow.appendChild(span);
      });
    }

    var skillsHeader = null;
    mc.querySelectorAll("h3").forEach(function(h) {
      if (h.textContent.toUpperCase().indexOf("АКТИВНЫЕ НАВЫКИ") !== -1) skillsHeader = h;
    });
    if (skillsHeader && hero.combatTech && hero.combatTech.name && !mc.querySelector(".combat-tech-box")) {
      var box = document.createElement("div");
      box.className = "combat-tech-box";
      box.innerHTML = '<div class="combat-tech-badge">★ БОЕВАЯ ТЕХНИКА • ДОП. КНОПКА В БОЮ</div>' +
        '<div class="combat-tech-title">' + hero.combatTech.name + '</div>' +
        '<div class="combat-tech-desc">' + hero.combatTech.desc + '</div>';
      skillsHeader.parentNode.insertBefore(box, skillsHeader.nextSibling);
    }

    var teamsPane = null;
    mc.querySelectorAll("h3").forEach(function(h) {
      if (h.textContent.toUpperCase().indexOf("РЕКОМЕНДУЕМЫЕ ОТРЯДЫ") !== -1) teamsPane = h.parentElement;
    });
    if (teamsPane && hero.tags && !teamsPane.querySelector(".aran-team-tags-guide")) {
      var tbox = document.createElement("div");
      tbox.className = "aran-team-tags-guide";
      var head = document.createElement("div");
      head.className = "aran-tag-guide-head";
      head.textContent = "✎ ШПАРГАЛКА АРАН ПО ТЕГАМ И СИНЕРГИЯМ В ОТРЯДЕ";
      tbox.appendChild(head);
      hero.tags.forEach(function(tag) {
        if (tag.indexOf("•") !== -1) return;
        var note = TAG_ARAN_NOTES[tag] || {
          short: "Ключевая особенность персонажа.",
          team: "Подбирай союзников, усиливающих эту механику."
        };
        var row = document.createElement("div");
        row.className = "aran-tag-guide-row";
        var pill = document.createElement("span");
        pill.className = "aran-tag-guide-pill";
        pill.textContent = "✦ " + tag;
        var tdiv = document.createElement("div");
        tdiv.className = "aran-tag-guide-text";
        tdiv.textContent = "В бою: " + note.short + " В отряде: " + note.team;
        row.appendChild(pill);
        row.appendChild(tdiv);
        tbox.appendChild(row);
      });
      teamsPane.appendChild(tbox);
    }
  }

  
  if (typeof window.openGuide === "function" && !window.openGuide._v751Hook) {
    var _og = window.openGuide;
    window.openGuide = function() {
      var res = _og.apply(this, arguments);
      enhanceModalTagsAndTeams();
      return res;
    };
    window.openGuide._v751Hook = true;
  }

  setInterval(function() {
    document.querySelectorAll(".card-codename-slot:not([data-rendered])").forEach(renderCodenameBadge);
    enhanceModalTagsAndTeams();
  }, 250);
})();
