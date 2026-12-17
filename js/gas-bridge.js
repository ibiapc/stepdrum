/* =========================================================
   DrumSuite v2.0 — Google Apps Script Fetch Bridge
   Permite que o código V14.5 do DrumScore rode 100% nativo
   no GitHub Pages usando fetch() contra a API JSON /exec.
   ========================================================= */
(function () {
  var OVERRIDE_KEY = 'DRUMSCORE_API_URL_OVERRIDE';

  function getApiUrl() {
    try {
      var saved = (localStorage.getItem(OVERRIDE_KEY) || '').trim();
      if (saved && saved.indexOf('https://script.google.com/') === 0) {
        return saved;
      }
    } catch (e) {}
    var cfg = window.DRUM_SUITE_CONFIG || {};
    return (cfg.apiUrl || '').trim();
  }

  function invokeApi(action, args, onSuccess, onFailure) {
    var url = getApiUrl();
    if (!url) {
      var err = new Error('URL da API (/exec) não configurada em config.js.');
      if (typeof onFailure === 'function') onFailure(err);
      return;
    }

    // Content-Type: text/plain evita CORS preflight (OPTIONS) no Apps Script
    fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: action, args: args || [] }),
      redirect: 'follow'
    })
      .then(function (res) {
        if (!res.ok) {
          throw new Error('HTTP ' + res.status + ' ao acessar a API do DrumScore.');
        }
        return res.json();
      })
      .then(function (data) {
        if (typeof onSuccess === 'function') onSuccess(data);
      })
      .catch(function (error) {
        if (typeof onFailure === 'function') {
          onFailure(error);
        } else {
          console.error('[DrumSuite Bridge]', action, error);
        }
      });
  }

  function createRunner(successHandler, failureHandler) {
    var api = {
      withSuccessHandler: function (fn) {
        return createRunner(fn, failureHandler);
      },
      withFailureHandler: function (fn) {
        return createRunner(successHandler, fn);
      }
    };

    var allowed = [
      'apiGetData',
      'apiAdminLogin',
      'apiCheckAdminSession',
      'apiAdminLogout',
      'apiSaveDataAdmin',
      'apiPing'
    ];

    allowed.forEach(function (method) {
      api[method] = function () {
        var args = Array.prototype.slice.call(arguments);
        invokeApi(method, args, successHandler, failureHandler);
      };
    });

    return api;
  }

  window.DRUM_SUITE_API = {
    getUrl: getApiUrl,
    ping: function (onSuccess, onFailure) {
      invokeApi('apiPing', [], onSuccess, onFailure);
    },
    overrideKey: OVERRIDE_KEY
  };

  // Instala o shim apenas quando NÃO está rodando dentro do Google Apps Script
  if (!window.google || !window.google.script || !window.google.script.run) {
    window.google = window.google || {};
    window.google.script = window.google.script || {};
    window.google.script.run = createRunner(null, null);
  }
})();
