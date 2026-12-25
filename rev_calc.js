(function() {
  var RULES = {
    sun: ["HP +1080"],
    moon: ["Атака +31.4%", "Защита +47.1%", "HP +31.5%", "Бонус лечения +22.6%", "Бонус урона +25.1%"],
    star: ["Атака +31.4%", "Защита +47.1%", "HP +31.5%", "Крит. шанс +18.8%", "Крит. урон +37.6%", "Точность +37.6%"],
    sky: ["Атака +31.4%", "Защита +47.1%", "HP +31.5%", "Скорость +20.3", "Восст. SP +90.4%"],
    revRolls: [
      ["ATK / DEF", [27, 32, 37, 41, 46], "", null], ["HP", [84, 98, 112, 126, 140], "", null],
      ["ATK %", [2.0, 2.5, 2.8, 3.2, 3.5], "%", "subAtk"], ["DEF %", [3.0, 3.5, 4.1, 4.6, 5.2], "%", null],
      ["HP %", [2.1, 2.6, 2.9, 3.3, 3.6], "%", null], ["Крит. шанс", [1.3, 1.4, 1.7, 1.8, 2.0], "%", "subCr"],
      ["Крит. урон", [2.5, 2.8, 3.4, 3.7, 4.1], "%", "subCd"], ["Бонус урона", [1.7, 1.9, 2.1, 2.5, 2.8], "%", null],
      ["Точность", [2.5, 2.8, 3.4, 3.7, 4.1], "%", "subAcc"], ["Восст. SP", [5.9, 7.0, 7.9, 9.0, 10.0], "%", null],
      ["Пенетрация", [1.3, 1.4, 1.7, 1.9, 2.1], "%", "subPen"], ["Скорость", [1.3, 1.5, 1.8, 2.0, 2.2], "", "subSpd"]
    ],
    uniRolls: [
      ["HP (+25%)", [105, 123, 140, 157, 175], "", null], ["ATK %", [2.6, 3.1, 3.5, 3.9, 4.3], "%", "subAtk"],
      ["DEF %", [3.8, 4.5, 5.2, 5.8, 6.4], "%", null], ["HP %", [2.7, 3.2, 3.6, 4.0, 4.4], "%", null],
      ["Крит. шанс", [1.6, 1.8, 2.1, 2.3, 2.6], "%", "subCr"], ["Крит. урон", [3.1, 3.6, 4.2, 4.7, 5.2], "%", "subCd"],
      ["Бонус урона", [2.1, 2.5, 2.7, 3.1, 3.5], "%", null], ["Точность", [3.1, 3.6, 4.2, 4.7, 5.2], "%", "subAcc"],
      ["Восст. SP", [7.5, 8.7, 10.0, 11.2, 12.5], "%", null], ["Пенетрация", [1.6, 1.8, 2.2, 2.5, 2.7], "%", "subPen"],
      ["Скорость", [1.6, 1.9, 2.2, 2.5, 2.8], "", "subSpd"]
    ]
  };

  var st = {
    open: false, showRolls: false, useLv100: false, useWep5: true,
    heroId: "", space: "Мудрость", set4: "Печаль",
    moon: "Бонус урона +25.1%", star: "Крит. шанс +18.8%", sky: "Атака +31.4%",
    subCr: 14, subCd: 28, subAtk: 16, subSpd: 10, subPen: 4.5, subAcc: 0
  };

  function el(t, css, txt) { var d = document.createElement(t); if (css) d.style.cssText = css; if (txt !== undefined) d.textContent = txt; return d; }


  function getSmartSubs(tier, cObj, goal) {
    var prioStr = goal ? (goal.prio || (Array.isArray(goal.substats) ? goal.substats.join(" → ") : "")) : ""; var prio = prioStr.toLowerCase();
    var role = (cObj && cObj.role) ? cObj.role.toLowerCase() : "";
    var isTop = (tier === "top");
    if (prio.indexOf("точность") !== -1) {
      return isTop
        ? { cr: 8.5, cd: 17.0, atk: 14.0, pen: 5.0, spd: 4.0, acc: 68.0 }
        : { cr: 5.0, cd: 10.0, atk: 9.0,  pen: 2.5, spd: 2.0, acc: 46.0 };
    }
    if (prio.indexOf("защита") !== -1) {
      return isTop
        ? { cr: 18.0, cd: 38.0, atk: 4.0, pen: 6.5, spd: 8.0, acc: 0 }
        : { cr: 11.0, cd: 22.0, atk: 3.0, pen: 3.0, spd: 5.0, acc: 0 };
    }
    if (prio.indexOf("скорость") !== -1) {
      return isTop
        ? { cr: 10.0, cd: 20.0, atk: 16.0, pen: 4.0, spd: 26.0, acc: 28.0 }
        : { cr: 6.0,  cd: 12.0, atk: 10.0, pen: 2.0, spd: 16.0, acc: 18.0 };
    }
    if (prio.indexOf("hp %") !== -1 || role.indexOf("хилл") !== -1 || role.indexOf("защит") !== -1) {
      return isTop
        ? { cr: 8.0, cd: 16.0, atk: 12.0, pen: 0, spd: 18.0, acc: 0 }
        : { cr: 5.0, cd: 10.0, atk: 8.0,  pen: 0, spd: 11.0, acc: 0 };
    }
    if (prio.indexOf("крит. урон →") === 0) {
      return isTop
        ? { cr: 14.0, cd: 48.0, atk: 22.0, pen: 7.5, spd: 10.0, acc: 0 }
        : { cr: 8.5,  cd: 30.0, atk: 14.0, pen: 3.5, spd: 6.0,  acc: 0 };
    }
    return isTop
      ? { cr: 20.0, cd: 42.0, atk: 22.0, pen: 7.0, spd: 12.0, acc: 0 }
      : { cr: 12.0, cd: 24.0, atk: 14.0, pen: 3.5, spd: 7.0,  acc: 0 };
  }

  function getGoal(c) {
    if (!c) return null;
    var g = window.P5X_ENDGAME_GOALS || {};
    if (g[c.id]) return g[c.id];
    var nm = (c.name || "").toLowerCase();
    var code = (c.codename || "").toLowerCase(); if (code && g[code]) return g[code]; for (var k in g) { if (nm && g[k].name.toLowerCase() === nm && c.rarity === 5) return g[k]; }
    return null;
  }

  function getCards() {
    var raw = window.P5X_REVELATIONS || {}, seen = {}, mains = [], sets = [];
    Object.keys(raw).forEach(function(k) {
      var v = raw[k]; if (!v || typeof v !== "object") return;
      var nm = v.ru || v.name || k, uk = v.kr || nm; if (seen[uk]) return; seen[uk] = true;
      var it = Object.assign({}, v, { name: nm }); if (!it.set2) mains.push(it); else sets.push(it);
    });
    return { mains: mains, sets: sets };
  }

  function applyHero(id) {
    st.heroId = id; st.useLv100 = false;
    var c = (window.P5X_CHARACTERS || []).find(function(x) { return x.id === id; });
    var g = getGoal(c);
    if (g) {
      if (g.space && g.space[0]) st.space = g.space[0];
      if (g.set4 && g.set4[0]) st.set4 = g.set4[0];
      var mn = g.main || g.slots;
      if (mn) {
        var mStr = String(mn.moon || "");
        var sStr = String(mn.star || "");
        var kStr = String(mn.sky || mn.planet || "");
        if (mStr.indexOf("лечен") !== -1) st.moon = "Бонус лечения +22.6%";
        else if (mStr.indexOf("HP") !== -1) st.moon = "HP +31.5%";
        else if (mStr.indexOf("Атака") !== -1) st.moon = "Атака +31.4%";
        else st.moon = "Бонус урона +25.1%";

        if (sStr.indexOf("Точность") !== -1) { st.star = "Точность +37.6%"; st.subAcc = 48; }
        else if (sStr.indexOf("HP") !== -1) { st.star = "HP +31.5%"; st.subAcc = 0; }
        else if (sStr.indexOf("Атака") !== -1) { st.star = "Атака +31.4%"; st.subAcc = 0; }
        else if (sStr.indexOf("Крит. урон") !== -1) { st.star = "Крит. урон +37.6%"; st.subAcc = 0; }
        else { st.star = "Крит. шанс +18.8%"; st.subAcc = 0; }

        if (kStr.indexOf("HP") !== -1) st.sky = "HP +31.5%";
        else if (kStr.indexOf("Скорость") !== -1) st.sky = "Скорость +20.3";
        else st.sky = "Атака +31.4%";
      }
    }
    var sm = getSmartSubs("top", c, g);
    st.subCr = sm.cr; st.subCd = sm.cd; st.subAtk = sm.atk; st.subPen = sm.pen; st.subSpd = sm.spd; st.subAcc = sm.acc;
    renderCalc();
  }

  function renderCalc() {
    var box = document.getElementById("aranRevCalcPanel"); if (!box) return; box.innerHTML = "";
    var sp = getCards(), mObj = sp.mains.find(function(x) { return x.name === st.space; }) || sp.mains[0], sObj = sp.sets.find(function(x) { return x.name === st.set4; }) || sp.sets[0];
    var hObj = (window.P5X_CHARACTERS || []).find(function(x) { return x.id === st.heroId; }), goal = getGoal(hObj);
    var has100 = !!(hObj && ["카스미","아란·서리꽃","유우미","유스케","유이","렌","마코토","토모코·여름","하루","린·사자무","모토하·여름","몽타뉴·백조","리코·매화","키라","J&C","아야카","유카리","미나미","후타ба"].indexOf(hObj.id) !== -1); if (!has100) st.useLv100 = false;

    var wrap = el("div", "background:linear-gradient(135deg,#fffdf8 0%,#fff4de 58%,#ffeef2 100%);border:3px solid #231f20;border-left:10px solid #d92b3a;border-radius:18px;padding:18px 20px;margin:0 0 20px;box-shadow:7px 8px 0 #231f20");
    var top = el("div", "display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px");
    var lt = el("div", "display:flex;align-items:center;gap:12px");
    var pic = el("img", "width:54px;height:54px;object-fit:contain;mix-blend-mode:multiply;border-radius:8px"); pic.src = "img/stickers/ui_icons/p (572).jpg"; lt.appendChild(pic);
    if (hObj && (hObj.img || hObj.icon)) { var av = el("img", "width:48px;height:48px;object-fit:cover;object-position:top;border:2.5px solid #231f20;border-radius:50%;box-shadow:2px 2px 0 #d92b3a"); av.src = encodeURI(hObj.img || hObj.icon); lt.appendChild(av); }
    var tb = el("div");
    tb.appendChild(el("span", "background:#d92b3a;color:#fff;font-size:11px;font-weight:900;padding:2px 9px;border-radius:6px", goal ? ("БАЗА ИГРЫ • " + (st.useLv100 ? "LV.100 MINDSCAPE" : "СТАНДАРТ LV.80")) : "КАП 25 УР. • ФОРМУЛЫ P5X"));
    tb.appendChild(el("h3", "font-size:23px;color:#231f20;margin:3px 0 0", hObj ? (goal ? ("Билд: " + hObj.name) : ("Базовые данные (в работе) • Билд: " + hObj.name)) : "Конструктор статов Аркан"));
    lt.appendChild(tb);

    var ctrl = el("div", "display:flex;gap:7px;flex-wrap:wrap;align-items:center");
    if (has100) {
      var lvBtn = el("button", "font-size:12px;padding:5px 10px;font-weight:900;" + (st.useLv100 ? "background:#231f20;color:#ffe07d" : "background:#fffdf8"), st.useLv100 ? "⚡ Lv.100 (Core)" : "📈 Lv.80 (База)");
      lvBtn.type = "button"; lvBtn.className = "btn-sketch"; lvBtn.onclick = function() { st.useLv100 = !st.useLv100; renderCalc(); }; ctrl.appendChild(lvBtn);
    }
    if (goal) {
      var wpBtn = el("button", "font-size:12px;padding:5px 10px;font-weight:800;" + (st.useWep5 ? "background:#fde68a" : ""), st.useWep5 ? "🗡️ Сигна 5★" : "🗡️ Без оружия");
      wpBtn.type = "button"; wpBtn.className = "btn-sketch"; wpBtn.onclick = function() { st.useWep5 = !st.useWep5; renderCalc(); }; ctrl.appendChild(wpBtn);
    }
    var rb = el("button", "font-size:12px;padding:5px 10px", st.showRolls ? "▲ Скрыть роллы" : "📊 Таблица 5 роллов");
    rb.type = "button"; rb.className = "btn-sketch"; rb.onclick = function() { st.showRolls = !st.showRolls; renderCalc(); };
    var hWrap = el("div", "position:relative;display:inline-block");
    var curLabel = hObj ? (hObj.name + (hObj.codename ? " • " + hObj.codename : "")) : "🔍 Выбрать героя...";
    var hBtn = el("button", "padding:6px 12px;background:#fffdf8;font-weight:900;font-size:12.5px;min-width:215px;text-align:left;display:flex;align-items:center;justify-content:space-between;gap:8px", curLabel + " ▼");
    hBtn.type = "button"; hBtn.className = "btn-sketch";

    var pop = el("div", "display:none;position:absolute;right:0;top:112%;width:320px;max-height:360px;overflow:hidden;flex-direction:column;background:#fffdf8;border:2.5px solid #231f20;border-radius:14px;box-shadow:6px 7px 0 #231f20;z-index:999");
    var sInp = el("input", "width:100%;box-sizing:border-box;padding:8px 11px;border:none;border-bottom:2px solid #231f20;background:#fff8eb;font-weight:800;font-size:13px;outline:none");
    sInp.type = "text"; sInp.placeholder = "🔎 Поиск по имени или коду (Лебедь, Fox...)";
    var listBox = el("div", "overflow-y:auto;max-height:305px;padding:4px");

    function fillHeroes(q) {
      listBox.innerHTML = "";
      var low = (q || "").toLowerCase().trim();
      (window.P5X_CHARACTERS || []).forEach(function(c) {
        var hay = ((c.name || "") + " " + (c.codename || "") + " " + (c.enName || "") + " " + (c.role || "") + " " + (c.element || "")).toLowerCase();
        if (low && hay.indexOf(low) === -1) return;
        var row = el("div", "display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:9px;cursor:pointer;font-size:12.5px;font-weight:800;border-bottom:1px dashed #f1e6d2" + (st.heroId === c.id ? ";background:#ffe07d" : ""));
        row.onmouseenter = function() { if (st.heroId !== c.id) row.style.background = "#fff3d6"; };
        row.onmouseleave = function() { if (st.heroId !== c.id) row.style.background = "transparent"; };
        var im = el("img", "width:30px;height:30px;border-radius:50%;object-fit:cover;object-position:top;border:1.5px solid #231f20;flex-shrink:0");
        var imageKey =  (c.imgKey || c.id);
        im.src = encodeURI("img/character-cards/" + imageKey + ".webp");
        im.onerror = function() { this.style.display = "none"; };
        var info = el("div", "flex:1;min-width:0;line-height:1.2");
        info.appendChild(el("div", "white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#231f20", c.name + (c.codename ? " (" + c.codename + ")" : "")));
        info.appendChild(el("div", "font-size:10.5px;color:#6e6259;font-weight:700", (c.element || "Навигатор") + " • " + (c.role || "") + ((["카스미","아란·서리꽃","유우미","유스케","유이","렌","마코토","토모코·여름","하루","린·사자무","모토하·여름","몽타뉴·백조","리코·매화","키라","J&C","아야카","유카리","미나미","후타ба"].indexOf(c.id) !== -1) ? " • ★Lv.100" : "")));
        row.appendChild(im); row.appendChild(info);
        row.onclick = function() { pop.style.display = "none"; applyHero(c.id); };
        listBox.appendChild(row);
      });
    }
    fillHeroes("");
    sInp.oninput = function() { fillHeroes(sInp.value); };
    hBtn.onclick = function(e) {
      e.stopPropagation();
      var show = pop.style.display === "none";
      pop.style.display = show ? "flex" : "none";
      if (show) { sInp.value = ""; fillHeroes(""); setTimeout(function() { sInp.focus(); }, 20); }
    };
    pop.onclick = function(e) { e.stopPropagation(); };
    document.addEventListener("click", function() { pop.style.display = "none"; });

    pop.appendChild(sInp); pop.appendChild(listBox);
    hWrap.appendChild(hBtn); hWrap.appendChild(pop);
    ctrl.appendChild(rb); ctrl.appendChild(hWrap); top.appendChild(lt); top.appendChild(ctrl); wrap.appendChild(top);

    if (goal) {
      var prBar = el("div", "background:#231f20;color:#ffe07d;font-size:12.5px;font-weight:800;padding:6px 12px;border-radius:9px;margin-bottom:11px;display:flex;flex-wrap:wrap;align-items:center;gap:8px");
      prBar.appendChild(el("span", "background:#d92b3a;color:#fff;padding:1px 7px;border-radius:5px;font-size:11px", "ПРИОРИТЕТ"));
      var hSubs = (hObj && hObj.revelations && Array.isArray(hObj.revelations.substats)) ? hObj.revelations.substats : null; var pTxt = goal.prio || (Array.isArray(goal.substats) ? goal.substats.join(" → ") : (hSubs ? hSubs.join(" → ") : "Крит. шанс → Крит. урон → Атака %")); prBar.appendChild(document.createTextNode(pTxt));
      var sigName = (hObj && hObj.weapon5 && hObj.weapon5.name) ? hObj.weapon5.name : "Сигна 5★";
          function resolveWep5(goal, hObj) {
      if (goal && goal.wep5 && goal.wep5.stat) return goal.wep5;
      if (hObj && (hObj.id === "aran-linhua" || hObj.id === "아란·린화")) return { hp: 2560, atk: 745, def: 465, stat: "Крит. урон +36.2%" };
      var pass = (hObj && hObj.weapon5 && hObj.weapon5.passive) ? hObj.weapon5.passive : "";
      var stStr = "";
      var rules = [
        [/крит\.?\s*шанс[а-я\s]*?([0-9]+(?:[.,][0-9]+)?%)/i, "Крит. шанс +"],
        [/крит\.?\s*урон[а-я\s]*?([0-9]+(?:[.,][0-9]+)?%)/i, "Крит. урон +"],
        [/шанс[а-я\s]*?попадания\s*эффектов[а-я\s]*?([0-9]+(?:[.,][0-9]+)?%)/i, "Точность +"],
        [/точн[а-я]*[а-я\s]*?([0-9]+(?:[.,][0-9]+)?%)/i, "Точность +"],
        [/макс\.?\s*hp[а-я\s]*?([0-9]+(?:[.,][0-9]+)?%)/i, "HP +"],
        [/сил[а-я]\s*атаки[а-я\s]*?([0-9]+(?:[.,][0-9]+)?%)/i, "Атака +"],
        [/атак[а-я][а-я\s]*?([0-9]+(?:[.,][0-9]+)?%)/i, "Атака +"],
        [/защит[а-я][а-я\s]*?([0-9]+(?:[.,][0-9]+)?%)/i, "Защита +"],
        [/скорост[а-я][а-я\s]*?([0-9]+(?:[.,][0-9]+)?)/i, "Скорость +"],
        [/пробиван[а-я][а-я\s]*?([0-9]+(?:[.,][0-9]+)?%)/i, "Пенетрация +"]
      ];
      for (var i = 0; i < rules.length; i++) {
        var m = pass.match(rules[i][0]);
        if (m) { stStr = rules[i][1] + m[1].replace(",", "."); break; }
      }
      return { hp: 2560, atk: 745, def: 465, stat: stStr || "Атака +30%" };
    }
    var activeWep5 = resolveWep5(goal, hObj);
      if (st.useWep5 && activeWep5 && activeWep5.stat) {
        prBar.appendChild(el("span", "background:#1e3a8a;color:#bfdbfe;padding:1px 8px;border-radius:5px;font-size:11px", "🗡️ " + sigName + ": " + activeWep5.stat));
      }
      if (!has100) prBar.appendChild(el("span", "margin-left:auto;background:#334155;color:#cbd5e1;padding:1px 7px;border-radius:5px;font-size:11px", "Потолок в игре: Lv.80"));
      wrap.appendChild(prBar);
    }

    var sGrid = el("div", "display:grid;grid-template-columns:repeat(auto-fit,minmax(165px,1fr));gap:10px;margin-bottom:12px");
    function addSlot(lbl, col, bg, arr, cur, onChg, dis, imgUrl) {
      var b = el("div", "background:" + bg + ";border:2px solid #231f20;border-top:5px solid " + col + ";border-radius:12px;padding:8px 10px;box-shadow:3px 3px 0 rgba(35,31,32,.16)");
      var hd = el("div", "display:flex;align-items:center;gap:7px");
      if (imgUrl) { var im = el("img", "width:30px;height:30px;object-fit:contain;background:#231f20;border-radius:6px;padding:2px"); im.src = encodeURI(imgUrl); hd.appendChild(im); }
      hd.appendChild(el("b", "font-size:12px;color:" + col, lbl)); b.appendChild(hd);
      var s = el("select", "width:100%;margin-top:6px;padding:4px 6px;border:2px solid #231f20;border-radius:8px;background:#fffdf8;font-weight:800;font-size:12.5px");
      if (dis) s.disabled = true;
      arr.forEach(function(v) { var o = new Option(v, v); if (v === cur) o.selected = true; s.appendChild(o); });
      if (onChg) s.onchange = function() { onChg(s.value); renderCalc(); };
      b.appendChild(s); sGrid.appendChild(b);
    }
    addSlot("★ Вселенная (Space)", "#b87b0a", "#fffaf0", sp.mains.map(function(x) { return x.name; }), st.space, function(v) { st.space = v; }, false, mObj && mObj.img);
    addSlot("🃏 Младшие Арканы (4 шт.)", "#d92b3a", "#fff5f6", sp.sets.map(function(x) { return x.name; }), st.set4, function(v) { st.set4 = v; }, false, sObj && sObj.img);
    addSlot("☀️ Солнце (Sun)", "#d97706", "#fffbeb", RULES.sun, "HP +1080", null, true, "");
    addSlot("🌙 Луна (Moon)", "#2563eb", "#eff6ff", RULES.moon, st.moon, function(v) { st.moon = v; }, false, "");
    addSlot("⭐ Звезда (Star)", "#db2777", "#fdf2f8", RULES.star, st.star, function(v) { st.star = v; }, false, "");
    addSlot("🪐 Планета (Sky)", "#059669", "#ecfdf5", RULES.sky, st.sky, function(v) { st.sky = v; }, false, "");
    wrap.appendChild(sGrid);

    var subBar = el("div", "display:flex;flex-wrap:wrap;gap:7px;align-items:center;justify-content:space-between;background:#fff8eb;border:2px dashed #231f20;border-radius:11px;padding:9px 12px;margin-bottom:12px");
    var subLeft = el("div", "display:flex;flex-wrap:wrap;gap:6px;align-items:center");
    subLeft.appendChild(el("b", "font-size:12.5px", "✎ Сабстаты:"));
    var subDefs = [["КШ %", "subCr", "#d92b3a"], ["КУ %", "subCd", "#b91c1c"], ["АТК %", "subAtk", "#b87b0a"], ["Точн. %", "subAcc", "#7c3aed"], ["Пенетр. %", "subPen", "#9333ea"], ["Скор.", "subSpd", "#0284c7"]];
    subDefs.forEach(function(p) {
      var lblTxt = p[0], keyName = p[1], borderCol = p[2];
      var lb = el("label", "display:inline-flex;align-items:center;gap:4px;background:#fffdf8;border:1.8px solid #231f20;border-left:5px solid " + borderCol + ";border-radius:8px;padding:3px 6px;font-size:12px;font-weight:800", lblTxt + " ");
      var inp = el("input", "width:46px;border:1.5px solid #231f20;border-radius:5px;padding:1px 3px;font-weight:900;text-align:center;background:#fff8e6");
      inp.type = "number"; inp.step = "0.1"; inp.value = st[keyName];
      inp.oninput = function() { st[keyName] = inp.value; renderCalc(); };
      lb.appendChild(inp); subLeft.appendChild(lb);
    });
    subBar.appendChild(subLeft);
    var preBtns = el("div", "display:flex;gap:5px");
    var presets = [
      { t: "🎲 Средний", bg: "#e0f2fe", mode: "mid" },
      { t: "🔥 Топ", bg: "#fde68a", mode: "top" },
      { t: "🧹 Сброс", bg: "#f1f5f9", mode: "zero" }
    ];
    presets.forEach(function(pr) {
      var b = el("button", "font-size:11.5px;padding:3px 8px;background:" + pr.bg + ";font-weight:800", pr.t);
      b.type = "button"; b.className = "btn-sketch";
      b.onclick = function() {
        if (pr.mode === "zero") { st.subCr = 0; st.subCd = 0; st.subAtk = 0; st.subPen = 0; st.subSpd = 0; st.subAcc = 0; }
        else { var sm = getSmartSubs(pr.mode, hObj, goal); st.subCr = sm.cr; st.subCd = sm.cd; st.subAtk = sm.atk; st.subPen = sm.pen; st.subSpd = sm.spd; st.subAcc = sm.acc; }
        renderCalc();
      };
      preBtns.appendChild(b);
    });
    subBar.appendChild(preBtns); wrap.appendChild(subBar);

    var bs = hObj && (hObj.baseStats || hObj.stats); var fallback80 = bs ? { hp: bs.hp || 0, atk: bs.atk || 0, def: bs.def || 0, spd: bs.spd || 100, cd: 150, atkPct: 0 } : null;
    var base = goal ? (st.useLv100 && goal.lv100 ? goal.lv100 : (goal.lv80 || fallback80)) : fallback80;
    var wep = (goal && st.useWep5 && activeWep5) ? activeWep5 : { hp: 0, atk: 0, def: 0, stat: "" };
    var bHp = base ? (base.hp + wep.hp) : 0, bAtk = base ? (base.atk + wep.atk) : 0, bDef = base ? (base.def + wep.def) : 0;

    var pct = { atk: (base && base.atkPct) || 0, def: 0, hp: 0, cr: 5, cd: (base && base.cd) || 150, dmg: 0, acc: (base && base.acc) || 0, heal: (base && base.heal) || 0, sp: 100, pen: 0, spd: (base && base.spd) || 100 };
    [st.moon, st.star, st.sky, (sObj ? sObj.set2 : ""), wep.stat].forEach(function(t) {
      String(t || "").replace(/(Атака|Защита|Макс\. HP|HP|Крит\. шанс|КШ|Шанс крит\. удара|Крит\. урон|КУ|Бонус урона|Наносимый урон|Точность|Бонус лечения|Лечение|Восст\. SP|Скорость)\s*\+?(\d+(?:\.\d+)?)/gi, function(_, k, v) {
        var n = parseFloat(v) || 0, l = k.toLowerCase();
        if (l.indexOf("атака") !== -1) pct.atk += n; else if (l.indexOf("защита") !== -1) pct.def += n; else if (l.indexOf("hp") !== -1) pct.hp += n;
        else if (l === "кш" || l.indexOf("крит. шанс") !== -1) pct.cr += n; else if (l === "ку" || l.indexOf("крит. урон") !== -1) pct.cd += n;
        else if (l.indexOf("урон") !== -1) pct.dmg += n; else if (l.indexOf("лечен") !== -1) pct.heal += n; else if (l.indexOf("sp") !== -1) pct.sp += n;
        else if (l.indexOf("скорост") !== -1) pct.spd += n; else if (l.indexOf("точност") !== -1) pct.acc += n;
      });
    });
    pct.cr += Number(st.subCr || 0); pct.cd += Number(st.subCd || 0); pct.atk += Number(st.subAtk || 0);
    pct.pen += Number(st.subPen || 0); pct.spd += Number(st.subSpd || 0); pct.acc += Number(st.subAcc || 0);

    var showStats = base ? [
      { n: "Итого HP", v: Math.round(bHp * (1 + pct.hp / 100) + 1080), u: "", c: "#059669" },
      { n: "Итого АТК", v: Math.round(bAtk * (1 + pct.atk / 100)), u: "", c: "#d97706" },
      { n: "Итого Защита", v: Math.round(bDef * (1 + pct.def / 100)), u: "", c: "#475569" },
      { n: "Крит. шанс", v: Math.round(pct.cr * 10) / 10, u: "%", c: "#d92b3a" },
      { n: "Крит. урон", v: Math.round(pct.cd * 10) / 10, u: "%", c: "#be123c" },
      { n: "Бонус урона", v: Math.round(pct.dmg * 10) / 10, u: "%", c: "#ea580c" },
      { n: "Точность", v: Math.round(pct.acc * 10) / 10, u: "%", c: "#7c3aed" },
      { n: "Пенетрация", v: Math.round(pct.pen * 10) / 10, u: "%", c: "#9333ea" },
      { n: "Скорость", v: Math.round(pct.spd * 10) / 10, u: "", c: "#0284c7" },
      { n: "Восст. SP", v: Math.round(pct.sp * 10) / 10, u: "%", c: "#6366f1" }
    ] : [
      { n: "HP (Солнце)", v: 1080, u: "", c: "#059669" }, { n: "Атака %", v: Math.round(pct.atk * 10) / 10, u: "%", c: "#d97706" },
      { n: "Крит. шанс", v: Math.round(pct.cr * 10) / 10, u: "%", c: "#d92b3a" }, { n: "Крит. урон", v: Math.round(pct.cd * 10) / 10, u: "%", c: "#be123c" },
      { n: "Бонус урона", v: Math.round(pct.dmg * 10) / 10, u: "%", c: "#ea580c" }, { n: "Точность", v: Math.round(pct.acc * 10) / 10, u: "%", c: "#7c3aed" },
      { n: "Пенетрация", v: Math.round(pct.pen * 10) / 10, u: "%", c: "#9333ea" }, { n: "Скорость", v: Math.round(pct.spd * 10) / 10, u: "", c: "#0284c7" }
    ];

    var tGrid = el("div", "display:grid;grid-template-columns:repeat(auto-fit,minmax(112px,1fr));gap:8px;margin-bottom:11px");
    showStats.filter(function(x) { return x.v > 0; }).forEach(function(x) {
      var ch = el("div", "background:#231f20;color:#fffdf8;border:2px solid #231f20;border-bottom:4px solid " + x.c + ";border-radius:11px;padding:7px 8px;text-align:center;box-shadow:3px 3px 0 " + x.c);
      ch.appendChild(el("div", "font-size:10.5px;color:#ffe07d;font-weight:700", x.n));
      ch.appendChild(el("b", "font-size:16.5px", x.v + x.u));
      tGrid.appendChild(ch);
    });
    wrap.appendChild(tGrid);

    if (goal && goal.targets) {
      var gGrid = el("div", "display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:8px;margin-bottom:10px");
      goal.targets.forEach(function(tg) {
        var gc = el("div", "background:#fffdf8;border:2px solid #231f20;border-left:5px solid #059669;border-radius:10px;padding:6px 10px");
        gc.appendChild(el("div", "font-size:10.5px;color:#059669;font-weight:900", "🎯 ЦЕЛЬ: " + tg.label));
        gc.appendChild(el("b", "font-size:13.5px;color:#231f20;display:block", tg.val));
        gc.appendChild(el("div", "font-size:11px;color:#57534e", tg.sub));
        gGrid.appendChild(gc);
      });
      wrap.appendChild(gGrid);
    }

    var eff = el("div", "display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;font-size:13px;line-height:1.45;color:#231f20;background:#fffdf8;border:2px solid #231f20;border-radius:10px;padding:9px 12px");
    var effTxt = el("div", "flex:1;min-width:240px");
    var e1 = el("div"); e1.appendChild(el("b", "color:#d92b3a", "★ Вселенная (" + (mObj ? mObj.name : "") + "): ")); e1.appendChild(document.createTextNode(mObj ? mObj.set4 : ""));
    var e2 = el("div", "margin-top:4px"); e2.appendChild(el("b", "color:#2b7a9b", "🃏 Сет (" + (sObj ? sObj.name : "") + "): ")); e2.appendChild(document.createTextNode(sObj ? (sObj.set2 + " • " + sObj.set4) : ""));
    effTxt.appendChild(e1); effTxt.appendChild(e2); eff.appendChild(effTxt);

    var cpBtn = el("button", "font-size:12px;padding:6px 11px;background:#ffe07d;font-weight:900", "📋 Копировать билд");
    cpBtn.type = "button"; cpBtn.className = "btn-sketch";
    cpBtn.onclick = function() {
      var summary = showStats.filter(function(x) { return x.v > 0; }).slice(0, 6).map(function(x) { return x.n + ": " + x.v + x.u; }).join(" | ");
      var txt = ["🃏 P5X Билд" + (hObj ? (" — " + hObj.name + (goal && st.useLv100 ? " (Lv.100)" : " (Lv.80)")) : ""), "★ Вселенная: " + st.space + " | Сет: " + st.set4, "🌙 " + st.moon + " | ⭐ " + st.star + " | 🪐 " + st.sky, "📊 " + summary].join("\n");
      if (navigator.clipboard) navigator.clipboard.writeText(txt);
      cpBtn.textContent = "✅ Скопировано!"; setTimeout(function() { cpBtn.textContent = "📋 Копировать билд"; }, 1800);
    };
    eff.appendChild(cpBtn); wrap.appendChild(eff);

    var emoBar = el("div", "display:flex;align-items:center;gap:12px;margin-top:10px;background:#fffaf0;border:2px dashed #231f20;border-radius:12px;padding:7px 12px");
    var emoNum = 2;
    if (!hObj) emoNum = 7;
    else if (!goal) emoNum = 6;
    else if (pct.cr >= 55 && pct.cd >= 210) emoNum = 8;
    else if (pct.cr >= 45 && pct.cd >= 180) emoNum = 4;
    else if (pct.cr < 35) emoNum = 5;
    else emoNum = 3;
    var emoImg = el("img", "width:64px;height:64px;object-fit:contain;flex-shrink:0;cursor:pointer;filter:drop-shadow(2px 2px 0 rgba(35,31,32,.25))");
    emoImg.src = encodeURI("img/emo/emo (" + emoNum + ").png");
    emoImg.title = "Нажми, чтобы сменить эмоцию Аран";
    emoImg.onclick = function() { emoNum = (emoNum % 9) + 1; emoImg.src = encodeURI("img/emo/emo (" + emoNum + ").png"); };
    var emoTxt = el("div", "font-size:13px;color:#231f20;line-height:1.35");
    emoTxt.appendChild(el("b", "color:#d92b3a;display:block;font-size:11.5px", "✎ ЗАМЕТКА АРАН ПО СТАТАМ:"));
    emoTxt.appendChild(document.createTextNode(goal ? goal.note : "Базовые данные (в работе) — для этого героя точные статы и капы пассивок ещё не добавлены в базу (или выбери заполненного героя в списке справа вверху)."));
    emoBar.appendChild(emoImg); emoBar.appendChild(emoTxt); wrap.appendChild(emoBar);

    if (st.showRolls) {
      var tCols = [["#e2e8f0", "#334155", "#94a3b8"], ["#dcfce7", "#166534", "#4ade80"], ["#dbeafe", "#1e40af", "#60a5fa"], ["#fef3c7", "#92400e", "#f59e0b"], ["#fee2e2", "#991b1b", "#ef4444"]];
      var rGrid = el("div", "display:grid;grid-template-columns:repeat(auto-fit,minmax(310px,1fr));gap:12px;margin-top:12px");
      var rollBlks = [
        { title: "🃏 Арканы (клик → +в статы):", list: RULES.revRolls, col: "#d92b3a" },
        { title: "★ Вселенная / Space (+25%):", list: RULES.uniRolls, col: "#b87b0a" }
      ];
      rollBlks.forEach(function(blk) {
        var col = el("div", "background:#fffdf8;border:2.5px solid #231f20;border-radius:12px;padding:10px 12px");
        col.appendChild(el("b", "display:block;font-size:12.5px;margin-bottom:6px;color:" + blk.col, blk.title));
        blk.list.forEach(function(r) {
          var statName = r[0], vals = r[1], unit = r[2], stKey = r[3];
          var row = el("div", "display:flex;justify-content:space-between;align-items:center;gap:6px;padding:3px 0;border-bottom:1px dashed #efe5d1");
          row.appendChild(el("span", "font-size:12px;font-weight:800", statName));
          var badges = el("div", "display:flex;gap:3px;flex-wrap:wrap");
          vals.forEach(function(val, idx) {
            var c = tCols[idx];
            var b = el("span", "font-size:11px;font-weight:900;padding:1.5px 5.5px;border-radius:5px;background:" + c[0] + ";color:" + c[1] + ";border:1px solid " + c[2] + (stKey ? ";cursor:pointer" : ""), val + unit);
            if (stKey) b.onclick = function() { st[stKey] = Math.round((Number(st[stKey] || 0) + val) * 10) / 10; renderCalc(); };
            badges.appendChild(b);
          });
          row.appendChild(badges); col.appendChild(row);
        });
        rGrid.appendChild(col);
      });
      wrap.appendChild(rGrid);
    }
    box.appendChild(wrap);
  }

  setInterval(function() {
    var page = document.getElementById("revelationsFullPage");
    if (!page || page.style.display === "none") return;
    var tb = page.querySelector(".aran-rev-toolbar"), grid = page.querySelector("#aranRevGrid");
    if (!tb || !grid) return;
    if (!page.querySelector("#aranRevCalcPanel")) { var p = el("div", "display:none"); p.id = "aranRevCalcPanel"; grid.parentNode.insertBefore(p, grid); }
    if (!page.querySelector("#aranRevCalcBtn")) {
      var btn = el("button", "background:#ffe07d!important;color:#231f20!important;font-weight:900!important;box-shadow:3px 3px 0 #d92b3a!important", "🧮 Конструктор статов");
      btn.id = "aranRevCalcBtn"; btn.type = "button"; btn.className = "btn-sketch";
      btn.onclick = function() { st.open = !st.open; var bx = document.getElementById("aranRevCalcPanel"); if (bx) { bx.style.display = st.open ? "block" : "none"; if (st.open) renderCalc(); } };
      tb.appendChild(btn);
    }
  }, 200);
})();

