(function() {
  var EL_PALETTE = {
    "Огонь": { c1: "#d92b3a", c2: "#ff7b54", wash: "rgba(217,43,58,0.22)", wash2: "rgba(255,154,60,0.24)" },
    "Лёд": { c1: "#2b7a9b", c2: "#56ccf2", wash: "rgba(43,122,155,0.22)", wash2: "rgba(111,207,239,0.25)" },
    "Молния": { c1: "#d4940a", c2: "#ffd43b", wash: "rgba(241,196,15,0.25)", wash2: "rgba(255,146,43,0.20)" },
    "Ветер": { c1: "#1e8e5a", c2: "#51cf66", wash: "rgba(46,204,113,0.22)", wash2: "rgba(148,216,45,0.20)" },
    "Психо": { c1: "#b83280", c2: "#f06595", wash: "rgba(224,86,253,0.22)", wash2: "rgba(255,107,157,0.24)" },
    "Ядерный": { c1: "#0ca678", c2: "#38d9a9", wash: "rgba(26,188,156,0.22)", wash2: "rgba(102,217,232,0.20)" },
    "Свет": { c1: "#d9820b", c2: "#fcc419", wash: "rgba(243,156,18,0.24)", wash2: "rgba(155,89,182,0.20)" },
    "Проклятье": { c1: "#6f2dbd", c2: "#b197fc", wash: "rgba(142,68,173,0.24)", wash2: "rgba(217,43,58,0.20)" },
    "Всемогущий": { c1: "#3b5bdb", c2: "#748ffc", wash: "rgba(59,91,219,0.22)", wash2: "rgba(217,43,58,0.18)" },
    "Физич": { c1: "#8c6239", c2: "#d4a373", wash: "rgba(166,139,107,0.22)", wash2: "rgba(235,168,72,0.20)" },
    "Огнестрельный": { c1: "#495057", c2: "#868e96", wash: "rgba(108,122,137,0.22)", wash2: "rgba(217,43,58,0.18)" }
  };
  var EXTRA_KR = { '순수': 'ЧИСТОТА', '예리': 'ОСТРОТА', '방해': 'ПОМЕХА', '자아': 'ЭГО', '결단': 'ЖЕСТОКОСТЬ', '타락': 'РАЗВРАТ', '의식': 'Сознание',  '탄생': 'РОЖДЕНИЕ', '분쟁': 'РАЗДОР', '화해': 'ПРИМИРЕНИЕ', '돌파': 'ПРОРЫВ', '기쁨': 'РАДОСТЬ', '진정성': 'ИСКРЕННОСТЬ', '직책': 'ДОЛГ' };
  var CODE_ART = { 'MATOI': 1, 'RIN': 2, 'VIOLET': 3, 'TURBO': 4, 'CROW': 5, 'ANGE': 6, 'MAKOTO': 7, 'YUKARI': 8, 'AKIHIKO': 9, 'MIKU': 10, 'BERRY': 13, 'BLITZ': 14, 'BUI': 15, 'KOTONE': 16, 'MITSURU': 17, 'FUUKA': 18, 'LUCE': 19, 'SOY': 20, 'JUNPEI': 21, 'CLOSER': 22, 'KOROMARU': 24, 'AEGIS': 25, 'PINKY': 26, 'ANRI': 29, 'ORACLE': 30, 'FLEURET': 31, 'SEPIA': 32, 'SKULL': 33, 'WONDER': 34, 'CATTLE': 35, 'YUKI': 36, 'LEON': 38, 'RIDDLE': 39, 'KEY': 40, 'OKYANN': 41, 'MARIAN': 42, 'VINO': 43, 'PHOEBE': 44, 'CHORD': 45, 'MESSA': 48, 'CHERISH': 49, 'J&C': 50, 'MONT': 51, 'HOWLER': 52, 'WIND': 53, 'JOKER': 55 };
  var CHAR_POOLS = [
    [["анн", "такамаки", "panther"], [
      "Пантера невероятно стильная и уверенная в себе! Её алый костюм и хлыст смотрятся в альбоме просто ослепительно!",
      "Когда Анн входит в танец с огнём Кармен, от её грации и силы невозможно отвести взгляд!",
      "Она такая добрая и открытая, что рядом с ней даже я перестаю так сильно волноваться...",
      "Огненные вихри Пантеры накрывают врагов как настоящая буря — я еле успела передать этот жар акварелью!",
      "Если дать Анн побольше Крит. урона и Атаки, её пламя сожжёт любую защиту противника!",
      "Её яркая улыбка заряжает весь отряд позитивом — Мотоха с ней сразу бы подружилась!"
    ]],
    [["аран", "анри", "люмина"], [
      "Раньше я стеснялась своих веснушек и пряталась с блокнотом в парке, но сестра Айри научила меня верить в свои рисунки...",
      "Позывной «Анри» я взяла из своего псевдонима мангаки — с частичкой имени сестры Айри, чтобы она всегда была рядом со мной.",
      "Главная героиня моей манги «Фантомная семейка» срисована с Айри... А Мотоха так здорово сыграла её на школьном фестивале!",
      "Моя Персона Артемизия Джентилески родилась, когда я перестала убегать от правды. Теперь моя кисть защищает друзей!",
      "Мотоха ругается, когда я за работой перекусываю одними энергетическими батончиками, и приносит мне нормальный обед... Так тепло на душе.",
      "Свет и Проклятье в одном клинке — я объединила обе стороны своей души, чтобы пробить любую защиту врага.",
      "Когда я раскрываю «Неугасимую завесу», мне кажется, что парный кулон-сердечко согревает и бережёт весь наш отряд.",
      "Не забудь набирать стаки Решимости — с ними мой «Свет рассвета» бьёт в полную силу!",
      "Раньше в моей квартире-студии никогда не бывало гостей, а теперь у меня есть настоящие друзья — Фантомные Воры.",
      "Я больше никогда не буду молчать и прятаться, как в детстве. Пока мы вместе, мы выведем любую ложь на чистую воду!"
    ]],
    [["мотоха", "closer"], [
      "Мотоха такая яркая и смелая! Когда она улыбается, кажется, что любой Дворец нам по плечу.",
      "Она первой протянула мне руку и буквально вытащила из моей раковины! Обожаю её.",
      "Её удары битой заряжены чистой молнией — я еле успеваю зарисовывать эти искры в альбоме!",
      "Я сохранила её портрет без лишней белой рамки — ей больше идёт свободный живой стиль!"
    ]],
    [["котонэ", "сиоми", "violet"], [
      "Движения Котонэ в бою похожи на танец на льду — так грациозно, что хочется зарисовать каждый кадр!",
      "Гостья из другого мира с Персоной Орфей... В её глазах столько доброты и тихой решимости.",
      "Поворот Колеса Фортуны даёт ей два хода подряд из будущего и сразу запускает ульту главного дамагера!",
      "Обязательно следи за её Теургией — Алый Полумесяц накрывает сразу всех противников!"
    ]],
    [["рико", "wind"], [
      "Рико-сэмпай всегда собрана и так здорово поддерживает весь отряд.",
      "Её веер и ветряные потоки выглядят так изящно — настоящая леди из старинного рода!",
      "Когда Рико берёт на себя навигацию, мы всегда знаем, куда сделать следующий шаг."
    ]],
    [["луфель", "cattle"], [
      "Луфель строгий наставник, но на самом деле добрый! Люблю рисовать его пушистым совёнком.",
      "Мы обязательно поможем ему вернуть все 7 Сокровищ и восстановить память до конца!",
      "Ш-ш-ш, только не говори ему, что я назвала его пушистым — он опять начнёт читать лекцию!"
    ]],
    [["меропе", "merope"], [
      "Таинственная хозяйка Бархатной Комнаты... Её наряд и синие оттенки созданы для акварели.",
      "Глубокий кобальтовый цвет Бархатной Комнаты очень сложно передать красками, но я стараюсь!"
    ]],
    [["ичиго", "berry"], [
      "Образ Ичиго похож на готическую куклу! Столько кружев и деталей — рисовала дольше всех.",
      "Тёмно-фиолетовые и синие оттенки её магии Проклятия смотрятся невероятно стильно."
    ]],
    [["джокер", "joker", "рэн"], [
      "Легендарный лидер Фантомных Воров... Честно говоря, я до сих пор робею в его присутствии!",
      "Когда Джокер проводит дополнительный ход, кажется, что время в бою останавливается.",
      "Его чёрный плащ и алые перчатки — абсолютная классика, от которой захватывает дух."
    ]],
    [["рюдзи", "skull"], [
      "Он такой шумный и прямой, но за друзей стоит горой! С Мотохой они сразу нашли общий язык.",
      "Когда Рюдзи заряжает удар с низким HP, его молнии и дубина сносят всё на своём пути!"
    ]],
    [["юсуке", "fox"], [
      "Юсуке-сан настоящий мастер кисти! Мечтаю однажды показать ему свой альбом и попросить совет!",
      "Его ледяные клинки и контратаки выглядят как ожившая гравюра — невероятная эстетика!"
    ]],
    [["макото нидзима", "queen"], [
      "Настоящий тактик! Её скорость, байк Иоанна и ядерные удары в бою просто поражают.",
      "Рядом с Макото-сан чувствуешь абсолютную дисциплину и уверенность в победе."
    ]],
    [["футаба", "oracle"], [
      "Футаба понимает меня с полуслова... Правда, когда она начинает говорить терминами, я тут же теряюсь!",
      "Её голограммы и взлом уязвимостей врагов переворачивают ход любого сложного боя!"
    ]],
    [["хару", "noir"], [
      "У Хару такая мягкая, аристократичная улыбка, но в бою она управляется с топором с пугающей лёгкостью...",
      "Её психокинез и залпы гранатомёта — самое неожиданное сочетание в моём альбоме!"
    ]],
    [["акэти", "crow"], [
      "Детектив в маске Ворона... От него веет загадкой, но его точность и сила в бою впечатляют.",
      "В нём чувствуется какая-то скрытая двойственность — рисовать его было очень интересно."
    ]],
    [["касуми", "сумирэ"], [
      "Акробатика Касуми в бою выглядит как настоящее искусство. Очень светлая и добрая девушка!",
      "Её рапира и благословляющие удары сверкают как солнечные зайчики."
    ]],
    [["яолин", "rin"], [
      "Яолин такая энергичная! Постоянно показывает мне новые улочки Токио и угощает вкусняшками.",
      "Её огненные цепи и скорость накладывают ослабления быстрее, чем я успеваю моргнуть!"
    ]],
    [["минами", "marian"], [
      "Рядом с Минами сразу становится спокойно. Она заботится о каждом из нас, словно старшая сестра.",
      "Её светлое исцеление и баффы на HP не раз спасали весь отряд на грани поражения."
    ]],
    [["аяка", "chord"], [
      "Когда Аяка поёт и играет на гитаре, даже в Метавселенной становится светлее. Настоящая звезда!",
      "Её музыка мгновенно заряжает Хайлайты союзников — идеальный ритм для всего отряда!"
    ]],
    [["манака", "ange"], [
      "У Манаки по-настоящему ангельский голос. Рада, что она снова обрела смелость петь от всего сердца.",
      "Её поддержка со сцены превращает любого нашего бойца в неудержимую силу."
    ]],
    [["сёки", "шоки", "luce"], [
      "Сёки сначала казался холодным, но в бою он невероятно надёжен. У него очень выразительный взгляд.",
      "Его световые атаки и строгая осанка очень красиво смотрятся в строгих чернильных линиях."
    ]],
    [["сюн", "soy"], [
      "Сюн всегда прикроет отряд в трудную минуту, а его домашняя лапша после рейдов просто спасает!",
      "Настоящий защитник с ледяным щитом — за его спиной никому не страшно."
    ]],
    [["тидзуко", "vino"], [
      "Тидзуко-сан обладает потрясающим опытом и проницательностью — от неё ничего не скроешь.",
      "Её ядерные ослабления раскрывают врагов для сокрушительных ударов всей команды."
    ]],
    [["каё", "okyann"], [
      "Образ Каё такой яркий и смелый — сплошной позитив и драйв в каждом движении!",
      "С её поддержкой на пульте навигатора боевой дух отряда взлетает до небес!"
    ]],
    [["томоко", "moko"], [
      "Томоко всегда рядом с Мотохой и помогает держать всё под контролем. Очень тёплый человек.",
      "Её спокойная улыбка и психокинез отлично дополняют нашу команду."
    ]],
    [["мию", "puppet"], [
      "Я так понимаю Мию... Выступать на публике страшно, но вместе со своей куклой она творит чудеса!",
      "Её щиты и поддержка из глубины защищают отряд от самых мощных атак боссов."
    ]],
    [["сэйдзи", "fleuret"], [
      "Сэйдзи относится к тренировкам с невероятной серьёзностью — его выпады клинком молниеносны.",
      "Серия его ветряных уколов выглядит как вихрь лепестков на бумаге!"
    ]],
    [["киёси", "key"], [
      "Пылающий энтузиазм Киёси иногда пугает, но в бою его огонь разгорается ярче всех!",
      "Когда он поджигает врагов, урон всей огненной команды заметно растёт."
    ]],
    [["лео", "leon"], [
      "Лео полон энергии и смелости, с ним даже самый мрачный этаж Метавселенной не кажется страшным.",
      "Его ядерные усиления дают нашему главному бойцу огромный прирост силы!"
    ]],
    [["харуна", "riddle"], [
      "Харуна такая умница! У неё всё всегда разложено по полочкам — мне бы такую организованность.",
      "Её точные расчёты и психокинетические баффы делают каждый ход максимально эффективным."
    ]],
    [["тосия", "cherish"], [
      "Тосия всегда старается защитить каждого в отряде — настоящий рыцарь со щитом.",
      "Его ледяные барьеры превращают команду в неприступную крепость."
    ]],
    [["масаки", "messa"], [
      "Загадочный доктор в маске... Немного жутковато, но его помощь и кровотечения в бою бесценны.",
      "В тёмных оттенках скетчбука его силуэт выглядит особенно таинственно."
    ]],
    [["вандер", "wonder"], [
      "Наш лидер! Именно он поверил в меня и помог мне обрести голос и смелость в Метавселенной.",
      "Удивительно, как он управляется сразу с несколькими Персонами — настоящий капитан!"
    ]],
    [["катаяма", "katayama"], [
      "Куми-сэнсэй... Теперь она наш надёжный союзник, и её молниеносная сила вызывает огромное уважение.",
      "Рядом с ней чувствуешь, что за спиной стоит настоящий взрослый защитник."
    ]],
    [["каролина", "жюстина", "justine"], [
      "Маленькие стражницы Бархатной Комнаты... Когда они кричат, я сразу прячусь за скетчбук!",
      "Несмотря на строгий вид, они очень стараются помочь нам стать сильнее."
    ]],
    [["макото юки", "yuki"], [
      "Гость из другого времени... Он почти не говорит лишнего, но рядом с ним чувствуется огромная сила.",
      "Его спокойствие и Теургия вызывают настоящее восхищение."
    ]],
    [["юкари", "yukari"], [
      "Юкари-сан так метко стреляет из лука и всегда старается приободрить товарищей.",
      "Её ветряная магия и исцеление делают отряд невероятно устойчивым."
    ]],
    [["акихико", "akihiko"], [
      "Он тренируется даже в перерывах между вылазками! Настоящий образец железной воли.",
      "Его молниеносные удары кулаками пробивают любую защиту!"
    ]],
    [["мицуру", "mitsuru"], [
      "Благородная осанка и ледяная магия Мицуру-сан вызывают настоящее восхищение.",
      "Настоящая королева холода — её криты и ослабления просто великолепны!"
    ]],
    [["айгис", "aegis", "aigis"], [
      "Айгис так искренне старается понять человеческие чувства... Это очень трогает.",
      "Её огнестрельный арсенал и режим Оргии превращают поле боя в фейерверк!"
    ]],
    [["фуука", "fuuka"], [
      "Фуука-сан очень добрая и внимательная, с ней чувствуешь себя в полной безопасности в любом лабиринте.",
      "Мы с ней очень похожи — обе стараемся помогать команде изо всех сил!"
    ]],
    [["мику", "miku"], [
      "Сама Хацунэ Мику на нашей стороне! Даже не верится, что я смогла сделать её набросок в альбоме!",
      "Её бирюзовые хвостики и голос наполняют светом даже самые мрачные коридоры Дворца."
    ]]
  ];
  var GENERIC_POOL = ["Я внимательно изучила все навыки этого Фантома и выписала лучшие сочетания Аркан!", "Обрати внимание на приоритет статов в Солнце, Луне, Звезде и Планете — это ключ к максимальному урону.", "Я сделала карандашные пометки на полях про ротацию — попробуй этот порядок в бою!", "Не забудь заглянуть во вкладку Сознаний — я обвела золотом самые важные уровни пробуждения."];
  function injectRichArtbookCss() {
    if (document.getElementById("aranArtbookRichCss")) return;
    var st = document.createElement("style");
    st.id = "aranArtbookRichCss";
    st.textContent = [
      ".aran-header-sticky { display: none !important; }",
      ".wpn-card .skill-desc-body p { margin: 0 0 8px 0 !important; line-height: 1.55 !important; font-size: 14.5px !important; }",
      ".aran-focus-box { display: block !important; text-align: left !important; } .guide-grid > .guide-box:only-child { grid-column: 1 / -1 !important; }",
      ".aran-focus-box * { white-space: normal !important; max-width: 100% !important; }",
      ".modal-close { z-index: 30 !important; top: 14px !important; right: 14px !important; background: #d92b3a !important; color: #fff !important; border: 2px solid #231f20 !important; box-shadow: 2px 2px 0 #231f20 !important; }",
      "@keyframes aranPaintShimmer { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }",
      ".modal-card { background: radial-gradient(circle at 8% 8%, var(--el-wash) 0%, transparent 45%), radial-gradient(circle at 92% 22%, var(--el-wash2) 0%, transparent 44%), radial-gradient(circle at 18% 92%, var(--el-wash2) 0%, transparent 46%), linear-gradient(160deg, #fffdf8 0%, #f9efe0 100%) !important; border: 3px solid #231f20 !important; box-shadow: 0 22px 52px rgba(0,0,0,0.68), 9px 11px 0 var(--el-c1) !important; }",
      ".char-header-card { background: linear-gradient(120deg, #fffdf8 0%, var(--el-wash) 48%, var(--el-wash2) 100%) !important; background-size: 200% 200% !important; animation: aranPaintShimmer 7s ease infinite !important; border: 2.5px solid #231f20 !important; border-left: 9px solid var(--el-c1) !important; border-radius: 16px !important; padding: 14px 48px 14px 18px !important; box-shadow: 5px 6px 0 rgba(35,31,32,0.2) !important; display: flex !important; align-items: center !important; justify-content: space-between !important; gap: 16px !important; flex-wrap: wrap !important; }",
      ".char-header-card .aran-avatar-wrap { background: #fff !important; padding: 5px 5px 12px !important; border: 2.5px solid #231f20 !important; border-radius: 10px !important; box-shadow: 4px 5px 0 var(--el-c1) !important; transform: rotate(-2deg) !important; }",
      ".aran-dossier-summary { background: linear-gradient(90deg, var(--el-wash), rgba(255,253,248,0.92)) !important; border: 2px solid #231f20 !important; border-left: 6px solid var(--el-c1) !important; border-radius: 11px !important; padding: 9px 14px !important; font-size: 14.5px !important; font-weight: 700 !important; color: #231f20 !important; box-shadow: 3px 3px 0 rgba(35,31,32,0.14) !important; }",
      ".guide-tabs { background: rgba(255,253,248,0.85) !important; padding: 6px !important; border-radius: 12px !important; border: 2px dashed var(--el-c1) !important; box-shadow: 3px 3px 0 rgba(35,31,32,0.1) !important; }",
      ".guide-tabs .tab-btn.active { background: linear-gradient(135deg, var(--el-c1), var(--el-c2)) !important; color: #fff !important; box-shadow: 3px 3px 0 #231f20 !important; }",
      ".rev-card-item { position: relative !important; overflow: visible !important; }",
      ".rev-card-item::before { content: ''; position: absolute; top: -8px; left: 50%; transform: translateX(-50%) rotate(-1.5deg); width: 48px; height: 12px; background: rgba(217,43,58,0.38); border-radius: 2px; }",
      ".rev-card-item:nth-child(odd) { background: linear-gradient(135deg,#fffdf8,#fff6d8) !important; border-left: 6px solid #e09f1f !important; box-shadow: 4px 4px 0 rgba(224,159,31,0.28) !important; }",
      ".rev-card-item:nth-child(even) { background: linear-gradient(135deg,#fffdf8,#ffeff2) !important; border-left: 6px solid #d92b3a !important; box-shadow: 4px 4px 0 rgba(217,43,58,0.25) !important; }",
      ".rev-slot { border: 2.5px solid #231f20 !important; box-shadow: 3px 4px 0 rgba(35,31,32,0.18) !important; padding: 10px 12px !important; }",
      ".rev-slot:nth-child(1) { background: linear-gradient(135deg,#fffdf8,#ffeaa7) !important; border-top: 6px solid #f59f00 !important; }",
      ".rev-slot:nth-child(2) { background: linear-gradient(135deg,#fffdf8,#dbe4ff) !important; border-top: 6px solid #4c6ef5 !important; }",
      ".rev-slot:nth-child(3) { background: linear-gradient(135deg,#fffdf8,#ffdeeb) !important; border-top: 6px solid #e64980 !important; }",
      ".rev-slot:nth-child(4) { background: linear-gradient(135deg,#fffdf8,#c3fae8) !important; border-top: 6px solid #12b886 !important; }"
    ].join("\n");
    document.head.appendChild(st);
  }
  var lastQuote = '';
  window.aranPickCloudQuote = function(nm) { return pickNote((nm || '').toLowerCase()); };
  function pickNote(low) {
    var pool = GENERIC_POOL;
    for (var i = 0; i < CHAR_POOLS.length; i++) {
      for (var k = 0; k < CHAR_POOLS[i][0].length; k++) { if (low.indexOf(CHAR_POOLS[i][0][k]) !== -1) { pool = CHAR_POOLS[i][1]; break; } }
      if (pool !== GENERIC_POOL) break;
    }
    var idx = Math.floor(Math.random() * pool.length);
    if (pool.length > 1 && pool[idx] === lastQuote) idx = (idx + 1) % pool.length;
    lastQuote = pool[idx]; return pool[idx];
  }
    window.findExactCharObj = function(modal, heroName) {
    var chars = window.P5X_CHARACTERS || [];
    var aid = modal && modal.dataset ? modal.dataset.activeCharId : "";
    if (aid) {
      var byId = chars.find(function(x) { return x.id === aid; });
      if (byId) return byId;
    }
    var sub = (modal && modal.querySelector(".char-header-card") ? modal.querySelector(".char-header-card").textContent : "") || "";
    var is4 = sub.indexOf("4★") !== -1;
    var exact = chars.find(function(x) {
      if (x.name !== heroName) return false;
      if (x.codename && sub.indexOf(x.codename) === -1) return false;
      if (is4 && x.rarity !== 4) return false;
      if (!is4 && sub.indexOf("5★") !== -1 && x.rarity !== 5) return false;
      return true;
    });
    return exact || chars.find(function(x) { return x.name === heroName || heroName.indexOf(x.name) !== -1; });
  }

  function upgradeCharacterModalRich() {
    var modal = document.querySelector(".modal-card");
    if (!modal || document.getElementById("modalBackdrop").hidden) return;
    var h2 = modal.querySelector("h2");
    var heroName = (h2 ? h2.textContent : "").trim();
    if (!heroName) return;
    modal.querySelectorAll('h3, .rot-cond').forEach(function(h) { var tx = h.textContent; for (var k in EXTRA_KR) tx = tx.split(k).join(EXTRA_KR[k]); if (tx !== h.textContent) h.textContent = tx; });
    var cObj = window.findExactCharObj(modal, heroName);
    var pal = (cObj && EL_PALETTE[cObj.element]) ? EL_PALETTE[cObj.element] : EL_PALETTE["Огонь"];
    modal.style.setProperty("--el-c1", pal.c1); modal.style.setProperty("--el-c2", pal.c2); modal.style.setProperty("--el-wash", pal.wash); modal.style.setProperty("--el-wash2", pal.wash2);
        /* fixed: do not overwrite meta-pill textContent */
    var sumP = modal.querySelector("#modalContent > p");
    if (sumP && !sumP.dataset.aranSumStyled) {
      sumP.dataset.aranSumStyled = '1';
      sumP.className = "aran-dossier-summary";
      if (cObj && cObj.element && cObj.role) sumP.innerHTML = sumP.innerHTML.replace(/персонаж стихии [^.]+\./i, 'персонаж стихии <b style="color:' + pal.c1 + '">' + cObj.element + ' (' + cObj.role + ')</b>.');
    }
    ensureTargetStatsBlock(modal, cObj, pal);
    var rotBox = modal.querySelector(".rot-list") || modal.querySelector(".rot-row");
    var rotWrap = rotBox ? rotBox.closest(".guide-box") : null;
    if (rotWrap && !rotWrap.querySelector(".aran-rot-legend")) {
      var leg = document.createElement("div");
      leg.className = "aran-rot-legend";
      leg.style.cssText = "margin-top:10px;padding-top:8px;border-top:1.5px dashed rgba(35,31,32,0.22);display:flex;flex-wrap:wrap;gap:12px;font-size:12px;color:#5c5049;font-weight:700";
      leg.innerHTML = '<span>★ <b>S1 / S2 / S3</b> — Активные навыки</span><span>⚡ <b>HL</b> — Хайлайт (Ульта)</span><span>🔄 <b>1H / 2H</b> — Ход и усиленное состояние</span>';
      rotWrap.appendChild(leg);
    }
    var guideGrid = modal.querySelector(".guide-grid");
    var hasNativeStats = cObj && cObj.targetStats && cObj.targetStats.length > 0;
    if (guideGrid && !hasNativeStats && guideGrid.children.length <= 2 && !guideGrid.querySelector('.aran-focus-box')) {
      var fb = document.createElement("div");
      fb.className = "guide-box aran-focus-box";
      fb.style.cssText = "display:block !important;background:linear-gradient(135deg,#fffdf8," + pal.wash + ") !important;border-left:6px solid " + pal.c1 + " !important";
      var _gNote = (typeof getAranEndgameGoal === "function" && getAranEndgameGoal(cObj)) ? getAranEndgameGoal(cObj).note : "";
      fb.innerHTML = _gNote
        ? '<div style="font-weight:900;font-size:15px;color:' + pal.c1 + ';margin-bottom:6px">✎ Заметка Аран по статам</div><div style="font-size:13.5px;line-height:1.45;color:#231f20;white-space:normal">' + _gNote + '</div>'
        : '<div style="font-weight:900;font-size:15px;color:' + pal.c1 + ';margin-bottom:6px">✎ Фокус сборки от Аран</div><div style="font-size:13.5px;line-height:1.45;color:#231f20;white-space:normal"><b style="color:#d92b3a">Базовые данные (в работе):</b> Рекомендуемые статы и заметка по сборке для этого Фантома ещё не добавлены в базу!</div>';
      guideGrid.appendChild(fb);
    }
    var activeTab = modal.querySelector(".tab-btn.active");
    var stateKey = heroName + "|" + (activeTab ? activeTab.textContent.trim() : "");
    var headerCard = modal.querySelector(".char-header-card");
    if (!headerCard || headerCard.dataset.aranStickyBuilt === stateKey) return;
    headerCard.dataset.aranStickyBuilt = stateKey;
    headerCard.querySelectorAll(".aran-center-stamp, .aran-inline-sticky").forEach(function(el) { el.remove(); });
    if (h2 && !h2.parentElement.querySelector(".game-series-logo-wrap")) {
      h2.style.display = "inline-flex";
      h2.style.alignItems = "center";
      h2.style.flexWrap = "wrap";
      h2.style.gap = "10px";
      var sWrap = document.createElement("span");
      sWrap.innerHTML = typeof getGameSeriesLogoHtml === "function"
        ? getGameSeriesLogoHtml(cObj || { name: heroName })
        : '<div class="game-series-logo-wrap"><img src="img/etc/p5x.png" alt="Series"></div>';
      h2.appendChild(sWrap);
    }
    var rawCode = ((cObj ? cObj.codename : "") + " " + heroName).toUpperCase();
    var codeNum = null;
    for (var ck in CODE_ART) { if (rawCode.indexOf(ck) !== -1) { codeNum = CODE_ART[ck]; break; } }
    var centerBox = document.createElement("div");
    centerBox.className = "aran-center-stamp";
    centerBox.style.cssText = "display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:6px 12px;border-radius:12px;background:rgba(255,253,248,0.65);border:1.5px dashed " + pal.c1;
    centerBox.innerHTML = (codeNum ? '<img src="img/codename/c (' + codeNum + ').jpg" style="max-height:54px;max-width:155px;object-fit:contain;mix-blend-mode:multiply">' : '<b style="font-size:18px;color:' + pal.c1 + '">★ PHANTOM THIEF</b>') + '<span style="font-size:11px;font-weight:900;color:#231f20;background:#ffe07d;border:1.5px solid #231f20;border-radius:5px;padding:1px 7px">' + (cObj && cObj.element ? (cObj.element + " • " + cObj.role) : (cObj ? cObj.role : "Досье Аран")) + '</span>';
    headerCard.appendChild(centerBox);
    var imgKey = cObj ? (cObj.imgKey || cObj.id) : "";
    var low = heroName.toLowerCase();
    var isMotoha = low.indexOf("мотоха") !== -1 || low.indexOf("closer") !== -1;
    var sticky = document.createElement("div");
    sticky.className = "aran-inline-sticky"; sticky.title = "Нажми, чтобы прочитать другую заметку Аран!"; sticky.onclick = function() { delete headerCard.dataset.aranStickyBuilt; delete sticky.dataset.personalApplied; upgradeCharacterModalRich(); if (typeof window.aranSyncQuoteNow === "function") window.aranSyncQuoteNow(); };
    sticky.style.cssText = "display:flex;align-items:center;gap:10px;max-width:340px;background:rgba(255,253,248,0.96);border:2px dashed " + pal.c1 + ";border-radius:12px;padding:8px 12px;box-shadow:3px 4px 0 rgba(35,31,32,0.18);flex-shrink:0";
    sticky.innerHTML = '<div style="flex:1;font-size:12.5px;line-height:1.32;color:#231f20"><b style="color:' + pal.c1 + '">✎ Аран:</b> «' + pickNote(low) + '»</div>';
    if (imgKey) {
      var borderCss = isMotoha ? "border:none;padding:0;background:transparent" : "border:2.5px solid #fffdf8;outline:2px solid #231f20;padding:2px;background:#fff;box-shadow:3px 4px 0 rgba(35,31,32,0.28)";
      var pin = document.createElement("div");
      pin.style.cssText = "position:relative;width:56px;flex-shrink:0;border-radius:10px;transform:rotate(3deg);" + borderCss;
      pin.innerHTML = '<div style="position:absolute;top:-6px;left:50%;transform:translateX(-50%);width:24px;height:8px;background:rgba(217,43,58,0.48);border-radius:2px"></div><img src="img/character-cards/' + imgKey + '.webp" style="width:100%;height:56px;object-fit:cover;object-position:top center;border-radius:8px;display:block">';
      sticky.appendChild(pin);
    }
    headerCard.appendChild(sticky);
  }
  function buildAnriArticle() {
    var p = document.getElementById("draftsFullPage");
    if (!p || p.style.display === "none" || p.querySelector("#aranFeaturedArticle")) return;
    var head = p.firstElementChild;
    if (head) head.style.cssText += ";background:linear-gradient(135deg,#fff5f7,#ffe6ec);border:2.5px solid #231f20;border-radius:14px;padding:14px 18px;box-shadow:4px 4px 0 #d92b3a";
    var newsBox = p.children[2];
    if (!newsBox) return;
    var art = document.createElement("article");
    art.id = "aranFeaturedArticle";
    art.style.cssText = "margin-top:18px;background:#fffdf8;border:2.5px solid #231f20;border-top:7px solid #d92b3a;border-radius:16px;padding:18px 22px;box-shadow:6px 6px 0 #231f20";
    art.innerHTML = '<div id="aranPost15" style="padding:20px 22px;margin:24px 0 24px"><div class="ap15-binder-rings"><span class="ap15-ring"></span><span class="ap15-ring"></span><span class="ap15-ring"></span><span class="ap15-ring"></span><span class="ap15-ring"></span><span class="ap15-ring"></span><span class="ap15-ring"></span><span class="ap15-ring"></span><span class="ap15-ring"></span></div><div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px"><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span style="background:#d92b3a;color:#fff;font-weight:900;font-size:12px;padding:3px 10px;border-radius:6px">✎ ЗАПИСЬ В АЛЬБОМЕ №15 • СВЕЖИЙ АНОНС</span><span style="color:#5c524c;font-weight:800;font-size:13.5px">Аран Хирано (Анри) • 5 декабря 2026</span></div><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span style="background:#ffe07d;color:#231f20;border:1.5px solid #231f20;font-size:12px;font-weight:900;padding:2px 9px;border-radius:6px">Патч 5.5.2 (10–24.12) & Global Глава 5</span><button type="button" class="btn-sketch" style="font-size:12.5px;padding:3px 10px" onclick="var b=document.getElementById(\'ap15Collapsible\');var h=b.style.display===\'none\';b.style.display=h?\'block\':\'none\';this.textContent=h?\'▲ Свернуть статью\':\'▼ Развернуть статью\';">▲ Свернуть статью</button></div></div><h3 style="font-size:26px;color:#231f20;margin:0 0 10px;line-height:1.2">Фантомные Воры, храните свои мечты! Разбираем патч 5.5.2 и нашу связку с Касуми 100-го уровня!</h3><div id="ap15Collapsible"><img src="img/emo/emo (9).png" class="ap15-aran-doodle" onerror="this.remove()"><p style="font-size:15px;color:#2b2420;margin:0 0 14px;line-height:1.5">Привет, Лидер! Я только что вклеила в наш альбом все свежие кадры обновления <b>5.5.2 «Фантомные Воры, храните свои мечты»</b>, которое стартует в китайской версии <b>10 декабря</b> и продлится ровно две недели — <b>до 24 декабря</b>. Новых 5★ дебютов в этот раз не будет, зато сюрпризов хватает!</p><div class="ap15-duo-box"><div><div style="font-size:11.5px;font-weight:900;color:#d92b3a">⚔️ ЗАМЕТКА ПО БОЮ • НОВАЯ СИНЕРГИЯ 5.5.2</div><div style="font-size:13.5px;font-weight:900;color:#231f20">Связка Аран (Люмина) + Касуми (100 ур.) — нажми, чтобы открыть досье:</div></div><div class="ap15-duo-chars"><div class="ap15-duo-pill" onclick="openGuideById(\'aran-linhua\')"><img src="img/character-cards/아란·서리꽃.webp"><span>Аран (Люмина)</span></div><span style="font-weight:900;color:#d92b3a">+</span><div class="ap15-duo-pill" onclick="openGuideById(\'카스미\')"><img src="img/character-cards/카스미.webp"><span>Касуми (100 ур.)</span></div><span style="font-weight:900;color:#d92b3a">+</span><div class="ap15-duo-pill" onclick="openGuideById(\'후타바\')"><img src="img/character-cards/후타바.webp"><span>Футаба (Навигатор)</span></div></div></div><div class="ap15-notes-grid"><div class="ap15-scrap"><b style="color:#d92b3a;font-size:15px">★ Касуми Ёшизава выходит на 100-й уровень и становится моей напарницей!</b><div style="font-size:13.8px;color:#231f20;margin-top:4px;line-height:1.45">С 10 декабря у Касуми открывается <b>Активация образа (Mindscape)</b> с потенциалами <i>«Совместное сияние»</i> и <i>«Пышный танец»</i>: «Маскарад» перезаряжается на 1 ход быстрее, а мы с «Партнёром по танцу» постоянно копим урон Благословения и крит. эффект. Я уже записала нас с Касуми в одну команду — будет настоящее световое шоу!</div></div><div class="ap15-scrap"><b style="color:#2b7a9b;font-size:15px">★ Сюжет «Отголоски прошлого» и ивенты первой недели (10–24.12)</b><div style="font-size:13.8px;color:#231f20;margin-top:4px;line-height:1.45">• <b>«Отголоски прошлого»:</b> Меропе открыла новый водоворот — мы вернёмся в Сибую и проживём скрытую историю Призрачных Похитителей.<br>• <b>«Безумный заезд» с Луфелем:</b> бросаем кубики в Мементос, побеждаем боссов маршрута и меняем билеты на награды.<br>• <b>«Идол ложной страсти»:</b> бой с проекцией Купидона-Киучи с удобным фармом за стамину.</div></div><div class="ap15-scrap"><b style="color:#b87a00;font-size:15px">★ Вторая неделя (17–24.12): тройной реран и Сокровища Чаты</b><div style="font-size:13.8px;color:#231f20;margin-top:4px;line-height:1.45">• <b>Тройной реран (17–24.12):</b> вернутся <b>Летняя Томоко Ногэ</b>, <b>Котонэ Монтань (Метель)</b> и <b>Касуми Ёшизава</b> — идеальный момент забрать её под 100-й уровень!<br>• <b>«Сокровища Чаты»:</b> угощаем Чату консервами в Дзосигая за стеклянные шарики.<br>• <b>«Испытание терний — Онгё-ки»:</b> бои с мутациями («Баланс» и «Коллапс»).</div></div><div class="ap15-scrap"><b style="color:#1e8449;font-size:15px">★ Полезные правки и 10 декабря на 🌍 Global!</b><div style="font-size:13.8px;color:#231f20;margin-top:4px;line-height:1.45">• Накопленный опыт теперь сам расходуется при активации Сердца образа, а в моём отряде (Люмина) с Горо Акечи починили отображение резонанса.<br>• А <b>10 декабря на Global</b> стартует долгожданная <b>Глава 5</b> с дебютом <b>Мотохи (Афина)</b> и меня в 4★ версии!</div></div></div><div style="font-size:13.5px;font-weight:900;color:#d92b3a;margin-bottom:4px">📸 Вклеенные кадры патча 5.5.2 (нажми на любой скриншот, чтобы увеличить):</div><div class="ad-collage-grid"><div class="ad-photo-card" onclick="openAranPhotoZoom(\x27img/news/a (4).png\x27,\x27Обложка 5.5.2 «Фантомные Воры, храните свои мечты»\x27)"><img src="img/news/a (4).png"><div class="ad-photo-cap">Обложка 5.5.2 «Фантомные Воры, храните свои мечты»</div></div><div class="ad-photo-card" onclick="openAranPhotoZoom(\x27img/news/a (1).png\x27,\x27Касуми Ёшизава: Mindscape и 100-й уровень!\x27)"><img src="img/news/a (1).png"><div class="ad-photo-cap">Касуми Ёшизава: Mindscape и 100-й уровень!</div></div><div class="ad-photo-card" onclick="openAranPhotoZoom(\x27img/news/a (3).png\x27,\x27Сюжет «Отголоски прошлого» (с 10.12)\x27)"><img src="img/news/a (3).png"><div class="ad-photo-cap">Сюжет «Отголоски прошлого» (с 10.12)</div></div><div class="ad-photo-card" onclick="openAranPhotoZoom(\x27img/news/a (6).png\x27,\x27Безумный заезд в Метавселенной с Луфелем\x27)"><img src="img/news/a (6).png"><div class="ad-photo-cap">Безумный заезд в Метавселенной с Луфелем</div></div><div class="ad-photo-card" onclick="openAranPhotoZoom(\x27img/news/a (5).png\x27,\x27Идол ложной страсти: фантом Купидона-Киучи\x27)"><img src="img/news/a (5).png"><div class="ad-photo-cap">Идол ложной страсти: фантом Купидона-Киучи</div></div><div class="ad-photo-card" onclick="openAranPhotoZoom(\x27img/news/a (7).png\x27,\x27Испытание терний — Онгё-ки (17–24.12)\x27)"><img src="img/news/a (7).png"><div class="ad-photo-cap">Испытание терний — Онгё-ки (17–24.12)</div></div><div class="ad-photo-card" onclick="openAranPhotoZoom(\x27img/news/a (8).png\x27,\x27Сокровища Чаты в Дзосигая (17–24.12)\x27)"><img src="img/news/a (8).png"><div class="ad-photo-cap">Сокровища Чаты в Дзосигая (17–24.12)</div></div><div class="ad-photo-card" onclick="openAranPhotoZoom(\x27img/news/a (2).png\x27,\x27Тройной реран: Летняя Томоко, Метель и Касуми (17–24.12)\x27)"><img src="img/news/a (2).png"><div class="ad-photo-cap">Тройной реран: Летняя Томоко, Метель и Касуми (17–24.12)</div></div></div><div class="ap15-hand-margin" style="justify-content:space-between;flex-wrap:wrap"><div style="display:flex;align-items:center;gap:10px;flex:1;min-width:240px"><img src="doodles/c (1).png" style="width:52px;height:52px;object-fit:contain;border-radius:8px;flex-shrink:0" onerror="this.remove()"><span>✎ Заметка Аран на полях: «Я уже вклеила все кадры в альбом и отметила в календаре 10 и 17 декабря — не забудь угостить Чату консервами и забрать Касуми под 100-й уровень! ♥»</span></div><button type="button" id="ap15StampBtn" class="ap15-stamp-btn" onclick="this.classList.toggle(\'stamped\');localStorage.setItem(\'ap15_liked\',this.classList.contains(\'stamped\')?\'1\':\'0\');this.textContent=this.classList.contains(\'stamped\')?\'★ Одобрено Лидером! ♥\':\'✎ Поставить штамп Аран ♥\'">✎ Поставить штамп Аран ♥</button></div></div></div><div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px"><div><span style="background:#d92b3a;color:#fff;font-size:11.5px;font-weight:700;padding:3px 9px;border-radius:6px;margin-right:8px">✎ ЗАПИСЬ В АЛЬБОМЕ №14 • ЛИЧНОЕ</span><span style="font-size:13px;font-weight:700;color:#6e6259">Аран Хирано (Анри)</span></div><div style="display:flex;align-items:center;gap:8px"><span style="background:#ffe07d;color:#231f20;border:1.5px solid #231f20;font-size:12px;font-weight:700;padding:2px 9px;border-radius:6px">★ Спойлеры 1–6 глав</span><button type="button" id="aranToggleArtBtn" class="btn-sketch" style="font-size:12.5px;padding:3px 10px">▲ Свернуть статью</button></div></div><h3 style="font-size:28px;color:#231f20;margin:0 0 8px;line-height:1.15">Неужели после 7-го Сокровища наше путешествие закончится?.. (Спойлер: совсем нет!)</h3><div id="aranArtCollapsible"><p style="font-size:15px;color:#2b2420;margin:0 0 14px;line-height:1.45">Я слышала, как многие переживают: раз по канону нужно собрать всего <b>7 Сокровищ</b>, неужели после 7-й главы двери Метавселенной закроются? Я сделала подробные пометки на полях альбома — <b>можете выдохнуть, закрытие нам точно не грозит!</b></p><div style="display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:20px;align-items:start"><div style="display:flex;flex-direction:column;gap:11px;font-size:14.5px;line-height:1.45;color:#231f20"><div style="background:#fffbef;border:2px solid #231f20;border-left:6px solid #e09f1f;border-radius:11px;padding:10px 14px"><b style="font-size:16px;color:#b87b0a;display:block;margin-bottom:4px">✨ Почему нашему миру ничего не угрожает</b>• На китайских серверах жизнь бьёт ключом: крупные главы выходят каждые <b>4–6 недель</b>, а встречи с Фантомами из <i>P5R</i> и <i>P3R</i> собирают полные залы.<br>• Многие поддерживают игру напрямую через ПК-клиент и Steam (эти цифры не видны в мобильных чартах). Для создателей это один из самых главных флагманов.</div><div style="background:#f2f9fc;border:2px solid #231f20;border-left:6px solid #2b7a9b;border-radius:11px;padding:10px 14px"><b style="font-size:16px;color:#2b7a9b;display:block;margin-bottom:4px">💎 Мои зарисовки 7 Сокровищ (чтобы вернуть память Луфелю)</b>1. <b>Такэюки Киути</b> — 1-й Дворец<br>2. <b>Хирому Миядзава</b> — 2-й Дворец<br>3. <b>Куми Катаяма</b> — 3-й Дворец <i>(наша Куми-сэнсэй!)</i><br>4. <b>Кэй Акаси</b> — 4-й Дворец<br>5. <b>Таками Симоцуна</b> — 5-й Дворец<br>6. <b>Кокоро Мага (Магатсуками)</b> — 6-я глава <i>(в моём Дворце Сокровища не оказалось... так что настоящее 6-е ждёт нас в продолжении арки!)</i><br>7. <b>Финальное Сокровище</b> — 7-я глава.</div><div style="background:#fff4f6;border:2px solid #231f20;border-left:6px solid #d92b3a;border-radius:11px;padding:10px 14px"><b style="font-size:16px;color:#d92b3a;display:block;margin-bottom:4px">🌸 Что будет за последней страницей первой книги?</b>Финал 7-го Дворца лишь закроет <b>первую главу нашего большого скетчбука</b> — сразу после неё откроется «второй сезон» с новой сюжетной аркой, новыми улицами и союзниками. Наше путешествие только начинается!</div></div><div style="display:flex;flex-direction:column;gap:11px"><div style="position:relative;background:#fff;border:3px solid #231f20;border-radius:14px;padding:8px;box-shadow:5px 6px 0 #d92b3a;transform:rotate(0.7deg)"><div style="position:absolute;top:-10px;left:50%;transform:translateX(-50%);width:64px;height:14px;background:rgba(217,43,58,0.48);border-radius:2px"></div><img src="img/news/1.png" style="width:100%;height:auto;border-radius:9px;display:block;border:1.5px solid #231f20"><div style="text-align:center;font-size:12.5px;font-weight:700;color:#5c5049;padding-top:6px">✎ Зарисовка на полях: редкая минута тишины после вылазки</div></div><div style="background:#fffdf8;border:2.5px dashed #d92b3a;border-radius:12px;padding:10px 14px;font-size:13.5px;line-height:1.4;color:#231f20"><b style="color:#d92b3a">✎ Пометка Анри:</b> «А я прямо сейчас дорисовываю и перевожу продолжение 6-й главы для нашего общего альбома — скоро обязательно поделюсь свежими страницами!»</div></div></div></div>';
    newsBox.parentNode.insertBefore(art, newsBox);
    var tBtn = document.getElementById("aranToggleArtBtn"), cBox = document.getElementById("aranArtCollapsible");
    if (tBtn && cBox) tBtn.onclick = function() { var h = cBox.style.display === 'none'; cBox.style.display = h ? 'block' : 'none'; tBtn.textContent = h ? '▲ Свернуть статью' : '▼ Развернуть статью'; };
  }
  function ensureTargetStatsBlock(modal, cObj, pal) {
    if (!modal || modal.querySelector("#aranTargetStatsBox")) return;
    var firstSlot = modal.querySelector(".rev-slot");
    var slotsWrap = firstSlot ? firstSlot.parentElement : null;
    if (!slotsWrap) return;

    var role = cObj ? (cObj.role || "") : "";
    var items = [
      { label: "Крит. шанс", val: "65% – 75%", sub: "с учётом пассивок" },
      { label: "Крит. урон", val: "180%+", sub: "главный множитель" },
      { label: "Сила атаки", val: "3 200+", sub: "база + % Атаки" },
      { label: "Скорость", val: "130 – 140", sub: "оптимальный ход" }
    ];
    if (role.indexOf("Баффер") !== -1 || role.indexOf("Дебаффер") !== -1) {
      items = [
        { label: "Скорость", val: "145 – 160", sub: "ходить раньше ДД" },
        { label: "Точность", val: "65%+", sub: "для меток и ослаблений" },
        { label: "HP / Защита", val: "10 500+ / 1 800+", sub: "выживаемость в рейде" },
        { label: "Восст. SP / HL", val: "Макс.", sub: "чаще ульта и баффы" }
      ];
    } else if (role.indexOf("Хилл") !== -1 || role.indexOf("Защита") !== -1 || role.indexOf("Целитель") !== -1 || role.indexOf("Защитник") !== -1 || role.indexOf("Автономия") !== -1) {
      items = [
        { label: "HP / Защита", val: "12 000+ / 2 500+", sub: "сила щитов и лечения" },
        { label: "Бонус лечения", val: "45%+", sub: "в слоте Луны/Звезды" },
        { label: "Скорость", val: "138 – 150", sub: "быстрое снятие эффектов" },
        { label: "Сопр. эффектам", val: "50%+", sub: "защита от контроля" }
      ];
    }
    items = [
      { label: "Статус базы", val: "Базовые данные (в работе)", sub: "статы ещё не прописаны" },
      { label: "Крит. шанс / Урон", val: "Базовые данные (в работе)", sub: "ждём данные из игры" },
      { label: "Профильный стат", val: "Базовые данные (в работе)", sub: "нет расчёта капа" },
      { label: "Скорость / Ротация", val: "Базовые данные (в работе)", sub: "в процессе заполнения" }
    ];

    var box = document.createElement("div");
    box.id = "aranTargetStatsBox";
    box.style.cssText = "margin:14px 0 16px;background:linear-gradient(135deg,#fffdf8 0%," + pal.wash + " 100%);border:2.5px solid #231f20;border-left:7px solid " + pal.c1 + ";border-radius:14px;padding:12px 16px;box-shadow:4px 4px 0 rgba(35,31,32,0.16)";
    box.innerHTML =
      '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">' +
        '<b style="font-size:15px;color:' + pal.c1 + ';letter-spacing:0.4px">🎯 РЕКОМЕНДУЕМЫЕ СТАТЫ (ОРИЕНТИРЫ ЭНДГЕЙМА)</b>' +
        '<span style="font-size:11.5px;font-weight:700;background:#ffe07d;color:#231f20;border:1.5px solid #231f20;border-radius:6px;padding:1px 8px">Заметка Аран</span>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px">' +
        items.map(function(it) {
          return '<div style="background:#fffdf8;border:2px solid #231f20;border-radius:10px;padding:8px 10px;text-align:center;box-shadow:2px 3px 0 rgba(35,31,32,0.12)">' +
            '<div style="font-size:11.5px;font-weight:700;color:#6e6259">' + it.label + '</div>' +
            '<div style="font-size:17px;font-weight:900;color:#231f20;margin:2px 0">' + it.val + '</div>' +
            '<div style="font-size:11px;color:' + pal.c1 + ';font-weight:700">' + it.sub + '</div>' +
          '</div>';
        }).join("") +
      '</div>';
    slotsWrap.parentNode.insertBefore(box, slotsWrap.nextSibling);

    if (cObj && cObj.baseStats && !modal.querySelector("#aranBaseStatsBox")) {
      var bs = cObj.baseStats;
      var bBox = document.createElement("div");
      bBox.id = "aranBaseStatsBox";
      bBox.style.cssText = "margin:14px 0 12px;background:#fffdf8;border:2.5px solid #231f20;border-left:7px solid #231f20;border-radius:14px;padding:11px 16px;box-shadow:4px 4px 0 rgba(35,31,32,0.14)";
      var bsItems = [
        { l: "Базовое HP", v: bs.hp.toLocaleString("ru-RU"), s: "80 ур. (база)" },
        { l: "Базовая Атака", v: bs.atk.toLocaleString("ru-RU"), s: "80 ур. (база)" },
        { l: "Базовая Защита", v: bs.def.toLocaleString("ru-RU"), s: "80 ур. (база)" },
        { l: "Базовая Скорость", v: String(bs.spd), s: "базовый темп" }
      ];
      bBox.innerHTML = '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px"><b style="font-size:14px;color:#231f20">📊 БАЗОВЫЕ ХАРАКТЕРИСТИКИ (80 УР. ДЛЯ КАЛЬКУЛЯТОРА)</b><span style="font-size:11px;font-weight:700;background:#e9ecef;color:#231f20;border:1.5px solid #231f20;border-radius:6px;padding:1px 8px">База героя</span></div><div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px">' + bsItems.map(function(x){ return '<div style="background:#f8f9fa;border:1.5px solid #231f20;border-radius:10px;padding:7px 8px;text-align:center"><div style="font-size:11px;font-weight:700;color:#6e6259">' + x.l + '</div><div style="font-size:16px;font-weight:900;color:#231f20;margin:2px 0">' + x.v + '</div><div style="font-size:10.5px;color:#6e6259;font-weight:700">' + x.s + '</div></div>'; }).join("") + '</div>';
      slotsWrap.parentNode.insertBefore(bBox, box);
    }
    var gMap = window.P5X_ENDGAME_GOALS || {};
    var goal = null;
    if (cObj) {
      if (gMap[cObj.id]) goal = gMap[cObj.id]; else if (cObj.imgKey && gMap[cObj.imgKey]) goal = gMap[cObj.imgKey];
      else {
        var cLow = (cObj.name || "").toLowerCase();
        for (var gk in gMap) {
          var gLow = (gMap[gk].name || "").toLowerCase();
          if (cLow && cObj.rarity === 5 && gLow === cLow && cObj.id.indexOf("·") === -1 && gk.indexOf("·") === -1) { goal = gMap[gk]; break; }
        }
      }
    }
    if (goal && goal.targets && goal.targets.length >= 4) {
      var gCards = box.querySelectorAll("div[style*='grid'] > div");
      goal.targets.forEach(function(t, idx) {
        if (!gCards[idx] || gCards[idx].children.length < 3) return;
        gCards[idx].children[0].textContent = t.label;
        gCards[idx].children[1].textContent = t.val;
        gCards[idx].children[2].textContent = t.sub;
      });
    }
    if (goal && goal.space && goal.set4) {
      modal.querySelectorAll("h3, h4, .section-title, div").forEach(function(el) {
        if (el.children.length === 0 && el.textContent.trim().indexOf("АРКАНЫ:") === 0) {
          el.textContent = "АРКАНЫ: " + goal.space.join(", ").toUpperCase() + " (ВСЕЛЕННАЯ) + " + goal.set4.join(", ").toUpperCase() + " (4 ШТ.)";
        }
      });
    }

    var fb = modal.querySelector(".aran-focus-box");
    var _fKey = (cObj ? (cObj.imgKey || cObj.id) : "") + "|" + (goal && goal.note ? "1" : "0");
    if (fb && fb.dataset.fixedLayout !== _fKey) {
      fb.dataset.fixedLayout = _fKey;
      fb.style.cssText = "display:block !important;background:linear-gradient(135deg,#fffdf8," + pal.wash + ") !important;border-left:6px solid " + pal.c1 + " !important";
      if (goal && goal.note) {
        fb.innerHTML = '<div style="font-weight:900;font-size:15px;color:' + pal.c1 + ';margin-bottom:6px">✎ Заметка Аран по статам</div><p style="margin:0;font-size:13.5px;line-height:1.45;color:#231f20;white-space:normal">' + goal.note + '</p>';
      } else {
        fb.innerHTML = '<div style="font-weight:900;font-size:15px;color:' + pal.c1 + ';margin-bottom:6px">✎ Фокус сборки от Аран</div><p style="margin:0;font-size:14px;line-height:1.45;color:#231f20;white-space:normal"><b style="color:#d92b3a">Базовые данные (в работе):</b> Рекомендуемые статы и заметка по сборке для этого Фантома ещё не добавлены в базу!</p>';
      }
    }
  }

  injectRichArtbookCss();

  function enhanceOtherTabsAndCopy() {
    var modal = document.querySelector(".modal-card");
    if (!modal || document.getElementById("modalBackdrop").hidden) return;

    if (!document.getElementById("aranExtraTabsCss")) {
      var st = document.createElement("style");
      st.id = "aranExtraTabsCss";
      st.textContent = [
        ".aran-note-box { background: radial-gradient(circle at 96% 50%, var(--el-wash2) 0%, transparent 45%), linear-gradient(90deg, rgba(255,253,248,0.96), var(--el-wash)) !important; border: 2.5px dashed var(--el-c1) !important; box-shadow: 4px 4px 0 rgba(35,31,32,0.12) !important; }",
        ".wpn-card:not(.sig) { background: linear-gradient(135deg, #fffdf8 0%, var(--el-wash) 100%) !important; border-left: 6px solid var(--el-c1) !important; }",
        ".ritual-item { background: linear-gradient(90deg, #fffdf8 0%, rgba(255,253,248,0.85) 75%, var(--el-wash) 100%) !important; }",
        ".ritual-item.key { background: linear-gradient(90deg, #fffdf8 0%, #fff5d6 100%) !important; border-left: 6px solid #e09f1f !important; box-shadow: 4px 4px 0 rgba(224,159,31,0.22) !important; }",
        ".team-box { background: radial-gradient(circle at 92% 18%, var(--el-wash) 0%, transparent 42%), #fffdf8 !important; border-left: 6px solid var(--el-c1) !important; }",
        "@media (max-width: 1380px) { .aran-center-stamp { display: none !important; } .aran-inline-sticky { max-width: 290px !important; } }"
      ].join("\n");
      document.head.appendChild(st);
    }

    var tabsBar = modal.querySelector(".guide-tabs");
    if (tabsBar && !tabsBar.querySelector("#aranCopyBuildBtn")) {
      function copyValue(value, fallback) {
        if (value === null || value === undefined) return fallback || "";
        if (Array.isArray(value)) return value.map(function(item) { return copyValue(item, ""); }).filter(Boolean).join(" / ");
        if (typeof value === "object") return value.name || value.title || value.desc || JSON.stringify(value);
        return String(value).trim() || (fallback || "");
      }
      function getCopyBuildData() {
        var titleEl = modal.querySelector("h2");
        var currentName = titleEl ? titleEl.textContent.trim() : "Персонаж";
        var active = window.findExactCharObj ? window.findExactCharObj(modal, currentName) : null;
        if (!active) {
          var activeId = modal.dataset.activeCharId || "";
          active = (window.P5X_CHARACTERS || []).find(function(x) {
            return x.id === activeId || x.name === currentName ||
              String(x.codename || "").toLowerCase() === currentName.toLowerCase();
          });
        }
        active = active || {};
        var rev = Array.isArray(active.revelations)
          ? { mainSet: active.revelations[0], subSet: active.revelations[1] }
          : (active.revelations || {});
        var slots = rev.slots || rev.slotStats || {};
        var slotNames = [
          ["Солнце", slots.sun || slots.solar || slots["sun"]],
          ["Луна", slots.moon || slots.lunar || slots["moon"]],
          ["Звезда", slots.star || slots.stellar || slots["star"]],
          ["Планета", slots.planet || slots["planet"]]
        ];
        var statParts = slotNames.map(function(item) {
          return item[0] + ": " + copyValue(item[1], "—");
        });
        var targetStats = Array.isArray(active.targetStats) ? active.targetStats.map(function(row) {
          var val = row && (row.stats || [row.ehr, row.spd, row.atk, row.hp, row.def].filter(Boolean).join(" • "));
          return row && (row.level || val) ? (row.level ? row.level + " — " : "") + copyValue(val, "") : "";
        }).filter(Boolean) : [];
        var substats = Array.isArray(rev.substats) ? rev.substats.map(function(x) { return copyValue(x, ""); }).filter(Boolean) : [];
        var weapons = [
          "5★: " + copyValue(active.weapon5 && active.weapon5.name ? active.weapon5.name : active.weapon5, "—"),
          "4★: " + copyValue(active.weapon4, "—")
        ];
        return {
          name: active.name || currentName,
          cards: [rev.mainSet || rev.space, rev.subSet || rev.subset].map(function(x) { return copyValue(x, ""); }).filter(Boolean),
          stats: statParts,
          targetStats: targetStats,
          substats: substats,
          priority: copyValue(active.skillPriority || active.skillPriorityText, "—"),
          weapons: weapons
        };
      }
      var btn = document.createElement("button");
      btn.id = "aranCopyBuildBtn";
      btn.type = "button";
      btn.className = "tab-btn";
      btn.style.cssText = "margin-left:auto !important;background:#ffe07d !important;color:#231f20 !important;border:2px solid #231f20 !important;font-weight:900 !important;box-shadow:2px 2px 0 #231f20 !important;position:relative !important;z-index:20 !important;pointer-events:auto !important;cursor:pointer !important";
      btn.textContent = "✎ Скопировать билд";
      btn.addEventListener("click", function(event) {
        event.preventDefault();
        event.stopPropagation();
        var text;
        try {
          var data = getCopyBuildData();
          var lines = ["★ P5X Гайд (Aran Studio) • " + data.name];
          if (data.cards.length) lines.push("🃏 Карты Откровений: " + data.cards.join(" + "));
          lines.push("🧭 Статы: " + data.stats.join(" | "));
          if (data.targetStats.length) lines.push("🎯 Целевые статы: " + data.targetStats.join("; "));
          if (data.substats.length) lines.push("➕ Доп. статы: " + data.substats.join(" | "));
          lines.push("⚡ Приоритет навыков: " + data.priority);
          lines.push("⚔ Оружие: " + data.weapons.join(" | "));
          text = lines.join("\n").trim();
        } catch (error) {
          text = "★ P5X Гайд (Aran Studio)\n" + (modal.querySelector("h2") || {}).textContent;
        }
        var done = function() {
          btn.textContent = "Скопировано ✓";
          setTimeout(function() { btn.textContent = "✎ Скопировать билд"; }, 1800);
        };
        var fallbackCopy = function() {
          var area = document.createElement("textarea");
          area.value = text;
          area.setAttribute("readonly", "");
          area.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0";
          document.body.appendChild(area);
          area.focus();
          area.select();
          var ok = false;
          try { ok = document.execCommand("copy"); } catch (e) {}
          area.remove();
          if (ok) done();
          else window.prompt("Скопируйте билд вручную:", text);
        };
        try {
          if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
            var copied = navigator.clipboard.writeText(text);
            if (copied && typeof copied.then === "function") copied.then(done).catch(fallbackCopy);
            else done();
          } else {
            fallbackCopy();
          }
        } catch (error) {
          fallbackCopy();
        }
      });
      tabsBar.appendChild(btn);
    }
  }


  function syncModalInstant() {
    upgradeCharacterModalRich();
    enhanceOtherTabsAndCopy();
    if (typeof window.aranRunWpnNow === 'function') window.aranRunWpnNow();
    if (typeof window.aranSyncQuoteNow === "function") window.aranSyncQuoteNow();
  }
  if (typeof window.openGuide === "function" && !window.openGuide._aranInstantHook) {
    var _origOpenGuide = window.openGuide;
    window.openGuide = function() {
      var res = _origOpenGuide.apply(this, arguments);
      syncModalInstant();
      return res;
    };
    window.openGuide._aranInstantHook = true;
  }

  setInterval(function() { buildAnriArticle(); upgradeCharacterModalRich(); enhanceOtherTabsAndCopy();  }, 180);
})();
/* === ARAN LAYOUT FIX === */
(function() {
  var st = document.createElement("style");
  st.textContent = ".aran-focus-box { display: block !important; text-align: left !important; } .guide-grid > .guide-box:only-child { grid-column: 1 / -1 !important; } .aran-focus-box div, .aran-focus-box p, .aran-focus-box b { display: inline !important; white-space: normal !important; } .aran-focus-box > div:first-child { display: block !important; margin-bottom: 6px !important; }";
  document.head.appendChild(st);

  setInterval(function() {
    var modal = document.querySelector(".modal-card");
    if (!modal || document.getElementById("modalBackdrop").hidden) return;
    var h2 = modal.querySelector("h2");
    var heroName = (h2 ? h2.textContent : "").trim();
    var cObj = window.findExactCharObj(modal, heroName);
    if (cObj && cObj.element && cObj.role) {
      modal.querySelectorAll(".char-header-card .meta-pill").forEach(function(b) {
        var tn = Array.from(b.childNodes).find(function(n) { return n.nodeType === 3 && n.nodeValue.trim(); });
        if (!tn) return;
        var tx = tn.nodeValue.trim();
        if (/^(Физич|Огонь|Лёд|Молния|Ветер|Психо|Ядерный|Свет|Проклятье|Всемогущий|Огнестрельный)$/.test(tx)) tn.nodeValue = " " + cObj.element;
      if (/^(Соло|Аое|Баффер|Дебаффер|Целитель|Защитник|Автономия|Навигатор)$/.test(tx)) tn.nodeValue = " " + cObj.role;
      });
    }
    var rotRow = modal.querySelector(".rot-row");
    var rotWrap = rotRow ? rotRow.closest(".guide-box") : null;
    if (rotWrap && !rotWrap.querySelector(".aran-rot-legend")) {
      var leg = document.createElement("div");
      leg.className = "aran-rot-legend";
      leg.style.cssText = "margin-top:10px;padding-top:8px;border-top:1.5px dashed rgba(35,31,32,0.22);display:flex;flex-wrap:wrap;gap:14px;font-size:12px;color:#5c5049;font-weight:700";
      leg.innerHTML = '<span>★ <b>S1 / S2 / S3</b> — Активные навыки</span><span>⚡ <b>HL</b> — Хайлайт (Ульта)</span><span>🔄 <b>1H / 2H</b> — Ход и усиленное состояние</span>';
      rotWrap.appendChild(leg);
    }
  }, 200);
})();



/* === ARAN WEAPON POLISH === */
(function() {
  var st = document.createElement("style");
  st.textContent = [
    ".wpn-card { padding: 16px 20px !important; border-radius: 15px !important; margin-bottom: 14px !important; display: block !important; }",
    ".wpn-card.sig { background: linear-gradient(125deg, #fffdf8 0%, #fff4d4 65%, #ffe8a3 100%) !important; border: 2.5px solid #231f20 !important; border-left: 8px solid #e09f1f !important; box-shadow: 5px 6px 0 rgba(224,159,31,0.32) !important; }",
    ".wpn-card:not(.sig) { background: linear-gradient(125deg, #fffdf8 0%, var(--el-wash, rgba(217,43,58,0.12)) 100%) !important; border: 2.5px solid #231f20 !important; border-left: 8px solid var(--el-c1, #d92b3a) !important; box-shadow: 5px 6px 0 rgba(35,31,32,0.16) !important; }",
    ".wpn-badge { margin-right: 10px !important; display: inline-block !important; }",
    ".wpn-desc-clean { margin-top: 10px !important; font-size: 14.5px !important; line-height: 1.55 !important; color: #231f20 !important; }",
    ".wpn-desc-clean p { margin: 0 0 6px 0 !important; }"
  ].join("\n");
  document.head.appendChild(st);

  function fmtWpn(raw) {
    var tx = raw
      .replace(/\.([А-ЯA-Z\[\(])/g, ". $1")
      .replace(/скилла/gi, "навыка")
      .replace(/скилл/gi, "навык")
      .replace(/стэк/gi, "стак")
      .replace(/\s+/g, " ")
      .trim();
    return tx.replace(/(\d),(\d+%)/g, "$1.$2").split(/(?<!\d)\.(?!\d)\s+(?=[А-ЯA-Z\[])/).map(function(s) {
      var hl = s.replace(/(\d+(?:\.\d+)?%(?:\/\d+(?:\.\d+)?%)*)/g, '<b style="color:#d92b3a;background:rgba(217,43,58,0.08);padding:0 4px;border-radius:4px">$1</b>');
      return "<p>• " + hl + "</p>";
    }).join("");
  }

  function runWpn() {
    var modal = document.querySelector(".modal-card");
    if (!modal || document.getElementById("modalBackdrop").hidden) return;
    modal.querySelectorAll(".wpn-card").forEach(function(card) {
      if (card.dataset.aranWpnOk) return;
      card.dataset.aranWpnOk = "1";
      var isSig = card.classList.contains("sig");
      var badge = card.querySelector(".wpn-badge");
      if (badge) badge.textContent = isSig ? "★★★★★ 5★ СИГНАТУРА" : "★★★★ 4★ БЮДЖЕТ";
      var desc = Array.from(card.children).find(function(el) { return !el.querySelector(".wpn-badge") && !el.classList.contains("wpn-badge"); });
      if (desc) {
        var box = document.createElement("div");
        box.className = "wpn-desc-clean";
        box.innerHTML = fmtWpn(desc.textContent || "");
        desc.replaceWith(box);
      }
    });
    var wpnGrid = modal.querySelector(".wpn-grid");
    if (wpnGrid && !modal.querySelector("#aranForgeAdviceBox")) {
      var topCodeImg = modal.querySelector(".aran-center-stamp img");
      var box = document.createElement("div");
      box.id = "aranForgeAdviceBox";
      box.style.cssText = "margin-top:14px;background:linear-gradient(125deg,#fffdf8 0%,var(--el-wash,rgba(217,43,58,0.12)) 100%);border:2.5px solid #231f20;border-left:7px solid var(--el-c1,#d92b3a);border-radius:14px;padding:12px 18px;display:flex;align-items:center;justify-content:space-between;gap:16px;font-size:13.5px;line-height:1.45;color:#231f20;box-shadow:4px 4px 0 rgba(35,31,32,0.14)";
      box.innerHTML = '<div style="flex:1"><b style="color:var(--el-c1,#d92b3a);font-size:14.5px;display:block;margin-bottom:4px">⚒ СОВЕТ АРАН ПО КОВКЕ И ПРОБУЖДЕНИЮ</b>• <b>5★ Сигнатура (R0):</b> уже на 0-м пробуждении раскрывает ключевую механику персонажа.<br>• <b>4★ Бюджет (R6):</b> легко качается до максимума в магазине и отлично закрывает весь контент до выбивания сигнатуры.</div>' +
        (topCodeImg ? '<img src="' + topCodeImg.getAttribute("src") + '" style="max-height:54px;max-width:160px;object-fit:contain;mix-blend-mode:multiply;flex-shrink:0">' : '');
      wpnGrid.after(box);
    }
  }

  document.addEventListener("click", function(e) {
    if (e.target.closest(".tab-btn")) { setTimeout(runWpn, 10); setTimeout(runWpn, 60); }
  });
  window.aranRunWpnNow = runWpn;
  setInterval(runWpn, 150);
})();





/* === ARAN UNIFIED CLEAN ADDON === */
(function() {
  var STICKERS = ["doodles/c (1).png", "doodles/c (10).png", "doodles/c (11).png", "doodles/c (12).png", "doodles/c (13).png", "doodles/c (14).png", "doodles/c (15).png", "doodles/c (16).png", "doodles/c (17).png", "doodles/c (18).png", "doodles/c (19).png", "doodles/c (2).png", "doodles/c (20).png", "doodles/c (21).png", "doodles/c (22).png", "doodles/c (3).png", "doodles/c (4).png", "doodles/c (5).png", "doodles/c (6).png", "doodles/c (7).png", "doodles/c (8).png", "doodles/c (9).png"];
  function pick() { return STICKERS.length ? STICKERS[Math.floor(Math.random() * STICKERS.length)] : ""; }
  function makeDoodle(h, rot) {
    var s = pick(); if (!s) return null;
    var im = document.createElement("img");
    im.src = encodeURI(s); im.onerror = function() { this.remove(); };
    im.style.cssText = "max-height:" + h + "px;max-width:" + (h + 45) + "px;object-fit:contain;mix-blend-mode:multiply;transform:rotate(" + rot + "deg);pointer-events:none;flex-shrink:0";
    return im;
  }

  var st = document.createElement("style");
  st.textContent = [
    ".aran-mascot-pin, .aran-note-mascot, .aran-team-mascot, .aran-header-mascot { display: none !important; }",
    "#gachaFullPage select, #gachaFullPage input[type='number'] { min-width: 145px !important; font-weight: 800 !important; border: 2px solid #231f20 !important; border-radius: 8px !important; background: #fffdf8 !important; padding: 4px 8px !important; }"
  ].join("\n");
  document.head.appendChild(st);


  document.addEventListener("click", function(e) {
    var btn = e.target.closest("button");
    if (!btn) return;
    var box = btn.closest("#aranDeskPage, [id*='calc'], [class*='calc']");
    if (!box && !/^(\d|C|⌫|\+1500|\+150|\+10|\+1)$/.test((btn.textContent || "").trim())) return;
    var now = Date.now();
    if (btn._aranLastTap && now - btn._aranLastTap < 80) {
      e.stopImmediatePropagation();
      e.preventDefault();
      return;
    }
    btn._aranLastTap = now;
  }, true);


  function ensureGachaRightPocket() {
    var gp = document.getElementById("gachaFullPage");
    if (!gp || gp.style.display === "none" || gp.querySelector("#aranGachaPocket")) return;
    var seaRow = Array.from(gp.querySelectorAll("label, div")).find(function(el) {
      return el.children.length <= 2 && (el.textContent || "").indexOf("Sea of Souls") !== -1;
    });
    var rightCol = seaRow ? (seaRow.closest(".gacha-card, .gacha-panel, .guide-box") || seaRow.parentElement) : null;
    if (!rightCol) return;
    var pocket = document.createElement("div");
    pocket.id = "aranGachaPocket";
    pocket.style.cssText = "margin-top:16px;background:linear-gradient(135deg,#fff5f7,#fff9e6);border:2px dashed #d92b3a;border-radius:14px;padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:12px";
    var s1 = pick(), s2 = pick();
    pocket.innerHTML = '<div style="flex:1;font-size:13px;line-height:1.45;color:#231f20"><b style="color:#d92b3a;font-size:14px;display:block;margin-bottom:4px">✎ Шпаргалка Аран по круткам</b>• <b>1 крутка</b> = 150 Мета-самоцветов (10 круток = 1 500).<br>• <b>Мягкий гарант (Soft Pity)</b> в баннере 80 начинается с <b>70-й крутки</b>.<br>• <b>100% Гарант (110)</b> не сбивается проигрышем 50/50!</div>' +
      '<div style="display:flex;flex-direction:column;align-items:center;gap:6px;flex-shrink:0">' +
      (s1 ? '<img src="' + s1 + '" style="max-height:58px;max-width:76px;object-fit:contain;mix-blend-mode:multiply;transform:rotate(-4deg)">' : '') +
      (s2 ? '<img src="' + s2 + '" style="max-height:48px;max-width:70px;object-fit:contain;mix-blend-mode:multiply;transform:rotate(5deg)">' : '') +
      '</div>';
    rightCol.appendChild(pocket);
  }

  function updateGachaUI() {}

  function updateDraftsUI() {
    var dp = document.getElementById("draftsFullPage");
    if (!dp || dp.style.display === "none") return;

    // 1. В 3 верхних карточках убираем старые стикеры и ставим 3 случайных зверька в левый нижний угол
    var grid = dp.children[1];
    if (grid) {
      Array.from(grid.children).slice(0, 3).forEach(function(card, idx) {
        if (card.dataset.aranThreeSpot) return;
        card.dataset.aranThreeSpot = "1";
        card.querySelectorAll("img").forEach(function(im) {
          if ((im.getAttribute("src") || "").indexOf("img/animal/") === -1) im.remove();
        });
        var d = makeDoodle(48, idx % 2 === 0 ? -5 : 5);
        if (d) {
          var slot = document.createElement("div");
          slot.style.cssText = "margin-top:10px;display:flex;align-items:center;justify-content:flex-start;min-height:48px";
          slot.appendChild(d);
          card.appendChild(slot);
        }
      });
    }

    // 2. Возвращаем промокоды, 4 счётчика базы и Дорожную карту под статью
    var newsBox = Array.from(dp.querySelectorAll("div")).find(function(el) {
      return el.children.length > 0 && (el.textContent || "").indexOf("Новостной блокнот") !== -1 && el.parentElement === dp;
    });
    if (newsBox && !dp.querySelector("#aranBottomDashboard")) {
      var wrap = document.createElement("div");
      wrap.id = "aranBottomDashboard";
      wrap.style.cssText = "display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:18px;align-items:start;margin-top:18px";
      newsBox.parentNode.insertBefore(wrap, newsBox);

      var leftCol = document.createElement("div");
      leftCol.style.cssText = "display:flex;flex-direction:column;gap:12px";
      leftCol.appendChild(newsBox);

      var stats = document.createElement("div");
      stats.style.cssText = "display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px";
      stats.innerHTML =
        '<div style="background:#fff5f6;border:2px solid #231f20;border-radius:11px;padding:9px;text-align:center;box-shadow:3px 3px 0 #d92b3a"><b style="font-size:21px;color:#d92b3a;display:block">69</b><span style="font-size:11.5px;font-weight:700">Фантомных Воров</span></div>' +
        '<div style="background:#fffbef;border:2px solid #231f20;border-radius:11px;padding:9px;text-align:center;box-shadow:3px 3px 0 #e09f1f"><b style="font-size:21px;color:#b87b0a;display:block">53</b><span style="font-size:11.5px;font-weight:700">Арканы</span></div>' +
        '<div style="background:#f2f9fc;border:2px solid #231f20;border-radius:11px;padding:9px;text-align:center;box-shadow:3px 3px 0 #2b7a9b"><b style="font-size:21px;color:#2b7a9b;display:block">8</b><span style="font-size:11.5px;font-weight:700">Проводников</span></div>' +
        '<div style="background:#f6f3ff;border:2px solid #231f20;border-radius:11px;padding:9px;text-align:center;box-shadow:3px 3px 0 #6b4ce6"><b style="font-size:21px;color:#6b4ce6;display:block">100%</b><span style="font-size:11.5px;font-weight:700">База CN / KR / GL</span></div>';
      leftCol.appendChild(stats);
      wrap.appendChild(leftCol);

      var rightCol = document.createElement("div");
      rightCol.style.cssText = "display:flex;flex-direction:column;gap:12px";
      rightCol.innerHTML =
        '<div style="background:linear-gradient(180deg,#fffdf8 0%,#fff6e0 100%);border:2.5px solid #231f20;border-radius:14px;padding:14px 16px;box-shadow:5px 5px 0 #e09f1f">' +
          '<b style="font-size:20px;color:#231f20;display:block;margin-bottom:8px">★ Свежие промокоды P5X</b>' +
          '<div style="display:flex;justify-content:space-between;align-items:center;background:#231f20;color:#fffdf8;border-radius:9px;padding:6px 11px;margin-bottom:7px"><code style="font-weight:900;font-size:15px">P5XGLOBAL</code><button type="button" class="btn-sketch aran-promo-btn" data-code="P5XGLOBAL" style="background:#d92b3a !important;color:#fff !important;font-size:12px;padding:3px 9px">Копировать</button></div>' +
          '<div style="display:flex;justify-content:space-between;align-items:center;background:#231f20;color:#fffdf8;border-radius:9px;padding:6px 11px"><code style="font-weight:900;font-size:15px">PHANTOMX</code><button type="button" class="btn-sketch aran-promo-btn" data-code="PHANTOMX" style="background:#d92b3a !important;color:#fff !important;font-size:12px;padding:3px 9px">Копировать</button></div>' +
        '</div>' +
        '<div style="background:#fff5f6;border:2.5px solid #231f20;border-radius:14px;padding:14px 16px;box-shadow:5px 5px 0 #d92b3a">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><b style="font-size:16px;color:#d92b3a">🛠 Дорожная карта Aran Studio</b><span style="background:#231f20;color:#ffe07d;font-size:12px;font-weight:700;padding:2px 8px;border-radius:6px">95% готово</span></div>' +
          '<div style="width:100%;height:10px;background:#efe5d1;border:1.5px solid #231f20;border-radius:99px;overflow:hidden;margin-bottom:8px"><div style="width:85%;height:100%;background:linear-gradient(90deg,#d92b3a,#ff6b8b)"></div></div>' +
          '<div style="font-size:13.5px;color:#231f20;line-height:1.45">✓ Все 69 Фантомов (роли, стихии, теги A0) и 53 Арканы<br>✓ Календарь (цикл по чт 07:00 МСК) и дни рождения героев<br>✓ Тир-лист Бархатной Комнаты, Галерея HIGHLIGHT и открытки Аран<br>⏳ Финальная сборка русификатора P5X (100%)</div>' +
        '</div>';
      wrap.appendChild(rightCol);

      rightCol.querySelectorAll(".aran-promo-btn").forEach(function(btn) {
        btn.onclick = function() {
          navigator.clipboard.writeText(btn.dataset.code || "");
          btn.textContent = "Готово ✓";
          setTimeout(function() { btn.textContent = "Копировать"; }, 1800);
        };
      });
    }
  }

  function scatterRestOfSite() {
    var dp = document.getElementById("draftsFullPage");
    if (!dp || dp.style.display === "none") {
      var sb = document.querySelector(".sidebar");
      if (sb && !sb.querySelector(".aran-sb-doodle")) {
        var d1 = makeDoodle(64, -5), d2 = makeDoodle(50, 6);
        if (d1) {
          var w = document.createElement("div");
          w.className = "aran-sb-doodle";
          w.style.cssText = "margin-top:12px;display:flex;justify-content:center;gap:12px;align-items:center";
          w.appendChild(d1);
          if (d2) w.appendChild(d2);
          sb.appendChild(w);
        }
      }
      /* card SVG hearts & stars preserved */
    }
    var modal = document.querySelector(".modal-card");
    if (modal && !document.getElementById("modalBackdrop").hidden) {
      var prio = modal.querySelector(".guide-grid .guide-box:first-child");
      if (prio && !prio.querySelector(".aran-cute-animal")) {
        var ai = makeDoodle(88, (Math.random() * 10 - 5).toFixed(1));
        if (ai) { var wr = document.createElement("div"); wr.className = "aran-cute-animal"; wr.style.cssText = "margin-top:10px;display:flex;justify-content:center"; wr.appendChild(ai); prio.appendChild(wr); }
      }
      var foc = modal.querySelector(".aran-focus-box");
      if (foc && !foc.querySelector(".aran-cute-drawing")) {
        var di = makeDoodle(54, (Math.random() * 12 - 6).toFixed(1));
        if (di) { foc.style.position = "relative"; di.className += " aran-cute-drawing"; di.style.cssText += ";position:absolute;top:8px;right:12px;opacity:0.9"; foc.appendChild(di); }
      }
    }
  }

  var jewelHtml = '<img src="img/meta_jewel.png" alt="jewel" style="width:16px;height:16px;object-fit:contain;vertical-align:-3px;margin:0 3px 0 0;display:inline-block">';
  function replaceGemsSafe() {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    var list = [], node;
    while ((node = w.nextNode())) {
      if (node.nodeValue && node.nodeValue.indexOf("💎") !== -1) {
        if (node.parentElement && !/^(SCRIPT|STYLE|TEXTAREA|INPUT)$/.test(node.parentElement.tagName)) list.push(node);
      }
    }
    list.forEach(function(tn) {
      var sp = document.createElement("span");
      sp.innerHTML = tn.nodeValue.replace(/💎/g, jewelHtml);
      tn.parentNode.replaceChild(sp, tn);
    });
  }

  setInterval(function() {
    updateGachaUI();
    updateDraftsUI();
    scatterRestOfSite();
    replaceGemsSafe();
  }, 180);
})();

/* === AUTO-APPLY STARS & ICONS ON INITIAL LOAD === */
window.addEventListener("load", function() {
  setTimeout(function() {
    if (typeof renderAll === "function") renderAll();
  }, 60);
});

;(function() {
  setInterval(function() {
    var modal = document.querySelector(".modal-card");
    if (!modal || document.getElementById("modalBackdrop").hidden) return;
    var h2 = modal.querySelector("h2");
    var heroName = (h2 ? h2.textContent : "").trim();
    var cObj = window.findExactCharObj(modal, heroName);
    var gMap = window.P5X_ENDGAME_GOALS || {};
    var goal = cObj ? (gMap[cObj.id] || (cObj.imgKey ? gMap[cObj.imgKey] : null)) : null;
    if (!goal && cObj) {
      var low = (cObj.name || "").toLowerCase();
      for (var k in gMap) { if (low && cObj.rarity === 5 && gMap[k].name.toLowerCase() === low) { goal = gMap[k]; break; } }
    }
    if (!goal) return;

    var fb = modal.querySelector(".aran-focus-box");
    if (fb && goal.note && fb.dataset.aranNoteDone !== goal.name) {
      fb.dataset.aranNoteDone = goal.name;
      fb.innerHTML = '<b style="display:block !important;font-weight:900;font-size:15px;color:var(--el-c1,#d92b3a);margin-bottom:6px">✎ Заметка Аран по статам</b><span style="display:block !important;font-size:13.5px;line-height:1.45;color:#231f20;white-space:normal">' + goal.note + '</span>';
    }

    modal.querySelectorAll("h3, h4, .section-title, div").forEach(function(el) {
      if (el.dataset.aranRevTitleDone === goal.name) return;
      var tx = (el.textContent || "").trim();
      if (tx.indexOf("АРКАНЫ:") === 0 && tx.length < 160 && goal.space && goal.set4) {
        el.dataset.aranRevTitleDone = goal.name;
        el.textContent = "АРКАНЫ: " + goal.space.join(", ").toUpperCase() + " (ВСЕЛЕННАЯ) + " + goal.set4.join(", ").toUpperCase() + " (4 ШТ.)";
      }
    });
  }, 200);
})();


/* === CALENDAR MASCOT LOCK v772 === */
document.addEventListener("click", function(e) {
  var b = e.target.closest(".top-links button");
  if (!b || (b.textContent || "").toLowerCase().indexOf("календарь") === -1) return;
  setTimeout(function() {
    var sp = document.querySelector(".sketchbook-spread");
    if (sp) sp.style.display = "none";
    var box = document.getElementById("aranHeroMascot");
    if (box) {
      box.className = "theme-pink";
      box.innerHTML = '<img src="img/riko_big.png" onerror="this.src=\'img/aran_main.png\'" style="width:100%;height:100%;object-fit:cover;object-position:50% 18%">';
    }
  }, 60);
}, true);


/* === CLEAN REV HEADER v776 === */
setInterval(function() {
  document.querySelectorAll(".guide-section h3").forEach(function(h) {
    var t = h.textContent || "";
    if (t.indexOf("АРКАНЫ:") !== -1 && (t.indexOf(",") !== -1 || t.indexOf("(2 ШТ.)") !== -1)) {
      var cards = h.parentElement.querySelectorAll(".rev-card-title");
      if (cards.length >= 2) {
        
      }
    }
  });
}, 200);


/* === NAVIGATOR BUILD MEMO v781 === */
setInterval(function() {
  var modal = document.querySelector(".modal-card, #charModal .modal-box, .char-modal");
  if (!modal || modal.querySelector("#aranNavMemo")) return;
  var roleTxt = (modal.textContent || "");
  if (roleTxt.indexOf("Навигатор") === -1) return;
  var sec = modal.querySelector(".guide-section");
  if (!sec || sec.textContent.indexOf("АРКАНЫ:") === -1) return;
  var note = document.createElement("div");
  note.id = "aranNavMemo";
  note.style.cssText = "margin:12px 0 6px;background:#fff8eb;border:2px solid #231f20;border-left:6px solid #e63946;border-radius:12px;padding:10px 14px;font-size:12.5px;line-height:1.45;color:#231f20";
  note.innerHTML = '<b>🧭 Памятка Аран по сборке Навигаторов:</b> Навигаторы действуют вне поля боя по счётчику ходов, поэтому <b>Скорость и Восст. SP им не нужны</b>. Их пассивки передают команде <b>20% (5★) / 15% (4★)</b> от своих боевых статов — поэтому после капа профильного стата (Атаки / HP / Защиты) обязательно собираем <b>Крит. шанс, Крит. урон и Пенетрацию</b> (в том числе в слот «Звезда» и доп. статы)!';
  var target = modal.querySelector("#aranBaseStatsBox") || sec.nextElementSibling;
  if (target && target.parentNode) target.parentNode.insertBefore(note, target);
}, 250);

(function(){ var s=document.createElement('style'); s.textContent=`
/* === CYRILLIC F FONT FIX v788 === */
.modal-summary, .combat-tech-title, .guide-section h3, .skill-card h4 {
  font-family: "Nunito", "Montserrat", "Segoe UI", sans-serif !important;
}
`; document.head.appendChild(s); })();


/* === SKILL META & FONT FIX v789 === */
(function(){
  var s = document.createElement("style");
  s.textContent = ".aran-kw-pill, .term-chip, .gloss-term, .term-badge { font-family: 'Nunito', 'Segoe UI', sans-serif !important; }";
  document.head.appendChild(s);
  setInterval(function() {
    document.querySelectorAll(".skill-card").forEach(function(card) {
      var title = (card.querySelector("h4, .skill-title") || {}).textContent || "";
      var meta = card.querySelector(".skill-meta");
      if (!meta) return;
      if (title.indexOf("Пассивка") !== -1 && meta.textContent.indexOf("20-26 SP") !== -1) {
        meta.innerHTML = "<span>Тип: Пассивное умение</span><span>Активация: Автоматически в бою</span>";
      } else if (title.indexOf("HIGHLIGHT") !== -1 && meta.textContent.indexOf("20-26 SP") !== -1) {
        meta.innerHTML = meta.innerHTML.replace("Стоимость: 20-26 SP", "Заряд: Шкала HL (100%)");
      }
    });
  }, 200);
})();




/* === MOBILE LANDSCAPE HINT v887 === */
(function() {
  if (!("ontouchstart" in window) || navigator.maxTouchPoints < 1) return;
  var st = document.createElement("style");
  st.textContent = [
    "#aranRotateHint { display:none; position:fixed; bottom:18px; left:50%; transform:translateX(-50%); z-index:99999; background:#181514; color:#fffdf8; border:3px solid #d92b3a; border-radius:16px; padding:12px 20px; font-size:22px; font-weight:900; box-shadow:0 10px 28px rgba(0,0,0,0.75); align-items:center; gap:14px; white-space:nowrap; }",
    "@media (orientation: portrait) and (hover: none) { #aranRotateHint.show { display:flex; } }"
  ].join("\n");
  document.head.appendChild(st);

  var bar = document.createElement("div");
  bar.id = "aranRotateHint";
  bar.className = "show";
  bar.innerHTML = '<span>📱↻ Поверни телефон горизонтально — альбом Аран откроется во всю ширину!</span>' +
    '<button type="button" style="background:#d92b3a;color:#fff;border:2px solid #fffdf8;border-radius:10px;padding:4px 12px;font-size:20px;font-weight:900" onclick="this.parentElement.remove()">Ок ✓</button>';
  document.body.appendChild(bar);
})();


/* === J&C TWINS MASK SELECTOR WIDGET v899 === */
(function() {
  var ICONS = {
    mask: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-3px"><path d="M4 4h16v7a8 8 0 0 1-16 0V4z"/><circle cx="9" cy="10" r="1.2" fill="currentColor"/><circle cx="15" cy="10" r="1.2" fill="currentColor"/><path d="M9 14c1.5 1.2 4.5 1.2 6 0"/></svg>',
    buff: '<svg width="15" height="15" viewBox="0 0 24 24" fill="#22c55e" stroke="currentColor" stroke-width="2.2" style="vertical-align:-2px"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>',
    heal: '<svg width="15" height="15" viewBox="0 0 24 24" fill="#ec4899" stroke="currentColor" stroke-width="2.2" style="vertical-align:-2px"><path d="M12 21s-7-4.4-9.3-8.6C.8 8.9 3.1 4.5 7 4.5c2.2 0 4 1.2 5 2.8 1-1.6 2.8-2.8 5-2.8 3.9 0 6.2 4.4 4.3 7.9C19 16.6 12 21 12 21z"/></svg>',
    tank: '<svg width="15" height="15" viewBox="0 0 24 24" fill="#3b82f6" stroke="currentColor" stroke-width="2.2" style="vertical-align:-2px"><path d="M12 2l8 4v6c0 5.3-3.4 9.8-8 11-4.6-1.2-8-5.7-8-11V6l8-4z"/></svg>',
    dps:  '<svg width="15" height="15" viewBox="0 0 24 24" fill="#f59e0b" stroke="currentColor" stroke-width="2.2" style="vertical-align:-2px"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>'
  };

  var ROLES = {
    buff: {
      title: ICONS.buff + " Баффер (ТОП-1 роль — Превосходство)",
      masks: "Маски перед боем: Ребячество + Предупреждение (Невинность)",
      stats: "+42.2% Атаки отряду (за 100 Маски силы), +26% Крит. урона, +16% Урона навыков, +Скорость себе (ходят 1-ми). На 100 ур.: ещё +20% общего урона отряда!",
      rot: "Ротация: на A0 жмём S1 → S2 → S3 «Маска как одна»; на A1+ стартуем с S3 прямо с 1-го хода!"
    },
    heal: {
      title: ICONS.heal + " Медик (ТОП-2 роль — Спасение)",
      masks: "Маски перед боем: Ребячество + Озорство",
      stats: "Мощный отхил всей команды от Атаки + бонус исходящего лечения. На 100 ур.: +10% Пенетрации отряду и авто-хил 1 500 ОЗ в конце хода!",
      rot: "Ротация: на A0 копим две маски S1 → S2 и хилим S3; на A1+ сразу сдаём S3 при просадке отряда."
    },
    tank: {
      title: ICONS.tank + " Защитник / Танк (Щит)",
      masks: "Маски перед боем: Предупреждение + Защита",
      stats: "Командные щиты и снижение входящего урона (хорошая замена, если нет Масаки Ашии). На 100 ур.: +10% Пенетрации отряду и щит 1 500 ед. на 2 хода в начале хода!",
      rot: "Ротация: поддерживаем щиты через S3 «Маска как одна» раз в 2 хода."
    },
    dps: {
      title: ICONS.dps + " ДД / Дебаффер (Не рекомендуется)",
      masks: "Маски: Маска Хаоса / Мандрагора (Господство / Бунт / Подчинение)",
      stats: "Честный вердикт Аран: у Близнецов низкая база атаки для ДД, а бьют они сразу двумя стихиями (Огонь+Лёд / Молния+Ветер), упираясь в резисты босса. Как дебаффер сильно уступают Катаяме и Мио.",
      rot: "Совет: не тратьте ресурсы на ДД-сборку — ставьте Близнецов строго Баффером или Медиком!"
    }
  };

  function injectJC() {
    var old = document.getElementById("jcMaskSelectorBox");
    var h3 = Array.from(document.querySelectorAll("h3")).find(function(el) {
      return el.offsetParent !== null && /АКТИВНЫЕ НАВЫКИ|ОРИЕНТИРЫ|СИГНАТУРНОЕ|СОЗНАНИЯ|РЕКОМЕНДУЕМЫЕ ОТРЯДЫ|ЯДРО РАЗУМА/i.test(el.textContent || "");
    });
    if (!h3) {
      if (old) old.remove();
      return;
    }
    var modalBox = h3.closest("#charModal, .char-modal, .modal-box, [role='dialog']") || h3.parentElement.parentElement;
    var titleEl = modalBox.querySelector("h1, h2"); var isJC = titleEl && /Жюстина и Каролина|Justine\s*&\s*Caroline/i.test(titleEl.textContent || "");
    if (!isJC) {
      if (old) old.remove();
      return;
    }
    if (old && old.isConnected) return;

    var box = document.createElement("div");
    box.id = "jcMaskSelectorBox";
    box.style.cssText = "margin:12px 0 16px;padding:14px 16px;border:2.5px solid #181514;border-radius:14px;background:rgba(255,250,240,0.96);color:#181514;box-shadow:4px 4px 0 #181514;width:100%;box-sizing:border-box;";
    box.innerHTML =
      '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:10px;">' +
        '<div style="font-weight:900;font-size:15px;">' + ICONS.mask + ' КОНСТРУКТОР МАСОК БЛИЗНЕЦОВ (ВЫБЕРИ РОЛЬ ПЕРЕД БОЕМ)</div>' +
        '<div style="font-size:12px;font-weight:800;color:#d92b3a;">Капы Маски силы: 4 500 АТК • 90% КУ • 30% Урон</div>' +
      '</div>' +
      '<div id="jcMaskBtns" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;">' +
        '<button type="button" data-role="buff" style="cursor:pointer;display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border:2px solid #181514;border-radius:10px;font-weight:900;font-size:13px;background:#181514;color:#fffdf8;">' + ICONS.buff + ' Баффер (ТОП-1)</button>' +
        '<button type="button" data-role="heal" style="cursor:pointer;display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border:2px solid #181514;border-radius:10px;font-weight:900;font-size:13px;background:#fff;color:#181514;">' + ICONS.heal + ' Медик (ТОП-2)</button>' +
        '<button type="button" data-role="tank" style="cursor:pointer;display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border:2px solid #181514;border-radius:10px;font-weight:900;font-size:13px;background:#fff;color:#181514;">' + ICONS.tank + ' Защитник</button>' +
        '<button type="button" data-role="dps" style="cursor:pointer;display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border:2px solid #181514;border-radius:10px;font-weight:900;font-size:13px;background:#fff;color:#181514;">' + ICONS.dps + ' ДД / Дебаффер</button>' +
      '</div>' +
      '<div id="jcMaskDetails" style="font-size:13.5px;line-height:1.45;padding:10px 12px;border-radius:10px;background:#fff;border:1.5px dashed #181514;"></div>';

    function setRole(key) {
      var r = ROLES[key] || ROLES.buff;
      box.querySelectorAll("#jcMaskBtns button").forEach(function(b) {
        var active = b.getAttribute("data-role") === key;
        b.style.background = active ? "#181514" : "#fff";
        b.style.color = active ? "#fffdf8" : "#181514";
      });
      box.querySelector("#jcMaskDetails").innerHTML =
        '<div style="font-weight:900;font-size:14.5px;margin-bottom:4px;">' + r.title + '</div>' +
        '<div style="font-weight:800;color:#b81d2c;margin-bottom:4px;">' + r.masks + '</div>' +
        '<div style="margin-bottom:4px;">' + r.stats + '</div>' +
        '<div style="font-weight:700;color:#333;">' + r.rot + '</div>';
    }

    box.querySelector("#jcMaskBtns").addEventListener("click", function(e) {
      var btn = e.target.closest("button[data-role]");
      if (btn) setRole(btn.getAttribute("data-role"));
    });

    setRole("buff");
    h3.parentNode.insertBefore(box, h3);
  }

  setInterval(injectJC, 250);
})();

/* LARGE & READABLE TEAMS CARDS */
(function(){var s=document.createElement('style');s.textContent='\n#teamsFullPage .team-card { padding: 16px 20px !important; margin-bottom: 16px !important; }\n#teamsFullPage .team-card-head { font-size: 17px !important; margin-bottom: 12px !important; }\n#teamsFullPage .team-members-row, .modal-card .team-members-row {\n  display: grid !important;\n  grid-template-columns: minmax(0,1fr) auto minmax(0,1fr) auto minmax(0,1fr) auto minmax(0,1fr) !important;\n  align-items: stretch !important;\n  gap: 8px !important;\n}\n#teamsFullPage .team-member-chip, .modal-card .team-member-chip {\n  padding: 10px 12px !important; gap: 11px !important; border-width: 2px !important; border-radius: 12px !important;\n}\n#teamsFullPage .team-member-chip img.tm-ava, .modal-card .team-member-chip img.tm-ava {\n  width: 60px !important; height: 60px !important; border-radius: 10px !important; border-width: 2px !important;\n}\n#teamsFullPage .tm-name, .modal-card .tm-name { font-size: 15.5px !important; font-weight: 900 !important; line-height: 1.2 !important; }\n#teamsFullPage .tm-role, .modal-card .tm-role { font-size: 12.5px !important; margin-top: 2px !important; }\n#teamsFullPage .tm-slot-badge, .modal-card .tm-slot-badge { font-size: 11.5px !important; padding: 2px 8px !important; margin-top: 4px !important; }\n.aran-team-arrow { font-size: 22px !important; padding: 0 2px !important; }\n';document.head.appendChild(s);})();


/* === ARAN TEAM BUILDER MATRIX v911 === */
window.ARAN_TEAM_MATRIX = {
  "aran-linhua": [
    { tag: "Гиперкерри • Лунный партнёр +60% баффов", ids: ["aran-linhua", "코토네", "J&C", "후타바"] },
    { tag: "Двойной «Свет рассвета» (Da Capo)", ids: ["aran-linhua", "J&C", "렌·댄싱 스타", "마나카"] },
    { tag: "Мгновенный HIGHLIGHT + щит", ids: ["aran-linhua", "아야카", "코토네", "미쿠"] },
    { tag: "Световое усиление от Минами", ids: ["aran-linhua", "미나미", "J&C", "후타바"] },
    { tag: "Ультра-скорость и пробивание (Turbo)", ids: ["aran-linhua", "마유미", "렌·댄싱 스타", "미쿠"] },
    { tag: "Смена Откровения Фууки (5 бойцов)", ids: ["aran-linhua", "코토네", "J&C", "후카", "아야카"] }
  ],
  "모토하·청광": [
    { tag: "Эталонный АоЕ-пробой Молнии", ids: ["모토하·청광", "아야카", "카타야마", "미쿠"] },
    { tag: "Перемотка хода (Da Capo)", ids: ["모토하·청광", "J&C", "카타야마", "마나카"] },
    { tag: "S.E.E.S. Молния (Коромару в слоте Фууки)", ids: ["모토하·청광", "J&C", "렌·댄싱 스타", "후카", "코로마루"] },
    { tag: "Лунный партнёр +60% баффов", ids: ["모토하·청광", "코토네", "J&C", "미쿠"] },
    { tag: "Доступная сборка с 4★ Аран", ids: ["모토하·청광", "아야카", "아란", "리코"] }
  ],
  "모토하·여름": [
    { tag: "Эталонный летний шторм Света", ids: ["모토하·여름", "미나미", "이치고·여름", "미쿠"] },
    { tag: "Летняя Лодка + Лунный партнёр (Котонэ)", ids: ["모토하·여름", "코토네", "이치고·여름", "미쿠"] },
    { tag: "Максимальный АоЕ-пробой защиты", ids: ["모토하·여름", "미나미", "카타야마", "마나카"] },
    { tag: "Двойной Свет + слот Фууки", ids: ["모토하·여름", "미나미", "미나미·여름", "후카", "J&C"] },
    { tag: "Доступная F2P-сборка Света", ids: ["모토하·여름", "루페르", "쇼키", "리코"] }
  ],
  "이치고": [
    { tag: "Эталонный соло-бурст Проклятья (Da Capo)", ids: ["이치고", "J&C", "야오링", "마나카"] },
    { tag: "Ульт-разгон + Концерт", ids: ["이치고", "아야카", "렌·댄싱 스타", "미쿠"] },
    { tag: "Смена Откровения Фууки (5 бойцов)", ids: ["이치고", "J&C", "야오링", "후카", "아야카"] },
    { tag: "Бюджетная F2P-сборка Проклятья", ids: ["이치고", "레오", "아란", "리코"] }
  ],
  "카스미": [
    { tag: "Патч 5.5.2 (100 ур.): Тандем Света с Аран Люминой", ids: ["카스미", "aran-linhua", "코토네", "후타바"] },
    { tag: "Эталонный тандем Света (Партнёр по танцам)", ids: ["카스미", "미나미", "렌·댄싱 스타", "미쿠"] },
    { tag: "Двойная «Полуночная магия» (Da Capo)", ids: ["카스미", "미나미·여름", "J&C", "마나카"] },
    { tag: "Связка Два Света с Аран Люминой", ids: ["카스미", "aran-linhua", "미나미", "마나카"] },
    { tag: "Бюджетная F2P-сборка Света", ids: ["카스미", "루페르", "쇼키", "리코"] }
  ],
  "유키 마코토": [
    { tag: "Каноничный S.E.E.S. (Коромару в слоте Фууки)", ids: ["유키 마코토", "준페이", "유카리", "후카", "코로마루"] },
    { tag: "Перемотка Алого Аида (Da Capo)", ids: ["유키 마코토", "루우나", "J&C", "마나카"] },
    { tag: "Лунный партнёр + перенос баффов", ids: ["유키 마코토", "코토네", "루우나", "미쿠"] },
    { tag: "Бюджетная F2P-сборка Огня", ids: ["유키 마코토", "루페르", "키요시", "리코"] }
  ],
  "안·댄싱 스타": [
    { tag: "Огненный бурст + Джунпей Иори (S.E.E.S.)", ids: ["안·댄싱 스타", "유카리", "준페이", "후카", "코로마루"] },
    { tag: "Близнецы J&C + Рен (P5D) + Концерт", ids: ["안·댄싱 스타", "J&C", "렌·댄싱 스타", "미쿠"] },
    { tag: "Da Capo +100 SP под Огненный Финал", ids: ["안·댄싱 스타", "렌·댄싱 스타", "루우나", "마나카"] },
    { tag: "Лунный партнёр + Концерт", ids: ["안·댄싱 스타", "코토네", "루우나", "미쿠"] },
    { tag: "Огонь + Коромару в слоте Фууки", ids: ["안·댄싱 스타", "렌·댄싱 스타", "루우나", "후카", "코로마루"] },
    { tag: "Бюджетная F2P-сборка Огня", ids: ["안·댄싱 스타", "루페르", "키요시", "리코"] }
  ],
  "유스케": [
    { tag: "Эталонный Моно-Лёд 100 ур. (без Катаямы)", ids: ["유스케", "미유·여름", "마사키", "유우미"] },
    { tag: "Фокс + Мио + Чериш + Коромару в слоте Фууки", ids: ["유스케", "미오", "마사키", "후카", "코로마루"] },
    { tag: "Щиты Чериша + 4★ Паппет", ids: ["유스케", "J&C", "마사키", "미유"] },
    { tag: "F2P-щиты строго под Фокса", ids: ["유스케", "슌", "유키미", "미유"] }
  ],
  "미유·여름": [
    { tag: "Летний тандем + реген SP", ids: ["미유·여름", "이치고·여름", "J&C", "미쿠"] },
    { tag: "Лёд + Коромару в слоте Фууки", ids: ["미유·여름", "아야카", "카타야마", "후카", "코로마루"] },
    { tag: "Пробой защиты + Da Capo", ids: ["미유·여름", "렌·댄싱 스타", "카타야마", "마나카"] }
  ],
  "몽타뉴·백조": [
    { tag: "Ветряной шторм 100 ур.", ids: ["몽타뉴·백조", "모르가나·댄싱 스타", "유카리", "미쿠"] },
    { tag: "Многоударный разгон лепестков Рико 5★", ids: ["몽타뉴·백조", "리코·매화", "모르가나·댄싱 스타", "마나카"] },
    { tag: "Зимняя стойка (Коромару в слоте Фууки)", ids: ["몽타뉴·백조", "미츠루", "유카리", "후카", "코로마루"] }
  ],
  "아야카·여름": [
    { tag: "Летний Ветер + АоЕ-резонанс", ids: ["아야카·여름", "모르가나·댄싱 스타", "이치고·여름", "미쿠"] },
    { tag: "Ветер + Рико 5★ + пробой защиты", ids: ["아야카·여름", "리코·매화", "카타야마", "마나카"] }
  ],
  "사나다": [
    { tag: "S.E.E.S. Молния + Коромару в слоте Фууки", ids: ["사나다", "유카리", "카타야마", "후카", "코로마루"] },
    { tag: "Теургия + перемотка Da Capo", ids: ["사나다", "아야카", "카타야마", "마나카"] }
  ],
  "YUI": [
    { tag: "Player 2 + Коромару в слоте Фууки", ids: ["YUI", "아야카", "J&C", "후카", "코로마루"] },
    { tag: "Лунный партнёр + бонус-залпы", ids: ["YUI", "코토네", "렌·댄싱 스타", "미쿠"] }
  ],
  "나루미": [
    { tag: "Топ-1 соло-бурст 10+ стаков Идола (Da Capo)", ids: ["나루미", "J&C", "렌·댄싱 스타", "마나카"] },
    { tag: "Бессмертная Лодка + Иллюзорная печать Психо", ids: ["나루미", "이치고·여름", "렌·댄싱 스타", "미쿠"] },
    { tag: "Моно-Психо с Летней Томоко", ids: ["나루미", "토모코·여름", "코토네", "마나카"] }
  ],
  "하루": [
    { tag: "Психо-артиллерия АоЕ (100 ур.)", ids: ["하루", "토모코·여름", "카타야마", "미쿠"] },
    { tag: "Психо-залп с перемоткой Da Capo", ids: ["하루", "이치고·여름", "렌·댄싱 스타", "마나카"] }
  ],
  "마코토": [
    { tag: "Топ-1 Ядерный бурст под статусы Чизуко", ids: ["마코토", "J&C", "치즈코", "마나카"] },
    { tag: "Профильная Окаян под Квин и Бабулю", ids: ["마코토", "아야카", "치즈코", "카요"] }
  ],
  "YUI·스텔라": [
    { tag: "Ядерная Призма + Чизуко", ids: ["YUI·스텔라", "J&C", "치즈코", "미쿠"] },
    { tag: "Бюджетная связка с Лео и Окаян", ids: ["YUI·스텔라", "레오", "치즈코", "카요"] }
  ],
  "쇼키·암야": [
    { tag: "Профильная связка: Ичиго Лето + Шун Фронтир", ids: ["쇼키·암야", "이치고·여름", "슌·프론티어", "미쿠"] },
    { tag: "Свет АоЕ + пробой защиты", ids: ["쇼키·암야", "미나미", "카타야마", "마나카"] }
  ],
  "키라": [
    { tag: "Томоко Лето под Мессу + двойной ход Жнеца", ids: ["키라", "토모코·여름", "J&C", "미쿠"] },
    { tag: "Кровавая жатва с перемоткой Da Capo", ids: ["키라", "J&C", "렌·댄싱 스타", "마나카"] }
  ],
  "아이기스": [
    { tag: "S.E.E.S. Режим Оргии + слот Фууки", ids: ["아이기스", "유카리", "카타야마", "후카", "준페이"] },
    { tag: "Огнестрельный АоЕ-шквал", ids: ["아이기스", "J&C", "카타야마", "미쿠"] }
  ]
};



if (window.ARAN_TEAM_MATRIX && window.ARAN_TEAM_MATRIX["aran-linhua"]) { window.ARAN_TEAM_MATRIX["아란·서리꽃"] = window.ARAN_TEAM_MATRIX["aran-linhua"]; }
(function() {

window.aranFormatTeamHeroName = function(c) {
  if (!c) return "";
  var base = c.name || "";
  var code = (c.codename || "").toLowerCase();
  var key = (c.imgKey || c.id || "").toLowerCase();
  if (key === "aran-linhua" || code.indexOf("lumina") !== -1) {
    if (base.indexOf("Мотоха") !== -1) return base + " (Афина)";
    return base + " (Люмина)";
  }
  if (code.indexOf("summer") !== -1) return base + " (Лето)";
  if (code.indexOf("p5d") !== -1) return base + " (P5D)";
  if (code.indexOf("frontier") !== -1) return base + " (Рубеж)";
  if (code.indexOf("night") !== -1) return base + " (Ночь)";
  if (code.indexOf("stella") !== -1) return base + " (Стелла)";
  if (code.indexOf("lion dance") !== -1) return base + " (Танец льва)";
  if (code.indexOf("plum") !== -1) return base + " (Буря)";
  if (code.indexOf("swan") !== -1) return base + " (Метель)";
  if (c.rarity === 4 && ["Аран Хирано", "Шоки Икенами", "Рико Танемура", "Мотоха Арай", "Котонэ Монтань", "Мию Сахара", "Шун Кано", "Томоко Ногэ"].indexOf(base) !== -1) {
    return base + " (4★)";
  }
  return base;
};

  function getTeamsForDps(dps, chars) {
    var byId = {};
    chars.forEach(function(c) {
      byId[c.id] = c;
      if (c.imgKey) byId[c.imgKey] = c;
    });
    if (byId["aran-hirano-lumina"] || byId["아란·서리꽃"]) {
      byId["aran-linhua"] = byId["aran-hirano-lumina"] || byId["아란·서리꽃"];
    }
    var mat = window.ARAN_TEAM_MATRIX || {};
    var cur = mat[dps.id] || (dps.imgKey ? mat[dps.imgKey] : null);
    if (cur) {
      return cur.map(function(entry) {
        return { tag: entry.tag, members: entry.ids.map(function(id) { return byId[id]; }).filter(Boolean) };
      }).filter(function(x) { return x.members.length >= 4; });
    }
    var sups = ["J&C", "렌·댄싱 스타", "아야카", "미나미", "유카리"];
    var debs = dps.id === "유스케" ? ["마사키"] : ["카타야마", "야오링", "마사키"];
    if (dps.element === "Огонь") debs.unshift("루우나");
    if (dps.element === "Ветер") debs.unshift("모르가나·댄싱 스타");
    var navs = ["미쿠", "마나카", "후카", "리코"];
    var out = [];
    for (var i = 0; i < 4; i++) {
      var s = byId[sups[i % sups.length]], d = byId[debs[i % debs.length]], n = byId[navs[i % navs.length]];
      if (!s || !d || !n || s.id === dps.id || d.id === dps.id || s.id === d.id) continue;
      var m = [dps, s, d, n];
      if (n.id === "후카" && ["Огонь", "Молния", "Лёд"].indexOf(dps.element) !== -1 && byId["코로마루"]) m.push(byId["코로마루"]);
      out.push({ tag: "Вариант #" + (out.length + 1) + " по формуле Аран", members: m });
    }
    return out;
  }

  function el(tag, cls, css) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (css) e.style.cssText = css;
    return e;
  }

  if (window._aranComboCollapsed === undefined) { var _sv = localStorage.getItem('aran_combo_collapsed'); window._aranComboCollapsed = (_sv === null ? true : _sv === '1'); }
  window.aranMountComboGen = mountGenerator;
  function mountGenerator() {
    var teams = document.getElementById("teamsFullPage");
    if (!teams || teams.style.display === "none" || document.getElementById("aranComboGenBox")) return;
    var chars = (window.P5X_CHARACTERS || []).filter(function(c) { return c.id !== "원더" && c.id !== "wonder"; });
    var dpsList = chars.filter(function(c) { return c.role === "Соло" || c.role === "Аое"; });
    if (!dpsList.length) return;

    var box = el("div", "", "background:linear-gradient(135deg,#fffdf8 0%,#fff2f4 100%);border:2.5px solid #231f20;border-left:7px solid #d92b3a;border-radius:14px;padding:14px 16px;margin-bottom:16px;box-shadow:4px 4px 0 #231f20;");
    box.id = "aranComboGenBox";
    var head = el("div", "", "display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px");
    var left = el("div");
    var b = el("b", "", "font-size:17px;color:#d92b3a");
    b.textContent = "⚡ Умный генератор связок по матрице Аран";
    var sub = el("div", "", "font-size:12.5px;color:#5c524c");
    sub.textContent = "Формула: 1. ДД → 2. Саппорт → 3. Дебаффер/Щит → 4. Навигатор (+ 5. Слот подмены Фууки)";
    left.appendChild(b); left.appendChild(sub);

    var ctrl = el("div", "", "display:flex;align-items:center;gap:8px;flex-wrap:wrap");
    var sel = el("select", "", "padding:6px 10px;border:2px solid #231f20;border-radius:9px;font-weight:900;font-size:14px;background:#fffdf8");
    dpsList.forEach(function(c) {
      var o = document.createElement("option");
      o.value = c.id; o.textContent = window.aranFormatTeamHeroName(c) + " — " + c.element + " • " + c.role;
      if (c.id === "aran-linhua" || c.id === "aran-hirano-lumina") o.selected = true;
      sel.appendChild(o);
    });
    var tBtn = el("button", "btn-sketch", "font-size:13px;padding:5px 11px");
    tBtn.type = "button"; tBtn.textContent = "▲ Свернуть связки";
    ctrl.appendChild(sel); ctrl.appendChild(tBtn);
    head.appendChild(left); head.appendChild(ctrl);

    var listWrap = el("div");
    if (window._aranComboCollapsed) {
      listWrap.style.display = "none";
      tBtn.textContent = "▼ Показать связки";
    }
    if (window._aranComboCollapsed) {
      listWrap.style.display = "none";
      tBtn.textContent = "▼ Показать связки";
    }
    box.appendChild(head); box.appendChild(listWrap);
    var bar = document.getElementById("aranTeamSmartBar");
    if (bar) bar.after(box); else teams.prepend(box);

    function renderCombos() {
      var dps = dpsList.find(function(x) { return x.id === sel.value; }) || dpsList[0];
      var list = getTeamsForDps(dps, chars);
      var owned = typeof getOwnedRosterSet === "function" ? getOwnedRosterSet() : new Set();
      listWrap.innerHTML = "";
      list.forEach(function(item, idx) {
        var row = item.members;
        var have = row.filter(function(x) { return owned.has(x.id); }).length;
        var card = el("div", "team-card", "margin-bottom:10px");
        var cHead = el("div", "team-card-head");
        var cL = el("span"); cL.textContent = "★ #" + (idx + 1) + " • " + item.tag;
        var cR = el("span", "tm-match-pill " + (have === row.length ? "full" : (have >= 3 ? "near" : "low")));
        cR.textContent = have + " из " + row.length + " в ростере";
        cHead.appendChild(cL); cHead.appendChild(cR);

        var mRow = el("div", "team-members-row");
        if (row.length === 5) mRow.style.cssText = "display:grid !important;grid-template-columns:repeat(5,minmax(0,1fr)) !important;gap:8px !important;";
        row.forEach(function(m, mi) {
          if (mi > 0 && row.length !== 5) {
            var arr = el("span", "aran-team-arrow"); arr.textContent = "➔"; mRow.appendChild(arr);
          }
          var bText = mi === 0 ? "Осн. ДД" : (mi === 1 ? "Саппорт" : (mi === 2 ? "Дебаффер/Щит" : (mi === 3 ? "Навигатор" : "Слот Фууки")));
          var chip = el("div", "team-member-chip", mi === 4 ? "background:#fff6d6;border-color:#d9822b;" : (owned.has(m.id) ? "border-color:#1e8449;" : ""));
          chip.onclick = function() { if (typeof openGuideById === "function") openGuideById(m.id); };
          var img = el("img", "tm-ava"); img.src = "img/character-cards/" + ((m.id === "aran-linhua" || m.id === "aran-hirano-lumina") ? "아란" : (m.imgKey || m.id)) + ".webp"; img.onerror = function() { this.style.display = "none"; };
          var inf = el("div");
          var nm = el("div", "tm-name"); nm.textContent = window.aranFormatTeamHeroName(m);
          var rl = el("div", "tm-role"); rl.textContent = (m.element || "Навигатор") + " • " + m.role;
          var bg = el("span", "tm-slot-badge " + (mi === 0 ? "dps" : (mi === 3 ? "nav" : "sup"))); bg.textContent = bText;
          inf.appendChild(nm); inf.appendChild(rl); inf.appendChild(bg);
          chip.appendChild(img); chip.appendChild(inf); mRow.appendChild(chip);
        });
        card.appendChild(cHead); card.appendChild(mRow); listWrap.appendChild(card);
      });
    }
    sel.onchange = renderCombos;
    tBtn.onclick = function() {
      var hide = listWrap.style.display !== "none";
      window._aranComboCollapsed = hide; try { localStorage.setItem('aran_combo_collapsed', hide ? '1' : '0'); } catch(e) {}
      listWrap.style.display = hide ? "none" : "block";
      tBtn.textContent = hide ? "▼ Показать связки" : "▲ Свернуть связки";
    };
    renderCombos();
  }
  setInterval(mountGenerator, 250);
})();


/* === ARAN UX POLISH v916 === */
(function() {
  var st = document.createElement("style");
  st.textContent = [
    ".char-card { transition: transform 0.18s ease, box-shadow 0.18s ease !important; position: relative; }",
    ".char-card:hover { transform: translateY(-4px) rotate(-0.8deg) !important; box-shadow: 6px 8px 0 #231f20 !important; z-index: 4; }",
    ".char-card:hover::after { content: ''; position: absolute; top: -7px; left: 50%; transform: translateX(-50%) rotate(-1.5deg); width: 44px; height: 11px; background: rgba(217,43,58,0.42); border-radius: 2px; pointer-events: none; }",
    "#aranQuickFilterPills { display: inline-flex; align-items: center; gap: 6px; flex-wrap: wrap; }",
    ".aran-qf-btn { cursor: pointer; font-family: inherit; font-size: 12px; font-weight: 900; padding: 3px 10px; border: 2px solid #231f20; border-radius: 8px; background: #fffdf8; color: #231f20; box-shadow: 2px 2px 0 #231f20; transition: all 0.12s; }",
    ".aran-qf-btn:hover { background: #ffe07d; }",
    ".aran-qf-btn.active { background: #d92b3a; color: #fffdf8; }",
    "#aranScrollTopTab { position: fixed; right: 0; bottom: 26px; z-index: 900; background: #d92b3a; color: #fffdf8; border: 2.5px solid #231f20; border-right: none; border-radius: 12px 0 0 12px; padding: 8px 14px 8px 12px; font-weight: 900; font-size: 13.5px; cursor: pointer; box-shadow: -3px 4px 0 #231f20; transform: translateX(115%); transition: transform 0.2s ease; }",
    "#aranScrollTopTab.visible { transform: translateX(0); }",
    "#aranScrollTopTab:hover { background: #b81d2c; }"
  ].join("\n");
  document.head.appendChild(st);

  // Закладка Наверх
  var topBtn = document.createElement("button");
  topBtn.id = "aranScrollTopTab";
  topBtn.type = "button";
  topBtn.textContent = "⬆ Наверх";
  topBtn.onclick = function() { window.scrollTo({ top: 0, behavior: "smooth" }); };
  document.body.appendChild(topBtn);
  window.addEventListener("scroll", function() {
    topBtn.classList.toggle("visible", window.scrollY > 340);
  }, { passive: true });

  // Быстрые кнопки в шапке счётчика альбома
  var qState = { r5: false, lv100: false, roster: false };

  function applyQuickGridFilter() {
    var grid = document.getElementById("cardsGrid") || document.querySelector(".cards-grid");
    if (!grid) return;
    var chars = window.P5X_CHARACTERS || [];
    var byName = {};
    chars.forEach(function(c) { byName[c.name] = c; });
    var owned = typeof getOwnedRosterSet === "function" ? getOwnedRosterSet() : new Set();

    Array.from(grid.children).forEach(function(card) {
      if (card.style.display === "none" && !card.dataset.aranQfHidden) return;
      var nmEl = card.querySelector(".card-name, h3, b");
      var nm = nmEl ? nmEl.textContent.trim() : "";
      var txt = card.textContent || "";
      var is5 = txt.indexOf("5★") !== -1;
      var is100 = txt.indexOf("100 Ур.") !== -1 || txt.indexOf("100 ур") !== -1;
      var cObj = chars.find(function(x) { return nm.indexOf(x.name) !== -1 && (is5 ? x.rarity === 5 : x.rarity === 4); }) || byName[nm];
      var inRos = cObj && owned.has(cObj.id);

      var hide = false;
      if (qState.r5 && !is5) hide = true;
      if (qState.lv100 && !is100) hide = true;
      if (qState.roster && !inRos) hide = true;

      if (hide) {
        card.style.display = "none";
        card.dataset.aranQfHidden = "1";
      } else if (card.dataset.aranQfHidden) {
        card.style.display = "";
        delete card.dataset.aranQfHidden;
      }
    });
  }

  function mountQuickPills() {
    var countEl = document.getElementById("totalCount") || Array.from(document.querySelectorAll("span, div")).find(function(el) {
      return el.offsetParent !== null && /^Зарисовано в альбоме:\s*\d+/.test((el.textContent || "").trim()) && el.children.length === 0;
    });
    var bar = countEl ? countEl.parentElement : null;
    if (!bar || document.getElementById("aranQuickFilterPills")) return;
    var rightHint = Array.from(bar.children).find(function(el) { return (el.textContent || "").indexOf("Нажми на карточку") !== -1; });
    var wrap = document.createElement("div");
    wrap.id = "aranQuickFilterPills";

    var defs = [
      { key: "r5", label: "★ Только 5★" },
      { key: "lv100", label: "⚡ 100 ур. (Mindscape)" },
      { key: "roster", label: "✓ Мой ростер" }
    ];
    defs.forEach(function(d) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "aran-qf-btn";
      b.textContent = d.label;
      b.onclick = function() {
        qState[d.key] = !qState[d.key];
        b.classList.toggle("active", qState[d.key]);
        applyQuickGridFilter();
      };
      wrap.appendChild(b);
    });

    if (rightHint) rightHint.replaceWith(wrap);
    else bar.appendChild(wrap);
  }

  setInterval(function() {
    mountQuickPills();
    if (qState.r5 || qState.lv100 || qState.roster) applyQuickGridFilter();
  }, 220);
})();


/* === CUSTOM TERMS DICT v940 === */
window.ARAN_CUSTOM_TERMS = Object.assign(window.ARAN_CUSTOM_TERMS || {}, {
  "Любовная тоска": "Уникальный DoT-дебафф Ичиго Берри на враге (до 10 стаков на A0, до 15 на A6). Усиливает урон S3 («Мой возлюбленный принц»), на A1 режет защиту цели на 3% за стак, а с 1 стаком [Цепей любви] увеличивает входящий по врагу урон на +4% за каждый стак.",
  "Любовной тоски": "Уникальный DoT-дебафф Ичиго Берри на враге (до 10 стаков на A0, до 15 на A6). Усиливает урон S3 («Мой возлюбленный принц»), на A1 режет защиту цели на 3% за стак, а с 1 стаком [Цепей любви] увеличивает входящий по врагу урон на +4% за каждый стак.",
  "Цепи любви": "Личные стаки усиления Ичиго Берри (до 3 на A0, до 5 на A2). Дают +15% Атаки за стак (Пассивка 1), +4% урона врагу за стак [Любовной тоски] (1 стак), перевод всех навыков в критующий DoT и +15% крит. шанса (2 стака), +25% DoT-урона (3 стака) и +36% крит. урона (4 стака).",
  "Цепей любви": "Личные стаки усиления Ичиго Берри (до 3 на A0, до 5 на A2). Дают +15% Атаки за стак (Пассивка 1), +4% урона врагу за стак [Любовной тоски] (1 стак), перевод всех навыков в критующий DoT и +15% крит. шанса (2 стака), +25% DoT-урона (3 стака) и +36% крит. урона (4 стака).",
  "Сила любви": "Особый ресурс выживания Ичиго Берри на A2 (при 5 стаках [Цепей любви]): спасает от смертельного удара с 1 ОЗ и даёт 4 хода жизни в особом состоянии.",
  "Силы любви": "Особый ресурс выживания Ичиго Берри на A2 (при 5 стаках [Цепей любви]): спасает от смертельного удара с 1 ОЗ и даёт 4 хода жизни в особом состоянии."
});


/* === SAFE PILL DESC v943 === */
window.getAranPillDesc = function(pill, key) {
  if (!pill) return null;
  var t = (pill.textContent || "").replace(/[\[\]]/g, "").trim();
  if (!t) return null;
  if (window.ARAN_CUSTOM_TERMS) {
    if (window.ARAN_CUSTOM_TERMS[t]) return window.ARAN_CUSTOM_TERMS[t];
    var tl = t.toLowerCase();
    for (var k in window.ARAN_CUSTOM_TERMS) {
      if (k.toLowerCase() === tl || (tl.length > 5 && k.toLowerCase().slice(0, -2) === tl.slice(0, -2))) {
        return window.ARAN_CUSTOM_TERMS[k];
      }
    }
  }
  var modal = document.querySelector(".modal-card, #charModal");
  if (modal) {
    var lines = (modal.innerText || "").split("\n");
    var prefix = "[" + t.toLowerCase() + "]";
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].trim();
      if (line.toLowerCase().indexOf(prefix) === 0) {
        var after = line.slice(prefix.length).replace(/^[:—–\-\s]+/, "").trim();
        if (after.length > 4) return after;
      }
    }
  }
  return null;
};


/* === TRIO 1 TERMS v944 === */
window.ARAN_CUSTOM_TERMS = Object.assign(window.ARAN_CUSTOM_TERMS || {}, {
  "Чудо-Лодка Ичиго": "Общий корабль отряда Ичиго (Лето): объединяет текущее и макс. HP всех союзников (сами герои имеют 1 HP и иммунитет к мгновенной смерти). Весь урон и лечение идут в лодку; в начале хода любого союзника лодка лечится на 5% макс. HP.",
  "Чудо-Лодку Ичиго": "Общий корабль отряда Ичиго (Лето): объединяет текущее и макс. HP всех союзников (сами герои имеют 1 HP и иммунитет к мгновенной смерти). Весь урон и лечение идут в лодку; в начале хода любого союзника лодка лечится на 5% макс. HP.",
  "Иллюзорная печать": "Печать Ичиго (Лето), получаемая от Навыка 1 при наличии в отряде ещё одного героя Психо. Расходуется Навыком 3 для баффа Крит. урона Психо/Летних союзников и удвоения множителя Атаки [Тарана].",
  "Иллюзорную печать": "Печать Ичиго (Лето), получаемая от Навыка 1 при наличии в отряде ещё одного героя Психо. Расходуется Навыком 3 для баффа Крит. урона Психо/Летних союзников и удвоения множителя Атаки [Тарана].",
  "Печать Океана": "Печать Ичиго (Лето), получаемая от Навыка 2 при наличии в отряде другого [Летнего] героя. Расходуется Навыком 3 для баффа Крит. урона Психо/Летних союзников и удвоения множителя Атаки [Тарана].",
  "Капитан": "Союзник, выбранный главной целью Навыка 3 Ичиго (Лето). В конце своего хода [Капитан] запускает бонусную АоЕ-атаку [Таран: Чудо-Лодка Ичиго] со своими критами, пенетрацией и стихией (на A6 остаётся Капитаном постоянно).",
  "Капитаном": "Союзник, выбранный главной целью Навыка 3 Ичиго (Лето). В конце своего хода [Капитан] запускает бонусную АоЕ-атаку [Таран: Чудо-Лодка Ичиго] со своими критами, пенетрацией и стихией (на A6 остаётся Капитаном постоянно).",
  "Таран: Чудо-Лодка Ичиго": "Бонусная АоЕ-атака в конце хода [Капитана] (считается навыком Персоны): бьёт всех врагов стихией [Капитана] от суммы макс. HP [Чудо-Лодки Ичиго] и Атаки [Капитана], используя его криты и пенетрацию.",
  "Летнее небо": "Постоянное поле Аяки (Лето), открываемое Навыком 1. В конце хода Аяки (и при разрядке стаков [Желание звёзд] через S3) наносит Ветряной АоЕ-урон, считающийся Резонансом.",
  "Летнее Небо": "Постоянное поле Аяки (Лето), открываемое Навыком 1. В конце хода Аяки (и при разрядке стаков [Желание звёзд] через S3) наносит Ветряной АоЕ-урон, считающийся Резонансом.",
  "Концерт Времени": "Спец-способность в начале хода Аяки (Лето): бесплатно активирует HIGHLIGHT выбранного союзника без траты энергии и перезарядки.",
  "Желание звёзд": "Стаки усиления Аяки (Лето) от её HIGHLIGHT (до 3 стаков). Расходуются Навыком 3 для запуска до 3 дополнительных ударов [Летнего неба] (при 3 стаках урон [Летнего неба] удваивается).",
  "Желания звёзд": "Стаки усиления Аяки (Лето) от её HIGHLIGHT (до 3 стаков). Расходуются Навыком 3 для запуска до 3 дополнительных ударов [Летнего неба] (при 3 стаках урон [Летнего неба] удваивается).",
  "Восхищённая песня": "Бафф Аяки (Лето) от Навыка 2 на 2 хода: восстанавливает 32% бонусной энергии HIGHLIGHT в конце хода (при первом применении срабатывает сразу).",
  "Счёт жара": "Единая танцевальная комбинация Анн P5D (до 10 шагов), объединяющая серию из Навыков 1, 2 и 3 в одно действие Персоны.",
  "Счёта жара": "Единая танцевальная комбинация Анн P5D (до 10 шагов), объединяющая серию из Навыков 1, 2 и 3 в одно действие Персоны.",
  "Воодушевление": "Боевые стаки Анн P5D (до 12 в конце хода): Навык 1 даёт +1, Навык 2 даёт +2, а Навык 3 («Огненный Финал») расходует 4 стака для сокрушительного соло-удара.",
  "Рапсодический бит": "Ресурс персонажей P5D (до 8 зарядов): Анн P5D тратит по 2 заряда во время [Постановки] (до 2 раз), усиливая урон всего [Счёта жара] на +25% за каждое усиление."
});


/* === TRIO 2 TERMS v945 === */
window.ARAN_CUSTOM_TERMS = Object.assign(window.ARAN_CUSTOM_TERMS || {}, {
  "Аккорд": "Музыкальный заряд Хацунэ Мику (Фиолетовый — Небеса, Жёлтый — Весенний шторм, Красный — Игра с огнём). Каждый аккорд даёт +12% Атаки отряду (до +36%), а 3 разных аккорда открывают [Виртуальный Концерт].",
  "Фиолетовый аккорд": "Аккорд песни «Небеса» (Хацунэ Мику): через S1 даёт отряду до +11.0% Пенетрации на 3 хода, через S2 восстанавливает союзникам 30% от их макс. HP.",
  "Жёлтый аккорд": "Аккорд песни «Весенний шторм» (Хацунэ Мику): через S1 даёт отряду до +18.3% Крит. урона на 3 хода, через S2 повышает урон по слабостям отряда на 4.8%–5.9%.",
  "Красный аккорд": "Аккорд песни «Игра с огнём» (Хацунэ Мику): через S1 даёт отряду до +22.0% Крит. урона на 3 хода, через S2 повышает Крит. шанс отряда до +11.0% на 1 ход.",
  "Виртуальный Концерт": "Уникальный режим Хацунэ Мику (S3 при 3 разных аккордах): останавливает врагов, даёт отряду 2 доп. хода без расхода таймеров баффов, продлевает все баффы Мику на 2 хода и восстанавливает 35 SP.",
  "Мяу-драйв": "Усиленная стойка Морганы P5D: открывается при накоплении зарядов ритма, повышает Атаку всего отряда (с сигнатурой +22.6%) и превращает [Печать джентльмена] в усиленную версию.",
  "Печать джентльмена": "Навык 2 и бонус-атака Морганы P5D: наносит АоЕ-урон Ветром и навсегда повышает получаемый врагами урон (до +54.7%–63.6% от Атаки Морганы).",
  "Ветреное": "Общий стихийный дебафф Ветра на 1 ход: снижает Защиту цели на 10% и активирует ветряные бонусы союзников.",
  "Время Февра": "Бесплатная спец-кнопка Рэна P5D без траты хода (КД 1 ход): восстанавливает 1 [Рапсодический бит] и усиливает следующий Навык 1 или Навык 2.",
  "Фантомная форма": "Боевая стойка Рэна P5D и союзника с наивысшей Атакой (на 2 хода): даёт иммунитет к контролю и опрокидыванию, +42%/+30% Атаки и открывает [Фантомный гала-концерт] (S3).",
  "Скоординированный удар": "Массовая атака отряда от Навыка 3 Рэна P5D: считается Всеобщей атакой (All-Out Attack), конвертирует криты в финальный множитель урона и растёт на +25% за каждого недостающего до 5 врага.",
  "Звёздный свет": "Фракция танцевальных персонажей P5D (Рен P5D, Анн P5D, Моргана P5D), использующих общий ресурс [Рапсодический бит]."
});


/* === TRIO 3 TERMS v946 === */
window.ARAN_CUSTOM_TERMS = Object.assign(window.ARAN_CUSTOM_TERMS || {}, {
  "Вечная вуаль": "Командный щит Аран (Люмины) на 2 хода (складывается в несколько уровней): накладывается со старта боя (A0), с Навыка 2 и с HIGHLIGHT; прочность скалируется от бонуса урона Светом.",
  "Вечной вуали": "Командный щит Аран (Люмины) на 2 хода (складывается в несколько уровней): накладывается со старта боя (A0), с Навыка 2 и с HIGHLIGHT; прочность скалируется от бонуса урона Светом.",
  "Решимость": "Ключевой статус Аран (Люмины) на 2 хода (до 2 стаков на A1): повышает Силу атаки на +60%, урон по уязвимости на +25%, а для Навыка 3 («Свет рассвета») даёт +15% Пенетрации и +150% урона навыка.",
  "Фортуна": "Боевой режим Котонэ Шиоми от техники [Ва-банк]: даёт 2 доп. действия подряд, продлевает [Могучие Узы] на 2 хода, в конце автоматически запускает ульту союзника со [Связью Арканы] и усыпляет Котонэ на 2 хода.",
  "Могучие Узы": "Стаки усиления союзника со [Связью Арканы] от Навыка 1 Котонэ Шиоми (до 3 стаков): 1 стак = +39% Атаки, 2 стака = +14.6% Пенетрации, 3 стака = +4.9% финального урона.",
  "Связь Арканы": "Метка Котонэ Шиоми на главном ДД отряда: позволяет копить на нём [Могучие Узы], переносить на него баффы Навыком 3 и автоматически запускать его ульту в конце [Фортуны].",
  "Режим Оргии": "Усиленная боевая стойка Айгис (от Теургии или Навыка 3): превращает Навык 3 в [Подавляющий шквал] и на A1 запускает авто-атаки после хода каждого союзника.",
  "Мощный заряд": "Боевые заряды Айгис от Навыков 1 и 2 (до 3 стаков): каждый расходуемый заряд повышает урон [Подавляющего шквала] на +10%.",
  "Взрывные патроны": "Особые заряды Айгис от Навыка 3 («Усиление оружия»): каждый расходуемый патрон повышает Крит. урон [Подавляющего шквала] на +29.3%–34.1%.",
  "Подавляющий шквал": "Усиленный Навык 3 Айгис в [Режиме Оргии]: тратит всю энергию Теургии, [Мощные заряды] и [Взрывные патроны] для сокрушительного АоЕ-залпа.",
  "Сияние сумерек": "Уникальный HIGHLIGHT Мотохи (Афины) без перезарядки и расхода шкалы HL: тратит 3 стака [Света]/[Тени] и бьёт [Копьём света] и [Копьём тени] (игнорирует сопротивления).",
  "Поток Света": "Объединённый ресурс Мотохи (Афины) на A1+: при трате 3 стаков на [Сияние сумерек] одновременно активирует бонусы и [Света] (+Атака), и [Тени] (+щит отряду).",
  "Решительная дева": "Боевая стойка Мотохи (Афины) на 2 хода (со старта боя и от Навыка 3): даёт +15% Пенетрации (Пассивка 1) и повышает множитель [Сияния сумерек] на +55.8%.",
  "Вспышка": "Дебафф Мотохи (Афины) от Навыка 1 на 2 хода: увеличивает получаемый врагом урон на 39.0%–45.4% и повышает Атаку Мотохи на +42% при ударе по цели.",
  "Клеймо": "Метка Аран 4★ от Навыка 3 (до 2 целей): переносит часть урона между отмеченными врагами (на A6 также передаёт сбивание стойкости и статусы) и баффает Атаку отряда на +18% за цель.",
  "Дурная карма": "Дебафф Аран 4★ на врагах с [Клеймом] (до 4 стаков на A0, до 6 на A2): снижает Защиту цели за каждый стак от Точности Аран."
});


/* === TRIO 4 TERMS v947 === */
window.ARAN_CUSTOM_TERMS = Object.assign(window.ARAN_CUSTOM_TERMS || {}, {
  "Снижение сопротивления": "Уникальный дебафф Коромару (Огонь / Молния / Лёд): позволяет навыкам Коромару игнорировать сопротивления врага, сбивать по 2–4 очка стойкости (Down Points) и удваивать урон соответствующего навыка.",
  "Волчья охота": "Бонусная авто-атака Коромару: при срабатывании с сигнатурным оружием и A1 навсегда повышает Атаку и Крит. урон всего отряда (до 2 стаков).",
  "Звёздные очки": "Специальный ресурс Наруми Насимото (до 10 на A0, до 16 на A2): расходуются в дополнительном действии для многократного усиления Навыка 3 («LIVE of LOVE ♪»).",
  "Звёздных очков": "Специальный ресурс Наруми Насимото (до 10 на A0, до 16 на A2): расходуются в дополнительном действии для многократного усиления Навыка 3 («LIVE of LOVE ♪»).",
  "Идол-бизнес": "Боевая стойка Наруми Насимото от Навыка 1 на 2 хода: повышает Крит. шанс на 14.6%–17.0%, урон на 29.3%–34.1% и позволяет Навыку 2 удваивать накопленные [Звёздные очки].",
  "Наруру ♪ Наруру ♫": "Спец-навык, который Наруми даёт Вандеру (откат 1 ход): запускает для Наруми дополнительное действие [Выступление под светом прожектора] и восстанавливает 15 SP.",
  "Выступление под светом прожектора": "Дополнительное действие Наруми Насимото: в нём её Навык 3 («LIVE of LOVE ♪») разряжает все накопленные [Звёздные очки] и получает +50% урона на 10 стаках.",
  "Бодрость": "Командные стаки Джунпея Иори (до 15 на A0, до 30 на A1), накапливаемые после действий союзников: при 10/15 стаках дают отряду до +40% Атаки и +50% Огненного урона.",
  "На изготовку": "Контратака Джунпея при получении удара: наносит гарантированный крит. урон от макс. ОЗ, накладывает [Чистое попадание] на всех врагов, даёт отряду щит и +6 стаков [Бодрости].",
  "Чистое попадание": "Метка Джунпея на врагах: при атаке по ней Навыком 1 или 2 тратятся все метки на поле, делая Навык 1 массовым (АоЕ) со срезом защиты, а Навык 2 — гарантированным критом.",
  "Центр внимания": "Защитная стойка Джунпея от Навыка 3 на 2 хода: провоцирует врагов, даёт иммунитет к контролю, перенаправляет 40% урона союзников в Джунпея и баффает Крит. урон отряда."
});


/* === TRIO 5 TERMS v948 === */
window.ARAN_CUSTOM_TERMS = Object.assign(window.ARAN_CUSTOM_TERMS || {}, {
  "Две маски как одна": "Главный совместный приём Жюстины и Каролины (S3): наносит мульти-стихийный урон от [Уровня желания] и активирует мощные бонусы выбранной пары масок.",
  "Уровень желания": "Ключевой параметр Жюстины и Каролины (набирается от статов и масок): напрямую усиливает урон и баффы всех их навыков (включая +Атаку, -урон по отряду и +Пенетрацию).",
  "Уровня желания": "Ключевой параметр Жюстины и Каролины (набирается от статов и масок): напрямую усиливает урон и баффы всех их навыков (включая +Атаку, -урон по отряду и +Пенетрацию).",
  "Истинное желание": "Ресурс Жюстины и Каролины на A6 (в начале боя и каждые 8 действий): активирует эффекты сразу всех 4 масок при применении [Две маски как одна] и наносит 8-стихийный залп.",
  "Знак заместителя": "Защитная метка Стрелка Шуна от Навыка 3 (на 1 союзнике): даёт иммунитет к опрокидыванию, перехватывает смертельный удар или перерасход HP (до 80% ОЗ Шуна) и на A1 даёт отряду +45% крит. урона.",
  "Подавитель": "Усиленная огневая стойка Стрелка Шуна на A6 (при 2+ запасных патронах): позволяет преобразовывать патроны в [Картечь] (до 3 стаков), а 3-й выстрел наносит 3333% фиксированного урона от макс. ОЗ.",
  "Картечь": "Усиленные боеприпасы Стрелка Шуна на A6: при дальней атаке повышают входящий по врагам урон на +25%, крит. урон на +20% и урон по сбитым с ног на +10% (до 3 стаков).",
  "Стеллато": "Боевые стаки Шоки (Ночь) от Навыка 2 («Нерушимая клятва», до 8 на A0 / 11 на A2): каждый стак повышает урон на +9.8%–11.4% и усиливает финальный залп [Scolpire] на +12% за стак.",
  "Ночная благодать": "Особые стаки благословения Шоки (Ночь) (до 10 стаков): в конце хода дают щит от макс. ОЗ, повышают Атаку на +6% за стак (Пассивка 1) и на 5+ стаках добавляют бонус-удар к [Scolpire].",
  "Ночной лорд": "Особое состояние Шоки (Ночь) на A6 при уходе в отрицательное HP (до -100% макс. ОЗ): даёт +35% общего урона, +35% крит. урона и усиливает бонус [Стеллато] в [Scolpire] до 125%."
});


/* === TRIO 7 TERMS v950 === */
window.ARAN_CUSTOM_TERMS = Object.assign(window.ARAN_CUSTOM_TERMS || {}, {
  "Сёрф": "Боевая стойка Летней Мию от Навыка 3: даёт иммунитет к опрокидыванию и ментальному контролю, продлевает баффы и дебаффы на 1 ход и в конце хода каждого союзника запускает [Поймать волну].",
  "Оффшор": "Стаки разгона Летней Мию от авто-атак [Поймать волну] (до 4 на A0, до 6 на A1): каждый стак усиливает урон Навыка 2 («Воздушный прилив») на +10%.",
  "Поймать волну": "Авто-атака Летней Мию в стойке [Сёрф] (считается Резонансом): срабатывает в конце хода союзника при наличии SP, бьёт всех врагов Льдом и даёт 1 стак [Оффшор].",
  "Летний рецепт": "Стаки рецептов Летней Минами от Навыка 3 (до 1 на A0, до 2 на A1): позволяют в начале хода открыть [Цветочную аптечку] и применить лечебное зелье без траты хода.",
  "Цветочная аптечка": "Бесплатное действие Летней Минами (за 1 [Летний рецепт]): позволяет применить лекарство на союзника без траты хода, продлевает [Сильные лекарства] на 1 ход и на A6 даёт +15% финального урона.",
  "Дурманящие цветы": "Дебафф Летней Минами от Навыка 1 на 3 хода: повышает урон входящих по врагам атак от макс. ОЗ Минами (на A2 дополнительно режет Защиту на 30% и повышает входящий КУ на 30%).",
  "Сильное лекарство": "Усиленные зелья Летней Минами: каждое активное зелье этого типа дополнительно повышает Силу атаки всех союзников на +15% (Пассивка 2).",
  "Упорство": "Боевые стаки Акихико Санады (до 12 на A0, до 18 на A6): расходуются Навыком 3 («Молниеносный кулак», +48.8%–56.8% множителя за каждый стак) или по 6 стаков на авто-атаку [Мгновенный удар].",
  "Мгновенный удар": "Авто-атака Резонанс в начале хода Акихико (за 6 стаков [Упорства]): бьёт всех врагов, повышает урон по сбитым с ног врагам на 8% и даёт 1 стак [Отваги].",
  "Отвага": "Стаки пробивания Акихико Санады от [Мгновенного удара] (до 3 стаков): каждый стак повышает Пенетрацию на +4% (до +12%), а на A1 также даёт +20% Крит. шанса."
});


/* === TRIO 8 TERMS v951 === */
window.ARAN_CUSTOM_TERMS = Object.assign(window.ARAN_CUSTOM_TERMS || {}, {
  "Шёпот ветра": "Заряды Юкари Такебы (до 2 стаков), получаемые при ударах союзников по врагам с [Эрозией]. Расходуются Навыком 3 («Стрела жизни»): каждый стак заливает цели +17.5 шкалы Теургии и усиливает её Атаку и урон HIGHLIGHT.",
  "Шёпота ветра": "Заряды Юкари Такебы (до 2 стаков), получаемые при ударах союзников по врагам с [Эрозией]. Расходуются Навыком 3 («Стрела жизни»): каждый стак заливает цели +17.5 шкалы Теургии и усиливает её Атаку и урон HIGHLIGHT.",
  "Эрозия": "Уникальный дебафф Юкари Такебы от Навыка 1 на 2 хода (перепрыгивает на другого врага при гибели цели): повышает Атаку навыков союзников по цели и запускает командное подлечивание от Атаки Юкари.",
  "Эрозию": "Уникальный дебафф Юкари Такебы от Навыка 1 на 2 хода (перепрыгивает на другого врага при гибели цели): повышает Атаку навыков союзников по цели и запускает командное подлечивание от Атаки Юкари.",
  "Фаза Луны": "Боевые стаки Макото Юки (до 4 стаков на 2 хода): дают до +12% Пенетрации, а при 4 стаках усиливают Навык 3 («Алый Аид») дополнительным пробиванием защиты, уроном и автоматическим баффом на A2.",
  "Фазы Луны": "Боевые стаки Макото Юки (до 4 стаков на 2 хода): дают до +12% Пенетрации, а при 4 стаках усиливают Навык 3 («Алый Аид») дополнительным пробиванием защиты, уроном и автоматическим баффом на A2.",
  "Полнолуние": "Особые заряды Макото Юки (накапливаются от Теургий): при применении Навыка 3 («Алый Аид») расходуются вслед за [Фазой Луны], нанося дополнительные удары Огнём по 150.7%–175.5% от Атаки.",
  "Полнолуния": "Особые заряды Макото Юки (накапливаются от Теургий): при применении Навыка 3 («Алый Аид») расходуются вслед за [Фазой Луны], нанося дополнительные удары Огнём по 150.7%–175.5% от Атаки.",
  "Da Capo": "Уникальная спец-способность Манаки Нагао: в конце следующего хода выбранный союзник получает дополнительный ход-перемотку, возвращающий его HP, SP, стаки ресурсов, баффы и перезарядку навыков к началу предыдущего действия.",
  "Музыкальная нота": "Ресурс Манаки Нагао (до 12 стаков): каждый стак даёт отряду +1% Пенетрации (Пассивка 2), сокращает перезарядку лечения (Навык 2) и расходуется Навыком 3 для баффа Пенетрации и Атаки отряда.",
  "Музыкальной ноты": "Ресурс Манаки Нагао (до 12 стаков): каждый стак даёт отряду +1% Пенетрации (Пассивка 2), сокращает перезарядку лечения (Навык 2) и расходуется Навыком 3 для баффа Пенетрации и Атаки отряда."
});


/* === TRIO 9 TERMS v952 === */
window.ARAN_CUSTOM_TERMS = Object.assign(window.ARAN_CUSTOM_TERMS || {}, {
  "Импровизация": "Театральные стойки Шоки 4★ (переключаются в начале хода): [Пылающая страсть] (DoT и Точность), [Ледяная интенсивность] (Техника и Атака), [Электризующее исполнение] (Крит. урон) и [Бурная драма] (Пенетрация).",
  "Пылающая страсть": "Огненная стойка Шоки 4★: даёт атакам шанс наложить [Горение], а в Навыке 3 повышает периодический урон (DoT) цели на +14%–16% и её Точность на +30%.",
  "Ледяная интенсивность": "Ледяная стойка Шоки 4★: даёт атакам шанс наложить [Заморозку], а в Навыке 3 повышает Точность техник и Атаку при активации техники на +20%.",
  "Электризующее исполнение": "Грозовая стойка Шоки 4★: даёт атакам шанс наложить [Шок], а в Навыке 3 повышает Крит. урон выбранного союзника на +24.4%–27.9% на 2 хода.",
  "Бурная драма": "Ветряная стойка Шоки 4★: даёт атакам шанс наложить [Ветреное], а в Навыке 3 повышает Пенетрацию выбранного союзника на +12.0%–13.7% на 2 хода.",
  "Разгон": "Боевой ресурс Маюми Хашимото (90 на старте боя, копится от действий союзников и Скорости): при 120+ стаках тратится в начале хода на Дополнительное действие с усиленными навыками.",
  "Разгона": "Боевой ресурс Маюми Хашимото (90 на старте боя, копится от действий союзников и Скорости): при 120+ стаках тратится в начале хода на Дополнительное действие с усиленными навыками.",
  "Форсаж": "Уровни разгона Маюми Хашимото за бой (на 100 / 220 / 350 накопленных стаках [Разгона]): повышают Пробивание защиты всего отряда на +5% / +10% / +15%.",
  "Кукловод": "Метка Горо Акечи на главном дамагере отряда (на A6 — на всех союзниках): повышает Атаку Акечи на 25% от Атаки цели и записывает наносимый ею урон для зарядки [Стрелы истины].",
  "Стрела истины": "Накопительный Всемогущий залп Горо Акечи в Навыке 3: наносит всем врагам фиксированный Всемогущий урон в размере 19.5%–22.7% от записанного урона союзника с меткой [Кукловод].",
  "Стрела лжесвидетельства": "Серийный Всемогущий залп Горо Акечи в Навыке 3 (4 удара, +1 удар под [Стратегией]): бьёт случайных врагов Всемогущим уроном."
});


/* === TRIO 10 TERMS v953 === */
window.ARAN_CUSTOM_TERMS = Object.assign(window.ARAN_CUSTOM_TERMS || {}, {
  "Угасание": "Боевые заряды Мио Нацукавы (до 4 стаков): расходуются Навыком 3 («Указание угасания») для наложения до 4 стаков [Осуждения] на всех врагов (+24%–36% входящего урона).",
  "Угасания": "Боевые заряды Мио Нацукавы (до 4 стаков): расходуются Навыком 3 («Указание угасания») для наложения до 4 стаков [Осуждения] на всех врагов (+24%–36% входящего урона).",
  "Осуждение": "Дебафф Мио Нацукавы на всех врагах (до 4 стаков на A0, до 6 на A6): увеличивает получаемый противниками урон на +6% за каждый стак.",
  "Обваривание": "Особый статус Мио Нацукавы от Навыка 1 на 3 хода (считается [Горением]): заменяет обычный ожог на всех врагах и повышает Точность техник атакующих союзников до +1 381 ед.",
  "Пляска огненного меча": "Боевая стойка Яолин (Танец льва) от Навыка 3: повышает наносимый урон и превращает её базовую атаку мечом в массовый [Удар Яньхуа] (на A6 стойка становится постоянной).",
  "Пляски огненного меча": "Боевая стойка Яолин (Танец льва) от Навыка 3: повышает наносимый урон и превращает её базовую атаку мечом в массовый [Удар Яньхуа] (на A6 стойка становится постоянной).",
  "Удар Яньхуа": "Усиленная массовая атака Яолин (Танец льва) в стойке [Пляска огненного меча]: наносит АоЕ-урон Огнём, активирует стихийные Техники и усиливается от Навыка 1 и 100-го уровня.",
  "Удара Яньхуа": "Усиленная массовая атака Яолин (Танец льва) в стойке [Пляска огненного меча]: наносит АоЕ-урон Огнём, активирует стихийные Техники и усиливается от Навыка 1 и 100-го уровня.",
  "Огненные каникулы": "Периодический огненный дебафф Яолин (Танец льва) от Навыка 2 на 2 хода (до 4 стаков): каждый ход наносит врагам урон Огнём в размере 63.4%–73.8% от Атаки Яолин за стак.",
  "Опадающие лепестки": "Метка Рико (Буря) от Навыка 1 на 2 хода: когда союзник бьёт отмеченного врага Ветром (на A1 — любой стихией), его Атака повышается от крит. множителя Рико.",
  "Опадающих лепестков": "Метка Рико (Буря) от Навыка 1 на 2 хода: когда союзник бьёт отмеченного врага Ветром (на A1 — любой стихией), его Атака повышается от крит. множителя Рико.",
  "Цветение": "Стаки разгона на союзнике с [Откровением] от Навыка 3 Рико (Буря) (до 10 стаков): каждый стак даёт +30 Атаки, а на 5 и 10 стаках дополнительно заливает Атаку и Крит. урон от избытка крит. шанса Рико."
});


/* === TRIO 11 TERMS v954 === */
window.ARAN_CUSTOM_TERMS = Object.assign(window.ARAN_CUSTOM_TERMS || {}, {
  "Шаг": "Боевые стаки Касуми Ёшизавы (до 3 стаков, на A4 до 4): при 2+ стаках открывают режим [Маскарад] с бесплатным HIGHLIGHT, а также повышают урон Светом на +15% за стак (Пассивка 1).",
  "Шага": "Боевые стаки Касуми Ёшизавы (до 3 стаков, на A4 до 4): при 2+ стаках открывают режим [Маскарад] с бесплатным HIGHLIGHT, а также повышают урон Светом на +15% за стак (Пассивка 1).",
  "Партнёр по танцам": "Метка Касуми Ёшизавы от Навыка 2 («Приглашение») на 1 союзнике: повышает Атаку обоих на +32.4%–37.7% и запускает бонус-атаку [Сияние Золушки] при каждом навыке партнёра.",
  "Партнёра по танцам": "Метка Касуми Ёшизавы от Навыка 2 («Приглашение») на 1 союзнике: повышает Атаку обоих на +32.4%–37.7% и запускает бонус-атаку [Сияние Золушки] при каждом навыке партнёра.",
  "Маскарад": "Особая стойка Касуми Ёшизавы (при 2+ стаках [Шага]): позволяет применить HIGHLIGHT бесплатно без траты шкалы энергии (на A6 — дважды) и усиливает Навык 3 («Полуночная магия»).",
  "Радушный приём": "Массовая стойка Руны Догензаки от Навыка 1 на 2 хода: переводит [Гав-Гав-Пламя] в АоЕ-режим с повышением входящего по всем врагам урона от 4 стихий.",
  "Яростное преследование": "Соло-стойка Руны Догензаки от Навыка 2 на 2 хода: переводит [Гав-Гав-Пламя] в точечный режим с повышением входящего по цели урона от Резонанса до +45.4%.",
  "Гав-Гав-Пламя": "Бонусный навык Резонанса Руны Догензаки (S3): разряжает [Радушный приём] (АоЕ) или [Яростное преследование] (Соло), срезая защиту и повышая входящий урон от Точности Руны.",
  "Край весны": "Ветряная стойка Котонэ (Метель) от Навыка 3: копит стаки от атак Ветром и в конце действия обрушивает на цель мощный ветряной Резонанс.",
  "Край зимы": "Ледяная стойка Котонэ (Метель) от Навыка 3: прикрывает отряд щитами [Ледяное сердце] при получении ударов, копит стаки от атак Льдом и в конце бьёт ледяным Резонансом.",
  "Наследие весны": "Постоянные стаки разгона Котонэ (Метель) в режиме Весны (до 7 стаков, +5% Атаки навсегда за стак): на A1/A6 усиливают урон и Пенетрацию финального Резонанса.",
  "Наследие зимы": "Постоянные стаки разгона Котонэ (Метель) в режиме Зимы (до 7 стаков, +5% Атаки навсегда за стак): на A1/A6 усиливают урон и Пенетрацию финального Резонанса."
});


/* === TRIO 12 TERMS v955 === */
window.ARAN_CUSTOM_TERMS = Object.assign(window.ARAN_CUSTOM_TERMS || {}, {
  "Вдумчивый выстрел": "Особые типы патронов Хару Окумуры (до 3 типов: [Фокусированный заряд], [Болевой заряд], [Переполненный заряд]): повышают урон дальней атаки до +50%, Атаку на +25% и добавляют бонусные эффекты залпа.",
  "Вдумчивого выстрела": "Особые типы патронов Хару Окумуры (до 3 типов: [Фокусированный заряд], [Болевой заряд], [Переполненный заряд]): повышают урон дальней атаки до +50%, Атаку на +25% и добавляют бонусные эффекты залпа.",
  "Целевая аудитория": "Стаки разгона Хару Окумуры (собираются Навыком 1 с врагов, до 3 стаков): открывают бонусы пробивания и критов на Навыках 2 и 3, снижают входящий урон на -25% (A2) и повышают урон Теургии на +60%.",
  "Целевой аудитории": "Стаки разгона Хару Окумуры (собираются Навыком 1 с врагов, до 3 стаков): открывают бонусы пробивания и критов на Навыках 2 и 3, снижают входящий урон на -25% (A2) и повышают урон Теургии на +60%.",
  "Защита рыцаря": "Базовый щит Масаки Ашии (накладывается в начале боя, от Навыка 3 и при 4 стаках [Патриотизма]): при получении урона союзником под этим щитом Масаки копит стаки [Патриотизма].",
  "Патриотизм": "Заряды Масаки Ашии от ударов по щитам союзников (до 4 стаков; на A1 требуется 3): в начале хода расходуются для активации [Сада обещаний] и обновления командного щита [Защита рыцаря].",
  "Патриотизма": "Заряды Масаки Ашии от ударов по щитам союзников (до 4 стаков; на A1 требуется 3): в начале хода расходуются для активации [Сада обещаний] и обновления командного щита [Защита рыцаря].",
  "Сад обещаний": "Усиленная стойка Масаки Ашии (при разрядке 4 стаков [Патриотизма]): усиливает срез урона по врагу от Навыка 1 и прочность щита Навыка 2 на +25%.",
  "Сада обещаний": "Усиленная стойка Масаки Ашии (при разрядке 4 стаков [Патриотизма]): усиливает срез урона по врагу от Навыка 1 и прочность щита Навыка 2 на +25%.",
  "Доктор": "Стартовая стойка Киры Китазато: навыки наносят серийные удары и с высокой вероятностью накладывают на врагов стаки [Кровотечения] (до 10 на A0, до 13 на A6).",
  "Жнец": "Боевая стойка Киры Китазато (открывается Навыком 3 при 7+ стаках [Кровотечения]): повышает Пенетрацию на +21% и за каждые 3 стака [Кровотечения] вызывает [Разрыв].",
  "Кровотечение": "Периодический дебафф Киры Китазато на 4 хода (до 10–13 стаков): каждый ход наносит Всемогущий урон (1% от макс. ОЗ цели) + Физический урон от Атаки Киры и служит топливом для [Разрыва].",
  "Разрыв": "Мгновенный взрывной урон Киры Китазато в стойке [Жнец] (срабатывает за каждые 3 стака [Кровотечения] на цели): наносит чистый Физический урон (на A6 бьёт по всем врагам как [Убийственный пыл])."
});


/* === TRIO 13 TERMS v956 === */
window.ARAN_CUSTOM_TERMS = Object.assign(window.ARAN_CUSTOM_TERMS || {}, {
  "Спрайксы": "Метки Летней Томоко на врагах от Навыка 1 (до 5 стаков): каждые 3 стака после действия союзника запускают массовый Резонанс [Летние воспоминания] с уроном Психо и лечением всего отряда.",
  "Спрайксов": "Метки Летней Томоко на врагах от Навыка 1 (до 5 стаков): каждые 3 стака после действия союзника запускают массовый Резонанс [Летние воспоминания] с уроном Психо и лечением всего отряда.",
  "Искры": "Ослабляющие стаки Летней Томоко на врагах от Навыков 2 и 3 (до 5 стаков): накапливаются при ударах союзников по цели (на A2 навсегда повышают Атаку всей команды до +30%).",
  "Искр": "Ослабляющие стаки Летней Томоко на врагах от Навыков 2 и 3 (до 5 стаков): накапливаются при ударах союзников по цели (на A2 навсегда повышают Атаку всей команды до +30%).",
  "Летние воспоминания": "Массовый Резонанс Летней Томоко (срабатывает за каждые 3 стака [Спрайксов]): наносит Психо-урон всем врагам, снижает их урон на -30% и восстанавливает HP всему отряду.",
  "Летний пик": "Боевая стойка Летней Мотохи от Навыка 3 (на 2 хода): повышает Крит. шанс и общий урон, а также открывает бонус-урон Светом на Навыках 1 и 2 за расход собственного HP.",
  "Тропическое сердце": "Заряд Летней Мотохи (накапливается после 5 получений исцеления): позволяет применить Навык 3 («Сёрфинг и сияние») повторно без перезарядки (на A6 заряд не тратится).",
  "Созвучие": "Метка Аяки Сакаи на 1 союзнике (от Навыка 2 или со старта боя на A1): повышает его Атаку от Атаки Аяки и вызывает бонусный удар Молнией при применении Навыка 1 («Искажение»).",
  "Запоминающийся крюк": "Главный навык поддержки Аяки Сакаи (S3): мгновенно активирует HIGHLIGHT выбранного союзника без расхода его перезарядки и усиливает его урон до +90.9%."
});


/* === TRIO 14 TERMS v957 === */
window.ARAN_CUSTOM_TERMS = Object.assign(window.ARAN_CUSTOM_TERMS || {}, {
  "Интеллект": "Боевые заряды Рико 4★ (до 8 стаков, с сигнатурой до 11): накапливаются при ударах союзников по врагам с [Откровением] и расходуются Навыком 3 («Порывистые лепестки») при 5+ стаках для баффа урона и лечения.",
  "Интеллекта": "Боевые заряды Рико 4★ (до 8 стаков, с сигнатурой до 11): накапливаются при ударах союзников по врагам с [Откровением] и расходуются Навыком 3 («Порывистые лепестки») при 5+ стаках для баффа урона и лечения.",
  "Откровение": "Метка Рико 4★ на враге с наибольшими очками стойкости: повышает следующий входящий урон по цели, помогает сбивать очки стойкости и приносит Рико стаки [Интеллекта].",
  "Свежий ветер": "Командный бафф Рико 4★ от Навыка 3 на 1 ход: повышает урон союзников по врагам в зависимости от Скорости Рико и числа потраченных стаков [Интеллекта].",
  "Миксеры": "Стихийные ингредиенты Юуми Сиины (накапливаются от атак союзников): каждые 3 миксера смешиваются в [Коктейль] — если все 3 одной стихии, получается [Авторский коктейль] с максимальным бонусом (120%).",
  "Авторский коктейль": "Высший тип коктейля Юуми Сиины (из 3 [Миксеров] одной стихии): усиливает баффы её навыков и сигнатуры на 120% (на A6 — на 135%) и открывает бонусы 100-го уровня.",
  "Коктейль": "Напиток Юуми Сиины (до 3 на A0, до 4 на A6): бывает [Авторский] (120%), [Стандартный] (100%) и [Базовый] (50%); расходуется при навыках Юуми, усиливая баффы отряда и восстанавливая 8 SP всем союзникам.",
  "Упорство": "Боевые стаки Макото Ниидзимы (до 5 стаков): накапливаются от атак и стихийных дебаффов на врагах; при 5 стаках в начале хода переводят Макото в режим [Crash Out].",
  "Crash Out": "Боевая стойка Макото Ниидзимы на 2 хода (при 5 стаках [Упорства]): повышает Атаку на +40% (на A1 на +90% и +35% урона), Защиту на +20% и превращает Навык 3 в [Термоядерную ярость].",
  "Термоядерная ярость": "Усиленный Навык 3 Макото Ниидзимы в режиме [Crash Out]: наносит огромный Ядерный урон в 1 цель и вызывает до 3 бонусных стихийных Техник за каждый уникальный статус на цели."
});


/* === TRIO 15 TERMS v958 === */
window.ARAN_CUSTOM_TERMS = Object.assign(window.ARAN_CUSTOM_TERMS || {}, {
  "Радиация": "Уникальный стихийный статус Чизуко Нагао на 2 хода: увеличивает получаемый врагом общий урон на +15% и входящий Ядерный урон ещё на +15% (Пассивка 1).",
  "Радиацию": "Уникальный стихийный статус Чизуко Нагао на 2 хода: увеличивает получаемый врагом общий урон на +15% и входящий Ядерный урон ещё на +15% (Пассивка 1).",
  "Вдохновение": "Базовая контратака Резонанс Юске Китагавы (срабатывает с 65% шансом при получении удара): бьёт врага Льдом в размере 88% от Защиты Юске.",
  "Воображение": "Усиленная контратака Юске Китагавы (после применения навыка или HIGHLIGHT): повышает урон и шанс срабатывания ответного ледяного удара от Защиты.",
  "Видение": "Высшая форма контратаки Юске Китагавы от Навыка 3 («Острый глаз»): повышает шанс контратаки до 100%, крит. урон до +90.9% от Защиты, делает контратаку массовой (по всем врагам) и даёт щит + провокацию.",
  "Дух клинка": "Стаки разгона контратак на 5★ оружии Юске («Убийца теней», до 6 стаков при получении щита): дают +2% урона контратак за стак и ещё +30% на 6 стаках.",
  "Player 2": "Метка Юи Мацукаты от Навыка 3 на 1 союзнике (на 2 хода): повышает Крит. шанс и Атаку обоих на +12%, а при атаках напарника Юи проводит бонус-атаку Молнией (до 2 раз).",
  "Весёлое сотрудничество": "Пассивная бонус-атака Резонанс Юи Мацукаты (A0): при ударе любого союзника навыком Юи с 35% шансом проводит доп. удар Молнией (80% от Атаки) и усиливает следующий урон Молнией по цели на +15%."
});


/* === TRIO 16 TERMS v959 === */
window.ARAN_CUSTOM_TERMS = Object.assign(window.ARAN_CUSTOM_TERMS || {}, {
  "Диагноз": "Боевые заряды Минами Мияшиты (до 2 стаков; 1 на старте боя, даётся Навыками 1 и 2 и при ОЗ союзников <70%): расходуются Навыком 3 для многократного лечения и повышения макс. ОЗ союзников.",
  "Диагноза": "Боевые заряды Минами Мияшиты (до 2 стаков; 1 на старте боя, даётся Навыками 1 и 2 и при ОЗ союзников <70%): расходуются Навыком 3 для многократного лечения и повышения макс. ОЗ союзников.",
  "Воля бунтаря": "Стаки Рэна Амамии (Джокера) от навыков и врагов с ОЗ <60%: при накоплении 3 стаков Рэн получает бесплатное Дополнительное действие для усиленного залпа [Цепями Арсена].",
  "Воли бунтаря": "Стаки Рэна Амамии (Джокера) от навыков и врагов с ОЗ <60%: при накоплении 3 стаков Рэн получает бесплатное Дополнительное действие для усиленного залпа [Цепями Арсена].",
  "Рикошет": "Боевой бафф Рюджи Сакамото на 1 ход (активируется в свой ход при ОЗ <75%): повышает урон следующего навыка на +30%, Крит. шанс на +30% и делает [Взрыв Божьей длани] гарантированным критом.",
  "Смена передач": "Стойка подготовки Рюджи Сакамото при применении Навыка 3 («Взрыв Божьей длани»): снижает входящий урон (на A1 на -20%) и на следующем действии обрушивает сокрушительный удар по цели."
});


/* === TRIO 17 TERMS v960 === */
window.ARAN_CUSTOM_TERMS = Object.assign(window.ARAN_CUSTOM_TERMS || {}, {
  "Рыцарство": "Боевые заряды Морганы 5★ (до 3 стаков): когда союзник с ОЗ <70% применяет навык, Моргана тратит 1 стак и запускает авто-лечение всего отряда (Резонанс) от своей Силы атаки.",
  "Рыцарства": "Боевые заряды Морганы 5★ (до 3 стаков): когда союзник с ОЗ <70% применяет навык, Моргана тратит 1 стак и запускает авто-лечение всего отряда (Резонанс) от своей Силы атаки.",
  "Страсть": "Боевые стаки Анн Такамаки 5★ (накапливаются при попаданиях Огненными навыками): при 4 стаках расходуются для входа в усиленное состояние [La Vie en Rose].",
  "Страсти": "Боевые стаки Анн Такамаки 5★ (накапливаются при попаданиях Огненными навыками): при 4 стаках расходуются для входа в усиленное состояние [La Vie en Rose].",
  "La Vie en Rose": "Усиленная стойка Анн Такамаки 5★ на 1 ход (при 4 стаках [Страсти]): повышает Силу атаки на +30%–50%, усиливает все навыки и при завершении подлечивает самого раненого союзника.",
  "Память": "Ресурс Яолин Ли 5★ (накапливается от её Скорости и атак Навыком 1): при 40 стаках превращается в 1 порцию [Супа Мэн По].",
  "Памяти": "Ресурс Яолин Ли 5★ (накапливается от её Скорости и атак Навыком 1): при 40 стаках превращается в 1 порцию [Супа Мэн По].",
  "Суп Мэн По": "Особый заряд Яолин Ли 5★ (из 40 стаков [Памяти]): усиливает Навык 2 наложением [Забвения] и удваивает срез защиты/усиление урона [Красной паутинной лилии] в Навыке 3.",
  "Супа Мэн По": "Особый заряд Яолин Ли 5★ (из 40 стаков [Памяти]): усиливает Навык 2 наложением [Забвения] и удваивает срез защиты/усиление урона [Красной паутинной лилии] в Навыке 3.",
  "Красная паутинная лилия": "Дебафф Яолин Ли 5★ от Навыка 3 на 2 хода: повышает получаемый врагами урон до +57.2% от Скорости Яолин (под [Супом Мэн По] эффект удваивается)."
});


/* === TRIO 18 TERMS v961 === */
window.ARAN_CUSTOM_TERMS = Object.assign(window.ARAN_CUSTOM_TERMS || {}, {
  "Звёздный огонь": "Эволюционирующий бафф Луфеля на союзниках (фазы I → II → III): поочерёдно усиливает Силу атаки союзников до +8% от Атаки Луфеля, а на III фазе (A6) даёт +20% Огненного урона и +10% получаемого лечения.",
  "Звёздный огонь I": "Первая фаза баффа Луфеля на 1 ход (при применении лечащего навыка): повышает Силу атаки союзника на +4% от Атаки Луфеля (до 160 ед.), после чего переходит в [Звёздный огонь II].",
  "Звёздный огонь II": "Вторая фаза баффа Луфеля на 1 ход: повышает Силу атаки союзника на +8% от Атаки Луфеля (до 320 ед.), а на A6 затем переходит в [Звёздный огонь III].",
  "Звёздный огонь III": "Высшая фаза баффа Луфеля на A6 (на 1 ход): даёт +8% от Атаки Луфеля, +20% Огненного урона и +10% входящего исцеления.",
  "Облачко грома": "Стаки разгона на 5★ оружии Мотохи 4★ («Квазар», до 3 стаков): каждый стак повышает её Силу атаки на +11%, а на 3 стаках даёт +10% Электрического урона всему отряду.",
  "Сила дружбы": "Ключевые стаки Лео Камиямы на союзниках (до 2 стаков; даются Навыком 2 и при ОЗ <=75%): повышают Силу атаки от Навыка 3 и на 2 стаках дают +45% Крит. урона (Пассивка 2)."
});


/* === TRIO 19 TERMS v962 === */
window.ARAN_CUSTOM_TERMS = Object.assign(window.ARAN_CUSTOM_TERMS || {}, {
  "Ледяной кристалл": "Боевые заряды Котонэ 4★ (до 12 на A0, до 15 на A6): накапливаются от действий союзников и Навыка 2; при 10 стаках разряжаются в авто-атаку [Танцор с клинками].",
  "Ледяного кристалла": "Боевые заряды Котонэ 4★ (до 12 на A0, до 15 на A6): накапливаются от действий союзников и Навыка 2; при 10 стаках разряжаются в авто-атаку [Танцор с клинками].",
  "Танцор с клинками": "Гарантированно критическая бонус-атака Резонанс Котонэ 4★ (за 10 стаков [Ледяного кристалла]): наносит урон Льдом, накладывает [Заморозку] и даёт [Парелион] для усиления Навыка 3.",
  "Парелион": "Особый заряд Котонэ 4★ от активации [Танцора с клинками]: усиливает Навык 3 («Ледяной дюрандаль») дополнительным уроном от недостающего ОЗ врага.",
  "Ракушка": "Защитные стаки Мию Сахары 4★ на союзниках (до 6 на A0, до 8 на A6): повышают прочность щитов, Защиту (до +24% + 3.6% за стак) и Силу атаки (+16% на 4 стаках).",
  "Ракушки": "Защитные стаки Мию Сахары 4★ на союзниках (до 6 на A0, до 8 на A6): повышают прочность щитов, Защиту (до +24% + 3.6% за стак) и Силу атаки (+16% на 4 стаках).",
  "Право на удар": "Стаки разгона Сейджи Ширатори (до 3 на A0, до 5 на A1/A6): каждый стак повышает Атаку на +7% и Скорость на +4 ед., а на 3+ стаках добавляет удары и +20% Крит. шанса Навыку 3."
});


/* === TRIO 20 TERMS v963 === */
window.ARAN_CUSTOM_TERMS = Object.assign(window.ARAN_CUSTOM_TERMS || {}, {
  "Десперадо": "Боевая стойка Шуна Кано 4★ (активируется при получении атаки): усиливает срез защиты от Навыка 2 на +62.4%, снижает входящий урон на A1 и восстанавливает 30% HP в конце хода.",
  "Клятва": "Защитная метка Юкими Фуджикавы на 1 союзнике (со старта боя и от Навыка 2): каждый ход даёт носителю щит от Защиты Юкими, повышает его Защиту на +15% (A1) и урон до +21% (Пассивка 1).",
  "Молот": "Заряды Юкими Фуджикавы (до 2 стаков; накапливаются при получении стаков [Благословения]): расходуются Навыком 3 («Абсолютное правосудие») для наложения щита на весь отряд и баффа урона.",
  "Бит": "Ритм-заряды Каё Томиямы (накапливаются от её навыков поддержки): каждые 4 стака запускают Резонанс [Пульсирующий ритм] и накладывают случайный стихийный недуг на врага.",
  "Бита": "Ритм-заряды Каё Томиямы (накапливаются от её навыков поддержки): каждые 4 стака запускают Резонанс [Пульсирующий ритм] и накладывают случайный стихийный недуг на врага.",
  "Пульсирующий ритм": "Командный бафф Резонанс Каё Томиямы на 2 хода (до 3 стаков; за 4 стака [Бита]): повышает Силу атаки отряда на +20%, Защиту на +20% и Точность на +10%."
});


/* === TRIO 21 TERMS v964 === */
window.ARAN_CUSTOM_TERMS = Object.assign(window.ARAN_CUSTOM_TERMS || {}, {
  "Избранный": "Боевые стаки Киёши Куроды (до 5 стаков): каждый стак повышает Огненный урон отряда на +5% и периодический урон по целям со [Священным огнём] на +6% (Пассивка 1).",
  "Избранного": "Боевые стаки Киёши Куроды (до 5 стаков): каждый стак повышает Огненный урон отряда на +5% и периодический урон по целям со [Священным огнём] на +6% (Пассивка 1).",
  "Священный огонь": "Уникальный DoT-дебафф Киёши Куроды от Навыка 2 на 2 хода: при каждом действии врага наносит ему Огненный урон в размере 24.8%–28.3% от макс. HP Киёши.",
  "Священного огня": "Уникальный DoT-дебафф Киёши Куроды от Навыка 2 на 2 хода: при каждом действии врага наносит ему Огненный урон в размере 24.8%–28.3% от макс. HP Киёши.",
  "Зелёный лист": "Ресурс Томоко Ногэ 4★ (4 стака на старте боя, до 5 стаков): расходуется по 2 стака на бафф союзника Навыком 2 («Болею за тебя») или усыпление врага Навыком 3.",
  "Зелёного листа": "Ресурс Томоко Ногэ 4★ (4 стака на старте боя, до 5 стаков): расходуется по 2 стака на бафф союзника Навыком 2 («Болею за тебя») или усыпление врага Навыком 3.",
  "Песнь радости": "Бафф Томоко Ногэ 4★ от Навыка 2 на 2 хода: повышает Силу атаки выбранного союзника на +30% + 30% от Атаки Томоко и увеличивает его Точность на +15%.",
  "Стих": "Поэтические заряды Тошии Накамуры (накапливаются от атак союзников и навыков Тошии: [Стих гнева], [Стих исцеления], [Стих страсти]): каждые 14 стаков запускают Резонанс [Сонет судьбы].",
  "Стиха": "Поэтические заряды Тошии Накамуры (накапливаются от атак союзников и навыков Тошии: [Стих гнева], [Стих исцеления], [Стих страсти]): каждые 14 стаков запускают Резонанс [Сонет судьбы].",
  "Сонет судьбы": "Бонусный удар Резонанс Тошии Накамуры (за 14 стаков [Стиха]): наносит цели урон Проклятьем и активирует бонусы потраченных стихов (проклятье, подлечивание или доп. урон)."
});


/* === TRIO 22 TERMS v965 === */
window.ARAN_CUSTOM_TERMS = Object.assign(window.ARAN_CUSTOM_TERMS || {}, {
  "Детское сердце": "Боевые стаки Харуны Нишимори (до 5 стаков): расходуются Навыком 3 («Храбрая кампания») для повышения Силы атаки (+8% за стак) и общего урона всего отряда.",
  "Детского сердца": "Боевые стаки Харуны Нишимори (до 5 стаков): расходуются Навыком 3 («Храбрая кампания») для повышения Силы атаки (+8% за стак) и общего урона всего отряда.",
  "Перевёрнутый Оракул": "Заряды Навигатора Фууки Ямагиши (до 4 на A0, до 8 на A1): при накоплении 4 стаков (на A6 — 3 стаков) позволяют активировать [Смену Откровения] 1 раз за раунд.",
  "Перевёрнутого Оракула": "Заряды Навигатора Фууки Ямагиши (до 4 на A0, до 8 на A1): при накоплении 4 стаков (на A6 — 3 стаков) позволяют активировать [Смену Откровения] 1 раз за раунд.",
  "Смена Откровения": "Уникальная спец-способность Навигатора Фууки: временно вызывает [Напарника замены] для внеочередного действия с полным копированием всех активных баффов и дебаффов без траты их таймеров.",
  "Смену Откровения": "Уникальная спец-способность Навигатора Фууки: временно вызывает [Напарника замены] для внеочередного действия с полным копированием всех активных баффов и дебаффов без траты их таймеров.",
  "Смены Откровения": "Уникальная спец-способность Навигатора Фууки: временно вызывает [Напарника замены] для внеочередного действия с полным копированием всех активных баффов и дебаффов без траты их таймеров.",
  "Напарник замены": "Запасной союзник, назначенный Фуукой перед боем: выходит на поле на 1 действие при активации [Смены Откровения] со всеми баффами основного персонажа.",
  "Data Storm": "Ключевой режим Навигатора Футабы Сакуры (при 100% [Прогресса анализа]): повышает урон отряда на +20% (+40% по уязвимостям), даёт командный щит (Пассивка 2) и открывает Навык 3 («Связь с данными установлена!»).",
  "Прогресс анализа": "Шкала Навигатора Футабы (100% на старте боя по Пассивке 1, копится от навыков и ударов по уязвимостям): при 100% запускает [Data Storm].",
  "Прогресса анализа": "Шкала Навигатора Футабы (100% на старте боя по Пассивке 1, копится от навыков и ударов по уязвимостям): при 100% запускает [Data Storm].",
  "Внедрение уязвимости": "Дебафф Футабы Сакуры от Навыка 3 на всех врагов на 1 ход: сдвигает их сопротивления на 1 ступень вниз (делая нейтральные цели уязвимыми к стихии выбранного союзника) и даёт +25% урона по слабостям."
});


/* === GENERATOR FIT FIX v974 === */
(function() {
  var st = document.createElement("style");
  st.textContent = [
    "#aranComboGenBox .team-members-row { display: grid !important; grid-template-columns: repeat(4, minmax(0, 1fr)) !important; gap: 8px !important; width: 100% !important; box-sizing: border-box !important; }",
    "#aranComboGenBox .team-members-row .aran-team-arrow { display: none !important; }",
    "#aranComboGenBox .team-member-chip { min-width: 0 !important; padding: 8px 10px !important; gap: 8px !important; overflow: hidden !important; }",
    "#aranComboGenBox .team-member-chip img.tm-ava { width: 48px !important; height: 48px !important; flex-shrink: 0 !important; }",
    "#aranComboGenBox .tm-name { font-size: 14px !important; white-space: nowrap !important; overflow: hidden !important; text-overflow: ellipsis !important; }",
    "#aranComboGenBox .tm-role { font-size: 11.5px !important; white-space: nowrap !important; overflow: hidden !important; text-overflow: ellipsis !important; }"
  ].join("\n");
  document.head.appendChild(st);
})();







/* === НАДЁЖНЫЙ ФИКС КНОПКИ СКОПИРОВАТЬ БИЛД === */
(function(){
  function buildTextFromHero(name, modal){
    var c = window.findExactCharObj ? window.findExactCharObj(modal, name) : null;
    var siteUrl = "https:\x2f\x2fokamislayp5x.github.io\x2fOkamiSite\x2f";
    if (!c) return "★ P5X Гайд (Aran Studio) • " + name + "\n📖 Полный гайд: " + siteUrl;

    var lines = ["★ P5X Гайд (Aran Studio) • " + c.name + (c.codename ? " (" + c.codename + ")" : "")];
    if (c.role || c.element) lines.push("🎭 Роль: " + [c.role, c.element].filter(Boolean).join(" • "));

    // Откровения из объекта персонажа или из открытой вкладки
    var rev = c.revelations || (c.build && c.build.revelations) || {};
    var revs = Array.isArray(rev) ? rev : [];
    var revNames = [];
    if (Array.isArray(revs) && revs.length){
      revNames = revs.map(function(r){
        if (typeof r === "string") return r;
        var s = r.set || r.main || r.name || r.title || "";
        var sub = r.subset || r.subSet || r.sub || r.arcana || "";
        return sub ? (s + " + " + sub) : s;
      }).filter(Boolean);
    }
    if (!Array.isArray(rev)) {
      var mainSet = rev.mainSet || "";
      var subSet = rev.subSet || rev.subset || "";
      if (mainSet || subSet) revNames.push(subSet ? (mainSet + " + " + subSet) : mainSet);
    }
    if (!revNames.length && modal){
      var revEls = modal.querySelectorAll(".rev-set-name, .revelation-title, [class*='rev'] b, [class*='card-set']");
      for (var rIdx = 0; rIdx < revEls.length; rIdx++){
        var rt = (revEls[rIdx].textContent || "").trim();
        if (rt && revNames.indexOf(rt) === -1) revNames.push(rt);
      }
    }
    if (revNames.length) lines.push("🃏 Откровения: " + revNames.join(" / "));

    // Статы из объекта или из текста вкладки Сборка
    var statParts = [];
    var st = rev.slots || c.mainStats || c.stats || (c.build && c.build.stats) || {};
    var mapKeys = [["sun","Солнце"],["moon","Луна"],["star","Звезда"],["planet","Планета"]];
    for (var k = 0; k < mapKeys.length; k++){
      var val = st[mapKeys[k][0]] || st[mapKeys[k][1]];
      if (val) statParts.push(mapKeys[k][1] + ": " + val);
    }
    if (rev.substats && rev.substats.length) lines.push("📌 Сабстаты: " + rev.substats.join(" > "));
    if (!statParts.length && modal){
      var mTxt = modal.innerText || "";
      ["Солнце","Луна","Звезда","Планета"].forEach(function(slot){
        var rx = new RegExp(slot + "\\s*[:\\-—]\\s*([^\\n|•]+)", "i");
        var mm = mTxt.match(rx);
        if (mm && mm[1].trim()) statParts.push(slot + ": " + mm[1].trim());
      });
    }
    if (statParts.length) lines.push("🧭 Статы: " + statParts.join(" | "));

    if (c.skillPriority){
      var sp = Array.isArray(c.skillPriority) ? c.skillPriority.join(" > ") : c.skillPriority;
      if (sp) lines.push("⚡ Навыки: " + sp);
    }

    if (c.weapon5 && c.weapon5.name) lines.push("⚔️ 5★ Оружие: " + c.weapon5.name);
    if (c.weapon4){
      var w4 = typeof c.weapon4 === "string" ? c.weapon4.split(/[-—:]/)[0].trim() : (c.weapon4.name || "");
      if (w4) lines.push("🗡️ 4★ Оружие: " + w4);
    }

    lines.push("📖 Полный гайд: " + siteUrl);
    return lines.join("\n");
  }

  document.addEventListener("click", function(e){
    var btn = e.target && e.target.closest("button");
    if (!btn) return;
    if ((btn.textContent || "").indexOf("Скопировать билд") === -1) return;

    e.preventDefault();
    e.stopImmediatePropagation();

    var modal = btn.closest(".modal, [id*='Modal'], [class*='modal']") || document.body;
    var h2 = modal.querySelector("h2");
    var out = buildTextFromHero(h2 ? h2.textContent.trim() : "Персонаж", modal);

    function done(){
      var old = btn.textContent;
      btn.textContent = "✅ Билд скопирован!";
      setTimeout(function(){ btn.textContent = old; }, 1800);
    }

    if (navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(out).then(done).catch(function(){
        var ta = document.createElement("textarea");
        ta.value = out; document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); done(); } catch(err){}
        document.body.removeChild(ta);
      });
    } else {
      var ta = document.createElement("textarea");
      ta.value = out; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); } catch(err){}
      document.body.removeChild(ta);
    }
  }, true);
})();


/* === ТАБЛИЦА A0-A6 ДЛЯ МАСАКИ АСИИ === */
(function(){
  function injectMasakiTable(){
    var nodes = document.querySelectorAll("div, p, span");
    for (var i = 0; i < nodes.length; i++){
      var el = nodes[i];
      if (el.children.length === 0 && (el.textContent || "").indexOf("Совместная клятва (Lv.24)") !== -1 && (el.textContent || "").indexOf("LV3") === -1){
        var card = (el.parentElement && el.parentElement.parentElement && el.parentElement.parentElement.textContent.indexOf("Эффекты в зависимости") !== -1) ? el.parentElement.parentElement : (el.closest("div[style*='border']") || el.parentElement);
        if (!card || card.querySelector("#masakiA0A6Table")) return;

        var wrap = document.createElement("div");
        wrap.id = "masakiA0A6Table";
        wrap.style.cssText = "margin-top:10px;padding-top:10px;border-top:2px dashed #c8b89d";
        wrap.innerHTML =
          '<div style="font-size:12px;color:#5c4d3c;margin-bottom:8px;line-height:1.45;background:#fbf6e9;border:1.5px solid #d6c5a7;border-radius:8px;padding:7px 10px">' +
            '💡 <b>Как работает счётчик:</b> считаются <b>все накопленные за бой очки «Доблести» суммарно</b> (потраченные на «Сад обещаний» не сгорают из счётчика). На <b>A0</b> (трата по 4 очка) все 6 очков набираются к 4-му ходу, а на <b>A1+</b> (трата по 3 очка) — уже к <b>3-му ходу</b>.' +
          '</div>' +
          '<div style="overflow-x:auto">' +
            '<table style="width:100%;border-collapse:collapse;font-size:12px;text-align:center;background:#fffdf7;border:2px solid #231f20;border-radius:8px;overflow:hidden">' +
              '<thead>' +
                '<tr style="background:#231f20;color:#fff;font-weight:800">' +
                  '<th style="padding:6px 8px">Сознание</th>' +
                  '<th style="padding:6px 8px">Щиты (2 очка)</th>' +
                  '<th style="padding:6px 8px">Атака отряда (2 очка)</th>' +
                  '<th style="padding:6px 8px">Общий Amp (4 очка)</th>' +
                  '<th style="padding:6px 8px">Лёд Amp (6 очков)</th>' +
                  '<th style="padding:6px 8px;background:#d92b3a">Итого Amp Льду</th>' +
                '</tr>' +
              '</thead>' +
              '<tbody>' +
                '<tr style="border-bottom:1px solid #e2d6c0"><td style="padding:5px 8px;font-weight:900">A0</td><td>+20%</td><td>+30%</td><td>+10.0%</td><td>+10.0%</td><td style="font-weight:900;color:#b45309">+20.0%</td></tr>' +
                '<tr style="border-bottom:1px solid #e2d6c0;background:#fef9ec"><td style="padding:5px 8px;font-weight:900;color:#d92b3a">A1 ★</td><td>+22%</td><td>+33%</td><td>+11.5%</td><td>+11.5%</td><td style="font-weight:900;color:#d92b3a">+23.0%</td></tr>' +
                '<tr style="border-bottom:1px solid #e2d6c0"><td style="padding:5px 8px;font-weight:900">A2</td><td>+24%</td><td>+36%</td><td>+13.0%</td><td>+13.0%</td><td style="font-weight:900;color:#b45309">+26.0%</td></tr>' +
                '<tr style="border-bottom:1px solid #e2d6c0;background:#faf6ed"><td style="padding:5px 8px;font-weight:900">A3</td><td>+26%</td><td>+39%</td><td>+14.5%</td><td>+14.5%</td><td style="font-weight:900;color:#b45309">+29.0%</td></tr>' +
                '<tr style="border-bottom:1px solid #e2d6c0"><td style="padding:5px 8px;font-weight:900">A4</td><td>+28%</td><td>+42%</td><td>+16.0%</td><td>+16.0%</td><td style="font-weight:900;color:#b45309">+32.0%</td></tr>' +
                '<tr style="border-bottom:1px solid #e2d6c0;background:#faf6ed"><td style="padding:5px 8px;font-weight:900">A5</td><td>+30%</td><td>+45%</td><td>+17.5%</td><td>+17.5%</td><td style="font-weight:900;color:#b45309">+35.0%</td></tr>' +
                '<tr><td style="padding:5px 8px;font-weight:900">A6</td><td>+32%</td><td>+48%</td><td>+19.0%</td><td>+19.0%</td><td style="font-weight:900;color:#d92b3a">+38.0%</td></tr>' +
              '</tbody>' +
            '</table>' +
          '</div>';
        card.appendChild(wrap);
      }
    }
  }
  setInterval(injectMasakiTable, 120);
})();
