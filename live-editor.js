(function() {
  var editMode = false, dirtyChars = false, dirtyTerms = false;
  var st = document.createElement('style');
  st.textContent = '#aranLiveEditBar{position:fixed;bottom:18px;left:50%;transform:translateX(-50%);z-index:999999;background:#181514;color:#fffdf8;border:3px solid #d92b3a;border-radius:14px;padding:8px 14px;display:flex;align-items:center;gap:10px;box-shadow:0 10px 28px rgba(0,0,0,.75);font-size:13.5px}#aranLiveEditBar button{border:2px solid #231f20;border-radius:8px;padding:5px 11px;font-weight:900;font-size:13px;cursor:pointer}body.aran-edit-on .skill-desc-body,body.aran-edit-on .skill-card-title,body.aran-edit-on .ritual-item>b,body.aran-edit-on .wpn-name,body.aran-edit-on .aran-dossier-summary{outline:2px dashed #2b7a9b!important;background:rgba(255,250,220,.88)!important;border-radius:6px;padding:2px 5px;cursor:text!important}';
  document.head.appendChild(st);
  var bar = document.createElement('div');
  bar.id = 'aranLiveEditBar';
  bar.innerHTML = '<button type="button" id="aranToggleEditBtn" style="background:#ffe07d;color:#231f20">✎ Режим правки текста: ВЫКЛ (Ctrl+E)</button><button type="button" id="aranEditTermBtn" style="background:#fffdf8;color:#231f20;display:none">💬 Поправить тултип</button><button type="button" id="aranSaveCharsBtn" style="background:#2e8b57;color:#fff;display:none">💾 Скачать characters.js</button><button type="button" id="aranSaveTermsBtn" style="background:#2b7a9b;color:#fff;display:none">💾 Скачать тултипы</button>';
  document.body.appendChild(bar);
  function cleanTxt(el) { var c = el.cloneNode(true); c.querySelectorAll('br').forEach(function(b){b.replaceWith('\n');}); var ps = c.querySelectorAll('p'); return ps.length ? Array.from(ps).map(function(p){return p.textContent.trim();}).filter(Boolean).join('\n') : c.textContent.trim(); }
  function getChar() { var m = document.querySelector('.modal-card'); if (!m || document.getElementById('modalBackdrop').hidden) return null; var h = m.querySelector('h2'); return window.findExactCharObj ? window.findExactCharObj(m, (h ? h.textContent : '').trim()) : null; }
  function bind() {
    var m = document.querySelector('.modal-card'); if (!m || document.getElementById('modalBackdrop').hidden) return;
    var c = getChar(); if (!c) return;
    var sum = m.querySelector('.aran-dossier-summary');
    if (sum && !sum.dataset.eb) { sum.dataset.eb = '1'; sum.contentEditable = editMode; sum.onblur = function(){ c.summary = cleanTxt(sum); dirtyChars = true; upd(); }; }
    m.querySelectorAll('.sk-box').forEach(function(box) {
      var b = box.querySelector('.ritual-badge'), t = box.querySelector('.skill-card-title'), d = box.querySelector('.skill-desc-body');
      if (!b || !t || !d) return;
      var sk = (c.skills || []).find(function(s){ return s.key === b.textContent.trim(); }); if (!sk) return;
      if (!t.dataset.eb) { t.dataset.eb = '1'; t.contentEditable = editMode; t.onblur = function(){ sk.name = t.textContent.trim(); dirtyChars = true; upd(); }; }
      if (!d.dataset.eb) { d.dataset.eb = '1'; d.contentEditable = editMode; d.onblur = function(){ sk.desc = cleanTxt(d); dirtyChars = true; upd(); }; }
    });
    m.querySelectorAll('.ritual-item').forEach(function(ri, i) {
      var r = (c.rituals || [])[i]; if (!r) return;
      var b = ri.querySelector(':scope > b'), d = ri.querySelector('.skill-desc-body');
      if (b && !b.dataset.eb) { b.dataset.eb = '1'; b.contentEditable = editMode; b.onblur = function(){ r.title = b.textContent.trim(); dirtyChars = true; upd(); }; }
      if (d && !d.dataset.eb) { d.dataset.eb = '1'; d.contentEditable = editMode; d.onblur = function(){ r.desc = cleanTxt(d); dirtyChars = true; upd(); }; }
    });
  }
  function upd() {
    var tb = document.getElementById('aranToggleEditBtn');
    document.body.classList.toggle('aran-edit-on', editMode);
    tb.textContent = editMode ? '✎ Режим правки: ВКЛ (кликай по тексту!)' : '✎ Режим правки текста: ВЫКЛ (Ctrl+E)';
    tb.style.background = editMode ? '#d92b3a' : '#ffe07d';
    tb.style.color = editMode ? '#fff' : '#231f20';
    document.getElementById('aranEditTermBtn').style.display = editMode ? 'inline-block' : 'none';
    document.getElementById('aranSaveCharsBtn').style.display = dirtyChars ? 'inline-block' : 'none';
    document.getElementById('aranSaveTermsBtn').style.display = dirtyTerms ? 'inline-block' : 'none';
    document.querySelectorAll('[data-eb]').forEach(function(el){ el.contentEditable = editMode; });
  }
  function dl(fn, txt) { var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], {type:'application/javascript;charset=utf-8'})); a.download = fn; a.click(); }
  document.getElementById('aranToggleEditBtn').onclick = function(){ editMode = !editMode; bind(); upd(); };
  document.getElementById('aranEditTermBtn').onclick = function(){ var t = prompt('Термин без скобок (например: Ветреное):'); if(!t)return; t=t.replace(/[\[\]]/g,'').trim(); var cur=(window.ARAN_CUSTOM_TERMS&&window.ARAN_CUSTOM_TERMS[t])||''; var nx=prompt('Подсказка для ['+t+']:',cur); if(nx===null)return; window.ARAN_CUSTOM_TERMS=window.ARAN_CUSTOM_TERMS||{}; window.ARAN_CUSTOM_TERMS[t]=nx.trim(); dirtyTerms=true; upd(); };
  document.getElementById('aranSaveCharsBtn').onclick = function(){ dl('characters.js', 'window.P5X_CHARACTERS = ' + JSON.stringify(window.P5X_CHARACTERS, null, 2) + ';\n'); dirtyChars=false; upd(); };
  document.getElementById('aranSaveTermsBtn').onclick = function(){ dl('custom-terms-patch.js', 'window.ARAN_CUSTOM_TERMS = Object.assign(window.ARAN_CUSTOM_TERMS || {}, ' + JSON.stringify(window.ARAN_CUSTOM_TERMS || {}, null, 2) + ');\n'); dirtyTerms=false; upd(); };
  document.addEventListener('keydown', function(e){ if(e.ctrlKey && 'eEуУ'.indexOf(e.key)!==-1){ e.preventDefault(); document.getElementById('aranToggleEditBtn').click(); } });
  setInterval(function(){ if(editMode) bind(); }, 250);
})();
