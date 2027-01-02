/**
 * MALUBOOK UNIFICADO v9 — GOOGLE APPS SCRIPT (SYNC BIDIRECIONAL + CRIPTOGRAFIA AES-256-GCM + SYNC_TOKEN)
 * Compatível com envelopes criptografados ponta a ponta ({ id, updatedAt, synced, _enc })
 * e proteção opcional por SYNC_TOKEN na URL /exec.
 *
 * COMO ATIVAR O SYNC_TOKEN: Preencha SYNC_TOKEN abaixo com uma senha forte, publique uma
 * "Nova versão" em Implantar -> Gerenciar implantações e digite o mesmo token na aba Sync/Drive!
 */
const FIXED_FOLDER_ID = '1pNKAeZfcWykPSp6nEssCkvCgWjHHE7Hn';
const SYNC_TOKEN = ''; // Recomendado: defina um token secreto aqui e no app para blindar a URL /exec
const DEFAULT_FOLDER_NAME = 'MaluBook_Prontuarios_Fixos';
const DB_FILENAME = 'Neonatologia_Backup_Total.json';
const ALT_FILENAMES = ['Neonatologia_Backup_Total.json', 'MaluBook_Prontuarios_DB.json', 'MaluBook_Database.json'];

function verifySyncToken(sentToken) {
  const expected = String(SYNC_TOKEN || '').trim();
  if (!expected) return true;
  const got = String(sentToken || '').trim();
  if (got.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < expected.length; i++) {
    diff |= (expected.charCodeAt(i) ^ got.charCodeAt(i));
  }
  return diff === 0;
}

function extractFolderId(raw) {
  if (!raw || raw === 'AUTO_PASTA_FIXA') return '';
  const str = String(raw).trim();
  const m = str.match(/[-\w]{25,}/);
  return m ? m[0] : '';
}

function getTargetFolder(rawFolderId) {
  const id = extractFolderId(rawFolderId) || FIXED_FOLDER_ID;
  if (id) {
    try { return DriveApp.getFolderById(id); } catch (e) {}
  }
  const it = DriveApp.getFoldersByName(DEFAULT_FOLDER_NAME);
  if (it.hasNext()) return it.next();
  return DriveApp.createFolder(DEFAULT_FOLDER_NAME);
}

function readCloudPatients(folder) {
  for (let i = 0; i < ALT_FILENAMES.length; i++) {
    const files = folder.getFilesByName(ALT_FILENAMES[i]);
    if (files.hasNext()) {
      try {
        const content = files.next().getBlob().getDataAsString('UTF-8');
        const parsed = JSON.parse(content);
        if (Array.isArray(parsed)) return parsed;
        if (parsed && Array.isArray(parsed.patients)) return parsed.patients;
      } catch (e) {}
    }
  }
  return [];
}

function mergePatientsByTimestamp(cloudList, incomingList, deletedIds) {
  const delSet = new Set(Array.isArray(deletedIds) ? deletedIds : []);
  const map = {};
  (cloudList || []).forEach(p => {
    if (p && p.id && !delSet.has(p.id)) map[p.id] = p;
  });
  (incomingList || []).forEach(p => {
    if (!p || !p.id || delSet.has(p.id)) return;
    const cur = map[p.id];
    if (!cur) {
      map[p.id] = p;
    } else {
      const tNew = new Date(p.updatedAt || 0).getTime() || 0;
      const tCur = new Date(cur.updatedAt || 0).getTime() || 0;
      map[p.id] = (tNew >= tCur) ? p : cur;
    }
  });
  return Object.values(map).sort((a, b) => (new Date(b.updatedAt || 0).getTime() || 0) - (new Date(a.updatedAt || 0).getTime() || 0));
}

function upsertFile(folder, name, content, mimeType) {
  const it = folder.getFilesByName(name);
  if (it.hasNext()) {
    const file = it.next();
    file.setContent(content);
    while (it.hasNext()) { try { it.next().setTrashed(true); } catch (e) {} }
    return file;
  }
  return folder.createFile(name, content, mimeType || MimeType.PLAIN_TEXT);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.tryLock(15000);
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (!verifySyncToken(body.syncToken)) {
      return ContentService.createTextOutput(JSON.stringify({
        ok: false,
        codigo: 'BAD_SYNC_TOKEN',
        erro: 'Acesso negado pelo Google Apps Script: SYNC_TOKEN inválido ou ausente.'
      })).setMimeType(ContentService.MimeType.JSON);
    }

    const folder = getTargetFolder(body.folderId);
    const cloudPts = readCloudPatients(folder);

    if (body.action === 'ping') {
      return ContentService.createTextOutput(JSON.stringify({
        ok: true,
        pasta: folder.getName(),
        totalPacientes: cloudPts.length,
        tokenProtected: Boolean(String(SYNC_TOKEN || '').trim()),
        bidirectional: true,
        patients: cloudPts,
        mensagem: 'Conexão confirmada com a pasta "' + folder.getName() + '" (' + cloudPts.length + ' prontuário(s) na nuvem).'
      })).setMimeType(ContentService.MimeType.JSON);
    }

    if (body.action === 'pull') {
      return ContentService.createTextOutput(JSON.stringify({
        ok: true,
        pasta: folder.getName(),
        totalPacientes: cloudPts.length,
        bidirectional: true,
        patients: cloudPts
      })).setMimeType(ContentService.MimeType.JSON);
    }

    const merged = mergePatientsByTimestamp(cloudPts, body.patients || [], body.deletedIds || []);
    merged.forEach(p => { p.synced = true; });

    upsertFile(folder, DB_FILENAME, JSON.stringify({
      atualizadoEm: new Date().toISOString(),
      versao: 'unificado-2027-v9-e2ee',
      e2ee: Boolean(body.e2ee),
      totalPacientes: merged.length,
      patients: merged
    }, null, 2), MimeType.PLAIN_TEXT);

    if (!body.e2ee && Array.isArray(body.patientReports)) {
      body.patientReports.forEach(rep => {
        if (rep && rep.fileName && rep.content) {
          upsertFile(folder, rep.fileName, rep.content, MimeType.PLAIN_TEXT);
        }
      });
    }

    return ContentService.createTextOutput(JSON.stringify({
      ok: true,
      pasta: folder.getName(),
      totalPacientes: merged.length,
      bidirectional: true,
      patients: merged
    })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({
      ok: false,
      erro: err.message || String(err)
    })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    try { lock.releaseLock(); } catch (e) {}
  }
}
