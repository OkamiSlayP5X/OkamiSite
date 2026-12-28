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

  return '<div class="game-series-logo-wrap' + (dark ? ' dark-bg' : '') + '"><img loading="lazy" decoding="async" src="' + src + '" alt="Series Logo"></div>';
}

function tg(n, a, b) {
  const o = String.fromCharCode(60);
  const c = String.fromCharCode(62);
  const attr = a ? " " + a : "";
  return o + n + attr + c + (b || "") + o + "/" + n + c;
}

function sg(n, a) {
  const o = String.fromCharCode(60);
  const c = String.fromCharCode(62);
  const attr = a ? " " + a : "";
  return o + n + attr + c;
}

function characterImageKey(c) { if (c && (c.id === "aran-hirano-lumina" || c.id === "aran-linhua")) return "aran-linhua";
  if (!c) return "aran";
  return c.id === "aran-linhua" || c.id === "aran-hirano-lumina" ? "아란" : (c.imgKey || c.id);
}

const ELEMENT_ICONS = {
  "Физич": "img/character-cards/속성_물리.png",
  "Огнестрельный": "img/character-cards/속성_총격.png",
  "Огонь": "img/character-cards/속성_화염.png",
  "Лёд": "img/character-cards/속성_빙결.png",
  "Молния": "img/character-cards/속성_전격.png",
  "Ветер": "img/character-cards/속성_질풍.png",
  "Психо": "img/character-cards/속성_염동.png",
  "Ядерный": "img/character-cards/속성_핵열.png",
  "Свет": "img/character-cards/속성_축복.png",
  "Проклятье": "img/character-cards/속성_주원.png",
  "Всемогущий": "img/character-cards/속성_만능.png"
};
const ROLE_ICONS = {
  "Аое": "img/character-cards/직업_지배.png",
  "Соло": "img/character-cards/직업_반항.png",
  "Баффер": "img/character-cards/직업_우월.png",
  "Дебаффер": "img/character-cards/직업_굴복.png",
  "Защита": "img/character-cards/직업_방위.png",
  "Хилл": "img/character-cards/직업_구원.png",
  "Навигатор": "img/favicon/s (6).png",
  "Автономия": "img/favicon/s (7).png"
};

const ELEMENTS = Object.keys(ELEMENT_ICONS);
const ROLES = Object.keys(ROLE_ICONS);
const TYPES = [
  "5★", "4★",
  "P5X", "P3R", "P5", "P5R"
];
const TAGS = [
  "Снятие защиты", "Щит", "Лечение", "Бафф атаки",
  "Бафф крит. урона", "Бафф крит. шанса", "Доп. ход", "Резонанс",
  "Контратака", "Преследование", "Заряд HL", "Пенетра",
  "Поджог", "Шок", "Заморозка", "Ветреное",
  "Кровотечение", "DoT", "Двойная стихия", "100 Ур."
];
const HIDDEN_IDS = new Set([
  "류지·댄싱 스타", "아라가키", "아마다", "원더"
]);

const state = {
  search: "",
  spoilers: true,
  element: new Set(),
  role: new Set(),
  type: new Set(),
  tags: new Set()
};
const GLOBAL_GLOSSARY = {
  "ветренное": "Дебафф Ветра: -10% защиты на 1 ход.",
  "горение": "Эффект Огня: урон в начале хода цели.",
  "шок": "Эффект Электричества: выше шанс крита.",
  "заморозка": "Эффект Льда: контроль и доп. урон.",
  "хайлайт": "Ульта Вора, не тратящая ход.",
  "доп. ход": "Внеочередное действие в бою."
};
let activeCharGlossary = {};

function iconTag(u, z) {
  if (!u) return "";
  const sz = z || 15;
  const st = "width:" + sz + "px;height:" + sz + "px;" +
    "object-fit:contain;vertical-align:middle;" +
    "margin-right:4px";
  const at = 'src="' + u + '" style="' + st + '" ' +
    'onerror="this.remove()"';
  return sg("img", at);
}

function buildCharGlossary(c) {
  const m = Object.assign({}, GLOBAL_GLOSSARY);
  const texts = [];
  (c.skills || []).forEach(x => texts.push(x.desc || ""));
  (c.rituals || []).forEach(x => texts.push(x.desc || ""));
  if (c.weapon5 && Array.isArray(c.weapon5.refines)) {
    texts.push(...c.weapon5.refines);
  }
  const rx = /^\[([^\]]+)\]\s*[:：-]\s*(.+)/;
  texts.forEach(t => {
    String(t).split(/\n+/).forEach(l => {
      const r = l.trim().match(rx);
      if (r && r[2].trim().length > 6) {
        const key = r[1].trim().toLowerCase();
        if (!m[key]) m[key] = r[2].trim();
      }
    });
  });
  activeCharGlossary = m;
}
function showTagTip(ev, el) {
  const k = el.getAttribute("data-tip-key") || "";
  const d = activeCharGlossary[k.toLowerCase()];
  if (!d) return;
  let tt = document.getElementById("p5x-tooltip");
  if (!tt) {
    tt = document.createElement("div");
    tt.id = "p5x-tooltip";
    document.body.appendChild(tt);
  }
  const h1 = tg("div", 'class="tt-title"', "[" + k + "]");
  tt.innerHTML = h1 + tg("div", "", d);
  tt.classList.add("show");
  moveTagTip(ev);
}

function moveTagTip(ev) {
  const tt = document.getElementById("p5x-tooltip");
  if (!tt || !tt.classList.contains("show")) return;
  let x = ev.clientX + 14;
  let y = ev.clientY + 14;
  if (x + 350 > window.innerWidth) x = ev.clientX - 350;
  if (y + tt.offsetHeight + 16 > window.innerHeight) {
    y = ev.clientY - tt.offsetHeight - 14;
  }
  tt.style.left = Math.max(8, x) + "px";
  tt.style.top = Math.max(8, y) + "px";
}

function hideTagTip() {
  const tt = document.getElementById("p5x-tooltip");
  if (tt) tt.classList.remove("show");
}
function formatSkillDesc(txt) {
  const lines = String(txt || "").split(/\n+/);
  return lines.map(l => l.trim()).filter(Boolean).map(line => {
    const s = line.replace(/\[([^\]]+)\]/g, (_, tag) => {
      const k = tag.trim().toLowerCase();
      const has = !!activeCharGlossary[k];
      const safe = tag.replace(/"/g, "&quot;");
      const evs = ' onmouseenter="showTagTip(event,this)"' +
        ' onmousemove="moveTagTip(event)"' +
        ' onmouseleave="hideTagTip()"';
      const at = has ? evs : "";
      const cls = "sk-tag" + (has ? " has-tip" : "");
      const q = 'class="' + cls + '" data-tip-key="' +
        safe + '"' + at;
      return tg("span", q, "[" + tag + "]");
    }).replace(/(\d+(?:\.\d+)?%(?:\/\d+(?:\.\d+)?%)*)/g, m => {
      return tg("span", 'class="sk-num"', m);
    });
    return tg("p", "", s);
  }).join("");
}

function formatRotationHtml(raw) {
  const s = String(raw || "").trim();
  if (!s || s === "—") return tg("span", "", "—");
  if (s.includes(">=")) return tg("span", 'class="rotation-priority-text"', s);
  return s.split(/\s*\/\s*/).filter(Boolean).map(b => {
    let cond = "";
    let seq = b;
    const m = b.match(/^([^:]{1,24}):\s*(.+)$/);
    if (m) {
      cond = m[1].trim();
      seq = m[2].trim();
    }
    const arrow = tg("span", 'class="rot-arrow"', "➔");
    const steps = seq.split(/\s*(?:>|›|→|->)\s*/)
      .filter(Boolean).map(st => {
        const up = st.toUpperCase();
        const hl = up.includes("HL") ||
          up.includes("ХАЙЛАЙТ") || up.includes("ТЕУРГ");
        const s3 = up.includes("3");
        const cls = "rot-step " + (hl ? "hl" : (s3 ? "s3" : ""));
        const lbl = /^[123]$/.test(st) ? "S" + st : st;
        return tg("span", 'class="' + cls + '"', lbl);
      }).join(arrow);
    const cTag = cond ? tg("span", 'class="rot-cond"', cond) : "";
    return tg("div", 'class="rot-branch"', cTag + steps);
  }).join("");
}
function formatMindscapeHtml(raw) {
  const pts = String(raw || "").split(/\s*[•·|]\s*/)
    .map(x => x.trim()).filter(Boolean);
  if (!pts.length) return tg("span", "", "—");
  const chips = pts.map((p, i) => {
    const isAcc = i < 2 || /S1|S2|S3|HL/i.test(p);
    const cls = "mind-chip " + (isAcc ? "accent" : "");
    return tg("span", 'class="' + cls + '"', p);
  }).join("");
  return tg("div", 'class="mind-chips"', chips);
}

function buildRevCardsHtml(rev) {
  const db = window.P5X_REVELATIONS || {};
  const parse = x => String(x || "").replace(/\([^)]*\)/g, "")
    .split(",").map(t => t.trim()).filter(Boolean);
  let out = "";

  const PAIR_COMBOS = {
    "Чистота|Перемена": "Комбо (Чистота + Перемена): Использование HIGHLIGHT увеличивает Силу атаки на 30% и повышает урон на 25%.",
    "Чистота|Изменение": "Комбо (Чистота + Изменение): Использование HIGHLIGHT увеличивает Силу атаки на 30% и повышает урон на 25%.",
    "Чистота|Процветание": "Комбо (Чистота + Процветание): В бою повышает Силу атаки на 20%, при критическом ударе все союзники получают +12% урона на 1 ход.",
    "Чистота|Падение": "Комбо (Чистота + Падение): При применении навыков разных Персон даёт 1 стак [Прибежища] (+10% Атаки на 2 хода, до 3 стаков; на 3 стаках +12% Крит. урона).",
    "Чистота|Порочность": "Комбо (Чистота + Падение): При применении навыков разных Персон даёт 1 стак [Прибежища] (+10% Атаки на 2 хода, до 3 стаков; на 3 стаках +12% Крит. урона)."
  };
  const mainName = Array.from(new Set(parse(String(rev.mainSet || "").replace(/Пробуждение/gi, "Осознание").replace(/Получение/gi, "Обретение"))))[0] || "";
  const subName = Array.from(new Set(parse(String(rev.subSet || "").replace(/Пробуждение/gi, "Осознание").replace(/Получение/gi, "Обретение"))))[0] || "";
  [mainName].filter(Boolean).forEach(n => {
    const i = db[n];
    if (!i) return;
    const img = sg("img", 'src="' + i.img + '" onerror="this.remove()"');
    const desc = PAIR_COMBOS[mainName + "|" + subName] || i.set4 || i.set2 ||
      "Активирует бонус синергии в паре с набором из 4 карт.";
    const body = tg("span", 'class="rev-card-role"', "Старшая Аркана (слот 1)") +
      tg("div", 'class="rev-card-title"', i.ru) +
      tg("div", 'class="rev-card-desc"', desc);
    out += tg("div", 'class="rev-card-item"', img + tg("div", "", body));
  });

  Array.from(new Set(parse(String(rev.subSet || "").replace(/Пробуждение/gi, "Осознание").replace(/Получение/gi, "Обретение")))).slice(0, 1).forEach(n => {
    const i = db[n];
    if (!i) return;
    const img = sg("img", 'src="' + i.img + '" onerror="this.remove()"');
    const s2 = i.set2 ? tg("b", "", "2 шт.: ") + i.set2 : "";
    const s4 = i.set4 ? sg("br") + tg("b", "", "4 шт.: ") + i.set4 : "";
    const st = 'class="rev-card-role" style="background:#231f20"';
    const body = tg("span", st, "Младшие Арканы (4 шт.)") +
      tg("div", 'class="rev-card-title"', i.ru) +
      tg("div", 'class="rev-card-desc"', s2 + s4);
    out += tg("div", 'class="rev-card-item"', img + tg("div", "", body));
  });

  return out ? tg("div", 'class="rev-cards-grid"', out) : "";
}
function getOwnedRosterSet() {
  try {
    var arr = JSON.parse(localStorage.getItem("p5x_my_roster_v1") || "null");
    if (Array.isArray(arr)) return new Set(arr);
  } catch (e) {}
  var def = new Set();
  (window.P5X_CHARACTERS || []).forEach(function(c) { if (c.rarity === 4) def.add(c.id); });
  return def;
}

function toggleRosterHero(cid, elName) {
  var set = getOwnedRosterSet();
  if (set.has(cid)) set.delete(cid);
  else set.add(cid);
  localStorage.setItem("p5x_my_roster_v1", JSON.stringify(Array.from(set)));
  openTeamsModal(elName || "Все");
}

function getSlotRoleTag(f, idx) {
  if (!f) return { cls: "sup", ico: "img/persona/per (16).png", label: "Поддержка" };
  if (f.role === "Навигатор") return { cls: "nav", ico: "img/favicon/s (6).png", label: "Навигатор" };
  if (idx === 0 && (f.role === "Аое" || f.role === "Соло")) {
    return { cls: "dps", ico: f.role === "Аое" ? "img/persona/per (17).png" : "img/persona/per (14).png", label: "Осн. ДД" };
  }
  if ((f.role === "Аое" || f.role === "Соло" || f.role === "Автономия") && f.id !== "justine-caroline" && f.imgKey !== "J&C") {
    return { cls: "sub", ico: "img/persona/per (14).png", label: "Саб-ДД" };
  }
  var supIco = f.role === "Хилл" ? "img/persona/per (12).png" : (f.role === "Защита" ? "img/persona/per (15).png" : (f.role === "Дебаффер" ? "img/persona/per (13).png" : "img/persona/per (16).png"));
  return { cls: "sup", ico: supIco, label: "Поддержка" };
}

function resolveTeamHeroObj(chars, name) {
  const raw = String(name || "").trim();
  const low = raw.toLowerCase();
  const clean = low.replace(/\([^)]*\)/g, "").trim();

  const isLum = /люмина|lumina|서리꽃/i.test(low);
  const isSum = /лето|летн|summer|여름/i.test(low);
  const isP5D = /p5d|танц|댄싱/i.test(low);
  const isAth = /афина|лазурн|청광/i.test(low);
  const isPlum = /шторм|буря|слива|tempest|매화/i.test(low);
  const isSwan = /зима-весна|метель|вьюга|лебедь|frostgale|백조/i.test(low);
  const isStel = /стелла|призма|스텔라/i.test(low);
  const isLion = /танец льва|사자무/i.test(low);
  const isNight = /ночь|암야/i.test(low);
  const isFront = /рубеж|фронтир|frontier|프론티어/i.test(low);

  function byId(ids) {
    for (let i = 0; i < ids.length; i++) {
      const hit = chars.find(c => c.id === ids[i] || c.imgKey === ids[i]);
      if (hit) return hit;
    }
    return null;
  }

  if (low.indexOf("харун") !== -1) return byId(["하루나"]);
  if (low.indexOf("аран") !== -1) return isLum ? byId(["aran-linhua", "아란·서리꽃"]) : byId(["아란"]);
  if (low.indexOf("мотох") !== -1) return isAth ? byId(["모토하·청광"]) : (isSum ? byId(["모토하·여름"]) : byId(["모토하"]));
  if (low.indexOf("аяк") !== -1) return isSum ? byId(["아야카·여름"]) : byId(["아야카"]);
  if (low.indexOf("ичиг") !== -1 || low.indexOf("итиг") !== -1) return isSum ? byId(["이치고·여름"]) : byId(["이치고"]);
  if (low.indexOf("минам") !== -1) return isSum ? byId(["미나미·여름"]) : byId(["미나미"]);
  if (low.indexOf("мию") !== -1) return isSum ? byId(["미유·여름"]) : byId(["미유"]);
  if (low.indexOf("томок") !== -1) return isSum ? byId(["토모코·여름"]) : byId(["토모코"]);
  if (low.indexOf("рен") !== -1 || low.indexOf("рэн") !== -1 || low.indexOf("джокер") !== -1) return isP5D ? byId(["렌·댄싱 스타"]) : byId(["렌"]);
  if (low.indexOf("анн") !== -1 || low.indexOf("энн") !== -1 || low.indexOf("пантер") !== -1) return isP5D ? byId(["안·댄싱 스타"]) : byId(["안"]);
  if (low.indexOf("морган") !== -1) return isP5D ? byId(["모르가나·댄싱 스타"]) : byId(["모르가나"]);
  if (low.indexOf("рико") !== -1) return isPlum ? byId(["리코·매화"]) : byId(["리코"]);
  if (low.indexOf("монтан") !== -1) return isSwan ? byId(["몽타뉴·백조"]) : byId(["몽타뉴"]);
  if (low.indexOf("котон") !== -1) return (low.indexOf("сиоми") !== -1 || low.indexOf("шиоми") !== -1 || low.indexOf("p3p") !== -1) ? byId(["코토네"]) : (isSwan ? byId(["몽타뉴·백조"]) : byId(["코토네", "몽타뉴"]));
  if (low.indexOf("yui") !== -1 || low.indexOf("юи") !== -1) return isStel ? byId(["YUI·스텔라"]) : byId(["YUI"]);
  if (low.indexOf("яолин") !== -1) return isLion ? byId(["야오링·사자무"]) : byId(["야오링"]);
  if (low.indexOf("сёки") !== -1 || low.indexOf("шоки") !== -1) return (low.indexOf("4★") !== -1) ? byId(["쇼키"]) : (isNight ? byId(["쇼키·암야"]) : byId(["쇼키"]));
  if (low.indexOf("сюн") !== -1 || low.indexOf("шун") !== -1) return isFront ? byId(["슌·프론티어"]) : byId(["슌"]);
  if (low.indexOf("макото") !== -1) return (low.indexOf("юки") !== -1 || low.indexOf("p3") !== -1) ? byId(["유키 마코토"]) : byId(["마코토"]);

  const ALIASES = [
    [["маюми", "마유미"], "마유미"],
    [["фиби", "юми", "юуми", "сиин", "шиин", "유우미"], "유우미"],
    [["фуук", "фук"], "후카"],
    [["футаб"], "후타바"],
    [["мицур"], "미츠루"],
    [["юкар"], "유카리"],
    [["акихик", "санад"], "사나다"],
    [["джунп", "дзюнп"], "준페이"],
    [["айгис"], "아이기스"],
    [["коромару"], "코로마루"],
    [["жюстин", "каролин", "j&c"], "J&C"],
    [["мику"], "미쿠"],
    [["манак"], "마나카"],
    [["нарум"], "나루미"],
    [["катаям", "куми"], "카타야마"],
    [["акеч", "акэти"], "아케치"],
    [["мио"], "미오"],
    [["касум", "сумир"], "카스미"],
    [["руна", "догензак", "догэндзак"], "루우나"],
    [["харуна", "нисимор", "нишимор"], "하루나"],
    [["хару"], "하루"],
    [["масак"], "마사키"],
    [["кира", "китазат", "китадзат"], "키라"],
    [["чизук", "тидзук"], "치즈코"],
    [["юск", "юсук"], "유스케"],
    [["лэо", "лео"], "레오"],
    [["каё"], "카요"],
    [["луфел"], "루페르"],
    [["сэйдз", "сейдз"], "세이지"],
    [["юким"], "유키미"],
    [["киёс", "киес"], "키요시"],
    [["тошия", "тосия"], "토시야"]
  ];

  for (let i = 0; i < ALIASES.length; i++) {
    if (ALIASES[i][0].some(k => clean.indexOf(k) !== -1)) {
      const hit = byId([ALIASES[i][1]]);
      if (hit) return hit;
    }
  }

  return chars.find(c => c.name.toLowerCase() === low) ||
    chars.find(c => c.name.toLowerCase().includes(clean) && clean.length > 2);
}

function renderTeamMembersHtml(ms) {
  const chars = window.P5X_CHARACTERS || [];
  const owned = getOwnedRosterSet();
  const pts = String(ms || "").split("+").map(x => x.trim()).filter(Boolean);
  if (!pts.length) return "";

  const items = pts.map((name, idx) => {
    const f = resolveTeamHeroObj(chars, name);
    if (f) {
      const src = "img/character-cards/" + characterImageKey(f) + ".webp";
      const ava = sg("img", 'class="tm-ava" src="' + src + '" onerror="this.style.display=\'none\'"');
      const elIco = (f.element && f.element !== "Нет") ? iconTag(ELEMENT_ICONS[f.element], 12) : "";
      const slot = getSlotRoleTag(f, idx);
      const isHave = owned.has(f.id);
      const badge = '<span class="tm-slot-badge ' + slot.cls + '"><img loading="lazy" decoding="async" src="' + encodeURI(slot.ico) + '" onerror="this.remove()">' + slot.label + '</span>';
      const info = tg("div", 'class="tm-name"', f.name) + tg("div", 'class="tm-role"', elIco + f.role) + badge;
      const q = 'class="team-member-chip" style="' + (isHave ? 'border-color:#1e8449;' : '') + '" onclick="openGuideById(\'' + f.id + '\')"';
      return tg("div", q, ava + tg("div", "", info));
    }
    const defInfo = tg("div", 'class="tm-name"', name) + tg("div", 'class="tm-role"', "Саппорт / Навигатор");
    return tg("div", 'class="team-member-chip" style="cursor:default"', tg("div", "", defInfo));
  }).join("");

  return tg("div", 'class="team-members-row"', items);
}

function openGuideById(id) {
  const c = (window.P5X_CHARACTERS || []).find(x => x.id === id);
  if (c) openGuide(c, "build", 0);
}
window.core100Lvl = window.core100Lvl || 0;
function switchCoreLvl(id, lv) {
  window.core100Lvl = lv;
  const c = (window.P5X_CHARACTERS || []).find(x => x.id === id);
  if (c) openGuide(c, "core", 0);
}
function fmtCoreLvDesc(txt, lv) {
  if (!lv) return formatSkillDesc(txt);
  const picked = String(txt || "").replace(
    /(\d+(?:\.\d+)?%)\/(\d+(?:\.\d+)?%)\/(\d+(?:\.\d+)?%)/g,
    (_, v1, v2, v3) => [v1, v2, v3][lv - 1] || v1
  );
  return formatSkillDesc(picked);
}

function switchTab(id, t) {
  const c = (window.P5X_CHARACTERS || []).find(x => x.id === id);
  if (c) openGuide(c, t, 0);
}
function switchRefine(id, i) {
  const c = (window.P5X_CHARACTERS || []).find(x => x.id === id);
  if (c) openGuide(c, "weapon", i);
}
function openGuide(c, tab, ref) {
  buildCharGlossary(c);
  tab = tab || "build";
  ref = ref || 0;
  const rev = c.revelations || {};
  const revSets = Array.isArray(rev)
    ? { mainSet: rev[0] || "", subSet: rev[1] || "" }
    : rev;
  const sl = rev.slots || {
    sun: "HP", moon: "Атака", star: "Атака", planet: "Скорость"
  };
  const w5 = Object.assign({ name: "Оружие", refines: ["- см. описание"] }, c.weapon5 || {});
  if (!Array.isArray(w5.refines) || !w5.refines.length) w5.refines = [w5.desc || "Описание сигнатурного оружия пока не добавлено."];
  const key = c.imgKey || c.id;
  let h = "";

  if (tab === "build") {
    const subsList = (rev.substats || []).map((x, i) => {
      const txt = x.replace(/^\d+\.\s*/, "");
      return tg("span", 'class="substat-pill rank-' + (i + 1) + '"',
        tg("b", "", (i + 1) + ".") + " " + txt);
    }).join("");

    const subs = (rev.substats || []).length
      ? tg("div", 'class="substats-wrap"',
          tg("div", 'class="substats-title"', "Приоритет дополнительных статов") +
          tg("div", 'class="substats-row"', subsList))
      : "";

    const rowsHtml = (c.targetStats || []).map(r => {
      const val = r.stats ||
        [r.ehr, r.spd, r.atk].filter(Boolean).join(" • ");
      return tg("tr", "",
        tg("td", "", tg("b", "", r.level)) + tg("td", "", val));
    }).join("");

    const tbl = c.targetStats
      ? tg("div", 'class="guide-section"',
          tg("h3", "", "Целевые статы") +
          tg("table", 'class="target-table"',
            tg("tr", "", tg("th", "", "Уровень прокачки") +
              tg("th", "", "Рекомендуемые статы")) + rowsHtml))
      : "";

    const slotItem = (ico, lbl, val) => tg("div", 'class="rev-slot"',
      tg("span", "", iconTag(ico, 16) + lbl) + tg("b", "", val));

    const slots = tg("div", 'class="rev-slots"',
      slotItem("img/revelation/icon-일.png", "Солнце", sl.sun) +
      slotItem("img/revelation/icon-월.png", "Луна", sl.moon) +
      slotItem("img/revelation/icon-성.png", "Звезда", sl.star) +
      slotItem("img/revelation/icon-진.png", "Планета", sl.planet)
    );

    const prioBox = tg("div", 'class="guide-box"',
      tg("b", "", "Приоритет навыков") +
      tg("div", 'style="margin-top:6px"', formatRotationHtml(c.skillPriority)));

    const mindBox = c.mindscapePriority
      ? tg("div", 'class="guide-box"',
          tg("b", "", "Разум (Прокачка)") +
          formatMindscapeHtml(c.mindscapePriority))
      : "";

    const rotStr = c.rotation
      ? tg("div", 'class="guide-box" style="margin-top:10px"',
          tg("b", "", "Рекомендуемая ротация") +
          tg("div", 'style="margin-top:8px"', formatRotationHtml(c.rotation)))
      : "";

    const rotSection = tg("div", 'class="guide-section"',
      tg("h3", "", "Навыки и ротация") +
      tg("div", 'class="guide-grid"', prioBox + mindBox) + rotStr);

    h = tg("div", 'class="guide-section"',
      tg("h3", "", "Арканы: " + (revSets.mainSet || "") +
        " + " + (revSets.subSet || "")) +
      buildRevCardsHtml(rev) + slots + subs
    ) + tbl + rotSection;
  } else if (tab === "skills") {
    const sk = c.skills || [];
    const act = sk.filter(x => !/passive|пассив/i.test((x.key || "") + " " + (x.name || "")));
    const pas = sk.filter(x => /passive|пассив/i.test((x.key || "") + " " + (x.name || "")));

    const skCard = x => {
      const isP = /passive|пассив/i.test((x.key || "") + " " + (x.name || ""));
      const isH = /highlight|хайлайт|теург/i.test(x.key);
      const d = String(x.desc || "");
      const cm = d.match(/(?:Стоимость|Cost|Тратит)\s*:\s*(\d+\s*SP|\d+\s*ОМ)/i);
      const cost = isP ? "Пассив" : (isH ? "Шкала HL" : (cm ? cm[1] : "20-26 SP"));
      const tgt = /всем\s+врагам|all\s+foes|всех\s+союзников/i.test(d)
        ? "Все по площади"
        : (/одному\s+врагу|1\s+foe|одного\s+союзника/i.test(d)
          ? "Одиночная цель" : "По ситуации");
      const cd = d.match(
        /(?:Время\s+восстановления|Кулдаун|Cooldown|Перезарядка)\s*:\s*([^\n]+)/i
      );

      const isPassReal = isP || x.type === "Пассив" || x.cost === "Пассив";
      const isHealSk = !isPassReal && /лечит|восстанавливает.*hp|исцел/i.test(d) && !/наносит/i.test(d);
      const isBuffSk = !isPassReal && !isHealSk && (c.role === "Навигатор" || (/увеличивает|усиливает|повышает|переносит|дает|даёт/i.test(d) && !/наносит/i.test(d)));
      const passIco = iconTag("img/passive.png", 22);
      const isAranLum = (c.id === "aran-linhua" || c.id === "aran-hirano-lumina" || c.imgKey === "아란·서리꽃");
      const ico = isPassReal ? passIco
        : (isAranLum ? iconTag("img/persona/p (267).jpg", 24)
        : (isHealSk ? iconTag("img/skill_heal.png", 22)
        : (isBuffSk ? iconTag("img/skill_buff.png", 22)
        : iconTag(ELEMENT_ICONS[c.element], 22))));
      const tp = isPassReal ? "Пассив"
        : (c.element && c.element !== "Нет" ? c.element : "Универсальный");

      const topHtml = tg("div", 'class="sk-top"',
        tg("div", 'class="sk-top-left"',
          tg("div", 'class="sk-ico-box"' +
            ' style="color:#ff6777;font-size:16px"', ico) +
          tg("span", 'class="skill-card-title"', x.name)
        ) +
        tg("span", 'class="ritual-badge ' +
          (isP ? "passive" : "") + '"', x.key)
      );

      const metaHtml = tg("div", 'class="sk-meta-bar"',
        tg("span", "", "Стоимость: " + tg("b", "", cost)) +
        tg("span", "", "Цель: " + tg("b", "", tgt)) +
        tg("span", "", "Тип: " + tg("b", "", tp))
      );

      const cdHtml = cd
        ? tg("div", 'class="sk-cd-pill"', "⏱ Перезарядка: " + cd[1])
        : "";
      const bodyHtml = tg("div", 'class="skill-desc-body"', formatSkillDesc(d));

      return tg("div", 'class="sk-box' + (isH ? " hl-box" : "") + '"',
        topHtml + metaHtml + cdHtml + bodyHtml);
    };

    const actBlock = tg("h3", "", "Активные навыки и Хайлайт") +
      tg("div", 'class="skills-grid-2"', act.map(skCard).join(""));
    const pasBlock = pas.length
      ? tg("h3", 'style="margin-top:20px"', "Пассивные умения") +
        tg("div", 'class="skills-grid-2"', pas.map(skCard).join(""))
      : "";

    h = tg("div", 'class="guide-section"', actBlock + pasBlock);
  }
  else if (tab === "weapon") {
    const w4 = String(c.weapon4 || "").replace(/^перевод:\s*/i, "").trim();
    const ix = w4.indexOf(":");
    const w4n = ix !== -1 ? w4.slice(0, ix).trim() : "Альтернативное оружие";
    const w4d = ix !== -1 ? w4.slice(ix + 1).trim() : w4;
    const r5t = String(w5.refines[ref] || w5.refines[0] || "")
      .replace(/^R\d:\s*/i, "");

    const r5b = false
      ? tg("div", 'class="refine-bar"', w5.refines.map((_, i) => {
          const cls = "ref-btn " + (i === ref ? "active" : "");
          return tg("button", 'class="' + cls +
            '" onclick="switchRefine(\'' + c.id + '\',' + i + ')"', "R" + i);
        }).join(""))
      : "";

    const w5Card = tg("div", 'class="wpn-card sig"',
      tg("div", 'class="wpn-head"',
        tg("div", 'style="display:flex;align-items:center;gap:10px"',
          tg("span", 'class="wpn-badge r5"', "5★ Сигнатура") +
          tg("span", 'class="wpn-name"', w5.name || "Сигнатурное оружие")
        ) + r5b
      ) +
      tg("div", 'class="skill-desc-body"', formatSkillDesc(r5t))
    );

    const w4Card = w4d
      ? tg("div", 'class="wpn-card"',
          tg("div", 'class="wpn-head"',
            tg("div", 'style="display:flex;align-items:center;gap:10px"',
              tg("span", 'class="wpn-badge r4"', "4★ Бюджет") +
              tg("span", 'class="wpn-name"', w4n)
            )
          ) +
          tg("div", 'class="skill-desc-body"', formatSkillDesc(w4d))
        )
      : "";

    h = tg("div", 'class="guide-section"',
      tg("h3", "", "Рекомендуемое оружие") +
      tg("div", 'class="wpn-grid"', w5Card + w4Card));
  } else if (tab === "rituals") {
    const rList = (c.rituals || []).map((raw, index) => {
      const r = typeof raw === "string"
        ? { level: "A" + index, title: raw.split(":")[0] || ("Сознание A" + index), desc: raw }
        : (raw || {});
      const lv = String(r.level || ("A" + index)).toLowerCase().replace("a", "");
      const ico = iconTag("img/character-detail/ritual" + lv + ".png", 24);
      const cls = "ritual-item " + (r.key ? "highlight" : "");
      return tg("div", 'class="' + cls + '"',
        ico + tg("b", "", r.title) +
        tg("div", 'class="skill-desc-body" style="margin-top:6px"',
          formatSkillDesc(r.desc)));
    }).join("");

    h = tg("div", 'class="guide-section"',
      tg("h3", "", "Сознания (A0-A6)") +
      tg("div", 'class="ritual-list"', rList));
  } else if (tab === "core" && c.mindscapeCore) {
    const mc = c.mindscapeCore;
    const lv = window.core100Lvl || 0;
    const lvBtns = [["Все (LV1–3)", 0], ["LV1", 1], ["LV2", 2], ["LV3 ★", 3]].map(q =>
      tg("button", 'type="button" class="ref-btn ' + (lv === q[1] ? "active" : "") + '" onclick="switchCoreLvl(\'' + c.id + '\',' + q[1] + ')"', q[0])
    ).join("");
    const ampHtml = mc.amp
      ? tg("div", 'class="core100-amp-pill" style="margin-top:7px"', iconTag("img/core.png", 15) + "Резонанс стихии (100 ур.): " + mc.amp)
      : "";
    const gemBox = tg("div", 'class="core100-gem-box"',
      '<span class="core100-spark" style="top:4px;left:6px">✦</span>' +
      '<span class="core100-spark" style="bottom:5px;right:6px">★</span>' +
      iconTag("img/core.png", 54)
    );
    const luckySticker = '<img loading="lazy" decoding="async" src="' + encodeURI("img/stickers/Chat Stickers/s (132).png") + '" style="width:58px;height:58px;object-fit:contain;transform:rotate(4deg);flex-shrink:0" onerror="this.remove()">';
    const heroCard = tg("div", 'class="core100-hero-card"',
      gemBox +
      tg("div", 'style="flex:1;min-width:220px"',
        tg("div", 'style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px"',
          tg("span", 'style="font-size:12px;font-weight:900;color:#d92b3a"', "★ АКТИВАЦИЯ ОБРАЗА • ПОТОЛОК 100 УРОВНЯ") +
          tg("div", 'class="refine-bar"', lvBtns)
        ) +
        tg("div", 'style="font-size:15px;font-weight:900;color:#231f20;margin:4px 0"', mc.note || "") +
        ampHtml
      ) + luckySticker
    );
    const trackHtml = tg("div", 'class="core100-track"',
      tg("span", 'style="font-size:12px;font-weight:900;color:#231f20"', "🧭 Шкала Ядра:") +
      tg("span", 'class="core100-step lit"', c.id === "cherish" && mc.nodes[0] ? "LV1 • " + mc.nodes[0].name : "LV1 • Потенциал I") +
      tg("span", 'style="font-weight:900;color:#d92b3a"', "➔") +
      tg("span", 'class="core100-step ' + (lv === 0 || lv >= 2 ? "lit" : "") + '"', c.id === "cherish" && mc.nodes[1] ? "LV2 • " + mc.nodes[1].name : "LV2 • Потенциал II") +
      tg("span", 'style="font-weight:900;color:#d92b3a"', "➔") +
      tg("span", 'class="core100-step ' + (lv === 0 || lv === 3 ? "lit" : "") + '"', c.id === "cherish" && mc.nodes[2] ? "LV3 • " + mc.nodes[2].name : "LV3 • Пик 100 ур. ★")
    );
    const nodesHtml = (mc.nodes || []).map((nd, idx) =>
      tg("div", 'class="core100-node"',
        tg("div", 'style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;flex-wrap:wrap"',
          tg("div", 'style="display:flex;align-items:center;gap:8px"',
            iconTag("img/core.png", 22) + tg("b", 'style="font-size:16px;color:#231f20"', nd.name)
          ) +
          tg("span", 'class="ritual-badge ' + (idx === 1 ? "passive" : "") + '"', lv ? ("Показан LV" + lv) : "LV1 / LV2 / LV3")
        ) +
        tg("div", 'class="skill-desc-body"', fmtCoreLvDesc(nd.desc, lv)) +
        ((c.id === "cherish" && idx === 2) ? (
          '<div style="margin-top:12px;padding-top:10px;border-top:2px dashed #c8b89d">' +
            '<div style="font-size:12.5px;color:#5c4d3c;margin-bottom:8px;line-height:1.45;background:#fbf6e9;border:1.5px solid #d6c5a7;border-radius:8px;padding:8px 11px">' +
              '💡 <b>Как работает счётчик:</b> считаются <b>все накопленные за бой очки «Доблести» суммарно</b> (потраченные на «Сад обещаний» не сгорают из счётчика). На <b>A0</b> (трата по 4 очка) все 6 очков набираются к 4-му ходу, а на <b>A1+</b> (трата по 3 очка) — уже к <b>3-му ходу</b>.' +
            '</div>' +
            '<div style="overflow-x:auto">' +
              '<table style="width:100%;border-collapse:collapse;font-size:12.5px;text-align:center;background:#fffdf7;border:2px solid #231f20;border-radius:8px;overflow:hidden">' +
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
            '</div>' +
          '</div>'
        ) : "")
      )
    ).join("");
    const STUB_CORE_IDS = new Set([]); const stubWarnHtml = STUB_CORE_IDS.has(c.id) ? tg("div", 'style="background:#ffe3e6;border:2px solid #d92b3a;border-radius:10px;padding:8px 12px;margin-bottom:10px;color:#9e1924;font-weight:900;font-size:13px"', "⚠️ НЕ РАБОТАЕТ — Временные цифры, ждём точные значения 100-го уровня из игры!") : "";

    const aranNoteHtml = (c.id === "kasumi-yoshizawa" || String(c.name || "").includes("Касуми"))
      ? '<div style="margin-top:14px;background:#fffdf8;border:2px dashed #d92b3a;border-radius:12px;padding:12px 14px;display:flex;gap:12px;align-items:flex-start">' +
          '<img loading="lazy" decoding="async" src="' + encodeURI("img/emo/emo (9).png") + '" style="width:54px;height:54px;object-fit:contain;flex-shrink:0" onerror="this.remove()">' +
          '<div style="font-size:13.5px;line-height:1.45;color:#231f20">' +
            '<div style="font-weight:900;color:#d92b3a;margin-bottom:4px">✎ Заметка Аран на полях: как работают А-шки (A0–A6) и кого ставить под Аран (Люмину)?</div>' +
            '<div>• <b>Сила пробуждений (A0 → A6):</b> формула <i>«Уровень Сознания × X%»</i> напрямую умножается на твои копии Касуми. На <b>A0</b> она уже даёт <b>+70% урона Света и +70% КУ</b> себе и партнёру, на <b>A1–A2</b> заливает <b>+40–50% Атаки</b> отряду и <b>+18–24% общего урона</b> партнёру Света, а на <b>A6</b> разгоняется до безумных <b>+90% Атаки отряду</b> и <b>+48% общего урона</b> партнёру Света!</div>' +
            '<div style="margin-top:4px">• <b>Касуми Lv.100 или Близнецы (J&C) под Аран (Люмину)?</b> На <b>A0–A2</b> связка <b>Аран + J&C + Котонэ + Мику</b> остаётся сильнее и стабильнее за счёт среза защиты и бафф-Хайлайта. А вот на <b>A4–A6</b> (или в комнатах под Свет / когда J&C заняты во второй половине Мемориала) <b>Касуми Lv.100</b> раскрывается как второй полноценный гиперкерри!</div>' +
          '</div>' +
        '</div>'
      : '';
    h = tg("div", 'class="guide-section"',
      tg("h3", "", iconTag("img/core.png", 22) + "Ядро разума • 100 уровень (Mindscape Core)") +
      stubWarnHtml + heroCard + trackHtml + nodesHtml + aranNoteHtml
    );
  } else if (tab === "teams") {
    const tList = (c.teams || []).map(t =>
      tg("div", 'class="team-card"',
        tg("div", 'class="team-card-head"', tg("span", "", t.name)) +
        renderTeamMembersHtml(t.members))
    ).join("");

    h = tg("div", 'class="guide-section"',
      tg("h3", "", "Рекомендуемые отряды") +
      tg("div", 'class="ritual-list"', tList));
  }

  const headImg = '<img loading="lazy" decoding="async" src="' + encodeURI("img/character-cards/" + characterImageKey(c) + ".webp") + '" style="width:100%;height:100%;object-fit:cover;object-position:top center;border-radius:10px">';

  const starIco = iconTag("img/character-detail/star" + c.rarity + ".png", 13);
  const elPill = (c.element && c.element !== "Нет")
    ? tg("span", 'class="meta-pill"',
        iconTag(ELEMENT_ICONS[c.element], 14) + c.element +
        (c.element2 ? " / " +
          iconTag(ELEMENT_ICONS[c.element2], 14) + c.element2 : ""))
    : "";
  const rolePill = tg("span", 'class="meta-pill"',
    iconTag(ROLE_ICONS[c.role], 14) + c.role);
  const weakPill = (c.weakness && c.weakness !== "Нет")
    ? tg("span", 'class="pill-weak"', "Слабость: " + c.weakness) : "";
  const resPill = (c.resistance && c.resistance !== "Нет")
    ? tg("span", 'class="pill-res"', "Сопр.: " + c.resistance) : "";

  const head = tg("div", 'class="char-header-card"',
    tg("div", 'class="aran-avatar-wrap"' +
      ' style="width:96px;height:116px;transform:none;cursor:default"',
      headImg) +
    tg("div", 'style="flex:1"',
      tg("h2", 'style="font-size:21px"', c.name) +
      tg("div", 'style="font-size:13px;color:#5c524c;font-weight:700"',
        c.codename + " • Персона: " + (c.persona || "-")) +
      tg("div", 'class="resist-row"',
        tg("span", 'class="meta-pill"', starIco + c.rarity + "★ • " + c.banner) +
        elPill + rolePill + weakPill + resPill)
    )
  );

  const tabList = [
    ["build", "img/favicon/s (2).png", "Сборка"],
    ["weapon", "img/favicon/s (3).png", "Оружие"],
    ["skills", "img/favicon/s (4).png", "Навыки"],
    ["rituals", "img/favicon/s (1).png", "Сознания"],
    ["teams", "img/favicon/s (5).png", "Отряды"]
  ];
  if (c.mindscapeCore) tabList.push(["core", "img/core.png", "100 ур."]);
  const tabs = tg("div", 'class="guide-tabs"', tabList.map(function(q) {
    var cls = "tab-btn " + (tab === q[0] ? "active" : "");
    var ico = iconTag(q[1], 19);
    return tg("button", 'class="' + cls +
      '" onclick="switchTab(\'' + c.id + '\',\'' + q[0] + '\')"', ico + q[2]);
  }).join(""));

  const sumHtml = tg("p", 'style="font-size:13.5px;margin-bottom:12px"', c.summary);
  document.getElementById("modalContent").innerHTML = head + sumHtml + tabs + h;
  document.getElementById("modalBackdrop").hidden = false;
  document.location.hash = c.id;
}
function closeSubPages() {
  ["teamsFullPage", "tierFullPage", "gachaFullPage"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.remove();
  });
  const m = document.querySelector(".sketchbook-spread");
  if (m) m.style.display = "";
}

function openAranProfile() {
  closeSubPages();
  document.getElementById("modalBackdrop").hidden = true;
  document.location.hash = "";
  window.scrollTo(0, 0);
}

function renderChips(id, items, set, map) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = "";
  items.forEach(it => {
    const b = document.createElement("button");
    b.className = "chip" + (set.has(it) ? " active" : "");
    b.innerHTML = (map && map[it] ? iconTag(map[it], 15) : "") + it;
    b.onclick = () => {
      set.has(it) ? set.delete(it) : set.add(it);
      renderAll();
    };
    el.appendChild(b);
  });
}

function matchC(c) {
  if (HIDDEN_IDS.has(c.id)) return false;
  if (state.search) {
    const q = state.search.toLowerCase();
    const n1 = c.name.toLowerCase().indexOf(q);
    const n2 = c.codename.toLowerCase().indexOf(q);
    if (n1 === -1 && n2 === -1) return false;
  }
  if (state.element.size && !state.element.has(c.element) &&
      (!c.element2 || !state.element.has(c.element2))) return false;
  if (state.role.size && !state.role.has(c.role)) return false;
  for (const t of state.type) {
    if ([c.rarity + "★", c.banner, c.version].indexOf(t) === -1) return false;
  }
  for (const g of state.tags) {
    if (c.tags.indexOf(g) === -1) return false;
  }
  return true;
}

function renderAll() {
  renderChips("filter-element", ELEMENTS, state.element, ELEMENT_ICONS);
  renderChips("filter-role", ROLES, state.role, ROLE_ICONS);
  renderChips("filter-type", TYPES, state.type, null);
  renderChips("filter-tags", TAGS, state.tags, null);
  const list = (window.P5X_CHARACTERS || []).filter(matchC);
  document.getElementById("countLabel").textContent =
    "Зарисовок в альбоме: " + list.length;
  const g = document.getElementById("cardsGrid");
  g.innerHTML = "";

  list.forEach(c => {
    const k = characterImageKey(c);
    const card = document.createElement("article");
    card.className = "char-card";
    card.onclick = () => openGuide(c, "build", 0);

    const star = iconTag("img/character-detail/star" + c.rarity + ".png", 12);
    const banner = tg("div", 'class="char-banner rarity-' + c.rarity + '"',
      tg("span", 'class="badge-top-left"', star + c.rarity + "★ • " + c.version) +
      (c.spoiler ? tg("span", 'class="badge-top-right"', "CN/KR/TW") : "") +
      sg("img", 'src="img/character-cards/' + k + '.webp"' +
        ' onerror="this.style.display=\'none\'"')
    );

    const elHtml = (c.element && c.element !== "Нет")
      ? tg("span", 'class="meta-pill"',
          iconTag(ELEMENT_ICONS[c.element], 13) + c.element +
          (c.element2 ? " / " +
            iconTag(ELEMENT_ICONS[c.element2], 13) + c.element2 : ""))
      : "";
    const meta = tg("div", 'class="char-meta"', elHtml +
      tg("span", 'class="meta-pill"', iconTag(ROLE_ICONS[c.role], 13) + c.role));

    const body = tg("div", 'class="char-body"',
      tg("div", 'class="char-name"', c.displayName || c.name) +
      (c.enName ? tg("div", 'class="char-en"', c.enName) : "") + tg("div", 'class="char-codename"', c.codename) + meta +
      tg("div", 'class="char-tags"',
        c.tags.map(t => tg("span", 'class="tag-mini"', t)).join(""))
    );
    card.innerHTML = banner + body;
    g.appendChild(card);
  });
  if (typeof window.enhanceHomeAndCards === 'function') window.enhanceHomeAndCards();
}
var teamOnlyReadyFilter = false;
var teamRosterExpanded = false;

function openTeamsModal(sel) {
  closeSubPages();
  document.getElementById("modalBackdrop").hidden = true;
  const m = document.querySelector(".sketchbook-spread");
  if (m) m.style.display = "none";

  const tp = document.createElement("section");
  tp.id = "teamsFullPage";
  tp.className = "container";
  tp.style.cssText = "margin-top:22px;margin-bottom:48px";
  m.parentNode.insertBefore(tp, m);

  const chars = (window.P5X_CHARACTERS || []).filter(c => !HIDDEN_IDS.has(c.id));
  const owned = getOwnedRosterSet();
  const els = ["Все"].concat(ELEMENTS);
  const act = sel || "Все";
  const seen = new Set();
  const all = [];

  chars.forEach(c => (c.teams || []).forEach(t => {
    const r = String(t.members || "").trim();
    const pts = r.split("+").map(x => x.trim()).filter(Boolean);
    if (pts.length < 2 || r.includes("саппорт")) return;
    const k = pts.slice().sort().join("|");
    if (!seen.has(k)) {
      seen.add(k);
      let haveCnt = 0;
      pts.forEach(nm => {
        const fo = resolveTeamHeroObj(chars, nm);
        if (fo && owned.has(fo.id)) haveCnt++;
      });
      const leadObj = resolveTeamHeroObj(chars, pts[0]) || c;
      all.push({ element: leadObj.element || c.element, lead: leadObj.name || c.name, members: r, total: pts.length, have: haveCnt });
    }
  }));

  all.sort((a, b) => (b.have / b.total) - (a.have / a.total));
  let flt = act === "Все" ? all : all.filter(t => t.element === act);
  if (teamOnlyReadyFilter) flt = flt.filter(t => t.have >= t.total - 1);

  const tabs = tg("div", 'class="teams-el-tabs"', els.map(e => {
    const cnt = e === "Все" ? all.length : all.filter(t => t.element === e).length;
    const ico = e !== "Все" ? iconTag(ELEMENT_ICONS[e], 14) : iconTag("img/character-cards/속성_만능.png", 14);
    const cls = "chip " + (act === e ? "active" : "");
    return tg("button", 'class="' + cls + '" onclick="openTeamsModal(\'' + e + '\')"', ico + e + " (" + cnt + ")");
  }).join(""));

  const fiveStars = chars.filter(c => c.rarity === 5);
  const rosterChips = fiveStars.map(c => {
    const isOn = owned.has(c.id);
    const src = "img/character-cards/" + characterImageKey(c) + ".webp";
    return '<button type="button" class="tm-r-chip' + (isOn ? ' owned' : '') + '" onclick="toggleRosterHero(\'' + c.id + '\',\'' + act + '\')">' +
      '<img loading="lazy" decoding="async" src="' + src + '" onerror="this.remove()"><span>' + (window.aranFormatTeamHeroName ? window.aranFormatTeamHeroName(c) : c.name) + (isOn ? ' ✓' : '') + '</span></button>';
  }).join("");

  const rosterBox =
    '<div class="tm-roster-drawer">' +
      '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px">' +
        '<div>' + iconTag("img/favicon/s (1).png", 17) + '<b style="font-size:15px;color:#231f20">Мой ростер Фантомов (4★ отмечены автоматически)</b> ' +
        '<span style="font-size:12.5px;color:#5c524c">— нажимай на своих 5★, чтобы увидеть готовые пачки!</span></div>' +
        '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
          '<button type="button" class="btn-sketch" style="font-size:12.5px;padding:4px 10px;' + (teamOnlyReadyFilter ? 'background:#1e8449 !important;color:#fff !important' : '') + '" onclick="teamOnlyReadyFilter=!teamOnlyReadyFilter;openTeamsModal(\'' + act + '\')">' +
            (teamOnlyReadyFilter ? '✓ Показаны собранные / 3 из 4' : 'Фильтр: мои (3–4 из 4)') +
          '</button>' +
          '<button type="button" class="btn-sketch" style="font-size:12.5px;padding:4px 10px" onclick="teamRosterExpanded=!teamRosterExpanded;openTeamsModal(\'' + act + '\')">' +
            (teamRosterExpanded ? '▲ Свернуть список 5★' : '▼ Отметить моих 5★ (' + fiveStars.length + ')') +
          '</button>' +
        '</div>' +
      '</div>' +
      (teamRosterExpanded ? '<div class="tm-roster-grid">' + rosterChips + '</div>' : '') +
    '</div>';

  const cards = flt.map((t, i) => {
    const mCls = t.have >= t.total ? "full" : (t.have >= t.total - 1 ? "near" : "low");
    const mTxt = t.have >= t.total ? ("✓ " + t.have + " из " + t.total + " (Готов!)") : (t.have + " из " + t.total);
    return tg("div", 'class="team-card"',
      tg("div", 'class="team-card-head"',
        tg("span", "", iconTag(ELEMENT_ICONS[t.element], 16) + "Связка #" + (i + 1) + " • Вокруг: " + t.lead) +
        tg("div", 'style="display:flex;gap:6px;align-items:center"',
          '<span class="tm-match-pill ' + mCls + '">' + mTxt + '</span>' +
          tg("span", 'class="meta-pill"', t.element)
        )
      ) +
      renderTeamMembersHtml(t.members)
    );
  }).join("") || '<div class="hand-note">Нет отрядов под выбранный фильтр — сними фильтр или отметь больше героев в ростере!</div>';

  const SUB_PAIRS = [
    ["아야카", "리코·매화", "Аналог баффера атаки и критов (чуть меньше заряда HL)"],
    ["후타바", "리코", "Доступный 4★ Навигатор со срезом защиты и уроном по слабостям"],
    ["마나카", "카요", "Бюджетный Навигатор на бафф Атаки и стихийного урона"],
    ["미나미", "루페르", "Надёжный 4★ Хилл отряда с баффом Атаки и Поджогом"],
    ["유키 마코토", "안", "Огненный ДД под пачки с Поджогом (меньше соло-пенетрации)"],
    ["마사키", "슌", "Бесплатный 4★ Защитник со срезом защиты и лечением"]
  ];

  const subsHtml = SUB_PAIRS.map(pair => {
    const c1 = chars.find(x => x.id === pair[0] || x.imgKey === pair[0]);
    const c2 = chars.find(x => x.id === pair[1] || x.imgKey === pair[1]);
    if (!c1 || !c2) return "";
    return '<div class="tm-sub-pair">' +
      '<div class="tm-sub-row">' +
        '<div class="tm-sub-unit" onclick="openGuideById(\'' + c1.id + '\')"><img loading="lazy" decoding="async" src="img/character-cards/' + characterImageKey(c1) + '.webp"><span>' + (window.aranFormatTeamHeroName ? window.aranFormatTeamHeroName(c1) : c1.name) + '</span></div>' +
        '<span style="font-weight:900;color:#d92b3a;font-size:18px">➔</span>' +
        '<div class="tm-sub-unit" onclick="openGuideById(\'' + c2.id + '\')"><img loading="lazy" decoding="async" src="img/character-cards/' + characterImageKey(c2) + '.webp"><span>' + (window.aranFormatTeamHeroName ? window.aranFormatTeamHeroName(c2) : c2.name) + '</span></div>' +
      '</div>' +
      '<div style="font-size:12px;color:#5c524c;line-height:1.3">✎ ' + pair[2] + '</div>' +
    '</div>';
  }).join("");

  const subsBlock =
    '<div class="tm-subs-sheet">' +
      '<h3 style="font-size:24px;color:#d92b3a;margin:0 0 4px">' + iconTag("img/favicon/s (2).png", 20) + 'Шпаргалка Мотохи и Аран: чем заменить Фантома</h3>' +
      '<div style="font-size:13.5px;color:#4a403a">Если нет лимитированного 5★ героя из мета-связки — вот проверенные замены на ту же роль:</div>' +
      '<div class="tm-subs-grid">' + subsHtml + '</div>' +
    '</div>';

  const backBtn = tg("button", 'class="btn-sketch" onclick="closeSubPages()"', "← Вернуться в альбом");
  tp.innerHTML = tg("div", 'class="page-sheet"',
    tg("div", 'class="tape-strip"', "") +
    tg("div", 'style="margin-bottom:12px"', backBtn) +
    tg("h2", 'style="font-size:22px;margin-bottom:10px"', iconTag("img/favicon/s (5).png", 22) + "Мета-отряды и связки по стихиям") +
    rosterBox + tabs + tg("div", "", cards) + subsBlock
  );
  if (typeof window.aranMountComboGen === "function") window.aranMountComboGen();
  window.scrollTo(0, 0);
}

const TIER_META = [
  { key: "SS", title: "SS", sub: "Имба / Мета", color: "#d92b3a" },
  { key: "S", title: "S", sub: "Топ-выбор", color: "#e67e22" },
  { key: "A", title: "A", sub: "Сильные", color: "#eab308" },
  { key: "B", title: "B", sub: "Ситуативно", color: "#2e86de" },
  { key: "C", title: "C", sub: "Нишевые", color: "#636e72" }
];

const DEFAULT_TIERS = {
  "aran-linhua": "SS", "아란·서리꽃": "SS", "아야카·여름": "SS", "안·댄싱 스타": "SS",
  "미쿠": "SS", "모르가나·댄싱 스타": "A", "렌·댄싱 스타": "SS",
  "아이기스": "SS", "모토하·청광": "SS", "아란": "A",
  "코로마루": "S", "나루미": "SS", "준페이": "A", "J&C": "SS",
  "슌·프론티어": "A", "쇼키·암야": "S", "후카": "SS",
  "미츠루": "A", "YUI·스텔라": "A", "카타야마": "A",
  "미유·여름": "A", "미나미·여름": "S", "이치고": "B",
  "사나다": "A", "유카리": "S", "유키 마코토": "S",
  "마나카": "SS", "아야카": "S", "후타바": "S", "렌": "B",
  "이치고·여름": "SS", "마유미": "A", "아케치": "B", "미오": "C",
  "야오링·사자무": "S", "리코·매화": "S", "카스미": "B",
  "루우나": "S", "몽타뉴·백조": "S", "하루": "A", "마사키": "S",
  "키라": "A", "토모코·여름": "A", "모토하·여름": "S",
  "리코": "B", "유우미": "A", "마코토": "A", "치즈코": "B",
  "미나미": "S", "원더": "S", "쇼키": "A", "유스케": "SS",
  "YUI": "B", "레오": "B", "카요": "B", "루페르": "C",
  "야오링": "C", "안": "B", "슌": "C", "모르가나": "C",
  "몽타뉴": "B", "미유": "B", "세이지": "B", "유키미": "C",
  "키요시": "B", "토모코": "C", "하루나": "B", "모토하": "C",
  "류지": "B", "토시야": "C", "코토네": "SS"
};

let tierMode = "official";
let tierRoleFilter = "Все";
let customTierMap = null;
let draggedCharId = null;

function getCustomTiers() {
  if (customTierMap) return customTierMap;
  try {
    const s = localStorage.getItem("p5x_custom_tiers_v1");
    if (s) return (customTierMap = JSON.parse(s));
  } catch (e) {}
  return (customTierMap = Object.assign({}, DEFAULT_TIERS));
}

function onTierDragStart(ev, id) {
  draggedCharId = id;
}

function onTierDrop(ev, t) {
  ev.preventDefault();
  if (!draggedCharId || tierMode !== "builder") return;
  const m = getCustomTiers();
  m[draggedCharId] = t;
  try {
    localStorage.setItem("p5x_custom_tiers_v1", JSON.stringify(m));
  } catch (e) {}
  draggedCharId = null;
  openTierModal();
}
function openTierModal() {
  if (typeof closeSubPages === "function") closeSubPages();
  ["draftsFullPage", "contactsFullPage", "galleryFullPage", "revelationsFullPage", "calendarFullPage", "gachaFullPage"].forEach(function(id) {
    var el = document.getElementById(id);
    if (el) el.style.display = "none";
  });
  var spread = document.querySelector(".sketchbook-spread");
  if (spread) spread.style.display = "none";

  var tp = document.getElementById("tierFullPage");
  if (!tp) {
    tp = document.createElement("section");
    tp.id = "tierFullPage";
    tp.className = "page-sheet";
    (document.querySelector("main.container") || document.body).appendChild(tp);
  }
  tp.style.display = "block";

  var FORM_TAG = {
    "aran-linhua": "Люмина", "아란·서리꽃": "Люмина", "아란": "4★",
    "모토하·청광": "Афина", "모토하·여름": "Лето", "모토하": "4★",
    "아야카·여름": "Лето", "이치고·여름": "Лето", "미나미·여름": "Лето",
    "미유·여름": "Лето", "토모코·여름": "Лето",
    "안·댄싱 스타": "P5D", "렌·댄싱 스타": "P5D", "모르가나·댄싱 스타": "P5D",
    "쇼키·암야": "Ночь", "슌·프론티어": "Фронтир", "YUI·스텔라": "Стелла",
    "야오링·사자무": "Танец льва", "리코·매화": "Слива", "몽타뉴·백조": "Лебедь",
    "코토네": "P3P", "유키 마코토": "P3R", "유카리": "P3R", "사나다": "P3R",
    "미츠루": "P3R", "후카": "P3R", "준페이": "P3R", "아이기스": "P3R", "코로마루": "P3R"
  };

  var ROLE_PER_ICON = {
    "Хилл": "img/persona/per (12).png",
    "Дебаффер": "img/persona/per (13).png",
    "Соло": "img/persona/per (14).png",
    "Защита": "img/persona/per (15).png",
    "Танк": "img/persona/per (15).png",
    "Баффер": "img/persona/per (16).png",
    "Аое": "img/persona/per (17).png",
    "Навигатор": "img/favicon/s (6).png",
    "Автономия": "img/favicon/s (7).png"
  };

  var FALLBACK_TIERS = {
    "aran-linhua": "SS", "아란·서리꽃": "SS", "모토하·청광": "SS", "코토네": "SS",
    "이치고": "SS", "아야카": "SS", "안·댄싱 스타": "SS", "유키 마코토": "SS",
    "후카": "SS", "마나카": "SS", "미츠루": "SS", "나루미": "SS", "미오": "SS",
    "아케치": "S", "카스미": "S", "리코·매화": "S", "야오링·사자무": "S",
    "쇼키·암야": "S", "슌·프론티어": "S", "YUI·스텔라": "S", "유카리": "S",
    "사나다": "S", "아이기스": "S", "준페이": "S", "코로마루": "S",
    "모토하·여름": "S", "아야카·여름": "S", "이치고·여름": "S", "미나미·여름": "S",
    "후타바": "S", "하루": "S", "마코토": "S", "마사키": "S", "루우나": "S", "몽타뉴·백조": "S"
  };

  var isB = (window.tierMode === "builder");
  var roleFlt = window.tierRoleFilter || "Все";
  var chars = (window.P5X_CHARACTERS || []).filter(function(c) {
    return !(window.HIDDEN_IDS && window.HIDDEN_IDS.has(c.id)) && c.id !== "원더";
  });

  var savedCustom = {};
  try { savedCustom = JSON.parse(localStorage.getItem("p5x_custom_tiers_v2") || "{}"); } catch (e) {}

  function getTierOf(c) {
    if (isB && savedCustom[c.id]) return savedCustom[c.id];
    var dt = window.DEFAULT_TIERS || {};
    return dt[c.id] || dt[c.imgKey] || FALLBACK_TIERS[c.id] || FALLBACK_TIERS[c.imgKey] || (c.rarity === 5 ? "A" : "B");
  }

  window.aranSetBuilderTier = function(cid, rk) {
    savedCustom[cid] = rk;
    localStorage.setItem("p5x_custom_tiers_v2", JSON.stringify(savedCustom));
    openTierModal();
  };

  var rolesList = ["Все", "Аое", "Соло", "Баффер", "Дебаффер", "Хилл", "Защита", "Навигатор", "Автономия"];
  var rolesHtml = rolesList.map(function(r) {
    var ico = ROLE_PER_ICON[r] ? '<img loading="lazy" decoding="async" src="' + encodeURI(ROLE_PER_ICON[r]) + '" style="width:15px;height:15px;vertical-align:-3px;margin-right:4px">' : '';
    return '<button type="button" class="tab-btn ' + (roleFlt === r ? 'active' : '') + '" onclick="window.tierRoleFilter=\'' + r + '\';openTierModal()">' + ico + r + '</button>';
  }).join("");

  var metas = [
    { key: "SS", title: "SS", sub: "Имба / Мета", color: "#d92b3a" },
    { key: "S", title: "S", sub: "Топ-выбор", color: "#e67e22" },
    { key: "A", title: "A", sub: "Сильные", color: "#d4a017" },
    { key: "B", title: "B", sub: "Ситуативно", color: "#2e86de" },
    { key: "C", title: "C", sub: "Нишевые", color: "#636e72" }
  ];

  var rowsHtml = metas.map(function(t) {
    var ls = chars.filter(function(c) {
      return getTierOf(c) === t.key && (roleFlt === "Все" || c.role === roleFlt);
    });
    var cards = ls.map(function(c) {
      var fTag = FORM_TAG[c.id] || FORM_TAG[c.imgKey] || "";
      var src = "img/character-cards/" + (c.imgKey || c.id) + ".webp";
      var elSrc = (window.ELEMENT_ICONS && window.ELEMENT_ICONS[c.element]) || "";
      var roleSrc = ROLE_PER_ICON[c.role] || "";
      var act = isB
        ? 'draggable="true" ondragstart="event.dataTransfer.setData(\'text/plain\',\'' + c.id + '\')"'
        : 'onclick="openGuideById(\'' + c.id + '\')"';
      var bBar = isB
        ? '<div class="sk-builder-bar">' + ["SS","S","A","B","C"].map(function(rk) {
            return '<button type="button" class="sk-b-btn' + (rk === t.key ? ' cur' : '') + '" onclick="event.stopPropagation();aranSetBuilderTier(\'' + c.id + '\',\'' + rk + '\')">' + rk + '</button>';
          }).join("") + '</div>'
        : '';
      return '<div class="sk-tcard tier-card' + (t.key === "SS" ? " is-ss" : "") + '" ' + act + ' title="' + c.name + (fTag ? " (" + fTag + ")" : "") + ' • ' + c.role + '">' +
        '<img loading="lazy" decoding="async" class="sk-tcard-img" src="' + src + '" onerror="this.style.display=\'none\'">' +
        (elSrc ? '<img loading="lazy" decoding="async" class="sk-tcard-el" src="' + elSrc + '" onerror="this.remove()">' : '') +
        (roleSrc ? '<img loading="lazy" decoding="async" class="sk-tcard-role" src="' + encodeURI(roleSrc) + '" onerror="this.remove()">' : '') +
        
        '<div class="sk-tcard-name">' + c.name + '</div>' + bBar + '</div>';
    }).join("");
    var drop = isB ? 'ondragover="event.preventDefault()" ondrop="event.preventDefault();var id=event.dataTransfer.getData(\'text/plain\');if(id)aranSetBuilderTier(id,\'' + t.key + '\')"' : '';
    return '<div class="tier-row"><div class="tier-label" style="background:' + t.color + '">' + t.title + '<small>' + t.sub + '</small></div><div class="tier-drop" ' + drop + '>' + cards + '</div></div>';
  }).join("");

  tp.innerHTML =
    '<div class="tape-strip"></div>' +
    '<div class="tier-toolbar" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px">' +
      '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">' +
        '<button type="button" class="btn-sketch" onclick="closeSubPages()">← Вернуться в альбом</button>' +
        '<button type="button" class="tab-btn ' + (!isB ? 'active' : '') + '" onclick="window.tierMode=\'official\';openTierModal()">🏆 Тир-лист Aran Studio</button>' +
        '<button type="button" class="tab-btn ' + (isB ? 'active' : '') + '" onclick="window.tierMode=\'builder\';openTierModal()">🛠 Конструктор</button>' +
        (isB ? '<button type="button" class="tab-btn" style="background:#ffe8eb !important;color:#d92b3a !important;border-color:#d92b3a !important" onclick="localStorage.removeItem(\'p5x_custom_tiers_v2\');openTierModal()">↺ Сбросить</button>' : '') +
      '</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:6px">' + rolesHtml + '</div>' +
    '</div>' +
    '<div class="tier-board">' + rowsHtml + '</div>' +
    '<div style="margin-top:14px;background:#fffdf8;border:2px dashed #d92b3a;border-radius:12px;padding:10px 14px;font-size:13.5px;color:#231f20">' +
      '<b style="color:#d92b3a">✎ Заметка Меропе и Аран на полях:</b> «Рейтинг составлен для эндгейма и Мемориала. Любой любимый Фантом из строк B и C спокойно проходит сюжет!»' +
    '</div>';

  if (typeof window.aranEnhanceTierNow === "function") window.aranEnhanceTierNow();
}
var gachaState = {
  jewels: 4800, platTickets: 12, wpnCoins: 5,
  charPity: 25, wpnPity: 10, guaranteed5050: false,
  daysLeft: 25, daily: true, monthlyCard: true, battlePass: false, endgame: true,
  patchEvents: true, cognigemCashback: true, bannerPityCap: 80,
  luckScenario: "avg", tlServer: "glb", targetTitle: "Мотоха (Афина) • Глава 5"
};

var lufellCalc = { tab: "jewels", buf: "", acc: null, op: null };

function lufellCalcTab(t) {
  lufellCalc.tab = t;
  lufellCalc.buf = String(gachaState[t] || 0);
  lufellCalc.acc = null;
  lufellCalc.op = null;
  openGachaModal();
}

function lufellCalcKey(k) {
  var t = lufellCalc.tab;
  if (k === "C") {
    lufellCalc.buf = "0"; lufellCalc.acc = null; lufellCalc.op = null;
    gachaState[t] = 0;
  } else if (k === "BS") {
    lufellCalc.buf = lufellCalc.buf.length > 1 ? lufellCalc.buf.slice(0, -1) : "0";
    gachaState[t] = parseInt(lufellCalc.buf, 10) || 0;
  } else if (k === "+" || k === "-") {
    lufellCalc.acc = parseInt(lufellCalc.buf || gachaState[t] || 0, 10) || 0;
    lufellCalc.op = k;
    lufellCalc.buf = "";
  } else if (k === "=") {
    var curV = parseInt(lufellCalc.buf || 0, 10) || 0;
    if (lufellCalc.acc !== null && lufellCalc.op) {
      curV = lufellCalc.op === "+" ? (lufellCalc.acc + curV) : Math.max(0, lufellCalc.acc - curV);
    }
    lufellCalc.buf = String(curV); lufellCalc.acc = null; lufellCalc.op = null;
    gachaState[t] = curV;
  } else {
    if (lufellCalc.buf === "0") lufellCalc.buf = "";
    if (lufellCalc.buf.length < 7) lufellCalc.buf += k;
    gachaState[t] = parseInt(lufellCalc.buf, 10) || 0;
  }
  openGachaModal();
}

function updGacha(key, val) {
  gachaState[key] = val;
  openGachaModal();
}

function selectGachaBannerTarget(title, startStr, daysDur, patchesAhead) {
  var now = new Date();
  var p = String(startStr).split("-").map(Number);
  var stDt = new Date(p[0], p[1] - 1, p[2], 12, 0, 0);
  var dur = daysDur || (gachaState.tlServer === "glb" ? 14 : 21);
  var endDt = new Date(p[0], p[1] - 1, p[2] + dur, 12, 0, 0);
  var targetDt = now < stDt ? endDt : (now <= endDt ? endDt : stDt);
  gachaState.targetTitle = title;
  gachaState.daysLeft = Math.max(1, Math.ceil((targetDt.getTime() - now.getTime()) / 86400000));
  gachaState.patchEvents = patchesAhead > 0;
  openGachaModal();
}

function openGachaModal() {
  if (typeof closeSubPages === "function") closeSubPages();
  ["draftsFullPage", "contactsFullPage", "galleryFullPage", "revelationsFullPage", "calendarFullPage", "tierFullPage"].forEach(function(id) {
    var el = document.getElementById(id);
    if (el) el.style.display = "none";
  });
  var spread = document.querySelector(".sketchbook-spread");
  if (spread) spread.style.display = "none";

  var gp = document.getElementById("gachaFullPage");
  if (!gp) {
    gp = document.createElement("section");
    gp.id = "gachaFullPage";
    gp.className = "page-sheet";
    (document.querySelector("main.container") || document.body).appendChild(gp);
  }
  gp.style.display = "block";

  var s = gachaState;
  var icoJewel = '<img loading="lazy" decoding="async" src="img/meta_jewel.png" style="width:15px;height:15px;vertical-align:-3px">';
  var icoTicket = '<img loading="lazy" decoding="async" src="img/ticket_plat.png" style="width:15px;height:15px;vertical-align:-3px">';
  var icoCoin = '<img loading="lazy" decoding="async" src="img/milicoin.png" style="width:15px;height:15px;vertical-align:-3px">';

  var days = Math.max(0, Number(s.daysLeft) || 0);
  var patchesCount = Math.max(0, Math.round(days / 21));

  var futureGems = (s.daily ? days * 80 : 0) +
                   (s.monthlyCard ? days * 100 : 0) +
                   (s.battlePass ? Math.floor(days * 1300 / 42) : 0) +
                   (s.endgame ? Math.floor(days / 14) * 650 : 0) +
                   (s.patchEvents ? Math.max(1, patchesCount) * 6000 : 0);
  var futureTickets = s.battlePass ? Math.floor(days * 5 / 42) : 0;

  var baseCharPulls = Math.floor((Number(s.jewels) || 0) / 150) + (Number(s.platTickets) || 0) + Math.floor(futureGems / 150) + futureTickets;
  var cashbackPulls = s.cognigemCashback ? Math.floor(baseCharPulls * 0.09) : 0;
  var totalCharPulls = baseCharPulls + cashbackPulls;
  var totalWpnPulls = Math.floor((Number(s.jewels) || 0) / 100) + (Number(s.wpnCoins) || 0) + Math.floor(futureGems / 100);

  var pityCap = Number(s.bannerPityCap) === 110 ? 110 : 80;
  var pityCur = Math.min(pityCap, Math.max(0, Number(s.charPity) || 0));
  var needOne5 = Math.max(0, pityCap - pityCur);
  var needHard = s.guaranteed5050 ? needOne5 : (needOne5 + pityCap);
  var needTarget = s.luckScenario === "best" ? needOne5 : (s.luckScenario === "worst" ? needHard : Math.round((needOne5 + needHard) / 2));
  var diff = totalCharPulls - needTarget;

  var aranImg = encodeURI(diff >= 0 ? "img/emo/emo (9).png" : (diff >= -25 ? "img/emo/emo (5).png" : "img/emo/emo (1).png"));
  var verdictCls = diff >= 0 ? "ag-verdict-box" : (diff >= -25 ? "ag-verdict-box warn" : "ag-verdict-box low");
  var aranMsg = diff >= 0
    ? "«Ура-а! У тебя уже набирается <b>" + totalCharPulls + " круток</b> (а с учётом открутки <b>" + pityCur + "/" + pityCap + "</b> этого точно хватит на <b>" + s.targetTitle + "</b>)! Я уже приклеила победную звёздочку в наш альбом ♥»"
    : (diff >= -25
      ? "«Совсем чуть-чуть осталось! До цели <b>«" + s.targetTitle + "»</b> не хватает всего <b>" + Math.abs(diff) + " круток</b> — закрывай ежедневки и ивенты, мы точно успеем собрать!»"
      : "«Не расстраивайся, я всё записала в блокнот! Пока не хватает <b>" + Math.abs(diff) + " круток</b> до <b>«" + s.targetTitle + "»</b> — отмечай ивенты патчей и кэшбэк, потихоньку накопим!»");

  var _evList = (typeof P5X_BANNER_EVENTS !== "undefined" ? P5X_BANNER_EVENTS : (window.P5X_BANNER_EVENTS || []));
  var _chList = (typeof P5X_CHARACTERS !== "undefined" ? P5X_CHARACTERS : (window.P5X_CHARACTERS || []));
  var rawEvs = _evList.filter(function(e) { return (Array.isArray(e) ? e[0] : e.server) === s.tlServer && !(Array.isArray(e) ? e[7] : e.isRerun); });
  rawEvs = rawEvs.map(function(e) { return Array.isArray(e) ? e : [e.server, e.date, e.ver, e.title, e.charKey, e.days || 21, e.sub || "", false]; });
  var nowDt = new Date();
  var upcoming = rawEvs.filter(function(e) {
    var p = String(e[1]).split("-").map(Number);
    return new Date(p[0], p[1] - 1, p[2] + (e[5] || 14), 12, 0, 0) >= nowDt;
  });
  if (s.tlServer === "glb" && upcoming.length < 7) {
    upcoming = upcoming.concat([
      ["glb","2026-12-31","5.0.2","Айгис (P3R)","아이기스",14,"Прогноз после Главы 5",false],
      ["glb","2027-01-21","5.1.1","Рен (Starlight)","렌·댄싱 스타",14,"Коллаб P5D",false],
      ["glb","2027-02-11","5.1.2","Моргана (Starlight)","모르가나·댄싱 스타",14,"Коллаб P5D",false],
      ["glb","2027-03-04","5.2.1","Хацунэ Мику","미쿠",14,"Спец-коллаб",false],
      ["glb","2027-03-25","5.2.2","Энн (Starlight)","안·댄싱 스타",14,"Коллаб P5D",false],
      ["glb","2027-04-15","5.3.1","Аяка Сакаи (Лето)","아야카·여름",14,"Летний ивент",false],
      ["glb","2027-05-06","5.5.1","Аран Хирано (Люмина)","aran-linhua",14,"Долгожданный дебют",false]
    ]);
  }
  if (s.tlServer === "kr" && upcoming.length < 7) {
    upcoming = upcoming.concat([
      ["kr","2027-01-15","5.7.1","Следующий баннер KR","elizabeth",21,"Ожидается после патча 5.6.1",false]
    ]);
  }
  upcoming = upcoming.slice(0, 9);

  var tlCardsHtml = upcoming.map(function(e, idx) {
    var p = String(e[1]).split("-").map(Number);
    var stD = new Date(p[0], p[1] - 1, p[2], 12, 0, 0);
    var dDiff = Math.ceil((stD.getTime() - nowDt.getTime()) / 86400000);
    var dBadge = dDiff <= 0 ? "🔥 В игре!" : ("D-" + dDiff + " • " + String(p[2]).padStart(2,"0") + "." + String(p[1]).padStart(2,"0"));
    var chObj = _chList.find(function(c) { return c.id === e[4] || c.imgKey === e[4]; });
    var imgKey = chObj ? characterImageKey(chObj) : e[4];
    var imgSrc = "img/character-cards/" + encodeURIComponent(imgKey) + ".webp";
    var isSel = (s.targetTitle === e[3]);
    var escTitle = e[3].replace(/'/g, "\\'");
    var defDur = s.tlServer === "glb" ? 14 : 21;
    return '<div class="ag-tl-card' + (isSel ? ' selected' : '') + '" onclick="selectGachaBannerTarget(\'' + escTitle + '\',\'' + e[1] + '\',' + (e[5] || defDur) + ',' + (idx + 1) + ')">' +
      '<div class="ag-tl-dtag">' + dBadge + '</div>' +
      '<img loading="lazy" decoding="async" class="ag-tl-ava" src="' + imgSrc + '" onerror="this.src=\'img/aran_logo.png\'">' +
      '<div class="ag-tl-name">' + e[3] + '</div>' +
      '<div class="ag-tl-reward">+6 000 ' + icoJewel + ' за патч</div>' +
    '</div>';
  }).join("");
  gp.innerHTML =
    '<div class="tape-strip"></div>' +
    '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px">' +
      '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">' +
        '<button type="button" class="btn-sketch" onclick="closeSubPages()">← Назад в альбом</button>' +
        '<h2 style="font-size:21px;font-weight:900">🧮 Планировщик круток Луфеля и Аран</h2>' +
      '</div>' +
      '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
        '<button type="button" class="btn-sketch" style="font-size:12.5px;padding:4px 9px" onclick="updGacha(\'jewels\',(Number(gachaState.jewels)||0)+1500)">+10 круток (1 500 ' + icoJewel + ')</button>' +
        '<button type="button" class="btn-sketch" style="font-size:12.5px;padding:4px 9px" onclick="updGacha(\'jewels\',(Number(gachaState.jewels)||0)+12000)">+80 гарант (12 000 ' + icoJewel + ')</button>' +
        '<button type="button" class="btn-sketch" style="font-size:12.5px;padding:4px 9px" onclick="updGacha(\'jewels\',(Number(gachaState.jewels)||0)+10500)">+70 оружие (10 500 ' + icoJewel + ')</button>' +
        '<button type="button" class="btn-sketch" style="font-size:12.5px;padding:4px 9px;background:#ffe8eb !important;border-color:#d92b3a !important;color:#d92b3a !important;font-weight:900" onclick="updGacha(\'jewels\',0)">✕ Сброс</button>' +
      '</div>' +
    '</div>' +
    '<div class="ag-care-hero">' +
      '<img loading="lazy" decoding="async" src="' + aranImg + '" class="ag-care-sticker">' +
      '<div style="flex:1;min-width:240px">' +
        '<div style="font-size:12.5px;font-weight:900;color:#d92b3a;margin-bottom:3px">✎ ЗАМЕТКА ОТ АРАН И ЛУФЕЛЯ • ЦЕЛЬ: ' + s.targetTitle.toUpperCase() + '</div>' +
        '<div style="font-size:14.5px;color:#231f20;line-height:1.4">' + aranMsg + '</div>' +
      '</div>' +
    '</div>' +
    '<div class="ag-timeline-box">' +
      '<div class="ag-tape-top"></div>' +
      '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px">' +
        '<div style="font-weight:900;font-size:15px">📌 Вклеенное расписание баннеров — нажми на героя, чтобы копить на него:</div>' +
        '<div style="display:flex;gap:6px">' +
          '<button type="button" class="tab-btn ' + (s.tlServer === 'glb' ? 'active' : '') + '" onclick="updGacha(\'tlServer\',\'glb\')">🌍 Global</button>' +
          '<button type="button" class="tab-btn ' + (s.tlServer === 'kr' ? 'active' : '') + '" onclick="updGacha(\'tlServer\',\'kr\')">🇰🇷 Корея (KR)</button>' +
          '<button type="button" class="tab-btn ' + (s.tlServer === 'cn' ? 'active' : '') + '" onclick="updGacha(\'tlServer\',\'cn\')">🇨🇳 Китай (CN)</button>' +
        '</div>' +
      '</div>' +
      '<div class="ag-tl-scroll">' + tlCardsHtml + '</div>' +
    '</div>' +
    '<div class="ag-grid-2">' +
      '<div class="ag-card-sheet">' +
        '<h3 style="margin-bottom:8px;font-size:16px">🦉 Карманный калькулятор Луфеля</h3>' +
        '<div class="ag-pcalc-box">' +
          '<div class="ag-pcalc-tabs">' +
            '<button type="button" class="ag-pcalc-tab ' + (lufellCalc.tab === "jewels" ? "active" : "") + '" onclick="lufellCalcTab(\'jewels\')">' + icoJewel + ' Самоцветы</button>' +
            '<button type="button" class="ag-pcalc-tab ' + (lufellCalc.tab === "platTickets" ? "active" : "") + '" onclick="lufellCalcTab(\'platTickets\')">' + icoTicket + ' Билеты</button>' +
            '<button type="button" class="ag-pcalc-tab ' + (lufellCalc.tab === "wpnCoins" ? "active" : "") + '" onclick="lufellCalcTab(\'wpnCoins\')">' + icoCoin + ' Монеты</button>' +
          '</div>' +
          '<div class="ag-pcalc-screen"><small>' + (lufellCalc.tab === "jewels" ? "МЕТА-САМОЦВЕТЫ (150 = 1 кр.)" : (lufellCalc.tab === "platTickets" ? "ПЛАТИНОВЫЕ БИЛЕТЫ" : "ОРУЖЕЙНЫЕ МОНЕТЫ")) + (lufellCalc.op ? (" • " + lufellCalc.acc + " " + lufellCalc.op) : "") + '</small><b>' + (lufellCalc.buf !== "" ? lufellCalc.buf : (s[lufellCalc.tab] || 0)) + '</b></div>' +
          '<div class="ag-pcalc-keys">' +
            ["7","8","9","C","4","5","6","BS","1","2","3","+","0","-","="].map(function(k) {
              var cls = k === "C" ? "clr" : (k === "=" ? "ok" : ((k === "+" || k === "-" || k === "BS") ? "op" : ""));
              var lbl = k === "BS" ? "⌫" : k;
              return '<button type="button" class="ag-pkey ' + cls + '" onclick="lufellCalcKey(\'' + k + '\')">' + lbl + '</button>';
            }).join("") +
          '</div>' +
        '</div>' +
        '<h3 style="margin-bottom:6px;font-size:15px">' + icoJewel + ' Твои запасы и открутка</h3>' +
        '<div class="ag-inp-row"><span>' + icoJewel + ' Мета-самоцветы</span><input type="number" min="0" value="' + s.jewels + '" onchange="updGacha(\'jewels\',this.value)"></div>' +
        '<div class="ag-inp-row"><span>' + icoTicket + ' Платиновые билеты</span><input type="number" min="0" value="' + s.platTickets + '" onchange="updGacha(\'platTickets\',this.value)"></div>' +
        '<div class="ag-inp-row"><span>' + icoCoin + ' Оружейные монеты</span><input type="number" min="0" value="' + s.wpnCoins + '" onchange="updGacha(\'wpnCoins\',this.value)"></div>' +
        '<div class="ag-inp-row"><span>🎯 Откручено в баннере (из ' + pityCap + ')</span><input type="number" min="0" max="' + pityCap + '" value="' + Math.min(pityCap, Math.max(0, Number(s.charPity) || 0)) + '" onchange="updGacha(\'charPity\',this.value)"></div>' +
        '<div style="font-size:12.5px;font-weight:800;color:#5c524c;margin-top:6px">🎟️ Тип баннера: ' +
          '<button type="button" class="ag-scen-btn ' + (pityCap === 80 ? 'active' : '') + '" onclick="updGacha(\'bannerPityCap\',80)">80</button>' +
          '<button type="button" class="ag-scen-btn ' + (pityCap === 110 ? 'active' : '') + '" onclick="updGacha(\'bannerPityCap\',110)">110</button>' +
        '</div>' +
        '<label class="ag-chk-pill" style="margin-top:8px"><span>⭐ Следующий 5★ — 100% гарант (после проигрыша)</span><input type="checkbox" ' + (s.guaranteed5050 ? 'checked' : '') + ' onchange="updGacha(\'guaranteed5050\',this.checked)"></label>' +
        '<div style="font-size:12.5px;font-weight:800;color:#5c524c;margin-top:6px">🎲 Настрой удачи Луфеля:</div>' +
        '<div class="ag-scen-row">' +
          '<button type="button" class="ag-scen-btn ' + (s.luckScenario === 'best' ? 'active' : '') + '" onclick="updGacha(\'luckScenario\',\'best\')">🍀 Везунчик (80)</button>' +
          '<button type="button" class="ag-scen-btn ' + (s.luckScenario === 'avg' ? 'active' : '') + '" onclick="updGacha(\'luckScenario\',\'avg\')">⚖️ Реалист</button>' +
          '<button type="button" class="ag-scen-btn ' + (s.luckScenario === 'worst' ? 'active' : '') + '" onclick="updGacha(\'luckScenario\',\'worst\')">💀 Худший (160)</button>' +
        '</div>' +
      '</div>' +
      '<div class="ag-card-sheet">' +
        '<h3 style="margin-bottom:8px;font-size:16px">📅 План накоплений на <b>' + days + ' дн.</b></h3>' +
        '<div class="ag-inp-row" style="margin-bottom:8px"><span>⏳ Дней до выбранного баннера</span><input type="number" min="0" value="' + days + '" onchange="updGacha(\'daysLeft\',this.value)"></div>' +
        '<label class="ag-chk-pill"><span>☀️ Ежедневные задания (+80 ' + icoJewel + '/день)</span><input type="checkbox" ' + (s.daily ? 'checked' : '') + ' onchange="updGacha(\'daily\',this.checked)"></label>' +
        '<label class="ag-chk-pill"><span>🌙 Подписка Marthym (+100 ' + icoJewel + '/день)</span><input type="checkbox" ' + (s.monthlyCard ? 'checked' : '') + ' onchange="updGacha(\'monthlyCard\',this.checked)"></label>' +
        '<label class="ag-chk-pill"><span>' + icoTicket + ' Премиум БП (~1 300 ' + icoJewel + ' + 5 бил. / 42 дн.)</span><input type="checkbox" ' + (s.battlePass ? 'checked' : '') + ' onchange="updGacha(\'battlePass\',this.checked)"></label>' +
        '<label class="ag-chk-pill"><span>🏆 Sea of Souls / Мемориал (~650 ' + icoJewel + ' / 14 дн.)</span><input type="checkbox" ' + (s.endgame ? 'checked' : '') + ' onchange="updGacha(\'endgame\',this.checked)"></label>' +
        '<label class="ag-chk-pill"><span>🎁 Награды ивентов патчей (~6 000 ' + icoJewel + ' / патч)</span><input type="checkbox" ' + (s.patchEvents ? 'checked' : '') + ' onchange="updGacha(\'patchEvents\',this.checked)"></label>' +
        '<label class="ag-chk-pill"><span>♻️ Кэшбэк Осколками за дубли (+9% круток)</span><input type="checkbox" ' + (s.cognigemCashback ? 'checked' : '') + ' onchange="updGacha(\'cognigemCashback\',this.checked)"></label>' +
      '</div>' +
    '</div>' +
    '<div class="' + verdictCls + '">' +
      '<div>' +
        '<div style="font-size:12px;font-weight:900;color:#5c524c">ИТОГО К ВЫБРАННОЙ ДАТЕ (ЗА ' + days + ' ДН.):</div>' +
        '<div style="font-size:21px;font-weight:900;color:#231f20">' + icoTicket + ' ' + totalCharPulls + ' круток персонажа <span style="font-size:13.5px;color:#5c524c">(+' + cashbackPulls + ' от дублей, +' + futureGems.toLocaleString("ru-RU") + ' ' + icoJewel + ')</span></div>' +
        '<div style="font-size:13.5px;color:#4a403a;margin-top:2px">' + icoCoin + ' Либо <b>' + totalWpnPulls + ' круток</b> в оружейный баннер (по 100 ' + icoJewel + ')</div>' +
      '</div>' +
      '<div style="text-align:right">' +
        '<div style="font-size:13px;font-weight:800;color:#5c524c">Нужно по сценарию: <b>' + needTarget + ' кр.</b></div>' +
        '<div style="font-size:18px;font-weight:900;color:' + (diff >= 0 ? '#2e8b57' : '#d92b3a') + '">' + (diff >= 0 ? ('✅ Запас +' + diff + ' круток!') : ('⏳ Не хватает ' + Math.abs(diff) + ' круток')) + '</div>' +
      '</div>' +
    '</div>';
}

document.getElementById("searchInput").oninput = e => {
  state.search = e.target.value.trim();
  renderAll();
};
if (document.getElementById("spoilerCheck")) document.getElementById("spoilerCheck").onchange = e => {
  state.spoilers = e.target.checked;
  renderAll();
};
document.getElementById("resetBtn").onclick = () => {
  state.search = "";
  document.getElementById("searchInput").value = "";
  state.element.clear();
  state.role.clear();
  state.type.clear();
  state.tags.clear();
  renderAll();
};
document.getElementById("modalClose").onclick = () => {
  document.getElementById("modalBackdrop").hidden = true;
  document.location.hash = "";
};
document.getElementById("modalBackdrop").onclick = e => {
  if (e.target.id === "modalBackdrop") {
    document.getElementById("modalClose").click();
  }
};

renderAll();
if (location.hash) {
  openGuideById(decodeURIComponent(location.hash.slice(1)));
}


