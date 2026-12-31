exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: JSON.stringify({ erro: 'Método não permitido' }) };
  }
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return {
      statusCode: 503,
      body: JSON.stringify({
        erro: 'Chave GEMINI_API_KEY não configurada no Netlify (Site configuration -> Environment variables).'
      })
    };
  }
  try {
    const body = JSON.parse(event.body || '{}');
    const expectedPin = String(process.env.APP_PIN || '0400').trim();
    if (String(body.pin || '').trim() !== expectedPin) {
      return { statusCode: 401, body: JSON.stringify({ erro: 'PIN inválido.' }) };
    }
    const tipo = body.tipo || 'exame';
    const texto = String(body.prompt || body.texto || '').slice(0, 28000);
    const extraTexto = (body.prompt && body.texto) ? String(body.texto).slice(0, 20000) : '';
    const arquivo = String(body.arquivo || body.imagem || '');

    const promptMap = {
      mrpa: 'Analise estas medidas de PA/MRPA: calcule média aproximada, identifique picos e sugira pontos objetivos de atenção clínica em português (BR).',
      glicemia: 'Analise este diário de glicemia (HGT): destaque média, episódios de hipoglicemia (<70) e hiperglicemia (>180), padrão por horário e pontos de atenção em português (BR).',
      ecg: 'Auxilie na leitura sistemática deste ECG (ritmo, FC, eixo, PR, QRS, ST/T, QTc) como apoio educacional em português (BR).',
      exames_ocr: 'Extraia todos os exames laboratoriais, culturas, citologias e laudos com data DD/MM/AAAA, siglas em maiúsculo separadas por /, diferenciais em % entre parênteses, em português (BR).',
      exame: 'Resuma os principais achados alterados deste exame laboratorial em português (BR), destacando alertas críticos e sugestões de checagem.'
    };

    const isStructuredJson = (tipo === 'exames_json' || Boolean(body.wantJson));
    const parts = [{ text: isStructuredJson ? texto : (promptMap[tipo] || promptMap.exame) }];
    if (!isStructuredJson && texto) {
      parts.push({ text: 'Texto informado:\n' + texto });
    } else if (extraTexto) {
      parts.push({ text: 'Texto complementar:\n' + extraTexto });
    }

    if (arquivo && arquivo.startsWith('data:')) {
      const m = arquivo.match(/^data:([a-zA-Z0-9.+/-]+);base64,(.+)$/);
      if (m) {
        parts.push({ inline_data: { mime_type: m[1], data: m[2] } });
      }
    } else if (body.mime_type && body.base64_data) {
      parts.push({ inline_data: { mime_type: String(body.mime_type), data: String(body.base64_data) } });
    }

    const models = [
      process.env.GEMINI_MODEL,
      'gemini-helium',
      'gemini-3.8-flash',
      'gemini-3.5-flash-lite',
      'gemini-3.5-flash',
      'gemini-2.5-flash'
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
        const json = await res.json();
        if (res.ok && json && Array.isArray(json.candidates) && json.candidates.length) {
          data = json;
          usedModel = model;
          break;
        }
        lastErr = (json && json.error && json.error.message) ? json.error.message : `HTTP ${res.status} em ${model}`;
      } catch (e) {
        lastErr = e.message || String(e);
      }
    }

    if (!data) {
      return { statusCode: 502, body: JSON.stringify({ erro: 'Falha nos modelos Gemini: ' + lastErr }) };
    }

    const candParts = data?.candidates?.[0]?.content?.parts || [];
    let textOut = candParts.filter(p => !p.thought && p.text).map(p => p.text).join('\n').trim();
    if (!textOut) textOut = candParts.map(p => p.text || '').join('\n').trim() || 'Sem resposta da IA.';

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ resultado: textOut, modelo: usedModel })
    };
  } catch (err) {
    return { statusCode: 500, body: JSON.stringify({ erro: 'Erro ao processar análise: ' + err.message }) };
  }
};
