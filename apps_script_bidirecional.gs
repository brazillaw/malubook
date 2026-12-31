/**
 * MALUBOOK UNIFICADO — GOOGLE APPS SCRIPT (SYNC BIDIRECIONAL + PASTA FIXA)
 * Pasta fixa pré-configurada: 1pNKAeZfcWykPSp6nEssCkvCgWjHHE7Hn
 * Compatível com a rota atual (/exec) e com mesclagem automática por data/hora (updatedAt).
 * Para ativar a busca automática de fichas em computadores novos:
 * cole este código no seu projeto do Google Apps Script e clique em
 * Implantar -> Gerenciar implantações -> Editar -> Nova versão -> Implantar.
 */
const FIXED_FOLDER_ID = '1pNKAeZfcWykPSp6nEssCkvCgWjHHE7Hn';
const DEFAULT_FOLDER_NAME = 'MaluBook_Prontuarios_Fixos';
const DB_FILENAME = 'MaluBook_Prontuarios_DB.json';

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
  const files = folder.getFilesByName(DB_FILENAME);
  if (!files.hasNext()) return [];
  try {
    const content = files.next().getBlob().getDataAsString('UTF-8');
    const parsed = JSON.parse(content);
    return Array.isArray(parsed.patients) ? parsed.patients : [];
  } catch (e) {
    return [];
  }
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
      const tNew = new Date(p.updatedAt || 0).getTime();
      const tCur = new Date(cur.updatedAt || 0).getTime();
      map[p.id] = (tNew >= tCur) ? p : cur;
    }
  });
  return Object.values(map).sort((a, b) => new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0));
}

function upsertFile(folder, name, content, mimeType) {
  const it = folder.getFilesByName(name);
  if (it.hasNext()) {
    const file = it.next();
    file.setContent(content);
    return file;
  }
  return folder.createFile(name, content, mimeType || MimeType.PLAIN_TEXT);
}

function doPost(e) {
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const folder = getTargetFolder(body.folderId);

    if (body.action === 'ping') {
      const cloudPts = readCloudPatients(folder);
      return ContentService.createTextOutput(JSON.stringify({
        ok: true,
        pasta: folder.getName(),
        folderId: folder.getId(),
        totalPacientes: cloudPts.length,
        patients: cloudPts,
        mensagem: 'Conexão confirmada com a pasta "' + folder.getName() + '" (' + cloudPts.length + ' prontuário(s) na nuvem).'
      })).setMimeType(ContentService.MimeType.JSON);
    }

    if (body.action === 'pull') {
      const cloudPts = readCloudPatients(folder);
      return ContentService.createTextOutput(JSON.stringify({
        ok: true,
        pasta: folder.getName(),
        folderId: folder.getId(),
        totalPacientes: cloudPts.length,
        patients: cloudPts
      })).setMimeType(ContentService.MimeType.JSON);
    }

    // action === 'sync'
    const cloudPts = readCloudPatients(folder);
    const merged = mergePatientsByTimestamp(cloudPts, body.patients || [], body.deletedIds || []);
    merged.forEach(p => { p.synced = true; });

    upsertFile(folder, DB_FILENAME, JSON.stringify({
      updatedAt: new Date().toISOString(),
      totalPacientes: merged.length,
      patients: merged
    }, null, 2), MimeType.PLAIN_TEXT);

    if (Array.isArray(body.patientReports)) {
      body.patientReports.forEach(rep => {
        if (rep && rep.fileName && rep.content) {
          upsertFile(folder, rep.fileName, rep.content, MimeType.PLAIN_TEXT);
        }
      });
    }

    return ContentService.createTextOutput(JSON.stringify({
      ok: true,
      pasta: folder.getName(),
      folderId: folder.getId(),
      totalPacientes: merged.length,
      patients: merged
    })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({
      ok: false,
      erro: err.message || String(err)
    })).setMimeType(ContentService.MimeType.JSON);
  }
}
