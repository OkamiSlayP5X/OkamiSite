function injectStickerDecoCss() {
  if (document.getElementById("aranStickerDecoCss")) return;
  const st = document.createElement("style");
  st.id = "aranStickerDecoCss";
  st.textContent = [
    ".char-card { position: relative; overflow: visible !important; }",
    ".char-banner { border-radius: 6px 6px 0 0; }",
    ".card-chibi-sticker {",
    "  position: absolute; bottom: -8px; right: -6px;",
    "  width: 46px; height: 46px; object-fit: contain;",
    "  pointer-events: none; z-index: 6;",
    "  filter: drop-shadow(2px 2px 0 rgba(35,31,32,0.3));",
    "  transition: transform 0.18s ease;",
    "}",
    ".char-card:hover .card-chibi-sticker {",
    "  transform: scale(1.18) rotate(-8deg);",
    "}",
    ".sk-box, .wpn-card {",
    "  position: relative; overflow: visible !important;",
    "}",
    ".box-corner-sticker {",
    "  position: absolute; bottom: -12px; right: -8px;",
    "  width: 56px; height: 56px; object-fit: contain;",
    "  pointer-events: none; z-index: 5;",
    "  filter: drop-shadow(2px 3px 0 rgba(35,31,32,0.28));",
    "}",
    ".tier-sticker-ico {",
    "  width: 42px; height: 42px; object-fit: contain;",
    "  margin-top: 2px;",
    "}",
    ".gacha-luck-sticker {",
    "  width: 68px; height: 68px; object-fit: contain;",
    "}"
  ].join("\n");
  document.head.appendChild(st);
}

const CHAR_EXACT_STICKERS = {
  "Аран Хирано": "aran/5.png",
  "Аран Хирано (Люмина)": "aran/4.png",
  "Аран": "aran/5.png",
  "Мотоха Араи": "img/stickers/ui/s (132).png",
  "Мотоха Араи (Лето)": "aran/8.png",
  "Мотоха Араи (Сияние)": "img/stickers/ui/s (19).png",
  "Рико Танемура": "img/stickers/ui/s (42).png",
  "Рико Танемура (Буря)": "img/stickers/ui/s (48).png",
  "Шун Кано": "img/stickers/ui/s (85).png",
  "Шун Кано (Первопроходец)": "img/stickers/ui/s (154).png",
  "Луфель": "img/stickers/ui/s (61).png",
  "Сёки Икэнами": "img/stickers/ui/s (7).png",
  "Сёки (Тёмная ночь)": "img/stickers/ui/s (9).png",
  "Хацунэ Мику": "img/stickers/ui/s (159).png",
  "Рэн Амамия": "img/stickers/ui/s (123).png",
  "Рэн (Танцор)": "img/stickers/ui/s (84).png",
  "Моргана": "img/stickers/ui/s (98).png",
  "Моргана (Танцор)": "img/stickers/ui/s (115).png",
  "Энн Такамаки": "img/stickers/ui/s (100).png",
  "Рюджи Сакамото": "img/stickers/ui/s (99).png",
  "Юскэ Китагава": "img/stickers/ui/s (101).png",
  "Макото Нииджима": "img/stickers/ui/s (102).png",
  "Футаба Сакура": "img/stickers/ui/s (105).png",
  "Хару Окумура": "img/stickers/ui/s (106).png",
  "Горо Акечи": "img/stickers/ui/s (107).png",
  "Касуми Ёшизава": "img/stickers/ui/s (139).png",
  "Жюстина и Каролина": "img/stickers/ui/s (71).png",
  "Аяка Сакаи": "img/stickers/ui/s (170).png",
  "Аяка Сакаи (Лето)": "img/stickers/ui/s (173).png",
  "Минами Мияшита": "img/stickers/ui/s (165).png",
  "Минами Мияшита (Лето)": "img/stickers/ui/s (169).png",
  "Ичиго Шикано": "img/stickers/ui/s (21).png",
  "Ичиго (Лето)": "img/stickers/ui/s (25).png",
  "Манака Нагао": "img/stickers/ui/s (13).png",
  "Чизуко Нагао": "img/stickers/ui/s (51).png",
  "Куми Катаяма": "img/stickers/ui/s (76).png",
  "Мию Сахара": "img/stickers/ui/s (1).png",
  "Мию Сахара (Лето)": "img/stickers/ui/s (2).png",
  "ЮИ": "img/stickers/ui/s (26).png",
  "YUI (Стелла)": "img/stickers/ui/s (30).png",
  "Яолин Ли": "img/stickers/ui/s (91).png",
  "Котонэ Монтань": "img/stickers/ui/s (15).png",
  "Томоко Ногэ": "img/stickers/ui/s (143).png",
  "Томоко Ногэ (Лето)": "img/stickers/ui/s (147).png",
  "Киёси Куротани": "img/stickers/ui/s (156).png",
  "Масаки Ашия": "img/stickers/ui/s (3).png",
  "Кира Китадзато": "img/stickers/ui/s (78).png",
  "Руна Догэндзака": "img/stickers/ui/s (112).png"
};
function getUniqueSticker(name, usedSet) {
  for (const k in CHAR_EXACT_STICKERS) {
    if (name.indexOf(k) !== -1 && !usedSet.has(CHAR_EXACT_STICKERS[k])) {
      usedSet.add(CHAR_EXACT_STICKERS[k]);
      return CHAR_EXACT_STICKERS[k];
    }
  }
  for (let i = 1; i <= 177; i++) {
    const path = "img/stickers/ui/s (" + i + ").png";
    if (!usedSet.has(path)) {
      usedSet.add(path);
      return path;
    }
  }
  return "aran/5.png";
}

function decorateP5XElements() {
  injectStickerDecoCss();

  const used = new Set();
  document.querySelectorAll(".char-card").forEach(function(card, idx) {
    if (card.querySelector(".card-chibi-sticker")) return;
    const nm = (card.querySelector(".char-name") || {}).textContent || "";
    const src = getUniqueSticker(nm, used);
    const rot = (idx % 2 === 0 ? 1 : -1) * (4 + (idx % 6));
    const img = document.createElement("img");
    img.className = "card-chibi-sticker";
    img.src = src;
    img.style.transform = "rotate(" + rot + "deg)";
    img.onerror = function() { this.remove(); };
    card.appendChild(img);
  });

  const skillPool = [
    "aran/5.png", "aran/6.png", "img/stickers/ui/s (130).png",
    "img/stickers/ui/s (157).png", "img/stickers/ui/s (88).png",
    "img/stickers/ui/s (107).png", "img/stickers/ui/s (74).png",
    "img/stickers/ui/s (52).png", "img/stickers/ui/s (121).png"
  ];
  const boxes = document.querySelectorAll(".sk-box, .wpn-card");
  boxes.forEach(function(box, i) {
    if (box.querySelector(".box-corner-sticker")) return;
    if (i % 2 !== 0 && boxes.length > 2) return;
    const img = document.createElement("img");
    img.className = "box-corner-sticker";
    img.src = skillPool[i % skillPool.length];
    img.style.transform = "rotate(" + (i % 2 === 0 ? -6 : 6) + "deg)";
    img.onerror = function() { this.remove(); };
    box.appendChild(img);
  });

  const tierMap = {
    "SS": "img/stickers/ui/s (123).png",
    "S": "img/stickers/ui/s (132).png",
    "A": "aran/5.png",
    "B": "img/stickers/ui/s (155).png",
    "C": "img/stickers/ui/s (39).png"
  };
  document.querySelectorAll(".tier-row").forEach(function(row) {
    const lbl = row.querySelector(".tier-label");
    if (!lbl || lbl.querySelector(".tier-sticker-ico")) return;
    const key = (lbl.childNodes[0] || {}).textContent || "";
    const src = tierMap[key.trim()];
    if (!src) return;
    const img = document.createElement("img");
    img.className = "tier-sticker-ico";
    img.src = src;
    img.onerror = function() { this.remove(); };
    lbl.appendChild(img);
  });

  const gPage = document.getElementById("gachaFullPage");
  if (gPage && !gPage.querySelector(".gacha-luck-strip")) {
    const h2 = gPage.querySelector("h2");
    if (h2) {
      const strip = document.createElement("div");
      strip.className = "gacha-luck-strip";
      strip.style.cssText = "display:flex;gap:10px;margin:8px 0 12px";
      [
        "img/stickers/ui/s (112).png",
        "img/stickers/ui/s (111).png",
        "img/stickers/ui/s (160).png",
        "img/stickers/ui/s (132).png"
      ].forEach(function(u) {
        const im = document.createElement("img");
        im.className = "gacha-luck-sticker";
        im.src = u;
        im.onerror = function() { this.remove(); };
        strip.appendChild(im);
      });
      h2.parentNode.insertBefore(strip, h2.nextSibling);
    }
  }
}
window.addEventListener("DOMContentLoaded", function() {
  decorateP5XElements();
  const obs = new MutationObserver(function() {
    decorateP5XElements();
  });
  obs.observe(document.body, { childList: true, subtree: true });
});
