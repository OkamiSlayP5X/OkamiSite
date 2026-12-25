(function() {
  let revFilter = "all";
  let revSearch = "";

  function injectRevStyles() {
    if (document.getElementById("aranRevPageCss")) return;
    const st = document.createElement("style");
    st.id = "aranRevPageCss";
    st.textContent = [
      "#revelationsFullPage {",
      "  background-color: #fbf5e8 !important;",
      "  background-image: radial-gradient(#dfd5c3 1px, transparent 1px) !important;",
      "  background-size: 16px 16px !important;",
      "  border: 3px solid #231f20 !important;",
      "  border-radius: 16px !important;",
      "  padding: 24px 26px 32px !important;",
      "  box-shadow: 6px 6px 0 #efe5d1, 8px 8px 0 #231f20, 0 16px 34px rgba(0,0,0,0.55) !important;",
      "}",
      ".aran-rev-toolbar {",
      "  display: flex; flex-wrap: wrap; align-items: center; gap: 10px;",
      "  background: #f5ebd6; border: 2px solid #231f20; border-radius: 12px;",
      "  padding: 10px 14px; margin: 14px 0 18px;",
      "}",
      ".aran-rev-search {",
      "  flex: 1; min-width: 240px; background: #fffdf8; color: #231f20;",
      "  border: 2px solid #231f20; border-radius: 9px; padding: 7px 12px; font-size: 15px;",
      "}",
      ".aran-rev-grid {",
      "  display: grid; grid-template-columns: repeat(auto-fill, minmax(285px, 1fr));",
      "  gap: 16px;",
      "}",
      ".aran-rev-card {",
      "  background: #fffdf8; border: 2.5px solid #231f20; border-radius: 12px;",
      "  padding: 14px 16px; box-shadow: 4px 4px 0 rgba(35,31,32,0.2);",
      "  display: flex; flex-direction: column; gap: 10px; position: relative;",
      "  transition: transform 0.15s ease, box-shadow 0.15s ease;",
      "}",
      ".aran-rev-card:hover {",
      "  transform: translateY(-3px); box-shadow: 5px 6px 0 #d92b3a;",
      "}",
      ".aran-rev-head {",
      "  display: flex; align-items: center; gap: 12px;",
      "  border-bottom: 1.5px dashed #d6c8b2; padding-bottom: 10px;",
      "}",
      ".aran-rev-ico {",
      "  width: 54px; height: 54px; object-fit: contain; flex-shrink: 0;",
      "  background: #231f20; border: 2px solid #231f20; border-radius: 10px; padding: 3px;",
      "}",
      ".aran-rev-badge {",
      "  display: inline-block; font-size: 11.5px; font-weight: 700;",
      "  padding: 2px 8px; border-radius: 6px; border: 1.5px solid #231f20;",
      "}",
      ".aran-rev-line {",
      "  font-size: 14px; line-height: 1.38; color: #2b2420;",
      "}",
      ".aran-rev-line b { color: #d92b3a; }"
    ].join("\n");
    document.head.appendChild(st);
  }

  const REV_KR_RU = {
    "\uc790\uc560": "\u041c\u0438\u043b\u043e\u0441\u0435\u0440\u0434\u0438\u0435",
    "\ubd84\ub178": "\u0413\u043d\u0435\u0432",
    "\ud76c\ub9dd": "\u041d\u0430\u0434\u0435\u0436\u0434\u0430",
    "\uc2e4\ub9dd": "\u0420\u0430\u0437\u043e\u0447\u0430\u0440\u043e\u0432\u0430\u043d\u0438\u0435",
    "\uc9c0\ud61c": "\u041c\u0443\u0434\u0440\u043e\u0441\u0442\u044c",
    "\uc2e0\ub8b0": "\u0414\u043e\u0432\u0435\u0440\u0438\u0435",
    "\ud48d\uc694": "\u0418\u0437\u043e\u0431\u0438\u043b\u0438\u0435",
    "\ubcc0\ud654": "\u041f\u0435\u0440\u0435\u043c\u0435\u043d\u0430",
    "\ucd08\uc6d4": "\u041f\u0440\u0435\u0432\u043e\u0441\u0445\u043e\u0434\u0441\u0442\u0432\u043e",
    "\ucc3d\uc870": "\u0421\u043e\u0437\u0438\u0434\u0430\u043d\u0438\u0435",
    "\ud3c9\ud654": "\u041c\u0438\u0440",
    "\ubc29\ud574": "\u041f\u043e\u043c\u0435\u0445\u0430",
    "\uc131\uc7a5": "\u0420\u043e\u0441\u0442",
    "\uacb0\ub2e8": "\u0420\u0435\u0448\u0438\u043c\u043e\u0441\u0442\u044c",
    "\uc8fc\uad8c": "\u0412\u043b\u0430\u0441\u0442\u044c",
    "\uc5ec\uc815": "\u041f\u0443\u0442\u0435\u0448\u0435\u0441\u0442\u0432\u0438\u0435",
    "\uc790\uc720": "\u0421\u0432\u043e\u0431\u043e\u0434\u0430",
    "\uc9c4\uc2e4": "\u0418\u0441\u0442\u0438\u043d\u0430",
    "\uc870\ud654": "\u0413\u0430\u0440\u043c\u043e\u043d\u0438\u044f",
    "\uc5b5\uc555": "\u041f\u043e\u0434\u0430\u0432\u043b\u0435\u043d\u0438\u0435",
    "\ud658\ud76c": "\u0412\u043e\u0441\u0442\u043e\u0440\u0433",
    "\uace0\ub3c5": "\u041e\u0434\u0438\u043d\u043e\u0447\u0435\u0441\u0442\u0432\u043e",
    "\uc2e0\ub150": "\u0412\u0435\u0440\u0430",
    "\uc9c1\uad00": "\u0418\u043d\u0442\u0443\u0438\u0446\u0438\u044f",
    "\uc608\uc9c0": "\u041f\u0440\u0435\u0434\u0432\u0438\u0434\u0435\u043d\u0438\u0435",
    "\ud5cc\uc2e0": "\u041f\u0440\u0435\u0434\u0430\u043d\u043d\u043e\u0441\u0442\u044c",
    "\uc218\ud638": "\u0417\u0430\u0449\u0438\u0442\u0430",
    "\uad11\ud718": "\u0421\u0438\u044f\u043d\u0438\u0435"
  };
  function trRevName(s) {
    if (!s) return "";
    let out = String(s);
    for (const k in REV_KR_RU) out = out.split(k).join(REV_KR_RU[k]);
    return out;
  }

  function normalizeRevelationsList() {
    const raw = window.P5X_REVELATIONS;
    if (!raw) return [];
    if (Array.isArray(raw)) return raw;
    if (typeof raw === "object") {
      const seen = new Set();
      const res = [];
      Object.keys(raw).forEach(function(k) {
        const val = raw[k];
        if (typeof val === "string") {
          if (!seen.has(k)) { seen.add(k); res.push({ name: k, bonus2: val }); }
          return;
        }
        const ruTitle = val.ru || val.name || k;
        const uniqKey = val.kr || ruTitle;
        if (seen.has(uniqKey)) return;
        seen.add(uniqKey);
        res.push(Object.assign({}, val, { name: ruTitle }));
      });
      return res;
    }
    return [];
  }

  function renderRevCards(container) {
    const list = normalizeRevelationsList();
    const grid = container.querySelector("#aranRevGrid");
    const cnt = container.querySelector("#aranRevCount");
    if (!grid) return;

    const q = revSearch.trim().toLowerCase();
    const filtered = list.filter(function(item) {
      const b2c = item.bonus2 || item.set2 || item.twoSet || "";
      const b4c = item.bonus4 || item.set4 || item.fourSet || "";
      const isMain = Boolean(item.isMain || item.type === "main" || item.type === "Space" || (!b2c && (b4c || item.effect || item.desc)));
      if (revFilter === "sets" && isMain) return false;
      if (revFilter === "main" && !isMain) return false;
      if (q) {
        const blob = [
          item.name, item.title, item.bonus2, item.bonus4,
          item.set2, item.set4, item.effect, item.desc, item.mainEffect
        ].join(" ").toLowerCase();
        if (blob.indexOf(q) === -1) return false;
      }
      return true;
    });

    if (cnt) cnt.textContent = filtered.length;

    if (!filtered.length) {
      grid.innerHTML = '<div style="padding:24px;font-size:16px;color:#6e6259">' +
        'Ничего не найдено по вашему запросу. Попробуйте изменить фильтр!</div>';
      return;
    }

    grid.innerHTML = filtered.map(function(item) {
      const title = trRevName(item.name || item.title || "Карта Откровения");
      const imgSrc = item.img || item.icon || item.image || "";
      const b2 = item.bonus2 || item.set2 || item.twoSet || "";
      const b4 = item.bonus4 || item.set4 || item.fourSet || "";
      const mainEff = item.effect || item.desc || item.mainEffect || "";
      const isMain = Boolean(item.isMain || item.type === "main" || item.type === "Space" || (!b2 && (b4 || mainEff)));

      const badgeHtml = isMain
        ? '<span class="aran-rev-badge" style="background:#ffe07d;color:#231f20">★ Старшая Аркана (Space)</span>'
        : '<span class="aran-rev-badge" style="background:#d92b3a;color:#fff">Младшие Арканы (4 шт.)</span>';

      let bodyHtml = "";
      if (isMain) {
        const effTxt = (b4 || mainEff).replace(/\s*•\s*/g, "<br>• ");
        bodyHtml += '<div class="aran-rev-line"><b>Эффект Вселенной:</b><br>' + effTxt + '</div>';
      } else {
        if (b2) bodyHtml += '<div class="aran-rev-line"><b>Набор (2):</b> ' + b2 + '</div>';
        if (b4) bodyHtml += '<div class="aran-rev-line"><b>Набор (4):</b> ' + b4 + '</div>';
      }

      const imgTag = imgSrc
        ? '<img src="' + encodeURI(imgSrc) + '" class="aran-rev-ico" loading="lazy" onerror="this.style.display=\'none\'">'
        : '';

      return '<div class="aran-rev-card">' +
        '<div class="aran-rev-head">' + imgTag +
          '<div><h3 style="font-size:23px;color:#231f20;margin:0 0 4px">' + title + '</h3>' +
          badgeHtml + '</div>' +
        '</div>' +
        bodyHtml +
      '</div>';
    }).join("");
  }

  window.openRevelationsPage = function() {
    if (typeof window.closeSubPages === "function") {
      window.closeSubPages();
    }
    ["draftsFullPage", "contactsFullPage", "galleryFullPage"].forEach(function(id) {
      const el = document.getElementById(id);
      if (el) el.style.display = "none";
    });
    const sp = document.querySelector(".sketchbook-spread");
    if (sp) sp.style.display = "none";

    injectRevStyles();
    let page = document.getElementById("revelationsFullPage");
    if (!page) {
      page = document.createElement("section");
      page.id = "revelationsFullPage";
      page.className = "page-sheet";
      (document.querySelector("main.container") || document.body).appendChild(page);
    }
    page.style.display = "block";

    const total = normalizeRevelationsList().length;
    page.innerHTML =
      '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;' +
      'gap:14px;border-bottom:2.5px dashed #231f20;padding-bottom:14px">' +
        '<div style="display:flex;align-items:center;gap:12px">' +
          
          '<div><span style="background:#d92b3a;color:#fff;padding:2px 10px;border-radius:6px;' +
          'font-size:12px;font-weight:700">АРХИВ СИЛЫ • СТАРШИЕ АРКАНЫ</span>' +
          '<h2 style="font-size:36px;color:#231f20;margin:2px 0 0">' +
          '🃏 Арканы и Вселенная (<span id="aranRevCount">' + total + '</span>)</h2></div>' +
        '</div>' +
        '<div style="display:flex;align-items:center;gap:10px">' +
          '<button type="button" onclick="closeSubPages()" class="btn-sketch">← В альбом</button>' +
          '<img src="doodles/c (8).png" class="aran-doodle-badge" style="width:46px;height:46px" onerror="this.remove()">' +
        '</div>' +
      '</div>' +
      '<div class="aran-rev-toolbar">' +
        '<input type="search" id="aranRevSearchInp" class="aran-rev-search" ' +
        'placeholder="🔍 Поиск по названию карты, бонусу (Крит, Атака, Свет, Щит)...">' +
        '<button type="button" class="btn-sketch aran-rev-fbtn" data-f="all" ' +
        'style="background:#d92b3a;color:#fff">Все карты</button>' +
        '<button type="button" class="btn-sketch aran-rev-fbtn" data-f="sets">Младшие Арканы (4 шт.)</button>' +
        '<button type="button" class="btn-sketch aran-rev-fbtn" data-f="main">★ Арканы (Space)</button>' +
      '</div>' +
      '<div id="aranRevGrid" class="aran-rev-grid"></div>';

    const inp = page.querySelector("#aranRevSearchInp");
    if (inp) {
      inp.value = revSearch;
      inp.oninput = function() {
        revSearch = inp.value;
        renderRevCards(page);
      };
    }

    page.querySelectorAll(".aran-rev-fbtn").forEach(function(btn) {
      btn.onclick = function() {
        revFilter = btn.dataset.f || "all";
        page.querySelectorAll(".aran-rev-fbtn").forEach(function(x) {
          x.style.background = "";
          x.style.color = "";
        });
        btn.style.background = "#d92b3a";
        btn.style.color = "#fff";
        renderRevCards(page);
      };
    });

    renderRevCards(page);
    if (typeof window.applyUnifiedState === "function") {
      window.applyUnifiedState();
    }
    window.scrollTo(0, 0);
  };

  function ensureRevNavBtn() {
    const nav = document.querySelector(".top-links");
    if (!nav || document.getElementById("btnAranRevelations")) return;
    const btn = document.createElement("button");
    btn.id = "btnAranRevelations";
    btn.type = "button";
    btn.className = "btn-sketch";
    btn.textContent = "🃏 Арканы";
    btn.onclick = window.openRevelationsPage;
    const ref = document.getElementById("btnAnriDrafts");
    if (ref) nav.insertBefore(btn, ref);
    else nav.appendChild(btn);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", ensureRevNavBtn);
  } else {
    ensureRevNavBtn();
  }
})();

(function(){
  var origOpenRev = window.openRevelationsPage;
  window.openRevelationsPage = function(){
    var r = origOpenRev.apply(this, arguments);
    var b = document.getElementById("aranHeroMascot");
    if (b) {
      document.body.classList.add("aran-big-story");
      b.className = "theme-velvet";
      b.style.cssText = "width:404px!important;left:6px!important;top:82px!important;bottom:0!important";
      b.innerHTML = '<img src="img/revelations_mascot.png" style="width:100%;height:100%;object-fit:cover;object-position:50% 18%">';
    }
    return r;
  };
  var btn = document.getElementById("btnAranRevelations");
  if (btn) btn.onclick = window.openRevelationsPage;
})();
