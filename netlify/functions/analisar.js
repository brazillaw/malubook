const JSON_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store'
};

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers: JSON_HEADERS,
      body: JSON.stringify({ erro: 'Método não permitido.', codigo: 'METHOD_NOT_ALLOWED' })
    };
  }

  const apiKey = String(process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) {
    return {
      statusCode: 503,
      headers: JSON_HEADERS,
      body: JSON.stringify({
        codigo: 'NO_API_KEY',
        erro: 'Variável GEMINI_API_KEY ainda não injetada nesta Function. Se você já cadastrou a chave em Keys and secrets no Netlify, faça um novo deploy ("Deploys -> Trigger deploy -> Clear cache and deploy site") para ativá-la.'
      })
    };
  }

  try {
    const body = JSON.parse(event.body || '{}');
    const envPin = String(process.env.APP_PIN || '').trim();
    const sentPin = String(body.pin || '').trim();
    if (envPin && sentPin !== envPin) {
      return {
        statusCode: 401,
        headers: JSON_HEADERS,
        body: JSON.stringify({ erro: 'PIN divergente da variável APP_PIN configurada no Netlify.', codigo: 'BAD_PIN' })
      };
    }

    if (body.tipo === 'ping_ia') {
      return {
        statusCode: 200,
        headers: JSON_HEADERS,
        body: JSON.stringify({ ok: true, resultado: 'GEMINI_API_KEY ativa e reconhecida pela Function do Netlify!' })
      };
    }

    const tipo = body.tipo || 'exame';
    const texto = String(body.prompt || body.texto || '').slice(0, 32000);
    const extraTexto = (body.prompt && body.texto && body.prompt !== body.texto)
      ? String(body.texto).slice(0, 28000)
      : '';

    const promptMap = {
      mrpa: 'Analise estas medidas de PA/MRPA: calcule média aproximada, identifique picos e sugira pontos objetivos de atenção clínica em português (BR).',
      glicemia: 'Analise este diário de glicemia (HGT): destaque média, episódios de hipoglicemia (<70) e hiperglicemia (>180), padrão por horário e pontos de atenção em português (BR).',
      ecg: 'Auxilie na leitura sistemática deste ECG (ritmo, FC, eixo, PR, QRS, ST/T, QTc) como apoio educacional em português (BR).',
      exames_ocr: 'Extraia todos os exames laboratoriais, culturas, citologias e laudos com data DD/MM/AAAA, siglas em maiúsculo separadas por /, diferenciais em % entre parênteses, em português (BR).',
      pesquisa_clinica: 'Você é um preceptor médico sênior no Brasil (SUS/SBP/SBC/FEBRASGO/MS). Responda à dúvida clínica abaixo de forma objetiva, prática e estruturada em tópicos curtos (conduta, doses habituais com travas de segurança e sinais de alarme), em português (BR).',
      exame: 'Resuma os principais achados alterados deste exame laboratorial em português (BR), destacando alertas críticos e sugestões de checagem.'
    };

    const isStructuredJson = (tipo === 'exames_json' || tipo === 'muc_json' || Boolean(body.wantJson));
    const parts = [{ text: isStructuredJson ? texto : (promptMap[tipo] || promptMap.exame) }];

    if (!isStructuredJson && texto) {
      parts.push({ text: 'Texto informado:\n' + texto });
    } else if (extraTexto) {
      parts.push({ text: 'Texto complementar:\n' + extraTexto });
    }

    if (Array.isArray(body.arquivos) && body.arquivos.length) {
      for (const arq of body.arquivos) {
        if (!arq) continue;
        if (typeof arq === 'string' && arq.startsWith('data:')) {
          const m = arq.match(/^data:([a-zA-Z0-9.+/-]+);base64,(.+)$/);
          if (m) parts.push({ inline_data: { mime_type: m[1], data: m[2] } });
        } else if (arq.mime_type && arq.data) {
          parts.push({ inline_data: { mime_type: String(arq.mime_type), data: String(arq.data) } });
        }
      }
    } else {
      const arquivo = String(body.arquivo || body.imagem || '');
      if (arquivo && arquivo.startsWith('data:')) {
        const m = arquivo.match(/^data:([a-zA-Z0-9.+/-]+);base64,(.+)$/);
        if (m) parts.push({ inline_data: { mime_type: m[1], data: m[2] } });
      } else if (body.mime_type && body.base64_data) {
        parts.push({ inline_data: { mime_type: String(body.mime_type), data: String(body.base64_data) } });
      }
    }

    const models = [
      process.env.GEMINI_MODEL,
      'gemini-2.5-flash',
      'gemini-2.5-flash-lite',
      'gemini-2.0-flash'
    ].filter(Boolean);

    const reqPayload = {
      contents: [{ parts }],
      generationConfig: isStructuredJson
        ? { responseMimeType: 'application/json', temperature: 0.1 }
        : { temperature: 0.2 }
    };

    let data = null;
    let lastErr = 'Sem resposta da API Gemini.';
    let usedModel = '';

    for (let i = 0; i < models.length; i++) {
      const model = models[i];
      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(reqPayload)
          }
        );
        const json = await res.json().catch(() => ({}));
        if (res.ok && json && Array.isArray(json.candidates) && json.candidates.length) {
          data = json;
          usedModel = model;
          break;
        }
        lastErr = (json && json.error && json.error.message)
          ? json.error.message
          : `HTTP ${res.status} no modelo ${model}`;
      } catch (e) {
        lastErr = e.message || String(e);
      }
    }

    if (!data) {
      return {
        statusCode: 502,
        headers: JSON_HEADERS,
        body: JSON.stringify({
          codigo: 'UPSTREAM_ERROR',
          erro: 'Falha na chamada à API Gemini: ' + lastErr
        })
      };
    }

    const candParts = data?.candidates?.[0]?.content?.parts || [];
    let textOut = candParts.filter(p => !p.thought && p.text).map(p => p.text).join('\n').trim();
    if (!textOut) textOut = candParts.map(p => p.text || '').join('\n').trim() || 'Sem resposta da IA.';

    return {
      statusCode: 200,
      headers: JSON_HEADERS,
      body: JSON.stringify({ resultado: textOut, modelo: usedModel })
    };
  } catch (err) {
    return {
      statusCode: 500,
      headers: JSON_HEADERS,
      body: JSON.stringify({
        codigo: 'INTERNAL_ERROR',
        erro: 'Erro interno ao processar análise: ' + err.message
      })
    };
  }
};
