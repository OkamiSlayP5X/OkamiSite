function injectAranMasterTheme() {
  if (document.getElementById("aranMasterCss")) return;

  const penB64 = btoa(
    '<svg xmlns="http://w3.org" width="28" height="28" viewBox="0 0 28 28">' +
    '<path d="M2 26 L9 24 L25 8 L20 3 L4 19 Z" fill="#fff8ec" stroke="#231f20" stroke-width="2"/>' +
    '<path d="M20 3 L25 8 L27 6 L22 1 Z" fill="#d92b3a" stroke="#231f20" stroke-width="1.8"/>' +
    '<path d="M2 26 L6 25 L3 22 Z" fill="#231f20"/>' +
    '</svg>'
  );
  const penUrl = "url('data:image/svg+xml;base64," + penB64 + "') 2 26";

  const st = document.createElement("style");
  st.id = "aranMasterCss";
  st.textContent = [
    "html, body { cursor: " + penUrl + ", auto !important; }",
    "a, button, .char-card, .chip, .tab-btn, select, input, label, [onclick] {",
    "  cursor: " + penUrl + ", pointer !important;",
    "}",
    "body, button, input, select, textarea {",
    "  font-family: 'Neucha', 'Pangolin', cursive !important; letter-spacing: 0.3px;",
    "}",
    "h1, h2, h3, .brand h1, .char-name, .aran-hand-h3 {",
    "  font-family: 'Caveat', cursive !important; font-weight: 700 !important;",
    "}",
    ".brand h1 { font-size: 32px !important; line-height: 1 !important; }",
    ".char-name { font-size: 22px !important; line-height: 1.05 !important; }",
    "body {",
    "  background-color: #261e1b !important;",
    "  background-image:",
    "    radial-gradient(circle at 18% 35%, rgba(69, 152, 173, 0.22), transparent 42%),",
    "    radial-gradient(circle at 82% 75%, rgba(217, 43, 58, 0.16), transparent 45%) !important;",
    "}",
    ".p5x-corner-logo { top: 215px !important; left: 16px !important; width: 390px !important; }",
    "@media (max-width: 1650px) { .p5x-corner-logo { width: 315px !important; top: 225px !important; } }",
    ".topbar {",
    "  position: sticky !important; top: 0 !important; z-index: 900 !important;",
    "  background: linear-gradient(180deg, #1d1715 0%, #241c19 100%) !important;",
    "  border-bottom: 3px dashed #3d9cb3 !important; padding: 10px 0 !important;",
    "}",
    ".topbar .container {",
    "  max-width: none !important; padding: 0 24px !important;",
    "  display: flex !important; align-items: center !important;",
    "  justify-content: space-between !important; gap: 14px !important;",
    "}",
    ".brand {",
    "  background: #fdf8ee; padding: 5px 16px 5px 10px; border: 2.5px solid #231f20;",
    "  border-radius: 10px 14px 9px 13px; box-shadow: 3px 3px 0 #d92b3a; flex-shrink: 0;",
    "}",
    ".brand h1 { color: #231f20 !important; }",
    ".brand .accent { color: #d92b3a !important; }",
    ".brand .subtitle { color: #2b7a9b !important; font-weight: 700; font-size: 13.5px !important; }",
    ".top-links { display: flex !important; flex-wrap: wrap !important; gap: 8px !important; }",
    ".top-links .btn-sketch, .top-links .btn-link {",
    "  background: #fffdf8 !important; color: #231f20 !important; border: 2px solid #231f20 !important;",
    "  border-radius: 8px 11px 7px 10px !important; box-shadow: 3px 3px 0 #d92b3a !important;",
    "  font-size: 15px !important; padding: 6px 13px !important; white-space: nowrap !important;",
    "}",
    ".top-links .btn-sketch:hover, .top-links .btn-link:hover {",
    "  background: #2b7a9b !important; color: #fff !important; box-shadow: 3px 3px 0 #fdf8ee !important;",
    "}",
    "main.container { max-width: none !important; width: auto !important; }",
    ".sketchbook-spread {",
    "  max-width: none !important; margin: 18px 34px 28px 420px !important; padding: 12px !important;",
    "  background: linear-gradient(135deg, #6e2028 0%, #4b141a 100%) !important;",
    "  border: 3px solid #181211 !important; border-radius: 18px !important;",
    "  box-shadow: 0 18px 38px rgba(0,0,0,0.65) !important;",
    "  display: grid !important; grid-template-columns: 268px 30px minmax(0, 1fr) !important;",
    "  align-items: stretch !important; position: relative !important;",
    "}",
    ".filters-panel, .catalog-panel {",
    "  background-color: #fbf5e8 !important;",
    "  background-image:",
    "    radial-gradient(circle at 88% 12%, rgba(74, 163, 186, 0.17), transparent 34%),",
    "    radial-gradient(circle at 14% 86%, rgba(235, 134, 154, 0.16), transparent 36%) !important;",
    "  border: 2.5px solid #231f20 !important;",
    "  box-shadow: 4px 4px 0 #efe5d1, 6px 6px 0 #231f20, 9px 9px 0 #e3d6be, 11px 11px 0 #231f20 !important;",
    "}",
    ".aran-book-tabs {",
    "  position: absolute; right: -22px; top: 46px; display: flex;",
    "  flex-direction: column; gap: 14px; z-index: 4; pointer-events: none;",
    "}",
    ".aran-tab-bookmark {",
    "  width: 26px; height: 54px; border: 2.5px solid #231f20; border-left: none;",
    "  border-radius: 0 9px 9px 0; box-shadow: 3px 3px 0 rgba(0,0,0,0.35);",
    "  display: flex; align-items: center; justify-content: center; font-weight: 700; color: #231f20;",
    "}",
    ".aran-twin-spine {",
    "  display: flex; flex-direction: column; justify-content: space-between;",
    "  align-items: center; padding: 38px 0; z-index: 12; pointer-events: none;",
    "}",
    ".aran-wire-group { display: flex; flex-direction: column; gap: 18px; width: 100%; align-items: center; }",
    ".aran-twin-ring {",
    "  width: 38px; height: 11px; position: relative; display: flex;",
    "  flex-direction: column; justify-content: space-between;",
    "}",
    ".aran-twin-ring::before, .aran-twin-ring::after {",
    "  content: ''; display: block; width: 100%; height: 4px; border-radius: 99px;",
    "  background: linear-gradient(180deg, #fff 0%, #b4bbc2 45%, #3c4045 100%); border: 1px solid #231f20;",
    "}",
    ".aran-hole-l, .aran-hole-r {",
    "  position: absolute; top: -1px; width: 7px; height: 13px; border-radius: 3px; background: #231f20; z-index: -1;",
    "}",
    ".aran-hole-l { left: -3px; } .aran-hole-r { right: -3px; }",
    ".filters-panel .chips-grid, .filters-panel .element-chips {",
    "  display: grid !important; grid-template-columns: repeat(2, 1fr) !important; gap: 6px !important;",
    "}",
    ".filters-panel .filter-group:last-of-type .chips-grid, .filters-panel .tags-chips { grid-template-columns: 1fr !important; }",
    ".filters-panel .chip { justify-content: flex-start !important; width: 100% !important; padding: 5px 9px !important; }",
    ".char-card {",
    "  position: relative !important; background: #fffdf8 !important; border: 2px solid #231f20 !important;",
    "  border-radius: 10px !important; box-shadow: 3px 4px 0 rgba(35,31,32,0.22) !important;",
    "  transition: transform 0.18s ease, box-shadow 0.18s ease !important; overflow: visible !important;",
    "}",
    ".char-card::before {",
    "  content: ''; position: absolute; top: -7px; left: 50%; transform: translateX(-50%) rotate(-2deg);",
    "  width: 44px; height: 12px; background: rgba(217, 43, 58, 0.36); z-index: 5; pointer-events: none;",
    "}",
    ".char-card:nth-child(even)::before { background: rgba(61, 156, 179, 0.38); transform: translateX(-50%) rotate(2.5deg); }",
    ".char-card .char-banner { border-radius: 8px 8px 0 0 !important; overflow: hidden !important; }",
    ".char-card .char-banner img { filter: none !important; }",
    ".char-card:hover { box-shadow: 5px 6px 0 #d92b3a !important; transform: translateY(-4px) rotate(-0.6deg) !important; z-index: 6; }",
    "@keyframes aranLeafFlip {",
    "  0% { opacity: 0.22; transform: perspective(1200px) rotateY(-10deg) translateX(16px); }",
    "  100% { opacity: 1; transform: perspective(1200px) rotateY(0deg) translateX(0); }",
    "}",
    ".aran-flip-run { animation: aranLeafFlip 0.36s cubic-bezier(0.22, 1, 0.36, 1) both; transform-origin: left center; }",
    "#teamsFullPage, #tierFullPage, #gachaFullPage, #calendarFullPage, #contactsFullPage, #draftsFullPage {",
    "  max-width: none !important; margin: 18px 34px 28px 420px !important;",
    "}",
    "#gachaFullPage .gacha-layout, #gachaFullPage > div { max-width: 100% !important; width: 100% !important; }",
    ".tier-sticker-ico, .gacha-luck-sticker, .header-chibi-sticker, .card-chibi-sticker { display: none !important; }",
    ".modal-card, .char-modal-box { background-color: #fbf5e8 !important; border: 3px solid #231f20 !important; box-shadow: 9px 11px 0 #d92b3a !important; }",
    ".modal-card .stat-box, .modal-card .build-box, .modal-card .card-section, .modal-card .panel-box {",
    "  background: #fffdf8 !important; border: 2px solid #231f20 !important; border-radius: 11px !important;",
    "}",
    ".modal-card .team-row, .modal-card .comp-card, .modal-card .synergy-row {",
    "  padding: 12px 14px !important; gap: 12px !important; background: #fffdf8 !important;",
    "  border: 2px solid #231f20 !important; border-radius: 12px !important; margin-bottom: 10px !important;",
    "}",
    ".modal-card .team-row img, .modal-card .comp-card img { width: 68px !important; height: 68px !important; border-radius: 10px !important; }",
    ".modal-card .team-row *, .modal-card .comp-card * { font-size: 16px !important; }",
    ".doodle-sketch { mix-blend-mode: multiply; pointer-events: none; user-select: none; }"
  ].join("\n");
  document.head.appendChild(st);
}
function buildTwinWireSpine() {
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
  return spine;
}

function setupMainSketchbookLayout() {
  const spread = document.querySelector(".sketchbook-spread");
  if (!spread) return;

  const spineSlot = spread.querySelector(".notebook-spine, .aran-rings-left, .aran-twin-spine");
  if (spineSlot && !spineSlot.classList.contains("aran-twin-spine")) {
    spineSlot.replaceWith(buildTwinWireSpine());
  }

  if (!spread.querySelector(".aran-book-tabs")) {
    const tabs = document.createElement("div");
    tabs.className = "aran-book-tabs";
    tabs.innerHTML =
      '<div class="aran-tab-bookmark" style="background:#74c2d4">★</div>' +
      '<div class="aran-tab-bookmark" style="background:#f5a3b5">♥</div>' +
      '<div class="aran-tab-bookmark" style="background:#ffe07d">✎</div>' +
      '<div class="aran-tab-bookmark" style="background:#a8dfb8">✿</div>';
    spread.appendChild(tabs);
  }
  const filters = spread.querySelector(".filters-panel");
  if (filters) {
    filters.querySelectorAll("label, .filter-title, span, div").forEach(function(el) {
      if (el.children.length === 0 && el.textContent.trim() === "Показать") el.style.display = "none";
    });
    if (!filters.querySelector(".aran-filter-doodle")) {
      const box = document.createElement("div");
      box.className = "aran-filter-doodle";
      box.style.cssText = "display:flex;align-items:center;justify-content:center;gap:10px;margin-top:12px;";
      box.innerHTML =
        '<img src="doodles/d (7).png" class="doodle-sketch" style="width:74px" onerror="this.remove()">' +
        '<img src="doodles/n (10).jfif" class="doodle-sketch" style="width:64px" onerror="this.remove()">';
      filters.appendChild(box);
    }
  }

  const catalog = spread.querySelector(".catalog-panel");
  if (catalog && !catalog.querySelector(".aran-welcome-note")) {
    const note = document.createElement("div");
    note.className = "aran-welcome-note";
    note.style.cssText =
      "background:#fffdf8;border:2px dashed #2b7a9b;border-radius:12px;padding:8px 14px;" +
      "margin-bottom:14px;display:flex;align-items:center;justify-content:space-between;gap:12px;";
    note.innerHTML =
      '<div style="display:flex;align-items:center;gap:12px">' +
        '<img src="doodles/n (4).jfif" class="doodle-sketch" style="width:60px;flex-shrink:0" onerror="this.remove()">' +
        '<div style="font-size:15px;color:#2c2522;line-height:1.3">' +
          '<b style="color:#d92b3a">✎ Личный альбом Аран Хирано:</b> ' +
          '«Я долго прятала эти рисунки в парке от дождя... но теперь у меня есть друзья. ' +
          'Надеюсь, мои заметки помогут вам в Метавселенной!»' +
        '</div>' +
      '</div>' +
      '<div style="display:flex;align-items:center;gap:8px;flex-shrink:0">' +
        '<img src="doodles/n (7).jfif" class="doodle-sketch" style="width:46px" onerror="this.remove()">' +
        '<img src="doodles/n (9).jfif" class="doodle-sketch" style="width:46px" onerror="this.remove()">' +
        '<img src="doodles/n (3).jfif" class="doodle-sketch" style="width:60px" onerror="this.remove()">' +
      '</div>';

    const firstCard = catalog.querySelector(".char-card");
    if (firstCard && firstCard.parentElement) {
      firstCard.parentElement.parentElement.insertBefore(note, firstCard.parentElement);
    } else {
      catalog.prepend(note);
    }
  }
}
function stampMiniDoodlesOnCards() {
  const miniList = ["doodles/d (3).png", "doodles/n (9).jfif", "doodles/n (8).jfif", "doodles/n (7).jfif"];
  document.querySelectorAll(".char-card").forEach(function(card, idx) {
    if (idx % 3 !== 0 || card.querySelector(".aran-card-stamp")) return;
    const st = document.createElement("img");
    st.src = miniList[(idx / 3) % miniList.length];
    st.className = "doodle-sketch aran-card-stamp";
    st.style.cssText = "position:absolute;bottom:4px;right:4px;width:26px;opacity:0.85;z-index:4;";
    st.onerror = function() { this.remove(); };
    card.appendChild(st);
  });
}

function cleanAndEnhanceCharacterModal() {
  const modal = document.querySelector(".modal-card, #charModal .modal-content, .char-modal-box");
  if (!modal) return;
  modal.querySelectorAll("h3, h4, .section-title, .card-title, div, span").forEach(function(el) {
    if (el.children.length > 0) return;
    const txt = el.textContent.trim();
    if (txt === "Главная карта" || txt === "Главная Карта") el.textContent = "Арканы";
    if (txt.indexOf("Активирует бонус синергии в паре с набором") !== -1) el.style.display = "none";
  });
  if (!modal.querySelector(".aran-modal-doodle")) {
    modal.style.position = "relative";
    const cat = document.createElement("img");
    cat.src = "doodles/d (6).png";
    cat.className = "doodle-sketch aran-modal-doodle";
    cat.style.cssText = "position:absolute;bottom:10px;right:14px;width:82px;opacity:0.92;";
    cat.onerror = function() { this.remove(); };
    modal.appendChild(cat);
  }
}

function playPageFlip(el) {
  if (!el) return;
  el.classList.remove("aran-flip-run");
  void el.offsetWidth;
  el.classList.add("aran-flip-run");
}

function decorateSubPages() {
  const cal = document.getElementById("calendarFullPage");
  if (cal && !cal.querySelector(".aran-cal-doodles")) {
    const bar = document.createElement("div");
    bar.className = "aran-cal-doodles";
    bar.style.cssText = "background:#fffdf8;border:2.5px dashed #2b7a9b;border-radius:12px;padding:10px 16px;margin-bottom:14px;display:flex;align-items:center;justify-content:space-between;gap:12px;";
    bar.innerHTML = '<div style="display:flex;align-items:center;gap:12px"><img src="doodles/n (5).jfif" class="doodle-sketch" style="width:70px" onerror="this.remove()"><div><b style="font-size:18px;color:#231f20">🌈 Календарь баннеров и событий P5X</b><div style="font-size:14.5px;color:#4a403a">Отмечаем крутки, праздники и будущих Фантомов в альбоме Аран!</div></div></div><img src="doodles/d (10).png" class="doodle-sketch" style="width:66px" onerror="this.remove()">';
    cal.prepend(bar);
  }
}

window.addEventListener("DOMContentLoaded", function() {
  injectAranMasterTheme();
  setupMainSketchbookLayout();
  setTimeout(stampMiniDoodlesOnCards, 250);

  document.addEventListener("click", function(e) {
    const btn = e.target.closest("button, .tab-btn, .char-tab-btn");
    if (!btn) return;
    if (btn.closest(".top-links")) {
      const isHome = (btn.textContent || "").indexOf("Главная") !== -1;
      const spread = document.querySelector(".sketchbook-spread");
      if (spread) spread.style.display = isHome ? "grid" : "none";
      setTimeout(function() {
        decorateSubPages();
        stampMiniDoodlesOnCards();
        const view = document.querySelector("#teamsFullPage:not([style*='display: none']), #tierFullPage:not([style*='display: none']), #gachaFullPage:not([style*='display: none']), #calendarFullPage:not([style*='display: none']), #contactsFullPage:not([style*='display: none']), #draftsFullPage:not([style*='display: none']), .sketchbook-spread");
        playPageFlip(view);
      }, 30);
    }
    if (btn.closest(".modal-card, #charModal, .char-modal-box")) {
      setTimeout(function() {
        playPageFlip(document.querySelector(".modal-card .tab-pane.active, .modal-card .modal-body, #modalBody"));
        cleanAndEnhanceCharacterModal();
      }, 25);
    }
    if (btn.closest(".char-card")) setTimeout(cleanAndEnhanceCharacterModal, 40);
  });
});
