window.addEventListener('error', function(e){
  var el=document.getElementById('syncStatus');
  if(el){
    var pos='';
    if(e.lineno) pos+=' L'+e.lineno;
    if(e.colno) pos+=' C'+e.colno;
    el.textContent='Erro JS'+pos+': '+(e.message||'falha no carregamento');
    el.classList.add('err');
  }
});
window.addEventListener('unhandledrejection', function(e){
  var el=document.getElementById('syncStatus');
  if(el){
    var msg=e && e.reason && e.reason.message ? e.reason.message : 'falha assíncrona';
    el.textContent='Erro: '+msg;
    el.classList.add('err');
  }
});

(function () {
'use strict';

var ROCK_BASE = 'https://raw.githubusercontent.com/freepats/muldjordkit/main/samples/';
var WORSHIP_BASE = 'https://raw.githubusercontent.com/sfzinstruments/WilkinsonAudio.NakedDrums/master/Wilkinson%20Audio/Naked%20Drums/Samples/';
var VIRT_BASE = 'https://raw.githubusercontent.com/sfzinstruments/virtuosity_drums/master/Samples/snaremic/snare/';
var VIRT_HH_BASE = 'https://raw.githubusercontent.com/sfzinstruments/virtuosity_drums/master/Samples/';

var KIT_PRESETS = {
  rock: {
    label: 'Rock',
    source: 'MuldjordKit / DrumGizmo — CC BY 4.0 + Virtuosity Drums (Cross-stick + Hi-Hat pedal) — CC0 1.0',
    master: 0.82,
    room: 0.008,
    lowShelf: 1.6,
    highShelf: 1.0,
    compressor: {
      threshold: -15,
      knee: 10,
      ratio: 2.4,
      attack: 0.008,
      release: 0.10
    },
    pieceGain: {
      kick:0.94,snare:0.90,tom1:0.88,tom2:0.88,
      floor1:0.92,floor2:0.92,hihat:0.62,hhpedal:0.54,
      ride:0.66,crash:0.68
    },
    rate: {
      kick:1,snare:1,tom1:1,tom2:1,
      floor1:1,floor2:1,hihat:1,hhpedal:1,ride:1,crash:1
    },
    samples: {
      kick: [
        ROCK_BASE+'KdrumL/20-KdrumL.flac',
        ROCK_BASE+'KdrumL/21-KdrumL.flac'
      ],
      snare: [
        ROCK_BASE+'Snare1/48-Snare.flac',
        ROCK_BASE+'Snare1/49-Snare.flac'
      ],
      snareGhost: [
        ROCK_BASE+'Snare1/5-Snare.flac',
        ROCK_BASE+'Snare1/6-Snare.flac'
      ],
      snareRim: [
        VIRT_BASE+'snaremic_snare_crossstick_vl10.flac',
        VIRT_BASE+'snaremic_snare_crossstick_vl11.flac'
      ],
      snareFlam: [
        ROCK_BASE+'Snare1/48-Snare.flac',
        ROCK_BASE+'Snare1/49-Snare.flac'
      ],
      tom1: [
        ROCK_BASE+'Tom1/10-Tom1.flac',
        ROCK_BASE+'Tom1/11-Tom1.flac'
      ],
      tom2: [
        ROCK_BASE+'Tom2/10-Tom2.flac',
        ROCK_BASE+'Tom2/11-Tom2.flac'
      ],
      floor1: [
        ROCK_BASE+'Tom3/13-Tom3.flac',
        ROCK_BASE+'Tom3/14-Tom3.flac'
      ],
      floor2: [
        ROCK_BASE+'Tom4/18-Tom4.flac',
        ROCK_BASE+'Tom4/19-Tom4.flac'
      ],
      hihat: [
        ROCK_BASE+'HihatClosed/20-HihatClosed.flac',
        ROCK_BASE+'HihatClosed/21-HihatClosed.flac'
      ],
      hhpedal: [
        ROCK_BASE+'HihatOpen/20-HihatOpen.flac',
        ROCK_BASE+'HihatOpen/21-HihatOpen.flac'
      ],
      hhpedalChickMid: [
        VIRT_HH_BASE+'mid/hh/mid_hh_pedal_vl2_rr1.flac',
        VIRT_HH_BASE+'mid/hh/mid_hh_pedal_vl2_rr2.flac',
        VIRT_HH_BASE+'mid/hh/mid_hh_pedal_vl2_rr3.flac',
        VIRT_HH_BASE+'mid/hh/mid_hh_pedal_vl2_rr4.flac'
      ],
      hhpedalChickOH: [
        VIRT_HH_BASE+'oh/hh/oh_hh_pedal_vl2_rr1.flac',
        VIRT_HH_BASE+'oh/hh/oh_hh_pedal_vl2_rr2.flac',
        VIRT_HH_BASE+'oh/hh/oh_hh_pedal_vl2_rr3.flac',
        VIRT_HH_BASE+'oh/hh/oh_hh_pedal_vl2_rr4.flac'
      ],
      hhpedalChickRoom: [
        VIRT_HH_BASE+'room/hh/room_hh_pedal_vl2_rr1.flac',
        VIRT_HH_BASE+'room/hh/room_hh_pedal_vl2_rr2.flac',
        VIRT_HH_BASE+'room/hh/room_hh_pedal_vl2_rr3.flac',
        VIRT_HH_BASE+'room/hh/room_hh_pedal_vl2_rr4.flac'
      ],
      ride: [
        ROCK_BASE+'RideL/8-RideL.flac',
        ROCK_BASE+'RideL/9-RideL.flac'
      ],
      rideBell: [
        ROCK_BASE+'RideLBell/2-RideLBell.flac',
        ROCK_BASE+'RideLBell/3-RideLBell.flac'
      ],
      crash: [
        ROCK_BASE+'CrashL/8-CrashL.flac',
        ROCK_BASE+'CrashL/9-CrashL.flac'
      ]
    }
  },

  worship: {
    label: 'Worship',
    source: 'Wilkinson Audio Naked Drums — CC BY 4.0 + Virtuosity Drums (Hi-Hat pedal) — CC0 1.0',
    master: 0.82,
    room: 0.27,
    lowShelf: 1.2,
    highShelf: -1.3,
    compressor: {
      threshold: -19,
      knee: 12,
      ratio: 3.6,
      attack: 0.006,
      release: 0.12
    },
    pieceGain: {
      kick:0.96,snare:0.92,tom1:0.90,tom2:0.90,
      floor1:0.94,floor2:0.94,hihat:0.58,hhpedal:0.50,
      ride:0.66,crash:0.68
    },
    rate: {
      kick:1,snare:1,tom1:1.00,tom2:0.92,
      floor1:0.82,floor2:0.74,hihat:1,hhpedal:1,ride:1,crash:1
    },
    samples: {
      kick: [
        WORSHIP_BASE+'-Bottom_Black_D2_50_one-V4WI.flac',
        WORSHIP_BASE+'-Bottom_Black_D2_50_two-LN2C.flac'
      ],
      snare: [
        WORSHIP_BASE+'-TopOne_Black_D2_50_one-TPAQ.flac',
        WORSHIP_BASE+'-TopOne_Black_D2_50_two-JA3U.flac'
      ],
      snareBottom: [
        WORSHIP_BASE+'-Bottom_Black_D2_50_one-S0K8.flac',
        WORSHIP_BASE+'-Bottom_Black_D2_50_two-KPMM.flac'
      ],
      snareOH: [
        WORSHIP_BASE+'-OH_Black_D2_50_one-QGEQ.flac',
        WORSHIP_BASE+'-OH_Black_D2_50_two-J3TL.flac'
      ],
      snareCloseRoom: [
        WORSHIP_BASE+'-CloseRoom_Black_D2_50_one-8FHS.flac',
        WORSHIP_BASE+'-CloseRoom_Black_D2_50_two-DLMC.flac'
      ],
      snareGhost: [
        WORSHIP_BASE+'-TopOne_Black_D2_10_one-NDOX.flac',
        WORSHIP_BASE+'-TopOne_Black_D2_10_two-QJ6N.flac'
      ],
      snareGhostBottom: [
        WORSHIP_BASE+'-Bottom_Black_D2_10_one-1J07.flac',
        WORSHIP_BASE+'-Bottom_Black_D2_10_two-TD31.flac'
      ],
      snareGhostOH: [
        WORSHIP_BASE+'-OH_Black_D2_10_one-UD4F.flac',
        WORSHIP_BASE+'-OH_Black_D2_10_two-D1EG.flac'
      ],
      snareRim: [
        WORSHIP_BASE+'TopOne_Black_D2_50_one-94P3.flac',
        WORSHIP_BASE+'TopOne_Black_D2_50_two-UWYS.flac'
      ],
      snareFlam: [
        WORSHIP_BASE+'-TopOne_Black_D2_50_one-TPAQ.flac',
        WORSHIP_BASE+'-TopOne_Black_D2_50_two-JA3U.flac'
      ],
      tom1: [
        WORSHIP_BASE+'-TopOne_D3_30_one-XPRP.flac',
        WORSHIP_BASE+'-TopOne_D3_30_two-NJUD.flac'
      ],
      tom2: [
        WORSHIP_BASE+'-TopOne_D3_30_one-XPRP.flac',
        WORSHIP_BASE+'-TopOne_D3_30_two-NJUD.flac'
      ],
      floor1: [
        WORSHIP_BASE+'-TopOne_D3_30_one-XPRP.flac',
        WORSHIP_BASE+'-TopOne_D3_30_two-NJUD.flac'
      ],
      floor2: [
        WORSHIP_BASE+'-TopOne_D3_30_one-XPRP.flac',
        WORSHIP_BASE+'-TopOne_D3_30_two-NJUD.flac'
      ],
      hihatClosedSoft: [
        WORSHIP_BASE+'HatMic_A2_20_one-GU63.flac',
        WORSHIP_BASE+'HatMic_A2_20_two-VJNC.flac'
      ],
      hihatTightSoft: [
        WORSHIP_BASE+'HatMic_D2_10_one-2LZ3.flac',
        WORSHIP_BASE+'HatMic_D2_10_two-UTVY.flac'
      ],
      hhpedalHatMic: [
        WORSHIP_BASE+'HatMic_F2_20_one-35LR.flac',
        WORSHIP_BASE+'HatMic_F2_20_two-DSEK.flac'
      ],
      hhpedalOH: [
        WORSHIP_BASE+'OH_F2_20_one-GZYD.flac',
        WORSHIP_BASE+'OH_F2_20_two-J722.flac'
      ],
      hhpedalChickMid: [
        VIRT_HH_BASE+'mid/hh/mid_hh_pedal_vl2_rr1.flac',
        VIRT_HH_BASE+'mid/hh/mid_hh_pedal_vl2_rr2.flac',
        VIRT_HH_BASE+'mid/hh/mid_hh_pedal_vl2_rr3.flac',
        VIRT_HH_BASE+'mid/hh/mid_hh_pedal_vl2_rr4.flac'
      ],
      hhpedalChickOH: [
        VIRT_HH_BASE+'oh/hh/oh_hh_pedal_vl2_rr1.flac',
        VIRT_HH_BASE+'oh/hh/oh_hh_pedal_vl2_rr2.flac',
        VIRT_HH_BASE+'oh/hh/oh_hh_pedal_vl2_rr3.flac',
        VIRT_HH_BASE+'oh/hh/oh_hh_pedal_vl2_rr4.flac'
      ],
      hhpedalChickRoom: [
        VIRT_HH_BASE+'room/hh/room_hh_pedal_vl2_rr1.flac',
        VIRT_HH_BASE+'room/hh/room_hh_pedal_vl2_rr2.flac',
        VIRT_HH_BASE+'room/hh/room_hh_pedal_vl2_rr3.flac',
        VIRT_HH_BASE+'room/hh/room_hh_pedal_vl2_rr4.flac'
      ],
      ride: [
        WORSHIP_BASE+'RideMic_D3_30_one-KDE4.flac',
        WORSHIP_BASE+'RideMic_D3_30_two-JK2D.flac'
      ],
      rideBell: [
        WORSHIP_BASE+'RideMic_E3_10_one-A5YV.flac',
        WORSHIP_BASE+'RideMic_E3_10_two-K673.flac'
      ],
      crashOH: [
        WORSHIP_BASE+'OH_D3_30_one-2TAZ.flac',
        WORSHIP_BASE+'OH_D3_30_two-VL4B.flac'
      ],
      crashCloseRoom: [
        WORSHIP_BASE+'CloseRoom_D3_30_one-XG4E.flac',
        WORSHIP_BASE+'CloseRoom_D3_30_two-F0XY.flac'
      ],
      crashFarRooms: [
        WORSHIP_BASE+'FarRooms_D3_30_one-Z5F8.flac',
        WORSHIP_BASE+'FarRooms_D3_30_two-LYEE.flac'
      ],
      crashMidSide: [
        WORSHIP_BASE+'MidSide_D3_30_one-4CA9.flac',
        WORSHIP_BASE+'MidSide_D3_30_two-6PJE.flac'
      ]
    }
  }
};

var instruments = [
  {id:'crash',name:'Crash',type:'cym',noteY:44,sample:'crash',rate:1,cycle:['normal','accent','swell']},
  {id:'hihat',name:'Hi-Hat',type:'cym',noteY:58,sample:'hihat',rate:1,cycle:['normal','ghost']},
  {id:'ride',name:'Ride',type:'cym',noteY:52,sample:'ride',rate:1,cycle:['normal','ghost','bell']},
  {id:'tom1',name:'Tom 10"',type:'drum',noteY:72,sample:'htom',rate:1.08,cycle:['normal','ghost','flam']},
  {id:'tom2',name:'Tom 12"',type:'drum',noteY:79,sample:'htom',rate:0.94,cycle:['normal','ghost','flam']},
  {id:'floor1',name:'Surdo 14"',type:'drum',noteY:93,sample:'ltom',rate:1.03,cycle:['normal','ghost','flam']},
  {id:'floor2',name:'Surdo 16"',type:'drum',noteY:107,sample:'ltom',rate:0.86,cycle:['normal','ghost','flam']},
  {id:'snare',name:'Caixa',type:'drum',noteY:86,sample:'snare',rate:1,cycle:['normal','ghost','accent','flam']},
  {id:'kick',name:'Bumbo',type:'drum',noteY:114,sample:'kick',rate:1,cycle:['normal','ghost']},
  {id:'hhpedal',name:'Hi-Hat pedal',type:'cym',noteY:121,sample:'hhpedal',rate:1,cycle:['normal','ghost','chick']}
];

var ART_LABELS = {
  normal:'Normal',
  ghost:'Ghost',
  accent:'Acento',
  flam:'Flam',
  bell:'C\u00fapula',
  swell:'Crescente',
  chick:'Chick'
};

function articulationLabel(instId,a) {
  if (instId === 'snare' && a === 'accent') return 'Aro';
  if (instId === 'crash' && a === 'accent') return 'Choke';
  return ART_LABELS[a] || a;
}

function articulationSymbol(instId,a) {
  if (!a) return '';
  if (a === 'normal') return '\u00b7';
  if (a === 'ghost') return '\u25cb';
  if (instId === 'snare' && a === 'accent') return 'R';
  if (instId === 'crash' && a === 'accent') return 'x';
  if (instId === 'crash' && a === 'swell') return '\u21e1';
  if (a === 'flam') return '\u224b';
  if (a === 'bell') return '\u25c6';
  if (a === 'chick') return 'C';
  if (a === 'accent') return '^';
  return '\u00b7';
}

var ESSENTIAL = ['hihat','snare','kick'];

function $(selector) {
  return document.querySelector(selector);
}

function all(selector) {
  return document.querySelectorAll(selector);
}

function uid() {
  return 'id_' + Math.random().toString(36).slice(2,9) + Date.now().toString(36);
}

function deepCopy(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function escapeHtml(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, function (m) {
    var map = {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'};
    return map[m];
  });
}

function patternIcon(type) {
  var map = {
    'Groove':'\ud83e\udd41',
    'Virada':'\u21aa',
    'Varia\u00e7\u00e3o':'\u224b',
    'Entrada':'\u25b6',
    'Transi\u00e7\u00e3o':'\u2192',
    'Final':'\u25a0'
  };
  return map[type] || '\u2022';
}

var db = {version:13,settings:{kitPreset:'rock'},songs:[]};
var mode = 'student';
var currentSongId = null;
var currentSectionId = null;
var currentPatternId = null;
var editingSongId = null;
var newPatternSectionId = null;

var adminToken = '';
try {
  adminToken = window.sessionStorage.getItem('DRUMSCORE_ADMIN_TOKEN') || '';
} catch (e) {
  adminToken = '';
}

var editorReadOnly = false;
var editorReturn = 'adminSongView';
var measures = 2;
var subdivision = 'sixteenth';
var data = {};
var visibleInstruments = {};

var SUBDIVISIONS = {
  eighth:{
    label:'Colcheias',
    shortLabel:'Colcheias (8)',
    perBeat:2,
    perMeasure:8,
    labels:['','&']
  },
  sixteenth:{
    label:'Semicolcheias',
    shortLabel:'Semicolcheias (16)',
    perBeat:4,
    perMeasure:16,
    labels:['','e','&','a']
  },
  triplet:{
    label:'Tercinas',
    shortLabel:'Tercinas (12)',
    perBeat:3,
    perMeasure:12,
    labels:['','2','3']
  },
  sextuplet:{
    label:'Sextinas',
    shortLabel:'Sextinas (24)',
    perBeat:6,
    perMeasure:24,
    labels:['','2','3','4','5','6']
  }
};

function validSubdivision(value) {
  return !!SUBDIVISIONS[value];
}

function subdivisionConfig() {
  return SUBDIVISIONS[subdivision] || SUBDIVISIONS.sixteenth;
}

function stepsPerMeasure() {
  return subdivisionConfig().perMeasure;
}

function stepsPerBeat() {
  return subdivisionConfig().perBeat;
}

var audioCtx = null;
var sampleBuffers = {};
var reversedSampleBuffers = {};
var sampleRoundRobin = {};
var impulseBuffer = null;
var editorAudioGraph = null;
var editorAudioGraphPreset = '';
var playing = false;
var playTimer = null;
var playStep = 0;

function setAllVisible() {
  var i;
  visibleInstruments = {};
  for (i=0; i<instruments.length; i++) {
    visibleInstruments[instruments[i].id] = true;
  }
}

setAllVisible();

function setSyncStatus(text, type) {
  var el = $('#syncStatus');
  if (!el) return;
  el.textContent = text;
  el.classList.remove('ok');
  el.classList.remove('err');
  if (type) el.classList.add(type);
}

function showFatal(message) {
  setSyncStatus('Erro: ' + message, 'err');
  window.alert(message);
}

function serverLoad() {
  setSyncStatus('Carregando do Drive...');
  google.script.run
    .withSuccessHandler(function (result) {
      if (!result || !result.success) {
        showFatal((result && result.error) || 'Falha ao carregar os dados.');
        db = {version:13,settings:{kitPreset:'rock'},songs:[]};
        renderStudentLibrary();
        return;
      }

      db = result.data || {version:13,settings:{kitPreset:'rock'},songs:[]};
      if (!db.songs || !Array.isArray(db.songs)) db.songs = [];
      if (!db.settings || typeof db.settings !== 'object') db.settings = {};
      if (db.settings.kitPreset !== 'rock' && db.settings.kitPreset !== 'worship') {
        db.settings.kitPreset = 'rock';
      }
      db.version = 13;

      var i, j, k, song, sec, p;
      for (i=0; i<db.songs.length; i++) {
        song = db.songs[i];
        if (song.kitPreset !== 'rock' && song.kitPreset !== 'worship') {
          song.kitPreset = db.settings.kitPreset;
        }
        if (!song.sections) song.sections = [];
        if (!song.structure) song.structure = [];
        for (j=0; j<song.sections.length; j++) {
          sec = song.sections[j];
          if (!sec.patterns) sec.patterns = [];
          for (k=0; k<sec.patterns.length; k++) {
            p = sec.patterns[k];
            if (Object.prototype.hasOwnProperty.call(p,'bpm')) delete p.bpm;
            if (p.subdivision !== 'eighth' &&
                p.subdivision !== 'sixteenth' &&
                p.subdivision !== 'triplet' &&
                p.subdivision !== 'sextuplet') {
              p.subdivision = 'sixteenth';
            }

            p.data = normalizeLegacyArticulations(p.data || {});
          }
        }
      }

      setSyncStatus('Conectado ao Drive','ok');
      updateKitSourceNote();
      renderStudentLibrary();
    })
    .withFailureHandler(function (err) {
      db = {version:13,settings:{kitPreset:'rock'},songs:[]};
      showFatal('Falha na comunica\u00e7\u00e3o com o Apps Script: ' + (err && err.message ? err.message : err));
      renderStudentLibrary();
    })
    .apiGetData();
}

function saveDB(successText) {
  db.version = 13;

  if (!adminToken) {
    showFatal('Você precisa entrar como Administrador para salvar alterações.');
    return;
  }

  setSyncStatus('Salvando no Drive...');

  google.script.run
    .withSuccessHandler(function (result) {
      if (!result || !result.success) {
        if (result && result.authRequired) {
          clearAdminSession();
          setSyncStatus('Sessão expirada','err');
          window.alert('Sua sessão de Administrador expirou. Entre novamente.');
          renderStudentLibrary();
          return;
        }

        showFatal((result && result.error) || 'Falha ao salvar os dados.');
        return;
      }

      setSyncStatus(successText || 'Salvo no Drive','ok');
    })
    .withFailureHandler(function (err) {
      showFatal('Falha ao salvar no Google Drive: ' + (err && err.message ? err.message : err));
    })
    .apiSaveDataAdmin(deepCopy(db),adminToken);
}

function currentSong() {
  var i;
  for (i=0; i<db.songs.length; i++) {
    if (db.songs[i].id === currentSongId) return db.songs[i];
  }
  return null;
}

function currentSection() {
  var song = currentSong();
  var i;
  if (!song) return null;
  for (i=0; i<song.sections.length; i++) {
    if (song.sections[i].id === currentSectionId) return song.sections[i];
  }
  return null;
}

function currentPattern() {
  var sec = currentSection();
  var i;
  if (!sec) return null;
  for (i=0; i<sec.patterns.length; i++) {
    if (sec.patterns[i].id === currentPatternId) return sec.patterns[i];
  }
  return null;
}

function findSection(song, id) {
  var i;
  for (i=0; i<song.sections.length; i++) if (song.sections[i].id === id) return song.sections[i];
  return null;
}

function findPattern(sec, id) {
  var i;
  if (!sec) return null;
  for (i=0; i<sec.patterns.length; i++) if (sec.patterns[i].id === id) return sec.patterns[i];
  return null;
}

function makeButton(text, cls, handler) {
  var b = document.createElement('button');
  b.type = 'button';
  b.textContent = text;
  b.className = cls || '';
  b.onclick = handler;
  return b;
}

function hideAllViews() {
  var ids = ['adminLibraryView','adminSongView','studentLibraryView','studentSongView','editorView'];
  var i;
  for (i=0; i<ids.length; i++) $('#'+ids[i]).classList.add('hidden');
}

function showView(id) {
  hideAllViews();
  $('#'+id).classList.remove('hidden');
  window.scrollTo(0,0);
}

function openModal(id) {
  $('#'+id).classList.add('show');
}

function closeModal(id) {
  $('#'+id).classList.remove('show');
}

(function bindModalClose() {
  var buttons = all('[data-close]');
  var modals = all('.modal');
  var i;
  for (i=0; i<buttons.length; i++) {
    buttons[i].onclick = function () {
      closeModal(this.getAttribute('data-close'));
    };
  }
  for (i=0; i<modals.length; i++) {
    modals[i].onclick = function (e) {
      if (e.target === this) closeModal(this.id);
    };
  }
})();

function clearAdminSession() {
  adminToken = '';
  try {
    window.sessionStorage.removeItem('DRUMSCORE_ADMIN_TOKEN');
  } catch (e) {}
}

function storeAdminSession(token) {
  adminToken = token || '';
  try {
    if (adminToken) window.sessionStorage.setItem('DRUMSCORE_ADMIN_TOKEN',adminToken);
  } catch (e) {}
}

function openAdminLogin() {
  $('#adminPasswordInput').value = '';
  $('#loginError').textContent = '';
  openModal('loginModal');
  window.setTimeout(function () {
    try { $('#adminPasswordInput').focus(); } catch (e) {}
  },50);
}

function enterAdminAuthenticated() {
  stopPlayback();
  mode = 'admin';
  currentSongId = null;
  currentSectionId = null;
  currentPatternId = null;
  renderAdminLibrary();
}

function enterAdminArea() {
  if (!adminToken) {
    openAdminLogin();
    return;
  }

  setSyncStatus('Verificando administrador...');

  google.script.run
    .withSuccessHandler(function (result) {
      if (result && result.success && result.authenticated) {
        setSyncStatus('Administrador autenticado','ok');
        enterAdminAuthenticated();
      } else {
        clearAdminSession();
        setSyncStatus('Conectado ao Drive','ok');
        openAdminLogin();
      }
    })
    .withFailureHandler(function () {
      clearAdminSession();
      setSyncStatus('Erro de autenticação','err');
      $('#loginError').textContent = 'Não foi possível verificar a sessão.';
      openAdminLogin();
    })
    .apiCheckAdminSession(adminToken);
}

function exitAdminArea() {
  stopPlayback();
  var token = adminToken;
  clearAdminSession();
  mode = 'student';
  currentSongId = null;
  currentSectionId = null;
  currentPatternId = null;
  renderStudentLibrary();
  setSyncStatus('Conectado ao Drive','ok');

  if (token) {
    google.script.run
      .withSuccessHandler(function () {})
      .withFailureHandler(function () {})
      .apiAdminLogout(token);
  }
}

(function bindAreaButtons() {
  var a = all('.adminAccessBtn');
  var e = all('.exitAdminBtn');
  var i;
  for (i=0; i<a.length; i++) a[i].onclick = enterAdminArea;
  for (i=0; i<e.length; i++) e[i].onclick = exitAdminArea;
})();

$('#loginForm').onsubmit = function (e) {
  e.preventDefault();

  var password = $('#adminPasswordInput').value;
  var submit = $('#loginSubmitBtn');

  if (!password) return;

  submit.disabled = true;
  $('#loginError').textContent = '';
  setSyncStatus('Autenticando...');

  google.script.run
    .withSuccessHandler(function (result) {
      submit.disabled = false;

      if (!result || !result.success || !result.token) {
        $('#loginError').textContent = (result && result.error) ? result.error : 'Não foi possível entrar.';
        setSyncStatus('Conectado ao Drive','ok');
        return;
      }

      storeAdminSession(result.token);
      $('#adminPasswordInput').value = '';
      closeModal('loginModal');
      setSyncStatus('Administrador autenticado','ok');
      enterAdminAuthenticated();
    })
    .withFailureHandler(function () {
      submit.disabled = false;
      $('#loginError').textContent = 'Falha na comunicação com o servidor.';
      setSyncStatus('Erro de autenticação','err');
    })
    .apiAdminLogin(password);
};


function legacyKitPreset() {
  if (!db.settings || typeof db.settings !== 'object') {
    db.settings = {kitPreset:'rock'};
  }

  if (db.settings.kitPreset !== 'rock' && db.settings.kitPreset !== 'worship') {
    db.settings.kitPreset = 'rock';
  }

  return db.settings.kitPreset;
}

function activeKitPreset() {
  var song = currentSong();

  if (song) {
    if (song.kitPreset !== 'rock' && song.kitPreset !== 'worship') {
      song.kitPreset = legacyKitPreset();
    }
    return song.kitPreset;
  }

  return legacyKitPreset();
}

function kitLabel(preset) {
  return KIT_PRESETS[preset] ? KIT_PRESETS[preset].label : 'Rock';
}

function updateKitSourceNote() {
  var el = $('#kitSourceNote');
  var preset = activeKitPreset();
  var kit = KIT_PRESETS[preset];

  if (el && kit) {
    el.textContent = 'Preset de som desta música: ' + kit.label + ' — ' + kit.source + '.';
  }
}

function resetEditorAudioGraph() {
  editorAudioGraph = null;
  editorAudioGraphPreset = '';
}

function renderAdminLibrary() {
  showView('adminLibraryView');
  var box = $('#adminSongs');
  var i, song, patterns, j, card;
  box.innerHTML = '';

  if (!db.songs.length) {
    box.innerHTML = '<div class="empty">Nenhuma m\u00fasica criada. Clique em &quot;+ Nova m\u00fasica&quot; para come\u00e7ar.</div>';
    return;
  }

  for (i=0; i<db.songs.length; i++) {
    song = db.songs[i];
    patterns = 0;
    for (j=0; j<song.sections.length; j++) patterns += song.sections[j].patterns.length;

    card = document.createElement('div');
    card.className = 'songCard';
    card.setAttribute('data-song', song.id);
    card.innerHTML =
      '<div class="songTitle">' + escapeHtml(song.title) + '</div>' +
      '<div class="meta">' + escapeHtml(song.artist || 'Artista n\u00e3o informado') + ' \u00b7 ' + (song.bpm || 100) + ' BPM</div>' +
      '<div class="badges">' +
      '<span class="badge">' + song.sections.length + ' partes</span>' +
      '<span class="badge">' + patterns + ' padr\u00f5es</span>' +
      '<span class="badge">' + song.structure.length + ' etapas</span>' +
      '</div>';

    card.onclick = function () {
      currentSongId = this.getAttribute('data-song');
      renderAdminSong();
    };
    box.appendChild(card);
  }
}

$('#newSongBtn').onclick = function () {
  editingSongId = null;
  $('#songModalTitle').textContent = 'Nova m\u00fasica';
  $('#songNameInput').value = '';
  $('#songArtistInput').value = '';
  $('#songBpmInput').value = 100;
  openModal('songModal');
};

$('#songForm').onsubmit = function (e) {
  e.preventDefault();

  var title = $('#songNameInput').value.trim();
  var artist = $('#songArtistInput').value.trim();
  var bpmValue = parseInt($('#songBpmInput').value,10);
  var i, song;

  if (!title) return;
  if (!bpmValue || bpmValue < 30) bpmValue = 100;
  if (bpmValue > 300) bpmValue = 300;

  if (editingSongId) {
    for (i=0; i<db.songs.length; i++) {
      if (db.songs[i].id === editingSongId) {
        db.songs[i].title = title;
        db.songs[i].artist = artist;
        db.songs[i].bpm = bpmValue;
        currentSongId = db.songs[i].id;
        break;
      }
    }
  } else {
    song = {id:uid(),title:title,artist:artist,bpm:bpmValue,kitPreset:legacyKitPreset(),sections:[],structure:[]};
    db.songs.push(song);
    currentSongId = song.id;
  }

  closeModal('songModal');
  saveDB();
  renderAdminSong();
};

function renderAdminSong() {
  var song = currentSong();
  if (!song) {
    renderAdminLibrary();
    return;
  }

  showView('adminSongView');
  $('#adminSongTitle').textContent = song.title;
  $('#adminSongMeta').textContent = (song.artist || 'Artista n\u00e3o informado') + ' \u00b7 ' + song.bpm + ' BPM \u00b7';
  $('#adminSongKitPreset').value = activeKitPreset();
  updateKitSourceNote();
  renderAdminSections();
  renderAdminTimeline();
}

$('#adminSongKitPreset').onchange = function () {
  var song = currentSong();
  var preset = this.value;

  if (!song) return;
  if (preset !== 'rock' && preset !== 'worship') return;

  song.kitPreset = preset;
  resetEditorAudioGraph();
  updateKitSourceNote();
  saveDB('Preset da música salvo no Drive');
};

$('#adminBackLibrary').onclick = function () {
  currentSongId = null;
  renderAdminLibrary();
};

$('#editSongBtn').onclick = function () {
  var song = currentSong();
  if (!song) return;
  editingSongId = song.id;
  $('#songModalTitle').textContent = 'Editar m\u00fasica';
  $('#songNameInput').value = song.title;
  $('#songArtistInput').value = song.artist || '';
  $('#songBpmInput').value = song.bpm || 100;
  openModal('songModal');
};

$('#deleteSongBtn').onclick = function () {
  var song = currentSong();
  var i;
  if (!song) return;
  if (!window.confirm('Excluir a m\u00fasica "' + song.title + '" e todos os padr\u00f5es dela?')) return;

  for (i=db.songs.length-1; i>=0; i--) {
    if (db.songs[i].id === song.id) db.songs.splice(i,1);
  }

  currentSongId = null;
  saveDB();
  renderAdminLibrary();
};

(function bindAdminTabs() {
  var tabs = all('[data-admin-tab]');
  var i;
  for (i=0; i<tabs.length; i++) {
    tabs[i].onclick = function () {
      var j;
      for (j=0; j<tabs.length; j++) tabs[j].classList.remove('active');
      this.classList.add('active');

      if (this.getAttribute('data-admin-tab') === 'parts') {
        $('#adminPartsTab').classList.remove('hidden');
        $('#adminStructureTab').classList.add('hidden');
      } else {
        $('#adminPartsTab').classList.add('hidden');
        $('#adminStructureTab').classList.remove('hidden');
      }
    };
  }
})();

var SECTION_TYPES = ['Intro','Verso','Pré-Refrão','Refrão','Ponte','Solo','Final','Outro'];
var openAdminSectionId = null;
var openStudentSectionId = null;
var sectionNameTouched = false;

function suggestSectionName(song, type) {
  var count = 0;
  var i, s;
  if (song && song.sections) {
    for (i=0; i<song.sections.length; i++) {
      s = song.sections[i];
      if (s.type === type) count++;
    }
  }
  if (type === 'Intro' || type === 'Final' || type === 'Solo' || type === 'Outro') {
    return count === 0 ? type : type + ' ' + (count + 1);
  }
  return type + ' ' + (count + 1);
}

function renderSectionTypeChips(selectedType) {
  var box = $('#sectionTypeChips');
  var hidden = $('#sectionTypeInput');
  var i, btn, t;
  if (!box) return;
  if (hidden) hidden.value = selectedType;
  box.innerHTML = '';
  for (i=0; i<SECTION_TYPES.length; i++) {
    t = SECTION_TYPES[i];
    btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'typeChip' + (t === selectedType ? ' active' : '');
    btn.textContent = t;
    (function (typeVal) {
      btn.onclick = function () {
        renderSectionTypeChips(typeVal);
        if (!sectionNameTouched) {
          $('#sectionNameInput').value = suggestSectionName(currentSong(), typeVal);
        }
      };
    })(t);
    box.appendChild(btn);
  }
}

$('#sectionNameInput').oninput = function () {
  sectionNameTouched = $('#sectionNameInput').value.trim().length > 0;
};

$('#newSectionBtn').onclick = function () {
  var song = currentSong();
  var defaultType = (song && song.sections && song.sections.length) ? 'Verso' : 'Intro';
  sectionNameTouched = false;
  renderSectionTypeChips(defaultType);
  $('#sectionNameInput').value = suggestSectionName(song, defaultType);
  if ($('#sectionNoteInput')) $('#sectionNoteInput').value = '';
  openModal('sectionModal');
};

$('#sectionForm').onsubmit = function (e) {
  e.preventDefault();
  var song = currentSong();
  var name = $('#sectionNameInput').value.trim();
  var note = $('#sectionNoteInput') ? $('#sectionNoteInput').value.trim() : '';
  var newId = uid();
  var secObj;
  if (!song || !name) return;

  secObj = {
    id:newId,
    name:name,
    type:$('#sectionTypeInput').value,
    patterns:[]
  };
  if (note) secObj.note = note;

  song.sections.push(secObj);
  openAdminSectionId = newId;

  closeModal('sectionModal');
  saveDB();
  renderAdminSections();
};

function renderAdminSections() {
  var song = currentSong();
  var box = $('#adminSections');
  var i, sec, wrap, head, acts, list, j, p, row, pa;
  if (!song) return;

  box.innerHTML = '';

  if (!song.sections.length) {
    box.innerHTML = '<div class="empty">Crie a primeira parte da m\u00fasica: Intro, Verso, Refr\u00e3o, Ponte...</div>';
    return;
  }

  if (openAdminSectionId) {
    var foundOpen = false;
    for (i=0; i<song.sections.length; i++) {
      if (song.sections[i].id === openAdminSectionId) { foundOpen = true; break; }
    }
    if (!foundOpen) openAdminSectionId = null;
  }

  for (i=0; i<song.sections.length; i++) {
    sec = song.sections[i];
    var isOpen = openAdminSectionId === sec.id;
    var countTxt = sec.patterns.length === 1 ? '1 padrão' : (sec.patterns.length + ' padrões');

    wrap = document.createElement('div');
    wrap.className = 'section accItem' + (isOpen ? ' open' : '');

    head = document.createElement('div');
    head.className = 'sectionHead accHeader';
    head.setAttribute('role', 'button');
    head.setAttribute('tabindex', '0');
    head.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    head.innerHTML =
      '<div class="accLeft">' +
        '<span class="accChev">▸</span>' +
        '<strong class="accTitle">' + escapeHtml(sec.name) + '</strong>' +
        '<span class="badge">' + escapeHtml(sec.type) + '</span>' +
        '<span class="accCount">' + countTxt + '</span>' +
      '</div>';

    (function (sid) {
      head.onclick = function (ev) {
        if (ev.target && ev.target.closest && ev.target.closest('.actions')) return;
        openAdminSectionId = (openAdminSectionId === sid) ? null : sid;
        renderAdminSections();
      };
    })(sec.id);

    acts = document.createElement('div');
    acts.className = 'actions';

    (function (sectionId, sectionName) {
      acts.appendChild(makeButton('+ Padr\u00e3o','',function () {
        newPatternSectionId = sectionId;
        $('#patternNameInput').value = '';
        $('#patternMeasuresInput').value = 2;
        openModal('patternModal');
      }));

      acts.appendChild(makeButton('Excluir parte','danger',function () {
        var s = currentSong();
        var a;
        if (!window.confirm('Excluir "' + sectionName + '"?')) return;

        for (a=s.sections.length-1; a>=0; a--) if (s.sections[a].id === sectionId) s.sections.splice(a,1);
        for (a=s.structure.length-1; a>=0; a--) if (s.structure[a].sectionId === sectionId) s.structure.splice(a,1);

        saveDB();
        renderAdminSections();
        renderAdminTimeline();
      }));
    })(sec.id,sec.name);

    head.appendChild(acts);
    wrap.appendChild(head);

    var bodyOuter = document.createElement('div');
    bodyOuter.className = 'accBody';
    var bodyInner = document.createElement('div');
    bodyInner.className = 'accBodyInner';
    if (sec.note) {
      var noteEl = document.createElement('div');
      noteEl.className = 'accNote';
      noteEl.textContent = sec.note;
      bodyInner.appendChild(noteEl);
    }

    list = document.createElement('div');
    list.className = 'patternList';

    if (!sec.patterns.length) {
      list.innerHTML = '<div class="empty">Nenhum groove ou virada nesta parte.</div>';
    } else {
      for (j=0; j<sec.patterns.length; j++) {
        p = sec.patterns[j];
        row = document.createElement('div');
        row.className = 'patternRow';
        row.innerHTML =
          '<div class="patternIcon">' + patternIcon(p.type) + '</div>' +
          '<div><div class="patternName">' + escapeHtml(p.name) + '</div>' +
          '<div class="meta">' + escapeHtml(p.type) + ' \u00b7 ' + p.measures + ' compasso(s) \u00b7 ' +
          escapeHtml((SUBDIVISIONS[p.subdivision] || SUBDIVISIONS.sixteenth).label) + ' \u00b7 ' +
          song.bpm + ' BPM</div></div>';

        pa = document.createElement('div');
        pa.className = 'actions';

        (function (sectionId2, patternId2, patternName2) {
          pa.appendChild(makeButton('Editar grade','primary',function () {
            openEditor(song.id,sectionId2,patternId2,false,'adminSongView');
          }));

          pa.appendChild(makeButton('Duplicar','',function () {
            var s2 = currentSong();
            var sec2 = findSection(s2,sectionId2);
            var p2 = findPattern(sec2,patternId2);
            var cp;
            if (!p2) return;
            cp = deepCopy(p2);
            cp.id = uid();
            cp.name = p2.name + ' (c\u00f3pia)';
            sec2.patterns.push(cp);
            saveDB();
            renderAdminSections();
          }));

          pa.appendChild(makeButton('Excluir','danger',function () {
            var s3 = currentSong();
            var sec3 = findSection(s3,sectionId2);
            var a3;
            if (!window.confirm('Excluir "' + patternName2 + '"?')) return;

            for (a3=sec3.patterns.length-1; a3>=0; a3--) {
              if (sec3.patterns[a3].id === patternId2) sec3.patterns.splice(a3,1);
            }

            for (a3=0; a3<s3.structure.length; a3++) {
              if (s3.structure[a3].patternId === patternId2) s3.structure[a3].patternId = null;
            }

            saveDB();
            renderAdminSections();
            renderAdminTimeline();
          }));
        })(sec.id,p.id,p.name);

        row.appendChild(pa);
        list.appendChild(row);
      }
    }

    bodyInner.appendChild(list);
    bodyOuter.appendChild(bodyInner);
    wrap.appendChild(bodyOuter);
    box.appendChild(wrap);
  }
}

$('#patternForm').onsubmit = function (e) {
  e.preventDefault();

  var song = currentSong();
  var sec = findSection(song,newPatternSectionId);
  var name = $('#patternNameInput').value.trim();
  var m = parseInt($('#patternMeasuresInput').value,10);
  var p;

  if (!song || !sec || !name) return;
  if (!m || m < 1) m = 2;
  if (m > 16) m = 16;

  p = {
    id:uid(),
    name:name,
    type:$('#patternTypeInput').value,
    measures:m,
    subdivision:'sixteenth',
    visibleInstruments:[],
    data:{}
  };

  var x;
  for (x=0; x<instruments.length; x++) p.visibleInstruments.push(instruments[x].id);

  sec.patterns.push(p);
  saveDB();
  closeModal('patternModal');
  openEditor(song.id,sec.id,p.id,false,'adminSongView');
};

$('#addStageBtn').onclick = function () {
  var song = currentSong();
  var sel = $('#stageSectionInput');
  var i, opt;

  if (!song || !song.sections.length) {
    window.alert('Crie pelo menos uma parte primeiro.');
    return;
  }

  sel.innerHTML = '';
  for (i=0; i<song.sections.length; i++) {
    opt = document.createElement('option');
    opt.value = song.sections[i].id;
    opt.textContent = song.sections[i].name;
    sel.appendChild(opt);
  }

  fillStagePatterns();
  $('#stageLabelInput').value = '';
  openModal('stageModal');
};

$('#stageSectionInput').onchange = fillStagePatterns;

function fillStagePatterns() {
  var song = currentSong();
  var sec = song ? findSection(song,$('#stageSectionInput').value) : null;
  var sel = $('#stagePatternInput');
  var i, opt;

  sel.innerHTML = '';
  opt = document.createElement('option');
  opt.value = '';
  opt.textContent = 'Sem padr\u00e3o associado';
  sel.appendChild(opt);

  if (!sec) return;

  for (i=0; i<sec.patterns.length; i++) {
    opt = document.createElement('option');
    opt.value = sec.patterns[i].id;
    opt.textContent = sec.patterns[i].name + ' (' + sec.patterns[i].type + ')';
    sel.appendChild(opt);
  }
}

$('#stageForm').onsubmit = function (e) {
  e.preventDefault();
  var song = currentSong();
  var sec = song ? findSection(song,$('#stageSectionInput').value) : null;
  if (!song || !sec) return;

  song.structure.push({
    id:uid(),
    sectionId:sec.id,
    patternId:$('#stagePatternInput').value || null,
    label:$('#stageLabelInput').value.trim() || sec.name
  });

  closeModal('stageModal');
  saveDB();
  renderAdminTimeline();
};

function renderAdminTimeline() {
  var song = currentSong();
  var box = $('#adminTimeline');
  var i, st, sec, p, row, acts;

  if (!song) return;
  box.innerHTML = '';

  if (!song.structure.length) {
    box.innerHTML = '<div class="empty">A estrutura ainda est\u00e1 vazia.</div>';
    return;
  }

  for (i=0; i<song.structure.length; i++) {
    st = song.structure[i];
    sec = findSection(song,st.sectionId);
    p = sec ? findPattern(sec,st.patternId) : null;

    row = document.createElement('div');
    row.className = 'timelineItem';
    row.innerHTML =
      '<div class="orderNum">' + (i+1) + '</div>' +
      '<div><strong>' + escapeHtml(st.label || (sec ? sec.name : 'Parte')) + '</strong>' +
      '<div class="meta">' + escapeHtml(sec ? sec.name : 'Parte removida') + ' \u2192 ' + escapeHtml(p ? p.name : 'Sem padr\u00e3o') + '</div></div>';

    acts = document.createElement('div');
    acts.className = 'actions';

    (function (idx) {
      acts.appendChild(makeButton('\u2191','',function () { moveStage(idx,-1); }));
      acts.appendChild(makeButton('\u2193','',function () { moveStage(idx,1); }));
      acts.appendChild(makeButton('Duplicar','',function () {
        var s = currentSong();
        var cp = deepCopy(s.structure[idx]);
        cp.id = uid();
        s.structure.splice(idx+1,0,cp);
        saveDB();
        renderAdminTimeline();
      }));
      acts.appendChild(makeButton('Excluir','danger',function () {
        var s = currentSong();
        s.structure.splice(idx,1);
        saveDB();
        renderAdminTimeline();
      }));
    })(i);

    row.appendChild(acts);
    box.appendChild(row);
  }
}

function moveStage(index, delta) {
  var song = currentSong();
  var target = index + delta;
  var temp;

  if (!song || target < 0 || target >= song.structure.length) return;

  temp = song.structure[index];
  song.structure[index] = song.structure[target];
  song.structure[target] = temp;

  saveDB();
  renderAdminTimeline();
}

function renderStudentLibrary() {
  showView('studentLibraryView');

  var box = $('#studentSongs');
  var i, song, patterns, j, card;
  box.innerHTML = '';

  if (!db.songs.length) {
    box.innerHTML = '<div class="empty">Ainda n\u00e3o h\u00e1 m\u00fasicas publicadas.</div>';
    return;
  }

  for (i=0; i<db.songs.length; i++) {
    song = db.songs[i];
    patterns = 0;
    for (j=0; j<song.sections.length; j++) patterns += song.sections[j].patterns.length;

    card = document.createElement('div');
    card.className = 'songCard';
    card.setAttribute('data-song',song.id);
    card.innerHTML =
      '<div class="songTitle">' + escapeHtml(song.title) + '</div>' +
      '<div class="meta">' + escapeHtml(song.artist || 'Artista n\u00e3o informado') + ' \u00b7 ' + song.bpm + ' BPM</div>' +
      '<div class="badges"><span class="badge">' + song.sections.length + ' partes</span>' +
      '<span class="badge">' + patterns + ' exerc\u00edcios</span></div>';

    card.onclick = function () {
      currentSongId = this.getAttribute('data-song');
      renderStudentSong();
    };
    box.appendChild(card);
  }
}

function renderStudentSong() {
  var song = currentSong();
  if (!song) {
    renderStudentLibrary();
    return;
  }

  showView('studentSongView');
  $('#studentSongTitle').textContent = song.title;
  $('#studentSongMeta').textContent = (song.artist || 'Artista n\u00e3o informado') + ' \u00b7 ' + song.bpm + ' BPM';

  renderStudentTimeline();
  renderStudentSections();
}

$('#studentBackLibrary').onclick = function () {
  currentSongId = null;
  renderStudentLibrary();
};

function renderStudentTimeline() {
  var song = currentSong();
  var box = $('#studentTimeline');
  var card = $('#studentStructureCard');
  var i, st, sec, p, row;

  box.innerHTML = '';

  if (!song.structure.length) {
    card.classList.add('hidden');
    return;
  }

  card.classList.remove('hidden');

  for (i=0; i<song.structure.length; i++) {
    st = song.structure[i];
    sec = findSection(song,st.sectionId);
    p = sec ? findPattern(sec,st.patternId) : null;

    row = document.createElement('div');
    row.className = 'timelineItem' + (p ? ' studentPattern' : '');
    row.innerHTML =
      '<div class="orderNum">' + (i+1) + '</div>' +
      '<div><strong>' + escapeHtml(st.label || (sec ? sec.name : 'Parte')) + '</strong>' +
      '<div class="meta">' + escapeHtml(p ? p.name : 'Sem padr\u00e3o associado') + '</div></div>';

    if (p) {
      (function (sectionId, patternId) {
        row.onclick = function () {
          openEditor(song.id,sectionId,patternId,true,'studentSongView');
        };
      })(sec.id,p.id);
    }

    box.appendChild(row);
  }
}

function renderStudentSections() {
  var song = currentSong();
  var box = $('#studentSections');
  var i, sec, wrap, head, bodyOuter, bodyInner, list, j, p, row, isOpen, countTxt;
  var hasAny = false;

  box.innerHTML = '';

  if (openStudentSectionId) {
    var stFound = false;
    for (i=0; i<song.sections.length; i++) {
      if (song.sections[i].id === openStudentSectionId && song.sections[i].patterns.length) { stFound = true; break; }
    }
    if (!stFound) openStudentSectionId = null;
  }

  for (i=0; i<song.sections.length; i++) {
    sec = song.sections[i];
    if (!sec.patterns.length) continue;
    hasAny = true;

    isOpen = openStudentSectionId === sec.id;
    countTxt = sec.patterns.length === 1 ? '1 padrão' : (sec.patterns.length + ' padrões');

    wrap = document.createElement('div');
    wrap.className = 'section accItem' + (isOpen ? ' open' : '');

    head = document.createElement('div');
    head.className = 'sectionHead accHeader';
    head.setAttribute('role', 'button');
    head.setAttribute('tabindex', '0');
    head.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    head.innerHTML =
      '<div class="accLeft">' +
        '<span class="accChev">▸</span>' +
        '<strong class="accTitle">' + escapeHtml(sec.name) + '</strong>' +
        '<span class="badge">' + escapeHtml(sec.type) + '</span>' +
        '<span class="accCount">' + countTxt + '</span>' +
      '</div>';

    (function (sid) {
      head.onclick = function () {
        openStudentSectionId = (openStudentSectionId === sid) ? null : sid;
        renderStudentSections();
      };
    })(sec.id);

    wrap.appendChild(head);

    bodyOuter = document.createElement('div');
    bodyOuter.className = 'accBody';
    bodyInner = document.createElement('div');
    bodyInner.className = 'accBodyInner';

    if (sec.note) {
      var stNote = document.createElement('div');
      stNote.className = 'accNote';
      stNote.textContent = sec.note;
      bodyInner.appendChild(stNote);
    }

    list = document.createElement('div');
    list.className = 'patternList';

    for (j=0; j<sec.patterns.length; j++) {
      p = sec.patterns[j];
      row = document.createElement('div');
      row.className = 'patternRow studentPattern';
      row.innerHTML =
        '<div class="patternIcon">' + patternIcon(p.type) + '</div>' +
        '<div><div class="patternName">' + escapeHtml(p.name) + '</div>' +
        '<div class="meta">' + escapeHtml(p.type) + ' \u00b7 ' + p.measures + ' compasso(s) \u00b7 ' +
        escapeHtml((SUBDIVISIONS[p.subdivision] || SUBDIVISIONS.sixteenth).label) + ' \u00b7 ' +
        song.bpm + ' BPM</div></div>' +
        '<div class="actions"><button class="primary">Abrir</button></div>';

      (function (sectionId, patternId) {
        row.onclick = function () {
          openEditor(song.id,sectionId,patternId,true,'studentSongView');
        };
      })(sec.id,p.id);

      list.appendChild(row);
    }

    bodyInner.appendChild(list);
    bodyOuter.appendChild(bodyInner);
    wrap.appendChild(bodyOuter);
    box.appendChild(wrap);
  }

  if (!hasAny) {
    box.innerHTML = '<div class="empty">Nenhuma parte dispon\u00edvel para estudo.</div>';
  }
}

var grid = $('#grid');
var bpmInput = $('#bpm');
var playBtn = $('#play');

function instrumentById(id) {
  var i;
  for (i=0; i<instruments.length; i++) if (instruments[i].id === id) return instruments[i];
  return null;
}

function openEditor(songId, sectionId, patternId, readOnly, returnView) {
  currentSongId = songId;
  currentSectionId = sectionId;
  currentPatternId = patternId;
  editorReadOnly = readOnly;
  editorReturn = returnView;

  var song = currentSong();
  var sec = currentSection();
  var p = currentPattern();
  var i;

  if (!song || !sec || !p) return;

  measures = p.measures || 2;
  subdivision = validSubdivision(p.subdivision) ? p.subdivision : 'sixteenth';
  data = normalizeLegacyArticulations(deepCopy(p.data || {}));
  visibleInstruments = {};

  if (p.visibleInstruments && p.visibleInstruments.length) {
    for (i=0; i<p.visibleInstruments.length; i++) visibleInstruments[p.visibleInstruments[i]] = true;
  } else {
    setAllVisible();
  }

  bpmInput.value = song.bpm || 100;
  bpmInput.readOnly = !readOnly;
  bpmInput.title = readOnly ? 'BPM tempor\u00e1rio para estudo.' : 'BPM definido na m\u00fasica.';

  var bpmLabel = $('#bpmControl');
  if (bpmLabel && bpmLabel.firstChild) {
    bpmLabel.firstChild.nodeValue = readOnly ? 'BPM de estudo ' : 'BPM da m\u00fasica ';
  }

  $('#editorTitle').textContent =
    song.title + ' \u203a ' + sec.name + ' \u203a ' + p.name + (readOnly ? ' \u2014 Aluno' : '');

  $('#piecesBtn').classList.toggle('hidden',readOnly);
  $('#clear').classList.toggle('hidden',readOnly);
  $('#savePattern').classList.toggle('hidden',readOnly);
  $('#editorStructureBar').classList.toggle('hidden',readOnly);
  $('#studentSubdivision').classList.toggle('hidden',!readOnly);
  $('#readOnlyBadge').classList.toggle('hidden',!readOnly);
  $('#gridCard').classList.toggle('readonly',readOnly);
  $('#gridCard').classList.toggle('editable',!readOnly);

  updateStructureUI();
  updateKitSourceNote();

  $('#status').textContent = readOnly
    ? 'Material preparado pelo professor. Voc\u00ea pode ouvir e alterar apenas o BPM de estudo.'
    : '';

  showView('editorView');
  updatePiecesUI();
  buildGrid();
}

$('#editorBack').onclick = function () {
  stopPlayback();
  if (editorReturn === 'studentSongView') renderStudentSong();
  else renderAdminSong();
};

$('#savePattern').onclick = function () {
  var p = currentPattern();
  var ids = [];
  var i;

  if (!p || editorReadOnly) return;

  p.measures = measures;
  p.subdivision = subdivision;
  for (i=0; i<instruments.length; i++) {
    if (visibleInstruments[instruments[i].id]) ids.push(instruments[i].id);
  }
  p.visibleInstruments = ids;
  p.data = deepCopy(data);

  saveDB('Padr\u00e3o salvo no Drive');
  $('#status').textContent = 'Padr\u00e3o salvo. Sincronizando com o Google Drive...';
};

function totalSteps() {
  return measures * stepsPerMeasure();
}

function updateStructureUI() {
  var cfg = subdivisionConfig();
  var options = all('.subdivisionOption');
  var i;

  $('#subdivisionBtnText').textContent = cfg.shortLabel;
  $('#measureValue').textContent = String(measures);

  var measureLabel = $('#measureLabel');
  if (measureLabel && measureLabel.firstChild) {
    measureLabel.firstChild.nodeValue = measures === 1 ? 'Compasso ' : 'Compassos ';
  }

  $('#gridTitle').textContent = 'Grade — 4/4 · ' + cfg.label;
  $('#studentSubdivisionText').textContent =
    cfg.label + ' · ' + cfg.perMeasure + ' posições/compasso';

  for (i=0; i<options.length; i++) {
    options[i].classList.toggle(
      'active',
      options[i].getAttribute('data-subdivision') === subdivision
    );
  }
}

function normalizeLegacyArticulations(patternData) {
  var keys;
  var i;
  var key;
  var instId;

  if (!patternData || typeof patternData !== 'object') return {};

  keys = Object.keys(patternData);

  for (i=0; i<keys.length; i++) {
    key = keys[i];

    if (patternData[key] !== 'accent') continue;

    instId = key.split(':')[0];

    /* Caixa mantém Aro; Crash mantém Choke. */
    if (instId === 'snare' || instId === 'crash') continue;

    /* No pedal, o antigo Acento passa a ser Ghost. */
    if (instId === 'hhpedal') {
      patternData[key] = 'ghost';
    } else {
      /* Nas demais peças, o antigo Acento volta a Normal. */
      patternData[key] = 'normal';
    }
  }

  return patternData;
}

function noteKey(instId, step) {
  return instId + ':' + step;
}

function nextArticulation(instId, current) {
  var inst = instrumentById(instId);
  var cycle = inst ? inst.cycle : ['normal'];
  var i;

  if (!current) return cycle[0];

  for (i=0; i<cycle.length; i++) {
    if (cycle[i] === current) {
      if (i === cycle.length-1) return null;
      return cycle[i+1];
    }
  }

  return cycle[0];
}

function instrumentRgb(instId) {
  var colors = {
    crash:'251,191,36',
    hihat:'245,158,11',
    ride:'217,119,6',
    hhpdeal:'180,104,28',
    hhpedal:'180,104,28',
    tom1:'103,232,249',
    tom2:'56,189,248',
    floor1:'59,130,246',
    floor2:'99,102,241',
    snare:'45,212,191',
    kick:'148,163,184'
  };
  return colors[instId] || '161,161,170';
}

function instrumentSizeLabel(instId) {
  if (instId === 'tom1') return '10';
  if (instId === 'tom2') return '12';
  if (instId === 'floor1') return '14';
  if (instId === 'floor2') return '16';
  return '';
}

function instrumentIconSvg(instId) {
  if (instId === 'crash' || instId === 'ride') {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16M7 12c1.5-3 8.5-3 10 0M12 12v5M9 19h6"></path></svg>';
  }
  if (instId === 'hihat' || instId === 'hhpedal') {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 8h12M7 11h10M12 11v7M9 20h6"></path></svg>';
  }
  if (instId === 'tom1' || instId === 'tom2') {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="7" rx="6" ry="2.6"></ellipse><path d="M6 7v8c0 1.5 2.7 2.7 6 2.7s6-1.2 6-2.7V7"></path></svg>';
  }
  if (instId === 'floor1' || instId === 'floor2') {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="6.5" rx="6" ry="2.5"></ellipse><path d="M6 6.5v9c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-9M7 18l-1 3M17 18l1 3"></path></svg>';
  }
  if (instId === 'snare') {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="8" rx="6.5" ry="2.5"></ellipse><path d="M5.5 8v6c0 1.4 2.9 2.6 6.5 2.6s6.5-1.2 6.5-2.6V8M6.5 13l11-3"></path></svg>';
  }
  if (instId === 'kick') {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7"></circle><circle cx="12" cy="12" r="1.3"></circle><path d="M6 18l-2 2M18 18l2 2"></path></svg>';
  }
  return '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="6"></circle></svg>';
}

function buildGrid() {
  grid.innerHTML = '';
  grid.style.gridTemplateColumns = 'var(--grid-inst-width,142px) repeat(' + totalSteps() + ',var(--grid-step-width,34px))';

  var head = document.createElement('div');
  head.className = 'headCell instHead';
  head.setAttribute('aria-label','Pe\u00e7as');
  grid.appendChild(head);

  var cfg = subdivisionConfig();
  var perBeat = cfg.perBeat;
  var perMeasure = cfg.perMeasure;
  var s, h, w, beat, sub, withinBeat, measureNo;

  for (s=0; s<totalSteps(); s++) {
    h = document.createElement('div');
    h.className = 'headCell';

    w = s % perMeasure;
    withinBeat = w % perBeat;
    beat = Math.floor(w/perBeat)+1;
    measureNo = Math.floor(s/perMeasure)+1;

    if (withinBeat===0) h.classList.add('beatHead');
    if (w===0) h.classList.add('measureHead');

    sub = cfg.labels[withinBeat] || '';
    h.textContent = (withinBeat===0) ? ('C'+measureNo+' \u00b7 '+beat) : sub;
    grid.appendChild(h);
  }

  var i, inst, nameCell, c, a, mark;
  for (i=0; i<instruments.length; i++) {
    inst = instruments[i];
    if (!visibleInstruments[inst.id]) continue;

    nameCell = document.createElement('div');
    nameCell.className = 'inst';
    nameCell.style.setProperty('--inst-rgb',instrumentRgb(inst.id));
    nameCell.setAttribute('title',inst.name);
    nameCell.setAttribute('aria-label',inst.name);

    var sizeLabel = instrumentSizeLabel(inst.id);
    nameCell.innerHTML = '<span class="instIcon">' + instrumentIconSvg(inst.id) +
      (sizeLabel ? '<span class="instSize">' + sizeLabel + '<span class="inch">&quot;</span></span>' : '') +
      '</span>';
    grid.appendChild(nameCell);

    for (s=0; s<totalSteps(); s++) {
      c = document.createElement('div');
      c.className = 'cell step';
      if ((s%perMeasure)%perBeat===0) c.classList.add('beat');
      if (s%perMeasure===0) c.classList.add('measureStart');
      c.setAttribute('data-step',s);
      c.setAttribute('data-inst',inst.id);
      c.style.setProperty('--inst-rgb',instrumentRgb(inst.id));

      a = data[noteKey(inst.id,s)];
      if (a) {
        c.classList.add('active');
        c.setAttribute('data-art',a);
        mark = document.createElement('span');
        mark.className = 'mark';
        mark.textContent = articulationSymbol(inst.id,a);
        c.appendChild(mark);
      }

      if (!editorReadOnly) {
        (function (instId, step) {
          c.onclick = function () { toggleCell(instId,step); };
        })(inst.id,s);
      }

      grid.appendChild(c);
    }
  }
}

function toggleCell(instId, step) {
  if (editorReadOnly) return;

  var k = noteKey(instId,step);
  var next = nextArticulation(instId,data[k] || null);
  var inst = instrumentById(instId);

  if (next === null) delete data[k];
  else data[k] = next;

  buildGrid();
  $('#status').textContent = next === null
    ? inst.name + ': nota removida.'
    : inst.name + ': ' + articulationLabel(instId,next) + '.';
}

function visibleCount() {
  var count = 0;
  var i;
  for (i=0; i<instruments.length; i++) if (visibleInstruments[instruments[i].id]) count++;
  return count;
}

function updatePiecesUI() {
  $('#pieceCount').textContent = visibleCount();
  renderPieceList();
}

function renderPieceList() {
  var box = $('#pieceList');
  var i, inst, label, cb, span, icon;

  box.innerHTML = '';

  for (i=0; i<instruments.length; i++) {
    inst = instruments[i];

    label = document.createElement('label');
    label.className = 'pieceItem';
    label.style.setProperty('--inst-rgb',instrumentRgb(inst.id));

    cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = !!visibleInstruments[inst.id];
    cb.setAttribute('data-inst',inst.id);

    cb.onchange = function () {
      var id = this.getAttribute('data-inst');

      if (this.checked) {
        visibleInstruments[id] = true;
      } else {
        delete visibleInstruments[id];
        if (visibleCount() === 0) {
          visibleInstruments[id] = true;
          this.checked = true;
          window.alert('Deixe ao menos uma pe\u00e7a vis\u00edvel.');
          return;
        }
      }

      updatePiecesUI();
      buildGrid();
    };

    icon = document.createElement('span');
    icon.className = 'pieceIcon';
    icon.innerHTML = instrumentIconSvg(inst.id);

    span = document.createElement('span');
    span.textContent = inst.name;

    label.appendChild(cb);
    label.appendChild(icon);
    label.appendChild(span);
    box.appendChild(label);
  }
}

$('#piecesBtn').onclick = function () {
  if (editorReadOnly) return;
  updatePiecesUI();
  openModal('piecesModal');
};

$('#presetEssential').onclick = function () {
  var i;
  visibleInstruments = {};
  for (i=0; i<ESSENTIAL.length; i++) visibleInstruments[ESSENTIAL[i]] = true;
  updatePiecesUI();
  buildGrid();
};

$('#presetComplete').onclick = function () {
  setAllVisible();
  updatePiecesUI();
  buildGrid();
};


$('#addMeasure').onclick = function () {
  if (editorReadOnly) return;
  if (measures < 16) measures++;
  updateStructureUI();
  buildGrid();
};

$('#removeMeasure').onclick = function () {
  var newTotal, keys, i, step;
  if (editorReadOnly || measures <= 1) return;

  newTotal = (measures-1)*stepsPerMeasure();
  keys = Object.keys(data);

  for (i=0; i<keys.length; i++) {
    step = parseInt(keys[i].split(':')[1],10);
    if (step >= newTotal) delete data[keys[i]];
  }

  measures--;
  updateStructureUI();
  buildGrid();
};

$('#subdivisionBtn').onclick = function () {
  if (editorReadOnly) return;
  $('#subdivisionMenu').classList.toggle('show');
};

(function bindSubdivisionOptions() {
  var options = all('.subdivisionOption');
  var i;

  for (i=0; i<options.length; i++) {
    options[i].onclick = function () {
      var next = this.getAttribute('data-subdivision');

      if (!validSubdivision(next) || next === subdivision) {
        $('#subdivisionMenu').classList.remove('show');
        return;
      }

      if (Object.keys(data).length) {
        if (!window.confirm(
          'Alterar a subdivisão mudará a estrutura de tempo da grade. ' +
          'Para evitar deslocar as notas existentes, a grade atual será limpa. Continuar?'
        )) {
          $('#subdivisionMenu').classList.remove('show');
          return;
        }
        data = {};
      }

      stopPlayback();
      subdivision = next;
      playStep = 0;
      $('#subdivisionMenu').classList.remove('show');
      updateStructureUI();
      buildGrid();
      $('#status').textContent = 'Subdivisão alterada para ' + subdivisionConfig().label + '.';
    };
  }
}());

document.addEventListener('click',function (ev) {
  var wrap = $('#subdivisionWrap');
  if (wrap && !wrap.contains(ev.target)) {
    $('#subdivisionMenu').classList.remove('show');
  }
});

$('#clear').onclick = function () {
  if (editorReadOnly) return;
  if (window.confirm('Limpar toda a grade deste padr\u00e3o?')) {
    data = {};
    buildGrid();
  }
};

function ensureAudioContext() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') return audioCtx.resume();
  return Promise.resolve();
}

function articulationVelocity(presetName,instId,a) {
  if (instId === 'snare') {
    if (presetName === 'worship' && a === 'normal') return 1;
    if (a === 'ghost' || a === 'accent' || a === 'flam') return 1;
  }

  if (a === 'ghost') {
    if (instId === 'kick') return 0.47;
    if (instId === 'hihat' || instId === 'ride' || instId === 'hhpedal') return 0.44;
    return 0.46;
  }

  if (a === 'accent') return 1.08;
  if (a === 'bell') return 1;
  if (a === 'chick') return 0.86;
  return 0.84;
}

function presetSamplesFor(presetName,instId,a) {
  var kit = KIT_PRESETS[presetName] || KIT_PRESETS.rock;
  var samples = kit.samples;
  var layers = [];

  if (instId === 'snare') {
    if (presetName === 'worship') {
      if (a === 'ghost') {
        layers.push({urls:samples.snareGhost,gain:0.22,highShelf:0,lowpass:6100});
        layers.push({urls:samples.snareGhostBottom,gain:0.13,highShelf:0,lowpass:6100});
        layers.push({urls:samples.snareGhostOH,gain:0.055,highShelf:0,lowpass:5800});
        return layers;
      }
      if (a === 'accent') {
        layers.push({urls:samples.snareRim,gain:0.88,highShelf:0});
        return layers;
      }
      if (a === 'flam') {
        layers.push({urls:samples.snareFlam,gain:0.84,highShelf:0});
        return layers;
      }
      layers.push({urls:samples.snare,gain:0.70,highShelf:0});
      layers.push({urls:samples.snareBottom,gain:0.42,highShelf:0});
      layers.push({urls:samples.snareOH,gain:0.24,highShelf:0});
      layers.push({urls:samples.snareCloseRoom,gain:0.16,highShelf:0});
      return layers;
    }

    if (a === 'ghost') {
      layers.push({urls:samples.snareGhost,gain:0.58,highShelf:0,lowpass:6500});
      return layers;
    }
    if (a === 'accent') {
      layers.push({urls:samples.snareRim,gain:0.88,highShelf:0});
      return layers;
    }
    if (a === 'flam') {
      layers.push({urls:samples.snareFlam,gain:0.84,highShelf:0});
      return layers;
    }
  }

  if (presetName === 'worship' && instId === 'hihat') {
    layers.push({
      urls:samples.hihatClosedSoft,
      gain:0.70,
      highShelf:-0.5
    });
    layers.push({
      urls:samples.hihatTightSoft,
      gain:0.30,
      highShelf:-0.5
    });
    return layers;
  }

  if (instId === 'hhpedal' && a === 'chick') {
    layers.push({urls:samples.hhpedalChickMid,gain:0.5104,highShelf:0});
    layers.push({urls:samples.hhpedalChickOH,gain:0.44,highShelf:0});
    layers.push({urls:samples.hhpedalChickRoom,gain:0.1144,highShelf:0});
    return layers;
  }

  if (presetName === 'worship' && instId === 'hhpedal') {
    layers.push({urls:samples.hhpedalHatMic,gain:0.72,highShelf:0});
    layers.push({urls:samples.hhpedalOH,gain:0.32,highShelf:0});
    return layers;
  }

  if (presetName === 'worship' && instId === 'crash') {
    layers.push({urls:samples.crashOH,gain:0.54,highShelf:0});
    layers.push({urls:samples.crashCloseRoom,gain:0.48,highShelf:0});
    layers.push({urls:samples.crashFarRooms,gain:0.24,highShelf:0});
    layers.push({urls:samples.crashMidSide,gain:0.20,highShelf:0});
    return layers;
  }

  if (instId === 'ride' && a === 'bell') {
    layers.push({urls:samples.rideBell,gain:1,highShelf:0});
    return layers;
  }

  if (instId === 'hhpedal') {
    layers.push({urls:samples.hhpedal,gain:1,highShelf:0});
    return layers;
  }

  layers.push({
    urls:samples[instId] || samples.snare,
    gain:1,
    highShelf:0
  });

  return layers;
}

function nextSampleUrl(presetName,instId,a,layerIndex,urls) {
  var key = presetName + ':' + instId + ':' + a + ':' + layerIndex;
  var pos = sampleRoundRobin[key] || 0;
  var url = urls[pos % urls.length];
  sampleRoundRobin[key] = pos + 1;
  return url;
}

function decodeAudio(bytes) {
  return new Promise(function (resolve,reject) {
    var settled = false;
    var p;

    function done(buffer) {
      if (settled) return;
      settled = true;
      resolve(buffer);
    }

    function fail(error) {
      if (settled) return;
      settled = true;
      reject(error);
    }

    try {
      p = audioCtx.decodeAudioData(bytes,done,fail);

      if (p && typeof p.then === 'function') {
        p.then(done).catch(fail);
      }
    } catch (e) {
      fail(e);
    }
  });
}

function loadSample(url) {
  if (sampleBuffers[url]) return Promise.resolve(sampleBuffers[url]);

  return fetch(url,{mode:'cors',cache:'force-cache'})
    .then(function (r) {
      if (!r.ok) throw new Error('HTTP '+r.status+' — '+url.split('/').pop());
      return r.arrayBuffer();
    })
    .then(function (bytes) {
      return decodeAudio(bytes);
    })
    .then(function (buffer) {
      sampleBuffers[url] = buffer;
      return buffer;
    });
}

function reversedSampleBuffer(url) {
  var source = sampleBuffers[url];
  var out;
  var ch;
  var input;
  var output;
  var i;
  var len;

  if (reversedSampleBuffers[url]) return reversedSampleBuffers[url];
  if (!source) return null;

  out = audioCtx.createBuffer(
    source.numberOfChannels,
    source.length,
    source.sampleRate
  );

  len = source.length;

  for (ch=0; ch<source.numberOfChannels; ch++) {
    input = source.getChannelData(ch);
    output = out.getChannelData(ch);

    for (i=0; i<len; i++) {
      output[i] = input[len-1-i];
    }
  }

  reversedSampleBuffers[url] = out;
  return out;
}

function ensureImpulseBuffer() {
  if (impulseBuffer) return impulseBuffer;

  var length = Math.floor(audioCtx.sampleRate * 2.2);
  impulseBuffer = audioCtx.createBuffer(2,length,audioCtx.sampleRate);

  var ch, i, dataCh, env;

  for (ch=0; ch<2; ch++) {
    dataCh = impulseBuffer.getChannelData(ch);

    for (i=0; i<length; i++) {
      env = Math.pow(1 - i/length,2.8);
      dataCh[i] = (Math.random()*2-1) * env;
    }
  }

  return impulseBuffer;
}

function buildKitAudioGraph(presetName) {
  var kit = KIT_PRESETS[presetName] || KIT_PRESETS.rock;

  var input = audioCtx.createGain();

  var low = audioCtx.createBiquadFilter();
  low.type = 'lowshelf';
  low.frequency.value = 125;
  low.gain.value = kit.lowShelf;

  var high = audioCtx.createBiquadFilter();
  high.type = 'highshelf';
  high.frequency.value = 4700;
  high.gain.value = kit.highShelf;

  var comp = audioCtx.createDynamicsCompressor();
  comp.threshold.value = kit.compressor.threshold;
  comp.knee.value = kit.compressor.knee;
  comp.ratio.value = kit.compressor.ratio;
  comp.attack.value = kit.compressor.attack;
  comp.release.value = kit.compressor.release;

  var dry = audioCtx.createGain();
  dry.gain.value = 1;

  var wet = audioCtx.createGain();
  wet.gain.value = kit.room;

  var convolver = audioCtx.createConvolver();
  convolver.buffer = ensureImpulseBuffer();

  var master = audioCtx.createGain();
  master.gain.value = kit.master;

  input.connect(low);
  low.connect(high);
  high.connect(comp);

  comp.connect(dry);
  comp.connect(convolver);

  convolver.connect(wet);

  dry.connect(master);
  wet.connect(master);

  master.connect(audioCtx.destination);

  return {
    preset:presetName,
    input:input,
    master:master
  };
}

function getEditorAudioGraph() {
  var preset = activeKitPreset();

  if (!editorAudioGraph || editorAudioGraphPreset !== preset) {
    editorAudioGraph = buildKitAudioGraph(preset);
    editorAudioGraphPreset = preset;
  }

  return editorAudioGraph;
}

function urlsNeededForHit(presetName,instId,a) {
  var layers = presetSamplesFor(presetName,instId,a);
  var out = [];
  var i, j;

  for (i=0; i<layers.length; i++) {
    for (j=0; j<layers[i].urls.length; j++) {
      out.push(layers[i].urls[j]);
    }
  }

  return out;
}

function requiredUrls() {
  var preset = activeKitPreset();
  var urls = {};
  var keys = Object.keys(data);
  var i, parts, instId, a, list, j;

  for (i=0; i<keys.length; i++) {
    parts = keys[i].split(':');
    instId = parts[0];

    if (!visibleInstruments[instId]) continue;

    a = data[keys[i]];
    list = urlsNeededForHit(preset,instId,a);

    for (j=0; j<list.length; j++) {
      urls[list[j]] = true;
    }
  }

  return Object.keys(urls);
}

function preloadRequired() {
  var urls = requiredUrls();
  var promises = [];
  var i;

  $('#status').textContent = urls.length
    ? 'Carregando preset ' + kitLabel(activeKitPreset()) + '...'
    : 'A grade está vazia.';

  for (i=0; i<urls.length; i++) {
    promises.push(loadSample(urls[i]));
  }

  return Promise.all(promises);
}

function fallbackHit(instId,t,vel,graph) {
  if (instId === 'kick') {
    var o = audioCtx.createOscillator();
    var g = audioCtx.createGain();

    o.frequency.setValueAtTime(120,t);
    o.frequency.exponentialRampToValueAtTime(48,t+0.12);

    g.gain.setValueAtTime(0.6*vel,t);
    g.gain.exponentialRampToValueAtTime(0.001,t+0.22);

    o.connect(g);
    g.connect(graph.input);

    o.start(t);
    o.stop(t+0.24);
    return;
  }

  var len = Math.floor(audioCtx.sampleRate*0.16);
  var b = audioCtx.createBuffer(1,len,audioCtx.sampleRate);
  var d = b.getChannelData(0);
  var i;

  for (i=0; i<len; i++) {
    d[i] = Math.random()*2-1;
  }

  var src = audioCtx.createBufferSource();
  var gain = audioCtx.createGain();

  src.buffer = b;
  gain.gain.setValueAtTime(0.18*vel,t);
  gain.gain.exponentialRampToValueAtTime(0.001,t+0.15);

  src.connect(gain);
  gain.connect(graph.input);
  src.start(t);
}

function playSampleLayer(presetName,instId,a,t,vel,layer,layerIndex,graph) {
  var kit = KIT_PRESETS[presetName] || KIT_PRESETS.rock;
  var url = nextSampleUrl(presetName,instId,a,layerIndex,layer.urls);
  var buffer = sampleBuffers[url];

  if (!buffer) {
    fallbackHit(instId,t,vel*layer.gain,graph);
    return;
  }

  var src = audioCtx.createBufferSource();
  var gain = audioCtx.createGain();
  var instrumentRate = kit.rate[instId] || 1;
  var pieceGain = kit.pieceGain[instId] || 1;
  var sourceNode = src;
  var lowFilter;
  var shelf;

  src.buffer = buffer;
  src.playbackRate.value = instrumentRate * (0.997 + Math.random()*0.006);
  gain.gain.value = vel * pieceGain * layer.gain * (0.985 + Math.random()*0.03);

  if (layer.lowpass) {
    lowFilter = audioCtx.createBiquadFilter();
    lowFilter.type = 'lowpass';
    lowFilter.frequency.value = layer.lowpass;
    lowFilter.Q.value = 0.5;
    sourceNode.connect(lowFilter);
    sourceNode = lowFilter;
  } else if (a === 'ghost' && instId !== 'snare') {
    lowFilter = audioCtx.createBiquadFilter();
    lowFilter.type = 'lowpass';

    if (instId === 'kick') {
      lowFilter.frequency.value = 5200;
    } else if (instId === 'hihat' || instId === 'ride' || instId === 'hhpedal') {
      lowFilter.frequency.value = 8800;
    } else {
      lowFilter.frequency.value = 7200;
    }

    lowFilter.Q.value = 0.45;
    sourceNode.connect(lowFilter);
    sourceNode = lowFilter;
  }

  if (layer.highShelf) {
    shelf = audioCtx.createBiquadFilter();
    shelf.type = 'highshelf';
    shelf.frequency.value = 6500;
    shelf.gain.value = layer.highShelf;
    sourceNode.connect(shelf);
    shelf.connect(gain);
  } else {
    sourceNode.connect(gain);
  }

  gain.connect(graph.input);
  src.start(t);
}


function playHiHatPedalChickWithPreset(t,presetName,graph) {
  var kit = KIT_PRESETS[presetName] || KIT_PRESETS.rock;
  var samples = kit.samples;
  var midUrls = samples.hhpedalChickMid;
  var ohUrls = samples.hhpedalChickOH;
  var roomUrls = samples.hhpedalChickRoom;
  var rrKey = presetName + ':hhpedal:chickVirtuosityV2';
  var pos = sampleRoundRobin[rrKey] || 0;
  var index;
  var midBuffer;
  var ohBuffer;
  var roomBuffer;
  var pieceScale;

  if (!midUrls || !midUrls.length ||
      !ohUrls || !ohUrls.length ||
      !roomUrls || !roomUrls.length) {
    fallbackHit('hhpedal',t,0.86,graph);
    return;
  }

  index = pos % Math.min(midUrls.length,ohUrls.length,roomUrls.length);
  sampleRoundRobin[rrKey] = pos + 1;

  midBuffer = sampleBuffers[midUrls[index]];
  ohBuffer = sampleBuffers[ohUrls[index]];
  roomBuffer = sampleBuffers[roomUrls[index]];

  if (!midBuffer || !ohBuffer || !roomBuffer) {
    fallbackHit('hhpedal',t,0.86,graph);
    return;
  }

  /*
   * Virtuosity Drums — Hi-Hat Pedal V2 (Médio/Natural)
   * Blend aprovado no teste:
   * Mid 0.58 * 0.88 = 0.5104
   * OH  0.50 * 0.88 = 0.44
   * Room 0.13 * 0.88 = 0.1144
   *
   * Worship usa exatamente a referência do teste.
   * Rock acompanha o pieceGain já existente, ficando levemente mais presente.
   */
  pieceScale = (kit.pieceGain.hhpedal || 0.50) / 0.50;

  playVirtuosityPedalLayer(
    t,midBuffer,0.5104*pieceScale,190,15000,graph
  );
  playVirtuosityPedalLayer(
    t,ohBuffer,0.44*pieceScale,260,15500,graph
  );
  playVirtuosityPedalLayer(
    t,roomBuffer,0.1144*pieceScale,380,13000,graph
  );
}

function playVirtuosityPedalLayer(t,buffer,level,hpFreq,lpFreq,graph) {
  var src = audioCtx.createBufferSource();
  var hp = audioCtx.createBiquadFilter();
  var lp = audioCtx.createBiquadFilter();
  var gain = audioCtx.createGain();

  src.buffer = buffer;
  src.playbackRate.value = 1;

  hp.type = 'highpass';
  hp.frequency.value = hpFreq;
  hp.Q.value = 0.35;

  lp.type = 'lowpass';
  lp.frequency.value = lpFreq;
  lp.Q.value = 0.25;

  gain.gain.value = level * (0.985 + Math.random()*0.03);

  src.connect(hp);
  hp.connect(lp);
  lp.connect(gain);
  gain.connect(graph.input);

  src.start(t);
}


function playCrashChokeLayer(presetName,t,layer,layerIndex,graph) {
  var kit = KIT_PRESETS[presetName] || KIT_PRESETS.rock;
  var url = nextSampleUrl(presetName,'crash','accent',layerIndex,layer.urls);
  var buffer = sampleBuffers[url];
  var src;
  var gain;
  var filter;
  var instrumentRate;
  var pieceGain;
  var vel;
  var initialGain;
  var chokeAt;
  var chokeEnd;

  if (!buffer) {
    fallbackHit('crash',t,0.84*layer.gain,graph);
    return;
  }

  src = audioCtx.createBufferSource();
  gain = audioCtx.createGain();
  filter = audioCtx.createBiquadFilter();

  instrumentRate = kit.rate.crash || 1;
  pieceGain = kit.pieceGain.crash || 1;
  vel = articulationVelocity(presetName,'crash','normal');
  initialGain = vel * pieceGain * layer.gain * (0.985 + Math.random()*0.03);

  chokeAt = t + 0.300;
  chokeEnd = chokeAt + 0.095;

  src.buffer = buffer;
  src.playbackRate.value = instrumentRate * (0.997 + Math.random()*0.006);

  gain.gain.setValueAtTime(initialGain,t);
  gain.gain.setValueAtTime(initialGain,chokeAt);
  gain.gain.exponentialRampToValueAtTime(0.0001,chokeEnd);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(14500,t);
  filter.frequency.setValueAtTime(9000,chokeAt);
  filter.frequency.exponentialRampToValueAtTime(850,chokeEnd);
  filter.Q.value = 0.5;

  src.connect(filter);
  filter.connect(gain);
  gain.connect(graph.input);

  src.start(t);

  try {
    src.stop(chokeEnd + 0.06);
  } catch (e) {}
}

function playCrashChokeWithPreset(t,presetName,graph) {
  var layers = presetSamplesFor(presetName,'crash','normal');
  var i;

  for (i=0; i<layers.length; i++) {
    playCrashChokeLayer(
      presetName,
      t,
      layers[i],
      i,
      graph
    );
  }
}

function playCrashSwellLayer(presetName,t,layer,layerIndex,graph) {
  var kit = KIT_PRESETS[presetName] || KIT_PRESETS.rock;
  var url = nextSampleUrl(presetName,'crash','swell',layerIndex,layer.urls);
  var buffer = reversedSampleBuffer(url);
  var src;
  var gain;
  var pieceGain;
  var duration = 1.2;
  var available;
  var offset;
  var startGain;
  var endGain;

  if (!buffer) {
    fallbackHit('crash',t,0.35*layer.gain,graph);
    return;
  }

  src = audioCtx.createBufferSource();
  gain = audioCtx.createGain();
  pieceGain = kit.pieceGain.crash || 1;

  available = Math.min(duration,Math.max(0.08,buffer.duration-0.02));
  offset = Math.max(0,buffer.duration-available);

  startGain = Math.max(0.0001,layer.gain*pieceGain*0.06);
  endGain = Math.max(0.0002,layer.gain*pieceGain*0.92);

  src.buffer = buffer;

  gain.gain.setValueAtTime(startGain,t);
  gain.gain.exponentialRampToValueAtTime(endGain,t+available);

  src.connect(gain);
  gain.connect(graph.input);

  src.start(t,offset,available);
}

function playCrashSwellWithPreset(t,presetName,graph) {
  var layers = presetSamplesFor(presetName,'crash','normal');
  var i;

  for (i=0; i<layers.length; i++) {
    playCrashSwellLayer(
      presetName,
      t,
      layers[i],
      i,
      graph
    );
  }
}

function playHitWithPreset(instId,t,a,presetName,graph) {
  var layers;
  var vel;
  var i;

  if (instId === 'crash' && a === 'accent') {
    playCrashChokeWithPreset(t,presetName,graph);
    return;
  }

  if (instId === 'crash' && a === 'swell') {
    playCrashSwellWithPreset(t,presetName,graph);
    return;
  }

  if (instId === 'hhpedal' && a === 'chick') {
    playHiHatPedalChickWithPreset(t,presetName,graph);
    return;
  }

  layers = presetSamplesFor(presetName,instId,a);
  vel = articulationVelocity(presetName,instId,a);

  for (i=0; i<layers.length; i++) {
    playSampleLayer(
      presetName,
      instId,
      a,
      t,
      vel,
      layers[i],
      i,
      graph
    );
  }
}

function playHit(instId,t,a) {
  var preset = activeKitPreset();
  var graph = getEditorAudioGraph();

  playHitWithPreset(instId,t,a,preset,graph);
}

function playSound(instId,t,a) {
  if (a === 'flam') {
    if (instId === 'snare') {
      playHit(instId,t,'flam');
      playHit(instId,t+0.032,'flam');
    } else {
      playHit(instId,t,'normal');
      playHit(instId,t+0.032,'normal');
    }
  } else {
    playHit(instId,t,a);
  }
}

function previewUrls(presetName) {
  var hits = [
    ['kick','normal'],
    ['snare','normal'],
    ['hihat','normal'],
    ['tom1','normal'],
    ['tom2','normal'],
    ['floor1','normal'],
    ['floor2','normal'],
    ['crash','normal']
  ];

  var urls = {};
  var i, list, j;

  for (i=0; i<hits.length; i++) {
    list = urlsNeededForHit(presetName,hits[i][0],hits[i][1]);

    for (j=0; j<list.length; j++) {
      urls[list[j]] = true;
    }
  }

  return Object.keys(urls);
}

function testKitPreview(presetName) {
  if (presetName !== 'rock' && presetName !== 'worship') {
    presetName = 'rock';
  }

  ensureAudioContext()
    .then(function () {
      var urls = previewUrls(presetName);
      var promises = [];
      var i;

      setSyncStatus('Carregando ' + kitLabel(presetName) + '...');

      for (i=0; i<urls.length; i++) {
        promises.push(loadSample(urls[i]));
      }

      return Promise.all(promises);
    })
    .then(function () {
      var graph = buildKitAudioGraph(presetName);
      var bpm = 92;
      var eighth = (60/bpm)/2;
      var start = audioCtx.currentTime + 0.08;
      var bar, base, i;

      for (bar=0; bar<2; bar++) {
        base = bar*8;

        for (i=0; i<8; i++) {
          playHitWithPreset(
            'hihat',
            start+(base+i)*eighth,
            i%2===0 ? 'normal' : 'ghost',
            presetName,
            graph
          );
        }

        playHitWithPreset('kick',start+(base+0)*eighth,'normal',presetName,graph);
        playHitWithPreset('kick',start+(base+3)*eighth,'normal',presetName,graph);
        playHitWithPreset('kick',start+(base+5)*eighth,'normal',presetName,graph);

        playHitWithPreset('snare',start+(base+2)*eighth,'normal',presetName,graph);
        playHitWithPreset('snare',start+(base+6)*eighth,'accent',presetName,graph);
      }

      var fill = start + 14*eighth;
      var sixteenth = eighth/2;

      playHitWithPreset('tom1',fill,'normal',presetName,graph);
      playHitWithPreset('tom2',fill+sixteenth,'normal',presetName,graph);
      playHitWithPreset('floor1',fill+2*sixteenth,'normal',presetName,graph);
      playHitWithPreset('floor2',fill+3*sixteenth,'accent',presetName,graph);

      playHitWithPreset('crash',start+16*eighth,'normal',presetName,graph);
      playHitWithPreset('kick',start+16*eighth,'accent',presetName,graph);

      setSyncStatus('Teste: ' + kitLabel(presetName),'ok');
    })
    .catch(function (err) {
      console.error(err);
      setSyncStatus('Erro ao carregar kit','err');
      window.alert('Não foi possível carregar o preset: ' + (err.message || err));
    });
}

function setPlayingColumn(step) {
  var old = all('.step.playing');
  var cells = all('.step[data-step="' + step + '"]');
  var i;

  for (i=0; i<old.length; i++) old[i].classList.remove('playing');
  for (i=0; i<cells.length; i++) cells[i].classList.add('playing');
}

function playbackTick() {
  if (!playing) return;

  var sec = (60 / Math.max(40,parseInt(bpmInput.value,10) || 100)) / stepsPerBeat();
  var now = audioCtx.currentTime + 0.01;
  var i, inst, a;

  for (i=0; i<instruments.length; i++) {
    inst = instruments[i];
    if (!visibleInstruments[inst.id]) continue;
    a = data[noteKey(inst.id,playStep)];
    if (a) { playSound(inst.id,now,a); if (window.DrumKitVisualizer) window.DrumKitVisualizer.trigger(inst.id,a); }
  }

  setPlayingColumn(playStep);
  playStep = (playStep+1) % totalSteps();
  playTimer = window.setTimeout(playbackTick,sec*1000);
}

function startPlayback() {
  stopPlayback();
  playBtn.disabled = true;

  if (!Object.keys(data).length) {
    $('#status').textContent = 'A grade est\u00e1 vazia.';
    playBtn.disabled = false;
    return;
  }

  ensureAudioContext()
    .then(preloadRequired)
    .then(function () {
      playing = true;
      playStep = 0;
      $('#status').textContent = (editorReadOnly ? 'Reproduzindo para estudo' : 'Reproduzindo padrão') + ' — ' + kitLabel(activeKitPreset()) + '.';
      playbackTick();
    })
    .catch(function (err) {
      console.error(err);
      $('#status').textContent = 'Falha ao carregar algum sample. Usando o fallback quando poss\u00edvel.';
      playing = true;
      playStep = 0;
      playbackTick();
    })
    .then(function () {
      playBtn.disabled = false;
    });
}

function stopPlayback() {
  var cells, i;
  playing = false;

  if (playTimer) {
    window.clearTimeout(playTimer);
    playTimer = null;
  }

  cells = all('.step.playing');
  for (i=0; i<cells.length; i++) cells[i].classList.remove('playing');
}

$('#play').onclick = startPlayback;
$('#stop').onclick = stopPlayback;

setSyncStatus('JavaScript iniciado...');
serverLoad();

})();