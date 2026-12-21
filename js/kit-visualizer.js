/* =========================================================
   StepDrum v1.0 — Kit Vista Superior Wireframe Interativo
   Sincronização dupla:
   1) Hook direto de playbackTick() em js/score.js
   2) MutationObserver em #grid (.step.playing) como garantia
   ========================================================= */
(function () {
  var COLORS = {
    crash:   '251,191,36',
    hihat:   '245,158,11',
    ride:    '217,119,6',
    hhpedal: '180,104,28',
    hhpdeal: '180,104,28',
    tom1:    '103,232,249',
    tom2:    '56,189,248',
    floor1:  '59,130,246',
    floor2:  '99,102,241',
    snare:   '45,212,191',
    kick:    '148,163,184'
  };

  var NAMES = {
    crash: 'Crash', hihat: 'Chimbal', ride: 'Ride', hhpedal: 'Pedal HH', hhpdeal: 'Pedal HH',
    tom1: 'Tom 10"', tom2: 'Tom 12"', floor1: 'Surdo 14"', floor2: 'Surdo 16"',
    snare: 'Caixa', kick: 'Bumbo'
  };

  var SVG_MARKUP =
    '<svg class="kit-iso-svg" viewBox="30 20 724 392" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" aria-label="Kit de bateria vista superior interativo"><g class="bp-stand"><line x1="168" y1="82" x2="218" y2="122"/><rect x="160" y="75" width="12" height="6" rx="1.5" transform="rotate(38 166 78)"/><line x1="196" y1="92" x2="178" y2="112"/><line x1="598" y1="108" x2="660" y2="72"/><rect x="654" y="67" width="12" height="6" rx="1.5" transform="rotate(-30 660 70)"/><line x1="636" y1="88" x2="656" y2="116"/><line class="bp-stand-heavy" x1="316" y1="96" x2="294" y2="82"/><rect x="287" y="76" width="10" height="7" rx="1.5" transform="rotate(-30 292 79)"/><line class="bp-stand-heavy" x1="472" y1="96" x2="494" y2="82"/><rect x="491" y="76" width="10" height="7" rx="1.5" transform="rotate(30 496 79)"/><line class="bp-stand-heavy" x1="394" y1="160" x2="394" y2="196"/><line class="bp-stand-heavy" x1="372" y1="184" x2="416" y2="184"/><line class="bp-stand-heavy" x1="142" y1="262" x2="118" y2="334"/><rect x="112" y="330" width="9" height="12" rx="2" transform="rotate(18 116 336)"/><line class="bp-stand-heavy" x1="176" y1="274" x2="208" y2="262"/><line class="bp-stand-heavy" x1="216" y1="258" x2="198" y2="236"/><line class="bp-stand-heavy" x1="308" y1="318" x2="328" y2="338"/><rect x="322" y="332" width="10" height="11" rx="2" transform="rotate(-42 327 337)"/><line class="bp-stand-heavy" x1="250" y1="332" x2="232" y2="344"/><line class="bp-stand-heavy" x1="496.0" y1="224.0" x2="496.0" y2="210.0"/><circle class="bp-foot" cx="496.0" cy="210.0" r="4.2"/><line class="bp-stand-heavy" x1="445.2" y1="321.6" x2="433.7" y2="329.6"/><circle class="bp-foot" cx="433.7" cy="329.6" r="4.2"/><line class="bp-stand-heavy" x1="546.8" y1="321.6" x2="558.3" y2="329.6"/><circle class="bp-foot" cx="558.3" cy="329.6" r="4.2"/><line class="bp-stand-heavy" x1="665.6" y1="252.6" x2="671.5" y2="239.9"/><circle class="bp-foot" cx="671.5" cy="239.9" r="4.2"/><line class="bp-stand-heavy" x1="591.0" y1="369.6" x2="582.0" y2="380.3"/><circle class="bp-foot" cx="582.0" cy="380.3" r="4.2"/><line class="bp-stand-heavy" x1="697.8" y1="348.9" x2="710.2" y2="355.4"/><circle class="bp-foot" cx="710.2" cy="355.4" r="4.2"/></g><g class="iso-piece" data-piece="kick" style="--rgb:' + COLORS.kick + '"><rect class="iso-shell" x="316" y="48" width="156" height="118" rx="3"/><rect class="iso-head" x="312" y="48" width="164" height="18" rx="3"/><line class="iso-hoop" x1="312" y1="57" x2="476" y2="57"/><rect class="iso-lug" x="330.5" y="45" width="7" height="22" rx="1.5"/><path class="iso-lug-stem" d="M330.5,67 L330.5,90 Q334,96 337.5,90 L337.5,67 Z"/><rect class="iso-lug" x="368.5" y="45" width="7" height="22" rx="1.5"/><path class="iso-lug-stem" d="M368.5,67 L368.5,90 Q372,96 375.5,90 L375.5,67 Z"/><rect class="iso-lug" x="412.5" y="45" width="7" height="22" rx="1.5"/><path class="iso-lug-stem" d="M412.5,67 L412.5,90 Q416,96 419.5,90 L419.5,67 Z"/><rect class="iso-lug" x="450.5" y="45" width="7" height="22" rx="1.5"/><path class="iso-lug-stem" d="M450.5,67 L450.5,90 Q454,96 457.5,90 L457.5,67 Z"/><polygon class="iso-pedal" points="384,186 404,186 409,246 403,268 385,268 379,246"/><polygon class="iso-hoop" points="387,252 401,252 401,264 387,264"/><line class="bp-stand-heavy" x1="394" y1="166" x2="394" y2="196"/><text class="iso-label" x="394" y="108">BUMBO</text></g><g class="iso-piece" data-piece="tom1" style="--rgb:' + COLORS.tom1 + '"><rect class="iso-lug" x="372.8" y="195.8" width="5.5" height="4.5" rx="1.4" transform="rotate(120.0 375.6 198.0)"/><rect class="iso-lug" x="331.2" y="219.8" width="5.5" height="4.5" rx="1.4" transform="rotate(180.0 334.0 222.0)"/><rect class="iso-lug" x="289.7" y="195.8" width="5.5" height="4.5" rx="1.4" transform="rotate(240.0 292.4 198.0)"/><rect class="iso-lug" x="289.7" y="147.7" width="5.5" height="4.5" rx="1.4" transform="rotate(300.0 292.4 150.0)"/><rect class="iso-lug" x="331.2" y="123.7" width="5.5" height="4.5" rx="1.4" transform="rotate(360.0 334.0 126.0)"/><rect class="iso-lug" x="372.8" y="147.7" width="5.5" height="4.5" rx="1.4" transform="rotate(420.0 375.6 150.0)"/><circle class="iso-shell" cx="334" cy="174" r="46"/><circle class="iso-head" cx="334" cy="174" r="42"/><circle class="iso-hoop" cx="334" cy="174" r="39"/><text class="iso-label" x="334" y="177">T10</text></g><g class="iso-piece" data-piece="tom2" style="--rgb:' + COLORS.tom2 + '"><rect class="iso-lug" x="486.0" y="202.8" width="5.5" height="4.5" rx="1.4" transform="rotate(120.0 488.8 205.0)"/><rect class="iso-lug" x="439.2" y="229.8" width="5.5" height="4.5" rx="1.4" transform="rotate(180.0 442.0 232.0)"/><rect class="iso-lug" x="392.5" y="202.8" width="5.5" height="4.5" rx="1.4" transform="rotate(240.0 395.2 205.0)"/><rect class="iso-lug" x="392.5" y="148.7" width="5.5" height="4.5" rx="1.4" transform="rotate(300.0 395.2 151.0)"/><rect class="iso-lug" x="439.2" y="121.7" width="5.5" height="4.5" rx="1.4" transform="rotate(360.0 442.0 124.0)"/><rect class="iso-lug" x="486.0" y="148.7" width="5.5" height="4.5" rx="1.4" transform="rotate(420.0 488.8 151.0)"/><circle class="iso-shell" cx="442" cy="178" r="52"/><circle class="iso-head" cx="442" cy="178" r="48"/><circle class="iso-hoop" cx="442" cy="178" r="44.5"/><text class="iso-label" x="442" y="181">T12</text></g><g class="iso-piece" data-piece="floor1" style="--rgb:' + COLORS.floor1 + '"><rect class="iso-lug" x="557.2" y="283.5" width="6" height="5" rx="1.4" transform="rotate(90.0 560.2 286.0)"/><rect class="iso-lug" x="525.1" y="339.1" width="6" height="5" rx="1.4" transform="rotate(150.0 528.1 341.6)"/><rect class="iso-lug" x="460.9" y="339.1" width="6" height="5" rx="1.4" transform="rotate(210.0 463.9 341.6)"/><rect class="iso-lug" x="428.8" y="283.5" width="6" height="5" rx="1.4" transform="rotate(270.0 431.8 286.0)"/><rect class="iso-lug" x="460.9" y="227.9" width="6" height="5" rx="1.4" transform="rotate(330.0 463.9 230.4)"/><rect class="iso-lug" x="525.1" y="227.9" width="6" height="5" rx="1.4" transform="rotate(390.0 528.1 230.4)"/><circle class="iso-shell" cx="496" cy="286" r="62"/><circle class="iso-head" cx="496" cy="286" r="57.5"/><circle class="iso-hoop" cx="496" cy="286" r="53.5"/><text class="iso-label" x="496" y="289">S14</text></g><g class="iso-piece" data-piece="floor2" style="--rgb:' + COLORS.floor2 + '"><rect class="iso-lug" x="699.7" y="341.1" width="6.2" height="5" rx="1.4" transform="rotate(112.5 702.8 343.6)"/><rect class="iso-lug" x="660.5" y="380.3" width="6.2" height="5" rx="1.4" transform="rotate(157.5 663.6 382.8)"/><rect class="iso-lug" x="605.3" y="380.3" width="6.2" height="5" rx="1.4" transform="rotate(202.5 608.4 382.8)"/><rect class="iso-lug" x="566.1" y="341.1" width="6.2" height="5" rx="1.4" transform="rotate(247.5 569.2 343.6)"/><rect class="iso-lug" x="566.1" y="285.9" width="6.2" height="5" rx="1.4" transform="rotate(292.5 569.2 288.4)"/><rect class="iso-lug" x="605.3" y="246.7" width="6.2" height="5" rx="1.4" transform="rotate(337.5 608.4 249.2)"/><rect class="iso-lug" x="660.5" y="246.7" width="6.2" height="5" rx="1.4" transform="rotate(382.5 663.6 249.2)"/><rect class="iso-lug" x="699.7" y="285.9" width="6.2" height="5" rx="1.4" transform="rotate(427.5 702.8 288.4)"/><circle class="iso-shell" cx="636" cy="316" r="70"/><circle class="iso-head" cx="636" cy="316" r="65"/><circle class="iso-hoop" cx="636" cy="316" r="60.5"/><text class="iso-label" x="636" y="319">S16</text></g><g class="iso-piece" data-piece="snare" style="--rgb:' + COLORS.snare + '"><rect class="iso-lug" x="315.0" y="299.9" width="5.5" height="4.8" rx="1.4" transform="rotate(112.5 317.7 302.3)"/><rect class="iso-lug" x="283.5" y="331.3" width="5.5" height="4.8" rx="1.4" transform="rotate(157.5 286.3 333.7)"/><rect class="iso-lug" x="239.0" y="331.3" width="5.5" height="4.8" rx="1.4" transform="rotate(202.5 241.7 333.7)"/><rect class="iso-lug" x="207.5" y="299.9" width="5.5" height="4.8" rx="1.4" transform="rotate(247.5 210.3 302.3)"/><rect class="iso-lug" x="207.5" y="255.3" width="5.5" height="4.8" rx="1.4" transform="rotate(292.5 210.3 257.7)"/><rect class="iso-lug" x="239.0" y="223.9" width="5.5" height="4.8" rx="1.4" transform="rotate(337.5 241.7 226.3)"/><rect class="iso-lug" x="283.5" y="223.9" width="5.5" height="4.8" rx="1.4" transform="rotate(382.5 286.3 226.3)"/><rect class="iso-lug" x="315.0" y="255.3" width="5.5" height="4.8" rx="1.4" transform="rotate(427.5 317.7 257.7)"/><rect class="iso-lug" x="218" y="324" width="12" height="8" rx="1.5" transform="rotate(42 224 328)"/><circle class="iso-shell" cx="264" cy="280" r="56"/><circle class="iso-head" cx="264" cy="280" r="51.5"/><circle class="iso-hoop" cx="264" cy="280" r="47.5"/><text class="iso-label" x="264" y="283">CAIXA</text></g><g class="iso-piece" data-piece="hhpedal" style="--rgb:' + COLORS.hhpedal + '"><polygon class="iso-pedal" points="148,266 168,256 204,332 195,346 179,340 175,326"/><polygon class="iso-hoop" points="181,326 196,320 202,334 187,340"/><text class="iso-label" x="190" y="366">PEDAL HH</text></g><g class="iso-piece" data-piece="hihat" style="--rgb:' + COLORS.hihat + '"><circle class="iso-shell" cx="128" cy="222" r="58"/><circle class="iso-head" cx="126" cy="218" r="58"/><circle class="iso-groove" cx="126" cy="218" r="49.9"/><circle class="iso-groove-soft" cx="126" cy="218" r="41.8"/><circle class="iso-hoop" cx="126" cy="218" r="17.4"/><circle class="iso-hoop" cx="126" cy="218" r="12.0"/><circle class="iso-lug" cx="126" cy="218" r="5.2"/><line class="iso-hoop" x1="125.0" y1="209.0" x2="125.0" y2="222.0"/><rect class="iso-lug" x="131.0" y="215.0" width="6" height="6" rx="1"/><line class="iso-hoop" x1="128.0" y1="218.0" x2="131.0" y2="218.0"/><text class="iso-label" x="126" y="294">CHIMBAL</text></g><g class="iso-piece" data-piece="crash" style="--rgb:' + COLORS.crash + '"><circle class="iso-head" cx="226" cy="126" r="68"/><circle class="iso-groove" cx="226" cy="126" r="58.5"/><circle class="iso-groove-soft" cx="226" cy="126" r="49.0"/><circle class="iso-hoop" cx="226" cy="126" r="20.4"/><circle class="iso-hoop" cx="226" cy="126" r="10.0"/><circle class="iso-lug" cx="226" cy="126" r="4"/><text class="iso-label" x="226" y="46">CRASH</text></g><g class="iso-piece" data-piece="ride" style="--rgb:' + COLORS.ride + '"><circle class="iso-head" cx="600" cy="162" r="84"/><circle class="iso-groove" cx="600" cy="162" r="72.2"/><circle class="iso-groove-soft" cx="600" cy="162" r="60.5"/><circle class="iso-hoop" cx="600" cy="162" r="25.2"/><circle class="iso-hoop" cx="600" cy="162" r="12.0"/><circle class="iso-lug" cx="600" cy="162" r="4"/><text class="iso-label" x="600" y="64">RIDE</text></g></svg>';

  var card = null;
  var toggleBtn = null;
  var readout = null;
  var timers = {};
  var activeHits = {};
  var lastDirectAt = {};
  var lastObservedStep = null;
  var mode = 'closed'; // 'closed' | 'both' | 'kit'
  var scoreRoot = null;

  function normalizeId(instId) {
    return instId === 'hhpdeal' ? 'hhpedal' : instId;
  }

  function updateReadout() {
    if (!readout) return;
    var labels = [];
    Object.keys(activeHits).forEach(function (k) {
      if (activeHits[k]) labels.push(NAMES[k] || k);
    });
    readout.textContent = labels.length ? labels.join(' + ') : '—';
  }

  function applyMode(nextMode) {
    mode = nextMode;
    if (!card || !scoreRoot) return;

    card.classList.toggle('hidden', mode === 'closed');
    scoreRoot.classList.toggle('kit-only-mode', mode === 'kit');
    if (toggleBtn) {
      toggleBtn.classList.toggle('active', mode !== 'closed');
      toggleBtn.textContent = mode === 'closed' ? 'Ver no kit' : 'Ocultar kit';
    }

    var mBtns = card.querySelectorAll('.kit-viz-modes button');
    mBtns.forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-kit-mode') === mode);
    });
  }

  function flashPiece(id, art) {
    if (!card) return;
    var el = card.querySelector('.iso-piece[data-piece="' + id + '"]');
    if (!el) return;

    var cls = 'hit-normal';
    if (art === 'ghost') cls = 'hit-ghost';
    else if (art === 'accent' || art === 'rim' || art === 'bell') cls = 'hit-accent';

    // Remove e força reflow real em SVG (getBoundingClientRect funciona em <g> no Chrome/Samsung Internet)
    el.classList.remove('hit-normal', 'hit-ghost', 'hit-accent');
    el.getBoundingClientRect();
    el.classList.add(cls);

    activeHits[id] = true;
    updateReadout();

    clearTimeout(timers[id]);
    var dur = id === 'crash' ? 290 : (id === 'ride' ? 220 : 175);
    timers[id] = setTimeout(function () {
      el.classList.remove('hit-normal', 'hit-ghost', 'hit-accent');
      delete activeHits[id];
      updateReadout();
    }, dur);
  }

  function trigger(instId, art) {
    if (!card || mode === 'closed') return;
    var id = normalizeId(instId);
    lastDirectAt[id] = Date.now();
    flashPiece(id, art || 'normal');
  }

  // Fallback automático: observa a coluna .step.playing dentro de #grid
  function setupGridObserver() {
    var grid = document.getElementById('grid');
    if (!grid || typeof MutationObserver === 'undefined') return;

    var obs = new MutationObserver(function () {
      if (mode === 'closed') return;
      var playingCells = grid.querySelectorAll('.step.playing');
      if (!playingCells.length) {
        lastObservedStep = null;
        return;
      }
      var currentStep = playingCells[0].getAttribute('data-step');
      if (currentStep === lastObservedStep) return;
      lastObservedStep = currentStep;

      var now = Date.now();
      for (var i = 0; i < playingCells.length; i++) {
        var cell = playingCells[i];
        if (!cell.classList.contains('active')) continue;
        var pid = normalizeId(cell.getAttribute('data-inst') || '');
        var art = cell.getAttribute('data-art') || 'normal';
        if (!pid) continue;
        // Evita disparo duplo caso o hook direto do score.js já tenha disparado há < 40ms
        if (lastDirectAt[pid] && (now - lastDirectAt[pid]) < 40) continue;
        flashPiece(pid, art);
      }
    });

    obs.observe(grid, {
      subtree: true,
      attributes: true,
      attributeFilter: ['class']
    });
  }

  function init() {
    scoreRoot = document.getElementById('view-score');
    var gridCard = document.getElementById('gridCard');
    if (!scoreRoot || !gridCard) return;

    var cardHead = gridCard.querySelector('.cardHead');
    if (cardHead && !document.getElementById('toggleKitVizBtn')) {
      toggleBtn = document.createElement('button');
      toggleBtn.id = 'toggleKitVizBtn';
      toggleBtn.type = 'button';
      toggleBtn.className = 'kit-toggle-btn';
      toggleBtn.textContent = 'Ver no kit';
      toggleBtn.addEventListener('click', function () {
        applyMode(mode === 'closed' ? 'both' : 'closed');
      });
      cardHead.appendChild(toggleBtn);
    }

    card = document.createElement('section');
    card.id = 'kitVisualizerCard';
    card.className = 'kit-viz-card hidden';
    card.innerHTML =
      '<div class="kit-viz-head">' +
        '<div class="kit-viz-meta">' +
          '<span class="kit-viz-title">Visualização do kit</span>' +
          '<span class="kit-viz-readout" id="kitVizReadout">—</span>' +
        '</div>' +
        '<div class="kit-viz-modes">' +
          '<button type="button" data-kit-mode="both" class="active">Kit + Grade</button>' +
          '<button type="button" data-kit-mode="kit">Só Kit</button>' +
          '<button type="button" data-kit-mode="closed">Fechar</button>' +
        '</div>' +
      '</div>' +
      '<div class="kit-viz-stage">' + SVG_MARKUP + '</div>';

    gridCard.parentNode.insertBefore(card, gridCard);
    readout = document.getElementById('kitVizReadout');

    card.querySelectorAll('.kit-viz-modes button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyMode(btn.getAttribute('data-kit-mode'));
      });
    });

    card.querySelectorAll('.iso-piece').forEach(function (el) {
      el.addEventListener('click', function () {
        var pid = el.getAttribute('data-piece');
        flashPiece(pid, 'normal');
      });
    });

    setupGridObserver();
  }

  window.DrumKitVisualizer = {
    trigger: trigger,
    open: function () { applyMode('both'); },
    close: function () { applyMode('closed'); }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
