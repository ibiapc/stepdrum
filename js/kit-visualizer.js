/* =========================================================
   DrumSuite v2.5 — Kit Isométrico 3/4 Interativo (Fix Sync)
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
    '<svg class="kit-iso-svg" viewBox="0 0 680 390" xmlns="http://www.w3.org/2000/svg" aria-label="Kit isométrico interativo">' +
      '<g class="bp-guide">' +
        '<line x1="340" y1="24" x2="340" y2="352"/>' +
        '<line x1="70" y1="210" x2="610" y2="210"/>' +
        '<ellipse cx="340" cy="306" rx="236" ry="52"/>' +
      '</g>' +

      '<g class="bp-stand">' +
        '<line x1="128" y1="158" x2="128" y2="298"/>' +
        '<line x1="128" y1="268" x2="88" y2="328"/>' +
        '<line x1="128" y1="268" x2="162" y2="326"/>' +
        '<line x1="128" y1="268" x2="124" y2="340"/>' +
        '<line x1="196" y1="86" x2="180" y2="246"/>' +
        '<line x1="180" y1="226" x2="150" y2="286"/>' +
        '<line x1="180" y1="226" x2="206" y2="282"/>' +
        '<line x1="222" y1="216" x2="222" y2="296"/>' +
        '<line x1="222" y1="274" x2="188" y2="320"/>' +
        '<line x1="222" y1="274" x2="256" y2="320"/>' +
        '<line x1="468" y1="78" x2="492" y2="256"/>' +
        '<line x1="492" y1="230" x2="462" y2="292"/>' +
        '<line x1="492" y1="230" x2="526" y2="286"/>' +
        '<line x1="418" y1="228" x2="412" y2="306"/>' +
        '<line x1="484" y1="236" x2="492" y2="308"/>' +
        '<line x1="496" y1="258" x2="492" y2="342"/>' +
        '<line x1="572" y1="264" x2="582" y2="346"/>' +
        '<line x1="534" y1="274" x2="536" y2="354"/>' +
        '<line x1="270" y1="276" x2="246" y2="308"/>' +
        '<line x1="398" y1="276" x2="424" y2="308"/>' +
      '</g>' +

      '<g class="iso-piece" data-piece="kick" style="--rgb:' + COLORS.kick + '">' +
        '<ellipse class="iso-shell" cx="304" cy="218" rx="64" ry="70"/>' +
        '<path class="iso-shell" d="M276 154 L350 184 L328 310 L256 276 Z"/>' +
        '<ellipse class="iso-head" cx="338" cy="242" rx="60" ry="66" transform="rotate(-12 338 242)"/>' +
        '<ellipse class="iso-hoop" cx="338" cy="242" rx="53" ry="59" transform="rotate(-12 338 242)"/>' +
        '<ellipse class="iso-hoop" cx="338" cy="242" rx="34" ry="38" transform="rotate(-12 338 242)"/>' +
        '<polygon class="iso-shell" points="338,292 356,286 382,332 362,338"/>' +
        '<line class="bp-stand-heavy" x1="346" y1="292" x2="344" y2="262"/>' +
        '<circle class="iso-lug" cx="344" cy="259" r="4"/>' +
        '<text class="iso-label" x="336" y="244">KICK</text>' +
      '</g>' +

      '<g class="iso-piece" data-piece="tom1" style="--rgb:' + COLORS.tom1 + '">' +
        '<path class="iso-shell" d="M236 122 L236 164 A34 12 0 0 0 304 164 L304 122 Z"/>' +
        '<ellipse class="iso-head" cx="270" cy="122" rx="34" ry="12"/>' +
        '<ellipse class="iso-hoop" cx="270" cy="122" rx="29" ry="9.5"/>' +
        '<rect class="iso-lug" x="242" y="138" width="4" height="10" rx="1"/>' +
        '<rect class="iso-lug" x="268" y="144" width="4" height="10" rx="1"/>' +
        '<rect class="iso-lug" x="294" y="138" width="4" height="10" rx="1"/>' +
        '<text class="iso-label" x="270" y="103">T10</text>' +
      '</g>' +

      '<g class="iso-piece" data-piece="tom2" style="--rgb:' + COLORS.tom2 + '">' +
        '<path class="iso-shell" d="M324 112 L324 160 A39 14 0 0 0 402 160 L402 112 Z"/>' +
        '<ellipse class="iso-head" cx="363" cy="112" rx="39" ry="14"/>' +
        '<ellipse class="iso-hoop" cx="363" cy="112" rx="33" ry="11"/>' +
        '<rect class="iso-lug" x="331" y="131" width="4" height="11" rx="1"/>' +
        '<rect class="iso-lug" x="361" y="138" width="4" height="11" rx="1"/>' +
        '<rect class="iso-lug" x="391" y="131" width="4" height="11" rx="1"/>' +
        '<text class="iso-label" x="363" y="90">T12</text>' +
      '</g>' +

      '<g class="iso-piece" data-piece="floor1" style="--rgb:' + COLORS.floor1 + '">' +
        '<path class="iso-shell" d="M408 176 L408 242 A40 15 0 0 0 488 242 L488 176 Z"/>' +
        '<ellipse class="iso-head" cx="448" cy="176" rx="40" ry="15"/>' +
        '<ellipse class="iso-hoop" cx="448" cy="176" rx="34" ry="12"/>' +
        '<rect class="iso-lug" x="415" y="198" width="4" height="12" rx="1"/>' +
        '<rect class="iso-lug" x="446" y="206" width="4" height="12" rx="1"/>' +
        '<rect class="iso-lug" x="477" y="198" width="4" height="12" rx="1"/>' +
        '<text class="iso-label" x="448" y="154">S14</text>' +
      '</g>' +

      '<g class="iso-piece" data-piece="floor2" style="--rgb:' + COLORS.floor2 + '">' +
        '<path class="iso-shell" d="M488 200 L488 276 A46 17 0 0 0 580 276 L580 200 Z"/>' +
        '<ellipse class="iso-head" cx="534" cy="200" rx="46" ry="17"/>' +
        '<ellipse class="iso-hoop" cx="534" cy="200" rx="39" ry="13.5"/>' +
        '<rect class="iso-lug" x="496" y="226" width="4" height="13" rx="1"/>' +
        '<rect class="iso-lug" x="532" y="235" width="4" height="13" rx="1"/>' +
        '<rect class="iso-lug" x="568" y="226" width="4" height="13" rx="1"/>' +
        '<text class="iso-label" x="534" y="176">S16</text>' +
      '</g>' +

      '<g class="iso-piece" data-piece="snare" style="--rgb:' + COLORS.snare + '">' +
        '<path class="iso-shell" d="M180 196 L180 230 A42 15 0 0 0 264 230 L264 196 Z"/>' +
        '<ellipse class="iso-head" cx="222" cy="196" rx="42" ry="15"/>' +
        '<ellipse class="iso-hoop" cx="222" cy="196" rx="36" ry="12"/>' +
        '<rect class="iso-lug" x="187" y="210" width="3.5" height="10" rx="1"/>' +
        '<rect class="iso-lug" x="220" y="216" width="3.5" height="10" rx="1"/>' +
        '<rect class="iso-lug" x="253" y="210" width="3.5" height="10" rx="1"/>' +
        '<text class="iso-label" x="222" y="258">CAIXA</text>' +
      '</g>' +

      '<g class="iso-piece" data-piece="crash" style="--rgb:' + COLORS.crash + '">' +
        '<ellipse class="iso-head" cx="204" cy="76" rx="58" ry="20" transform="rotate(-11 204 76)"/>' +
        '<ellipse class="iso-hoop" cx="204" cy="76" rx="14" ry="5.5" transform="rotate(-11 204 76)"/>' +
        '<circle class="iso-lug" cx="204" cy="74" r="3"/>' +
        '<text class="iso-label" x="204" y="46">CRASH</text>' +
      '</g>' +

      '<g class="iso-piece" data-piece="ride" style="--rgb:' + COLORS.ride + '">' +
        '<ellipse class="iso-head" cx="468" cy="72" rx="64" ry="24" transform="rotate(10 468 72)"/>' +
        '<ellipse class="iso-hoop" cx="468" cy="72" rx="16" ry="6.5" transform="rotate(10 468 72)"/>' +
        '<circle class="iso-lug" cx="468" cy="70" r="3"/>' +
        '<text class="iso-label" x="468" y="38">RIDE</text>' +
      '</g>' +

      '<g class="iso-piece" data-piece="hihat" style="--rgb:' + COLORS.hihat + '">' +
        '<ellipse class="iso-shell" cx="128" cy="160" rx="44" ry="15"/>' +
        '<ellipse class="iso-head" cx="128" cy="154" rx="44" ry="15"/>' +
        '<ellipse class="iso-hoop" cx="128" cy="154" rx="11" ry="4"/>' +
        '<line class="bp-stand-heavy" x1="128" y1="126" x2="128" y2="152"/>' +
        '<text class="iso-label" x="128" y="118">HI-HAT</text>' +
      '</g>' +

      '<g class="iso-piece" data-piece="hhpedal" style="--rgb:' + COLORS.hhpedal + '">' +
        '<polygon class="iso-head" points="122,298 138,294 166,338 148,342"/>' +
        '<line class="iso-hoop" x1="130" y1="306" x2="154" y2="334"/>' +
        '<text class="iso-label" x="156" y="356">PEDAL</text>' +
      '</g>' +
    '</svg>';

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
      toggleBtn.textContent = mode === 'closed' ? 'Visualizar na prática' : 'Ocultar kit';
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
      toggleBtn.textContent = 'Visualizar na prática';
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
          '<span class="kit-viz-title">Kit isométrico</span>' +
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
