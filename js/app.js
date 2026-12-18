/* DrumSuite v2.1 — Navegação em abas estilo Chrome */
(function () {
  var TAB_KEY = 'DRUMSUITE_LAST_TAB';
  var cfg = window.DRUM_SUITE_CONFIG || {};
  var OVERRIDE_KEY = (window.DRUM_SUITE_API && window.DRUM_SUITE_API.overrideKey) || 'DRUMSCORE_API_URL_OVERRIDE';

  var TAB_META = {
    tuner: { label: 'TuningNow', sub: 'Afinador' },
    score: { label: 'DrumScore', sub: 'Grade & Músicas' },
    settings: { label: 'Ajustes', sub: 'Sistema' }
  };

  var views = {
    tuner: document.getElementById('view-tuner'),
    score: document.getElementById('view-score'),
    settings: document.getElementById('view-settings')
  };

  var switcher = document.getElementById('tabSwitcher');
  var openSwitcherBtn = document.getElementById('openSwitcherBtn');
  var closeSwitcherBtn = document.getElementById('closeSwitcherBtn');
  var currentPill = document.getElementById('currentTabPill');
  var currentLabel = document.getElementById('currentTabLabel');
  var currentSub = document.getElementById('currentTabSub');
  var settingsNavBtn = document.getElementById('settingsNavBtn');
  var switcherSettingsBtn = document.getElementById('switcherSettingsBtn');

  var chromeTabs = document.querySelectorAll('[data-tab-target]');
  var versionBadge = document.getElementById('settingsVersionBadge');
  var globalVer = document.getElementById('globalVer');
  var apiUrlInput = document.getElementById('apiUrlInput');
  var apiStatus = document.getElementById('apiStatus');
  var btnSaveApi = document.getElementById('btnSaveApi');
  var btnResetApi = document.getElementById('btnResetApi');
  var btnTestApi = document.getElementById('btnTestApi');
  var btnClearCache = document.getElementById('btnClearCache');

  if (cfg.version) {
    if (versionBadge) versionBadge.textContent = cfg.version;
    if (globalVer) globalVer.textContent = cfg.version;
  }

  function setStatus(text, cls) {
    if (!apiStatus) return;
    apiStatus.textContent = text;
    apiStatus.className = 'api-status' + (cls ? ' ' + cls : '');
  }

  function openSwitcher() {
    if (switcher) switcher.classList.add('open');
  }

  function closeSwitcher() {
    if (switcher) switcher.classList.remove('open');
  }

  function switchTab(tab) {
    if (!views[tab]) tab = 'tuner';

    Object.keys(views).forEach(function (k) {
      views[k].classList.toggle('active', k === tab);
    });

    chromeTabs.forEach(function (el) {
      el.classList.toggle('active', el.getAttribute('data-tab-target') === tab);
    });

    if (settingsNavBtn) {
      settingsNavBtn.classList.toggle('active', tab === 'settings');
    }

    var meta = TAB_META[tab] || TAB_META.tuner;
    if (currentLabel) currentLabel.textContent = meta.label;
    if (currentSub) currentSub.textContent = meta.sub;

    closeSwitcher();

    try { localStorage.setItem(TAB_KEY, tab); } catch (e) {}
    if (location.hash !== '#' + tab) {
      history.replaceState(null, '', '#' + tab);
    }

    if (tab === 'settings' && apiUrlInput) {
      apiUrlInput.value = window.DRUM_SUITE_API ? window.DRUM_SUITE_API.getUrl() : (cfg.apiUrl || '');
    }

    window.scrollTo(0, 0);
  }

  chromeTabs.forEach(function (el) {
    el.addEventListener('click', function () {
      switchTab(el.getAttribute('data-tab-target'));
    });
  });

  if (openSwitcherBtn) openSwitcherBtn.addEventListener('click', openSwitcher);
  if (currentPill) currentPill.addEventListener('click', openSwitcher);
  if (closeSwitcherBtn) closeSwitcherBtn.addEventListener('click', closeSwitcher);
  if (switcher) switcher.addEventListener('click', function (ev) { if (ev.target === switcher) closeSwitcher(); });
  if (settingsNavBtn) settingsNavBtn.addEventListener('click', function () { switchTab('settings'); });
  if (switcherSettingsBtn) switcherSettingsBtn.addEventListener('click', function () { switchTab('settings'); });

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && switcher && switcher.classList.contains('open')) {
      closeSwitcher();
    }
  });

  if (btnSaveApi) {
    btnSaveApi.addEventListener('click', function () {
      var val = (apiUrlInput.value || '').trim();
      if (!val || val.indexOf('https://script.google.com/') !== 0 || val.indexOf('/exec') === -1) {
        setStatus('Informe uma URL válida terminada em /exec.', 'err');
        return;
      }
      try { localStorage.setItem(OVERRIDE_KEY, val); } catch (e) {}
      setStatus('URL salva neste aparelho. Recarregando…', 'ok');
      setTimeout(function () { location.reload(); }, 600);
    });
  }

  if (btnResetApi) {
    btnResetApi.addEventListener('click', function () {
      try { localStorage.removeItem(OVERRIDE_KEY); } catch (e) {}
      apiUrlInput.value = cfg.apiUrl || '';
      setStatus('URL padrão restaurada.', 'ok');
    });
  }

  if (btnTestApi) {
    btnTestApi.addEventListener('click', function () {
      setStatus('Testando conexão com o Apps Script…', '');
      if (!window.DRUM_SUITE_API) {
        setStatus('Bridge da API não carregada.', 'err');
        return;
      }
      window.DRUM_SUITE_API.ping(
        function (res) {
          if (res && res.success) {
            setStatus('Conectado (' + (res.version || 'OK') + ').', 'ok');
          } else {
            setStatus('Resposta recebida, mas atualize o Código.gs para a versão API v2.0.', 'err');
          }
        },
        function (err) {
          setStatus('Falha: ' + (err && err.message ? err.message : 'verifique a implantação /exec.'), 'err');
        }
      );
    });
  }

  if (btnClearCache) {
    btnClearCache.addEventListener('click', function () {
      if ('caches' in window) {
        caches.keys().then(function (keys) {
          return Promise.all(keys.map(function (k) { return caches.delete(k); }));
        }).then(function () {
          setStatus('Cache limpo. Recarregando…', 'ok');
          setTimeout(function () { location.reload(); }, 500);
        });
      } else {
        location.reload();
      }
    });
  }

  window.addEventListener('hashchange', function () {
    var h = (location.hash || '').replace('#', '');
    if (views[h]) switchTab(h);
  });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    });
  }

  var initial = (location.hash || '').replace('#', '');
  if (!views[initial]) {
    try { initial = localStorage.getItem(TAB_KEY) || ''; } catch (e) { initial = ''; }
  }
  if (!views[initial]) {
    initial = (cfg.defaultTab && views[cfg.defaultTab]) ? cfg.defaultTab : 'tuner';
  }
  switchTab(initial);
})();
