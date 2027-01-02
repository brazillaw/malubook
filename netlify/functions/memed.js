const JSON_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store'
};

// Par de chaves fixo do ambiente de HOMOLOGAÇÃO documentado oficialmente pela Memed (uso server-to-server)
const HOMOLOG_DEFAULT_API_KEY = 'iJGiB4kjDGOLeDFPWMG3no9VnN7Abpqe3w1jEFm6olkhkZD6oSfSmYCm';
const HOMOLOG_DEFAULT_SECRET_KEY = 'Xe8M5GvBGCr4FStKfxXKisRo3SfYKI7KrTMkJpCAstzu2yXVN4av5nmL';

const URLS = {
  homologacao: {
    api: 'https://integrations.api.memed.com.br/v1',
    script: 'https://integrations.memed.com.br/modulos/plataforma.sinapse-prescricao/build/sinapse-prescricao.min.js'
  },
  producao: {
    api: 'https://api.memed.com.br/v1',
    script: 'https://partners.memed.com.br/integration.js'
  }
};

function cleanDigits(v) {
  return String(v || '').replace(/\D+/g, '');
}

function getEnvConfig() {
  const rawEnv = String(process.env.MEMED_ENV || 'homologacao').trim().toLowerCase();
  const isProd = (rawEnv === 'producao' || rawEnv === 'production' || rawEnv === 'prod');
  const envKey = isProd ? 'producao' : 'homologacao';
  const apiUrl = String(process.env.MEMED_API_URL || URLS[envKey].api).trim().replace(/\/+$/, '');
  const scriptUrl = String(process.env.MEMED_SCRIPT_URL || URLS[envKey].script).trim();
  const apiKey = String(process.env.MEMED_API_KEY || (!isProd ? HOMOLOG_DEFAULT_API_KEY : '')).trim();
  const secretKey = String(process.env.MEMED_SECRET_KEY || (!isProd ? HOMOLOG_DEFAULT_SECRET_KEY : '')).trim();
  return { isProd, envKey, apiUrl, scriptUrl, apiKey, secretKey };
}

function buildAuthQuery(cfg) {
  return `api-key=${encodeURIComponent(cfg.apiKey)}&secret-key=${encodeURIComponent(cfg.secretKey)}`;
}

const MEMED_HEADERS = {
  'Accept': 'application/vnd.api+json',
  'Cache-Control': 'no-cache',
  'Content-Type': 'application/json'
};

function extractMemedError(json, status) {
  if (json && Array.isArray(json.errors) && json.errors.length) {
    return json.errors.map(e => e.detail || e.title || JSON.stringify(e)).join(' | ');
  }
  if (json && json.message) return String(json.message);
  return `HTTP ${status} na API Memed.`;
}

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers: JSON_HEADERS, body: JSON.stringify({ ok: false, erro: 'Método não permitido.' }) };
  }

  try {
    const body = JSON.parse(event.body || '{}');
    const envPin = String(process.env.APP_PIN || '').trim();
    const sentPin = String(body.pin || '').trim();
    if (envPin && sentPin !== envPin) {
      return { statusCode: 401, headers: JSON_HEADERS, body: JSON.stringify({ ok: false, codigo: 'BAD_PIN', erro: 'PIN divergente da variável APP_PIN do Netlify.' }) };
    }

    const cfg = getEnvConfig();
    if (!cfg.apiKey || !cfg.secretKey) {
      return {
        statusCode: 503,
        headers: JSON_HEADERS,
        body: JSON.stringify({
          ok: false,
          codigo: 'NO_MEMED_KEYS',
          env: cfg.envKey,
          erro: 'MEMED_ENV está em produção, mas MEMED_API_KEY e/ou MEMED_SECRET_KEY ainda não foram configuradas nas variáveis de ambiente do Netlify.'
        })
      };
    }

    const action = String(body.action || 'get_token').trim();
    const authQ = buildAuthQuery(cfg);

    if (action === 'ping_memed') {
      return {
        statusCode: 200,
        headers: JSON_HEADERS,
        body: JSON.stringify({
          ok: true,
          env: cfg.envKey,
          apiUrl: cfg.apiUrl,
          scriptUrl: cfg.scriptUrl,
          usingCustomKeys: Boolean(process.env.MEMED_API_KEY && process.env.MEMED_SECRET_KEY),
          mensagem: `Function Memed ativa em modo ${cfg.envKey.toUpperCase()} (${cfg.isProd ? 'Produção Real' : 'Homologação/Testes'}).`
        })
      };
    }

    if (action === 'get_token') {
      const idUsuario = String(process.env.MEMED_PRESCRIBER_ID || body.prescriberId || '').trim();
      if (!idUsuario) {
        return {
          statusCode: 400,
          headers: JSON_HEADERS,
          body: JSON.stringify({
            ok: false,
            needsRegistration: true,
            env: cfg.envKey,
            scriptUrl: cfg.scriptUrl,
            erro: 'Informe seu identificador na Memed (ex: CRM+UF como 123456SP ou CPF) em Personalizar -> Integrações, ou cadastre o prescritor.'
          })
        };
      }

      const url = `${cfg.apiUrl}/sinapse-prescricao/usuarios/${encodeURIComponent(idUsuario)}?${authQ}`;
      const res = await fetch(url, { method: 'GET', headers: MEMED_HEADERS });
      const json = await res.json().catch(() => ({}));

      if (!res.ok || !json || !json.data) {
        const errMsg = extractMemedError(json, res.status);
        const notFound = (res.status === 404 || /n[aã]o encontrado|inexistente|not found/i.test(errMsg));
        return {
          statusCode: notFound ? 404 : (res.status || 502),
          headers: JSON_HEADERS,
          body: JSON.stringify({
            ok: false,
            needsRegistration: notFound,
            env: cfg.envKey,
            scriptUrl: cfg.scriptUrl,
            erro: errMsg
          })
        };
      }

      const attrs = (json.data && json.data.attributes) || {};
      const token = attrs.token || '';
      if (!token) {
        return {
          statusCode: 502,
          headers: JSON_HEADERS,
          body: JSON.stringify({
            ok: false,
            env: cfg.envKey,
            statusPrescritor: attrs.status || 'Desconhecido',
            erro: `Prescritor localizado (status: ${attrs.status || 'Em análise'}), porém a API não retornou token ativo.`
          })
        };
      }

      return {
        statusCode: 200,
        headers: JSON_HEADERS,
        body: JSON.stringify({
          ok: true,
          env: cfg.envKey,
          scriptUrl: cfg.scriptUrl,
          token,
          prescritor: {
            id: json.data.id,
            external_id: attrs.external_id || '',
            nome: attrs.nome || '',
            sobrenome: attrs.sobrenome || '',
            status: attrs.status || 'Ativo',
            board: attrs.board || {}
          }
        })
      };
    }

    if (action === 'register_prescriber') {
      const p = body.prescritor || {};
      const cpf = cleanDigits(p.cpf || process.env.MEMED_DOCTOR_CPF);
      const crmNum = cleanDigits(p.board_number);
      const uf = String(p.board_state || 'SP').trim().toUpperCase().slice(0, 2);
      const boardCode = String(p.board_code || 'CRM').trim().toUpperCase();
      const nome = String(p.nome || '').trim();
      const sobrenome = String(p.sobrenome || '').trim();
      const dob = String(p.data_nascimento || process.env.MEMED_DOCTOR_DOB || '').trim();
      const externalId = String(p.external_id || `${boardCode}_${crmNum}${uf}`).trim();

      if (!nome || !sobrenome || cpf.length !== 11 || !crmNum || !uf || !/^\d{2}\/\d{2}\/\d{4}$/.test(dob)) {
        return {
          statusCode: 400,
          headers: JSON_HEADERS,
          body: JSON.stringify({
            ok: false,
            erro: 'Preencha Nome, Sobrenome, CPF (11 dígitos), Número do Conselho, UF e Data de Nascimento (DD/MM/AAAA — exigência RDC 1000/25).'
          })
        };
      }

      const attributes = {
        external_id: externalId,
        nome,
        sobrenome,
        cpf,
        board: { board_code: boardCode, board_number: crmNum, board_state: uf },
        data_nascimento: dob
      };
      if (p.email) attributes.email = String(p.email).trim();
      if (p.telefone) attributes.telefone = cleanDigits(p.telefone);
      if (p.sexo === 'F' || p.sexo === 'M') attributes.sexo = p.sexo;

      const payload = { data: { type: 'usuarios', attributes } };
      const cidId = parseInt(p.cidade_id, 10);
      const espId = parseInt(p.especialidade_id, 10);
      if (cidId > 0 || espId > 0) {
        payload.data.relationships = {};
        if (cidId > 0) payload.data.relationships.cidade = { data: { type: 'cidades', id: cidId } };
        if (espId > 0) payload.data.relationships.especialidade = { data: { type: 'especialidades', id: espId } };
      }

      const url = `${cfg.apiUrl}/sinapse-prescricao/usuarios?${authQ}`;
      const res = await fetch(url, { method: 'POST', headers: MEMED_HEADERS, body: JSON.stringify(payload) });
      const json = await res.json().catch(() => ({}));

      if (!res.ok || !json || !json.data) {
        return {
          statusCode: res.status || 400,
          headers: JSON_HEADERS,
          body: JSON.stringify({ ok: false, env: cfg.envKey, erro: extractMemedError(json, res.status) })
        };
      }

      const attrs = json.data.attributes || {};
      return {
        statusCode: 200,
        headers: JSON_HEADERS,
        body: JSON.stringify({
          ok: true,
          env: cfg.envKey,
          scriptUrl: cfg.scriptUrl,
          token: attrs.token || '',
          prescritor: {
            id: json.data.id,
            external_id: attrs.external_id || externalId,
            nome: attrs.nome || nome,
            sobrenome: attrs.sobrenome || sobrenome,
            status: attrs.status || 'Ativo'
          }
        })
      };
    }

    if (action === 'update_prescriber') {
      const idUsuario = String(process.env.MEMED_PRESCRIBER_ID || body.prescriberId || '').trim();
      const p = body.prescritor || {};
      if (!idUsuario) {
        return { statusCode: 400, headers: JSON_HEADERS, body: JSON.stringify({ ok: false, erro: 'Identificador do prescritor ausente para atualização.' }) };
      }
      const attributes = {};
      if (p.nome) attributes.nome = String(p.nome).trim();
      if (p.sobrenome) attributes.sobrenome = String(p.sobrenome).trim();
      if (p.cpf) attributes.cpf = cleanDigits(p.cpf);
      if (p.data_nascimento) attributes.data_nascimento = String(p.data_nascimento).trim();
      if (p.email) attributes.email = String(p.email).trim();
      if (p.telefone) attributes.telefone = cleanDigits(p.telefone);
      if (p.sexo === 'F' || p.sexo === 'M') attributes.sexo = p.sexo;
      if (p.board_number && p.board_state) {
        attributes.board = {
          board_code: String(p.board_code || 'CRM').trim().toUpperCase(),
          board_number: cleanDigits(p.board_number),
          board_state: String(p.board_state).trim().toUpperCase().slice(0, 2)
        };
      }

      const payload = { data: { type: 'usuarios', attributes } };
      const url = `${cfg.apiUrl}/sinapse-prescricao/usuarios/${encodeURIComponent(idUsuario)}?${authQ}`;
      const res = await fetch(url, { method: 'PATCH', headers: MEMED_HEADERS, body: JSON.stringify(payload) });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        return { statusCode: res.status || 400, headers: JSON_HEADERS, body: JSON.stringify({ ok: false, erro: extractMemedError(json, res.status) }) };
      }
      const attrs = (json && json.data && json.data.attributes) || {};
      return {
        statusCode: 200,
        headers: JSON_HEADERS,
        body: JSON.stringify({ ok: true, env: cfg.envKey, scriptUrl: cfg.scriptUrl, token: attrs.token || '', mensagem: 'Cadastro Memed atualizado com sucesso!' })
      };
    }

    return { statusCode: 400, headers: JSON_HEADERS, body: JSON.stringify({ ok: false, erro: 'Ação desconhecida na Function Memed.' }) };
  } catch (err) {
    return { statusCode: 500, headers: JSON_HEADERS, body: JSON.stringify({ ok: false, erro: 'Erro interno Memed Function: ' + (err.message || String(err)) }) };
  }
};
