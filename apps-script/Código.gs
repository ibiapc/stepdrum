// =====================================================
// DRUMSCORE — BACKEND GOOGLE APPS SCRIPT
// Versão V13 — Drive + Login + Presets Rock/Worship
// =====================================================


// =====================================================
// CONFIGURAÇÃO GERAL
// =====================================================

var DRUMSCORE_CONFIG = {
  FOLDER_NAME: 'DrumScore_Data',
  DATA_FILE_NAME: 'drumscore-data.json',
  VERSION: 13,
  DEFAULT_KIT_PRESET: 'rock'
};

var ADMIN_SESSION_SECONDS = 21600; // 6 horas


// =====================================================
// NORMALIZAÇÃO DOS DADOS
// =====================================================

function normalizeData_(data) {
  if (!data || typeof data !== 'object') {
    data = {};
  }

  if (!Array.isArray(data.songs)) {
    data.songs = [];
  }

  if (!data.settings || typeof data.settings !== 'object') {
    data.settings = {};
  }

  if (
    data.settings.kitPreset !== 'rock' &&
    data.settings.kitPreset !== 'worship'
  ) {
    data.settings.kitPreset = DRUMSCORE_CONFIG.DEFAULT_KIT_PRESET;
  }

  data.version = DRUMSCORE_CONFIG.VERSION;

  return data;
}


// =====================================================
// CONFIGURAÇÃO INICIAL DO DRUMSCORE
// =====================================================

function setupDrumScore() {
  var props = PropertiesService.getScriptProperties();

  var folder;
  var folders = DriveApp.getFoldersByName(DRUMSCORE_CONFIG.FOLDER_NAME);

  if (folders.hasNext()) {
    folder = folders.next();
  } else {
    folder = DriveApp.createFolder(DRUMSCORE_CONFIG.FOLDER_NAME);
  }

  var file;
  var files = folder.getFilesByName(DRUMSCORE_CONFIG.DATA_FILE_NAME);

  if (files.hasNext()) {
    file = files.next();
  } else {
    var initialData = normalizeData_({
      songs: [],
      settings: {
        kitPreset: DRUMSCORE_CONFIG.DEFAULT_KIT_PRESET
      }
    });

    file = folder.createFile(
      DRUMSCORE_CONFIG.DATA_FILE_NAME,
      JSON.stringify(initialData, null, 2),
      MimeType.PLAIN_TEXT
    );
  }

  props.setProperty('DRUMSCORE_FOLDER_ID', folder.getId());
  props.setProperty('DRUMSCORE_DATA_FILE_ID', file.getId());

  console.log('DrumScore configurado com sucesso.');
  console.log('Pasta: ' + folder.getName());
  console.log('Arquivo: ' + file.getName());

  return {
    success: true,
    folderId: folder.getId(),
    fileId: file.getId()
  };
}


// =====================================================
// ACESSO AO ARQUIVO DE DADOS
// =====================================================

function getDataFile_() {
  var props = PropertiesService.getScriptProperties();
  var fileId = props.getProperty('DRUMSCORE_DATA_FILE_ID');

  if (!fileId) {
    setupDrumScore();
    fileId = props.getProperty('DRUMSCORE_DATA_FILE_ID');
  }

  try {
    return DriveApp.getFileById(fileId);
  } catch (error) {
    props.deleteProperty('DRUMSCORE_DATA_FILE_ID');
    setupDrumScore();

    fileId = props.getProperty('DRUMSCORE_DATA_FILE_ID');
    return DriveApp.getFileById(fileId);
  }
}


// =====================================================
// LEITURA DOS DADOS
// =====================================================

function readData_() {
  var file = getDataFile_();
  var content = file.getBlob().getDataAsString();

  if (!content || !content.trim()) {
    return normalizeData_({
      songs: [],
      settings: {
        kitPreset: DRUMSCORE_CONFIG.DEFAULT_KIT_PRESET
      }
    });
  }

  var data = JSON.parse(content);

  return normalizeData_(data);
}


// =====================================================
// GRAVAÇÃO DOS DADOS
// =====================================================

function writeData_(data) {
  var lock = LockService.getScriptLock();

  try {
    lock.waitLock(15000);

    var file = getDataFile_();
    var normalized = normalizeData_(data);

    file.setContent(
      JSON.stringify(normalized, null, 2)
    );

    return true;

  } finally {
    try {
      lock.releaseLock();
    } catch (error) {
      // Nada a fazer.
    }
  }
}


// =====================================================
// WEB APP
// =====================================================

function doGet(e) {
  if (e && e.parameter && e.parameter.action) {
    return handleApiRequest_(e.parameter.action, []);
  }
  return HtmlService
    .createHtmlOutputFromFile('Index')
    .setTitle('DrumScore')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, viewport-fit=cover')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function doPost(e) {
  try {
    var raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    var payload = JSON.parse(raw);
    var action = payload.action || '';
    var args = Array.isArray(payload.args) ? payload.args : [];
    return handleApiRequest_(action, args);
  } catch (error) {
    return jsonOutput_({
      success: false,
      error: error && error.message ? error.message : String(error)
    });
  }
}

function handleApiRequest_(action, args) {
  var result;
  if (action === 'apiGetData') {
    result = apiGetData();
  } else if (action === 'apiAdminLogin') {
    result = apiAdminLogin(args[0]);
  } else if (action === 'apiCheckAdminSession') {
    result = apiCheckAdminSession(args[0]);
  } else if (action === 'apiAdminLogout') {
    result = apiAdminLogout(args[0]);
  } else if (action === 'apiSaveDataAdmin') {
    result = apiSaveDataAdmin(args[0], args[1]);
  } else if (action === 'apiPing') {
    result = { success: true, version: 'DrumScore API v15.0' };
  } else {
    result = { success: false, error: 'Ação não permitida: ' + action };
  }
  return jsonOutput_(result);
}

function jsonOutput_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}


// =====================================================
// API PÚBLICA — LEITURA
// =====================================================

function apiGetData() {
  try {
    var data = readData_();

    return {
      success: true,
      data: data
    };

  } catch (error) {
    console.error(error);

    return {
      success: false,
      error: String(error.message || error)
    };
  }
}


// =====================================================
// API ANTIGA — SALVAMENTO BLOQUEADO
// =====================================================

function apiSaveData(data) {
  return {
    success: false,
    authRequired: true,
    error: 'O salvamento exige autenticação de administrador.'
  };
}


// =====================================================
// API — TESTE DE CONEXÃO
// =====================================================

function apiTestConnection() {
  try {
    var data = readData_();

    return {
      success: true,
      message: 'DrumScore conectado ao Google Drive.',
      songs: data.songs.length,
      kitPreset: data.settings.kitPreset
    };

  } catch (error) {
    return {
      success: false,
      error: String(error.message || error)
    };
  }
}


// =====================================================
// TESTE MANUAL DE LEITURA
// =====================================================

function testReadData() {
  var data = readData_();
  console.log(JSON.stringify(data, null, 2));
}


// =====================================================
// ADMINISTRADOR — HASH DA SENHA
// =====================================================

function hashPassword_(password) {
  var bytes = Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    String(password),
    Utilities.Charset.UTF_8
  );

  var hash = '';

  for (var i = 0; i < bytes.length; i++) {
    var value = bytes[i];

    if (value < 0) {
      value += 256;
    }

    var hex = value.toString(16);

    if (hex.length === 1) {
      hex = '0' + hex;
    }

    hash += hex;
  }

  return hash;
}


// =====================================================
// ADMINISTRADOR — CONFIGURAR SENHA
// =====================================================
// Sua senha JÁ pode estar configurada nas propriedades do script.
// Não execute esta função novamente, a menos que queira trocar a senha.

function configurarSenhaAdministrador() {

  var senha = 'COLOQUE_SUA_SENHA_AQUI';

  if (senha === 'COLOQUE_SUA_SENHA_AQUI' || !senha) {
    throw new Error(
      'Antes de executar, substitua COLOQUE_SUA_SENHA_AQUI pela senha desejada.'
    );
  }

  var hash = hashPassword_(senha);

  PropertiesService
    .getScriptProperties()
    .setProperty('DRUMSCORE_ADMIN_PASSWORD_HASH', hash);

  console.log('Senha do administrador configurada com sucesso.');
}


// =====================================================
// ADMINISTRADOR — LOGIN
// =====================================================

function apiAdminLogin(password) {
  try {
    var props = PropertiesService.getScriptProperties();

    var storedHash =
      props.getProperty('DRUMSCORE_ADMIN_PASSWORD_HASH');

    if (!storedHash) {
      throw new Error(
        'A senha do administrador ainda não foi configurada.'
      );
    }

    var receivedHash =
      hashPassword_(String(password || ''));

    if (receivedHash !== storedHash) {
      return {
        success: false,
        error: 'Senha incorreta.'
      };
    }

    var token =
      Utilities.getUuid() +
      Utilities.getUuid();

    CacheService
      .getScriptCache()
      .put(
        'DRUMSCORE_ADMIN_' + token,
        '1',
        ADMIN_SESSION_SECONDS
      );

    return {
      success: true,
      token: token,
      expiresIn: ADMIN_SESSION_SECONDS
    };

  } catch (error) {
    return {
      success: false,
      error: String(error.message || error)
    };
  }
}


// =====================================================
// ADMINISTRADOR — VALIDAR SESSÃO
// =====================================================

function isAdminSession_(token) {
  if (!token) {
    return false;
  }

  var value =
    CacheService
      .getScriptCache()
      .get('DRUMSCORE_ADMIN_' + token);

  return value === '1';
}


// =====================================================
// ADMINISTRADOR — VERIFICAR SESSÃO
// =====================================================

function apiCheckAdminSession(token) {
  return {
    success: true,
    authenticated: isAdminSession_(token)
  };
}


// =====================================================
// ADMINISTRADOR — LOGOUT
// =====================================================

function apiAdminLogout(token) {
  if (token) {
    CacheService
      .getScriptCache()
      .remove('DRUMSCORE_ADMIN_' + token);
  }

  return {
    success: true
  };
}


// =====================================================
// ADMINISTRADOR — SALVAMENTO PROTEGIDO
// =====================================================

function apiSaveDataAdmin(data, token) {
  try {

    if (!isAdminSession_(token)) {
      return {
        success: false,
        authRequired: true,
        error: 'Sessão do administrador inválida ou expirada.'
      };
    }

    if (!data || typeof data !== 'object') {
      throw new Error('Dados inválidos.');
    }

    if (!Array.isArray(data.songs)) {
      throw new Error('Biblioteca de músicas inválida.');
    }

    data = normalizeData_(data);

    writeData_(data);

    return {
      success: true,
      kitPreset: data.settings.kitPreset
    };

  } catch (error) {
    console.error(error);

    return {
      success: false,
      error: String(error.message || error)
    };
  }
}
