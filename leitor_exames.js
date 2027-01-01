/* =========================================================================
   MALUBOOK UNIFICADO — LEITOR & FORMATADOR UNIVERSAL DE EXAMES (v7 CALIBRADO)
   - Camada 1 (Offline Imediato): Parser Multi-Layout calibrado para:
     • Grupo Fleury (Fleury, a+, Alta — blocos 2 colunas + descarte Evolutivo)
     • Rede Dasa (Delboni, Lavoisier, SalomãoZoppi) & Apoio (Pardini, DB, Sabin)
     • Clínicas & SUS (Dr. Consulta, Afya, Tasy, SoulMV, Matrix, Hospub/AGHUse)
     • Isolamento seguro de Urina Tipo I (EAS) multilinha + Diferencial % vs /mm³
   - Camada 2 (OCR Local no Navegador): PDF.js com reconstrução espacial por
     coordenadas (X/Y) + Tesseract.js PT-BR com realce de contraste (até 15 págs)
   - Camada 3 (IA Multimodal Gemini — INTOCADA): Ponte /.netlify/functions/analisar
     (PIN 0400) ou API Key local, lendo Fotos e PDFs multipágina
   - Gerador Elástico para a Devolutiva Visual (respeita VR do próprio laudo!)
   ========================================================================= */
(function(){
'use strict';

function tocarPim(){
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1320, ctx.currentTime + 0.12);
    gain.gain.setValueAtTime(0.16, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.36);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.36);
  } catch(e){}
}

function todayBR(){
  const d = new Date();
  const pad = n => String(n).padStart(2,'0');
  return `${pad(d.getDate())}/${pad(d.getMonth()+1)}/${d.getFullYear()}`;
}

function normalizeDate(str){
  if (!str) return todayBR();
  const m = String(str).match(/(\d{2})\/(\d{2})\/(\d{2,4})/);
  if (!m) return todayBR();
  const yr = m[3].length === 2 ? '20' + m[3] : m[3];
  return `${m[1]}/${m[2]}/${yr}`;
}

function fmtBR(v){
  if (v == null || v === '') return '';
  const s = String(v).trim().replace(/\s+/g, ' ');
  // Preserva ponto de milhar brasileiro (ex.: 4.220 / 244.000 / 1.060) sem trocar por vírgula!
  if (/^[<>]?\s*-?[1-9]\d{0,2}(?:\.\d{3})+$/.test(s)) return s;
  return s.replace(/^([<>]?\s*-?\d+)\.(\d+)$/, '$1,$2');
}

function toNum(v){
  if (v == null || v === '') return NaN;
  const s = String(v).replace(/\.(?=\d{3}(?:\D|$))/g, '').replace(',', '.');
  const m = s.match(/-?\d+(?:\.\d+)?/);
  return m ? parseFloat(m[0]) : NaN;
}

function grabVal(raw, patterns){
  for (const re of patterns) {
    const m = raw.match(re);
    if (m && m[1]) return m[1].trim();
  }
  return '';
}

// Extrai data real da coleta/ficha ignorando Data de Nascimento, Impresso em ou datas de notas bibliográficas
function extractReportDate(txt, customDate){
  const customNorm = customDate ? normalizeDate(customDate) : '';
  const today = todayBR();
  // Se o usuário digitou manualmente uma data diferente de hoje, respeita a escolha manual
  if (customNorm && customNorm !== today) return customNorm;

  const priorityPatterns = [
    /(?:recebido\s*\/?\s*coletado\s+em|data\s+d[ae]\s+coleta|coletado\s+em|data\s+d[ae]\s+ficha|data\s+do\s+exame|data\s+d[eo]\s+atendimento|data\s+de\s+entrada|data\s+do\s+cadastro)[^\d\n]{0,22}(\d{2}\/\d{2}\/\d{2,4})/i,
    /\bcoleta\s*[:\-]\s*(\d{2}\/\d{2}\/\d{2,4})/i
  ];
  const foundPriority = grabVal(txt, priorityPatterns);
  if (foundPriority) return normalizeDate(foundPriority);

  // Busca secundária linha a linha excluindo nascimento, impressão e liberação
  const lines = String(txt || '').split('\n');
  for (const ln of lines) {
    if (/(?:nascimento|\bdn\b|\bnasc\b|impresso\s+em|desde\s+\d|refer[eê]ncia\s+desde)/i.test(ln)) continue;
    const m = ln.match(/(?:data|emiss[aã]o|cadastro)[^\d\n]{0,16}(\d{2}\/\d{2}\/20\d{2})/i);
    if (m && m[1]) return normalizeDate(m[1]);
  }
  return customNorm || today;
}

// Limpeza estrutural: remove rodapés/notas metodológicas, glicemia estimada da A1C, histórico evolutivo e une títulos quebrados
function cleanReportText(raw){
  let t = String(raw || '')
    .replace(/\u00a0/g, ' ')
    .replace(/\u00ad/g, '-')
    .replace(/[–—−]/g, '-')
    .replace(/\r\n?/g, '\n')
    .replace(/[웅응]/g, '%');

  const evoMatch = t.match(/\n\s*(?:LAUDO|QUADRO|MAPA|HIST[OÓ]RICO)\s+EVOLUTIVO\b/i);
  if (evoMatch && evoMatch.index > 220) {
    t = t.slice(0, evoMatch.index);
  }

  t = t.replace(/Esse\s+valor\s+de\s+hemoglobina\s+glicada\s+corresponde[\s\S]{0,130}?mg\/dL\.?/gi, '');
  t = t.replace(/glicemia\s+m[eé]dia\s+estimada[^\n]{0,50}\d+[.,]?\d*\s*mg\/dL/gi, '');

  const outLines = [];
  const rawLines = t.split('\n');
  let skippingNote = false;
  let skippingHistory = false;

  const hasUpcomingMethodOrResult = (fromIdx) => {
    let seenNonEmpty = 0;
    for (let k = fromIdx + 1; k < rawLines.length && seenNonEmpty < 4; k++) {
      const sk = rawLines[k].trim();
      if (!sk) continue;
      seenNonEmpty++;
      if (/^(?:material|m[eé]todo|metodologia|resultado\b)/i.test(sk)) return true;
    }
    return false;
  };

  const isNewSectionLine = (s, idx) => {
    if (!s) return false;
    if (/^(?:RECEBIDO\/COLETADO|HEMOGRAMA|ERITROGRAMA|LEUCOGRAMA|S[EÉ]RIE\s+BRANCA|PLAQUETAS|URINA\s+TIPO|SUM[AÁ]RIO\s+DE\s+URINA|UROCULTURA|HEMOCULTURA|GASOMETRIA)/i.test(s)) return true;
    if (/^[A-ZÀ-Ÿ0-9][A-ZÀ-Ÿ0-9\s\-()/.,+]{2,74},\s*(?:soro|sangue(?:\s+total)?|plasma|urina\b|fezes|l[ií]quor|saliva|dosagem|horm[oô]nio|sorologia)/i.test(s)) return true;
    if (/^[A-ZÀ-Ÿ0-9][A-ZÀ-Ÿ0-9\s\-()]{3,55}\s*[.:=-]{3,}\s*[<>]?\s*\d/.test(s)) return true;
    if (/^[A-ZÀ-Ÿ0-9][A-ZÀ-Ÿ0-9\s\-().\/,+]{2,68}$/i.test(s) && !/[.;]$/.test(s) && hasUpcomingMethodOrResult(idx)) return true;
    return false;
  };

  for (let i = 0; i < rawLines.length; i++) {
    const rawLn = rawLines[i];
    const s = rawLn.trim();
    if (!s) {
      if (skippingHistory) skippingHistory = false;
      outLines.push('');
      continue;
    }
    if (isNewSectionLine(s, i)) {
      skippingNote = false;
      skippingHistory = false;
    }
    if (/^(?:NOTA\s*(?:\(\d+\)|\d+)?\s*:|Ref\.?\s*:|Refer[eê]ncias?\s*:|Padr[aã]o\s+de\s+refer[eê]ncia\s*:)/i.test(s)) {
      skippingNote = true;
      continue;
    }
    if (/^(?:Resultados?\s+Anteriores?|[UÚ]ltimos?\s+Resultados?|Hist[oó]rico\s+de\s+Resultados?)\s*:?/i.test(s)) {
      skippingHistory = true;
      continue;
    }
    // Rodapé de assinatura/liberação encerra imediatamente qualquer bloco de Nota p/ nunca engolir o próximo exame!
    if (/^(?:Respons[aá]vel\s+m[eé]dico\s*:|RESPONS[AÁ]VEL\s*:|Liberado\s+em\s*:|Exame\s+liberado\s+de\s+acordo|Assinatura\s+digital\s+avan[cç]ada|A\s+interpreta[cç][aã]o\s+do\s+resultado|CRM\s*:\s*\d+\s*-\s*RESPONS[AÁ]VEL|Al[oô]\s+a\+|amaissaude\.com|fleury\.com|delboniauriemo\.com|lavoisier\.com|Avenida\s+[^\n]+Impresso\s+em)/i.test(s)) {
      skippingNote = false;
      continue;
    }
    if (skippingNote || skippingHistory) continue;
    outLines.push(rawLn);
  }

  // Une títulos quebrados em 2 linhas no Hemograma (ex: "Volume plaquetário\nmédio 10,9 fL" ou "CONCENTRAÇÃO DE HEMOGLOBINA\nCORPUSCULAR MÉDIA: 34,5")
  const joined = [];
  for (let i = 0; i < outLines.length; i++) {
    const cur = outLines[i].trim();
    const nxt = (i + 1 < outLines.length) ? outLines[i + 1].trim() : '';
    if (
      cur && nxt &&
      !/[:\d,]/.test(cur) &&
      (
        (/(?:\bDE|\bDO|\bDA|\bDOS|\bHEMOGLOBINA|\bVOLUME|\bCONCENTRA[CÇ][AÃ]O|\bCOEFICIENTE)\s*$/i.test(cur) && /^[A-ZÀ-Ÿ0-9\s()\-]{3,42}[:\s]\s*\d/.test(nxt)) ||
        (/\bplaquet[aá]rio$/i.test(cur) && /^m[eé]dio\b/i.test(nxt))
      )
    ) {
      joined.push(cur + ' ' + nxt);
      i++;
    } else {
      joined.push(outLines[i]);
    }
  }
  return joined.join('\n');
}

// Isola bloco multilinha de Urina Tipo I / EAS para resumir corretamente e NÃO contaminar pH / Glicose / Leucócitos do sangue!
function extractAndMaskUrinaBlock(txt){
  const lines = txt.split('\n');
  let startIdx = -1, endIdx = -1;
  for (let i = 0; i < lines.length; i++) {
    const s = lines[i].trim();
    if (/^(?:URINA\s*(?:TIPO\s*)?(?:I|1)\b|SUM[AÁ]RIO\s+DE\s+URINA|\bEAS\b(?:\s*[-–,]\s*urina)?|EXAME\s+QUALITATIVO\s+DE\s+URINA)/i.test(s)) {
      // Se já for resumo em linha única (ex: "Urina 1: leucócitos 20.000, nitrito pos"), não mascarar como bloco multilinha
      const afterColon = s.split(/[:\-]/).slice(1).join(':').trim();
      if (afterColon.length > 18 && !/^urina\b/i.test(afterColon)) continue;
      startIdx = i;
      for (let j = i + 1; j < Math.min(lines.length, i + 48); j++) {
        const sj = lines[j].trim();
        if (j > i + 3 && (
          /^(?:UROCULTURA|HEMOCULTURA|HEMOGRAMA|RECEBIDO\/COLETADO)/i.test(sj) ||
          /^[A-ZÀ-Ÿ0-9][A-ZÀ-Ÿ0-9\s\-()/.,+]{2,68},\s*(?:soro|sangue(?:\s+total)?|plasma|fezes|l[ií]quor)/i.test(sj)
        )) {
          endIdx = j;
          break;
        }
      }
      if (endIdx === -1) endIdx = Math.min(lines.length, i + 38);
      break;
    }
  }
  if (startIdx === -1) return { maskedText: txt, urinaSummary: '' };

  const easBlock = lines.slice(startIdx, endIdx).join('\n');
  const uParts = [];
  const dens = grabVal(easBlock, [/densidade[^\d\n]{0,18}(1[.,]\d{3})/i]);
  const phU = grabVal(easBlock, [/\bph\b[^\d\n]{0,18}(\d(?:[.,]\d+)?)/i]);
  const ptn = grabVal(easBlock, [/prote[ií]nas?\s*[:.\-]?\s*(negativo|ausentes?|positiv[oa]\s*\+*|tra[cç]os|\d+[.,]?\d*\s*mg\/dL|\+{1,4})/i]);
  const gliU = grabVal(easBlock, [/glicose\s*[:.\-]?\s*(negativo|ausentes?|normal|positiv[oa]\s*\+*|\d+[.,]?\d*\s*mg\/dL|\+{1,4})/i]);
  const cet = grabVal(easBlock, [/ceton[aá]s?|corpos\s+cet[oô]nicos\s*[:.\-]?\s*(negativo|ausentes?|positiv[oa]\s*\+*|\+{1,4})/i]);
  const nit = grabVal(easBlock, [/nitritos?\s*[:.\-]?\s*(negativo|positiv[oa]|ausente|presente)/i]);
  const est = grabVal(easBlock, [/esterase\s+leucocit[aá]ria\s*[:.\-]?\s*(negativo|ausente|positiv[oa]\s*\+*|\+{1,4})/i]);
  const leuU = grabVal(easBlock, [/leuc[oó]citos\s*[:.\-]?\s*([<>]?\s*\d{1,3}(?:\.\d{3})+|[<>]?\s*\d+(?:\s*a\s*\d+)?(?:\s*\/campo|\s*p\/c|\s*\/mL)?)/i]);
  const hemU = grabVal(easBlock, [/(?:hem[aá]cias|eritr[oó]citos)\s*[:.\-]?\s*([<>]?\s*\d{1,3}(?:\.\d{3})+|[<>]?\s*\d+(?:\s*a\s*\d+)?(?:\s*\/campo|\s*p\/c|\s*\/mL)?)/i]);
  const bac = grabVal(easBlock, [/(?:bact[eé]rias|flora\s+bacteriana|bacterioscopia)\s*[:.\-]?\s*(ausentes?|raras?|discreta|moderada|aumentada|numerosa|abundante|presentes?)/i]);

  if (dens) uParts.push(`DENS ${dens}`);
  if (phU) uParts.push(`PH ${fmtBR(phU)}`);
  if (ptn) uParts.push(`PTN ${ptn.toUpperCase()}`);
  if (gliU && !/negativo|ausente|normal/i.test(gliU)) uParts.push(`GLIC ${gliU.toUpperCase()}`);
  if (cet && !/negativo|ausente/i.test(cet)) uParts.push(`CETONA ${cet.toUpperCase()}`);
  if (nit) uParts.push(`NITRITO ${nit.toUpperCase()}`);
  if (est && !/negativo|ausente/i.test(est)) uParts.push(`ESTERASE ${est.toUpperCase()}`);
  if (leuU) uParts.push(`LEUCO ${leuU}`);
  if (hemU) uParts.push(`HEM ${hemU}`);
  if (bac) uParts.push(`FLORA ${bac.toUpperCase()}`);

  const kept = lines.slice(0, startIdx).concat([''], lines.slice(endIdx));
  return { maskedText: kept.join('\n'), urinaSummary: uParts.join(' / ') };
}

// Extrator inteligente do diferencial leucocitário: identifica matematicamente qual coluna é % vs /mm³ (Fleury, Dasa, SUS)
function extractSmartDifferential(txt){
  const subtypes = [
    { key:'blastos', re:/^\s*blastos\b/i },
    { key:'promielo', re:/^\s*promiel[oó]citos\b/i },
    { key:'mielo', re:/^\s*miel[oó]citos\b/i },
    { key:'meta', re:/^\s*metamiel[oó]citos\b/i },
    { key:'bast', re:/^\s*(?:bastonetes|bast[oõ]es|\bbast\b)/i },
    { key:'seg', re:/^\s*(?:segmentados|neutr[oó]filos\s+segmentados|\bseg\b)/i },
    { key:'neut', re:/^\s*neutr[oó]filos(?:\s+totais)?\s*(?:[:.\-\s]|\d)/i },
    { key:'linf_atip', re:/^\s*linf[oó]citos\s+(?:at[ií]picos|reativos)\b/i },
    { key:'linf', re:/^\s*(?:linf[oó]citos(?:\s+t[ií]picos)?|\blinf\b)(?!\s*(?:at[ií]p|reativ|cd\d))/i },
    { key:'mono', re:/^\s*(?:mon[oó]citos|\bmono\b)/i },
    { key:'eos', re:/^\s*(?:eosin[oó]filos|\beos\b)/i },
    { key:'baso', re:/^\s*(?:bas[oó]filos|\bbaso\b)/i }
  ];

  const rawRows = {};
  const lines = txt.split('\n');
  for (const line of lines) {
    for (const st of subtypes) {
      if (rawRows[st.key]) continue;
      if (!st.re.test(line)) continue;
      // Remove o nome do subtipo e corta antes da faixa de referência "X a Y"
      let rest = line.replace(st.re, '').replace(/^[\s:.\-]+/, '');
      rest = rest.split(/\s+\d{1,3}(?:[.,]\d+)?\s*(?:a|até|-)\s*\d/i)[0];
      // Verifica se há número explicitamente marcado com %
      const mExplicitPct = rest.match(/(\d{1,3}(?:[.,]\d+)?)\s*%/);
      if (mExplicitPct) {
        rawRows[st.key] = { explicit: mExplicitPct[1], c1: null, c2: null };
        break;
      }
      const nums = rest.match(/\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:,\d+)?/g) || [];
      if (nums.length >= 2) {
        rawRows[st.key] = { explicit: null, c1: nums[0], c2: nums[1] };
      } else if (nums.length === 1) {
        rawRows[st.key] = { explicit: nums[0], c1: null, c2: null };
      }
      break;
    }
  }

  // Decide qual coluna (c1 vs c2) soma ~100%
  const mainKeys = ['bast', 'seg', 'neut', 'linf', 'linf_atip', 'mono', 'eos', 'baso'];
  let sum1 = 0, sum2 = 0, pairCount = 0;
  mainKeys.forEach(k => {
    if (k === 'neut' && rawRows.seg) return;
    const r = rawRows[k];
    if (r && r.c1 != null && r.c2 != null) {
      const v1 = toNum(r.c1), v2 = toNum(r.c2);
      if (!isNaN(v1) && !isNaN(v2)) { sum1 += v1; sum2 += v2; pairCount++; }
    }
  });

  let pickCol = 1;
  if (pairCount >= 2) {
    const d1 = Math.abs(sum1 - 100), d2 = Math.abs(sum2 - 100);
    pickCol = d2 < d1 ? 2 : 1;
  }

  const out = {};
  Object.keys(rawRows).forEach(k => {
    const r = rawRows[k];
    if (r.explicit != null) {
      out[k] = r.explicit;
    } else if (r.c1 != null && r.c2 != null) {
      if (pairCount >= 2) {
        out[k] = pickCol === 1 ? r.c1 : r.c2;
      } else {
        // Fallback individual: coluna com ponto de milhar ou >100 é absoluta (/mm³), a outra é %
        const v1 = toNum(r.c1), v2 = toNum(r.c2);
        if (/\.\d{3}/.test(r.c1) || v1 > 100) out[k] = r.c2;
        else if (/\.\d{3}/.test(r.c2) || v2 > 100) out[k] = r.c1;
        else out[k] = r.c1;
      }
    }
  });
  return out;
}

function parseRawText(raw, customDate){
  const rawStr = String(raw || '');
  const data = extractReportDate(rawStr, customDate);
  const cleaned = cleanReportText(rawStr);
  const { maskedText: txt, urinaSummary } = extractAndMaskUrinaBlock(cleaned);

  // 1. Extração por blocos estruturados (Fleury / a+ / Alta / Dasa / Delboni / Lavoisier / Pardini / Sabin)
  const blockList = (window.EXAM_DICTIONARY && window.EXAM_DICTIONARY.extractStructuredBlocks)
    ? window.EXAM_DICTIONARY.extractStructuredBlocks(txt)
    : [];

  const labRefs = {}; // Guarda { min, max, refStr, unit } extraídos do próprio laudo!
  const blockBySigla = {};
  const extraBlocks = [];

  const siglaToLabKey = {
    'HB':'hb', 'HT':'ht', 'HEM':'hem', 'VCM':'vcm', 'HCM':'hcm', 'CHCM':'chcm', 'RDW':'rdw',
    'LEUCO':'leuco', 'PLAQ':'plaq', 'VPM':'vpm', 'PCR':'pcr', 'VHS':'vhs',
    'NA':'na', 'K':'k', 'CL':'cl', 'CA':'ca', 'CAI':'cai', 'MG':'mg',
    'CR':'cr', 'UR':'ur', 'TGO':'tgo', 'TGP':'tgp', 'GGT':'ggt', 'FA':'fa',
    'BT':'bt', 'BD':'bd', 'BI':'bi', 'ALB':'alb', 'GLIC':'gli', 'HBA1C':'hba1c',
    'TSH':'tsh', 'T4L':'t4l', 'FERRITINA':'ferritina', 'FERRO':'ferro',
    'VIT D':'vitd', 'VIT B12':'b12', 'CT':'ct', 'HDL':'hdl', 'LDL':'ldl', 'TG':'tg',
    'PH':'ph', 'PCO2':'pco2', 'PO2':'po2', 'HCO3':'hco3', 'BE':'be', 'LACT':'lact', 'INR':'inr'
  };

  blockList.forEach(b => {
    if (b.item) {
      const sig = b.item.sigla;
      if (!blockBySigla[sig]) {
        blockBySigla[sig] = b;
        const lk = siglaToLabKey[sig];
        if (lk && (b.min != null || b.max != null || b.refStr)) {
          labRefs[lk] = { min: b.min, max: b.max, refStr: b.refStr, unit: b.unit };
        }
      }
    } else {
      extraBlocks.push(b);
    }
  });

  // 2. Diferencial inteligente (% vs /mm³)
  const diff = extractSmartDifferential(txt);

  // Helper para pegar primeiro do bloco estruturado e depois do regex tabular/inline
  const pickCore = (sigla, regexes) => {
    if (blockBySigla[sigla] && blockBySigla[sigla].valor) return blockBySigla[sigla].valor;
    return grabVal(txt, regexes);
  };

  // Helper que também captura faixa de referência na mesma linha tabular (ex: "HEMOGLOBINA : 14,2 g/dL   11,7 a 14,9")
  const captureTabularRef = (lk, lineRe) => {
    if (labRefs[lk]) return;
    const m = txt.match(lineRe);
    if (m && m[1] && window.EXAM_DICTIONARY && window.EXAM_DICTIONARY.extractRefBounds) {
      const eb = window.EXAM_DICTIONARY.extractRefBounds(m[1]);
      if (eb.min != null || eb.max != null) labRefs[lk] = eb;
    }
  };

  const labs = {
    hem: pickCore('HEM', [/(?:eritr[oó]citos|hem[aá]cias(?:\s+totais)?|\brbc\b)[^\d\n-]{0,28}(\d+[.,]\d+)/i]),
    hb: pickCore('HB', [/(?:hemoglobina(?!(?:\s+glicada|\s+a1c|\s+livre|\s+s\b|\s+f\b|\s+a2|\s+corpuscular))|\bhb\b)[^\d\n-]{0,28}(\d+[.,]\d+|\d+)/i]),
    ht: pickCore('HT', [/(?:hemat[oó]crito|\bht\b|\bhtc\b)[^\d\n-]{0,28}(\d+[.,]\d+|\d+)/i]),
    vcm: pickCore('VCM', [/(?:volume\s+corpuscular\s+m[eé]dio|\bvcm\b)[^\d\n-]{0,28}(\d+[.,]\d+|\d+)/i]),
    hcm: pickCore('HCM', [/(?:(?<!concentra[cç][aã]o\s+de\s+)hemoglobina\s+corpuscular\s+m[eé]dia|\bhcm\b)[^\d\n-]{0,28}(\d+[.,]\d+|\d+)/i]),
    chcm: pickCore('CHCM', [/(?:concentra[cç][aã]o\s+de\s+hemoglobina\s+corpuscular(?:\s+m[eé]dia)?|\bchcm\b)[^\d\n-]{0,28}(\d+[.,]\d+|\d+)/i]),
    rdw: pickCore('RDW', [/(?:coeficiente\s+de\s+varia[cç][aã]o\s+do\s+volume\s+eritrocit[aá]rio\s*(?:\(rdw\))?|\brdw\b(?:[\s-]*cv)?)[^\d\n-]{0,28}(\d+[.,]\d+|\d+)/i]),
    leuco: pickCore('LEUCO', [/(?:leuc[oó]citos(?:\s+totais|\s+globais)?|\bleuco\b|\bwbc\b)[^\d\n-]{0,30}(\d{1,3}(?:\.\d{3})+|\d+[.,]?\d*)/i]),
    bast: diff.bast || grabVal(txt, [/(?:bastonetes|bast[oõ]es|\bbast\b)[^\d\n-]{0,18}(\d+[.,]?\d*)/i]),
    seg: diff.seg || grabVal(txt, [/(?:segmentados|\bseg\b)[^\d\n-]{0,18}(\d+[.,]?\d*)/i]),
    neut: (!diff.seg && diff.neut) ? diff.neut : '',
    linf: diff.linf || grabVal(txt, [/(?:linf[oó]citos(?:\s+t[ií]picos)?|\blinf\b(?!\s*at[ií]p))[^\d\n-]{0,18}(\d+[.,]?\d*)/i]),
    linf_atip: diff.linf_atip || '',
    mono: diff.mono || grabVal(txt, [/(?:mon[oó]citos|\bmono\b)[^\d\n-]{0,18}(\d+[.,]?\d*)/i]),
    eos: diff.eos || grabVal(txt, [/(?:eosin[oó]filos|\beos\b)[^\d\n-]{0,18}(\d+[.,]?\d*)/i]),
    baso: diff.baso || '',
    it: grabVal(txt, [/(?:rela[cç][aã]o\s+i\/t|\bi\/t\b)[^\d\n-]{0,15}(\d+[.,]\d+)/i]),
    plaq: pickCore('PLAQ', [/(?:total\s+de\s+plaquetas|contagem\s+de\s+plaquetas|\bplaquetas\b|\bplaq\b|\bplt\b)[^\d\n-]{0,28}(\d{1,3}(?:\.\d{3})+|\d+)/i]),
    vpm: pickCore('VPM', [/(?:volume\s+plaquet[aá]rio\s+m[eé]dio|\bvpm\b|\bmpv\b)[^\d\n-]{0,24}(\d+[.,]\d+|\d+)/i]),
    pcr: pickCore('PCR', [/(?:prote[ií]na\s+c[\s-]*reativa(?:\s+ultrassens[ií]vel)?|\bpcr\b(?!\s*[-:]?\s*(?:cmv|covid|vsr|influenza|hsv|hiv|tb)))[^\d\n-]{0,28}([<>]?\s*\d+[.,]?\d*)/i]),
    vhs: pickCore('VHS', [/(?:\bvhs\b|hemossedimenta[cç][aã]o)[^\d\n-]{0,22}(\d+[.,]?\d*)/i]),
    na: pickCore('NA', [/(?:s[oó]dio(?:\s+s[eé]rico)?|\bna\+?\b)[^\d\n-]{0,24}(\d{3}(?:[.,]\d+)?)/i]),
    k: pickCore('K', [/(?:pot[aá]ssio(?:\s+s[eé]rico)?|\bk\+?\b)[^\d\n-]{0,24}(\d[.,]\d+)/i]),
    cl: pickCore('CL', [/(?:cloretos?(?:\s+s[eé]ricos?)?|\bcloro\b|\bcl-?\b(?!\s*cr))[^\d\n-]{0,24}(\d{2,3}(?:[.,]\d+)?)/i]),
    ca: pickCore('CA', [/(?:c[aá]lcio(?:\s+total|\s+s[eé]rico)?|\bca\b(?!\s*(?:125|19|15|72|i[oô]nico)))[^\d\n-]{0,24}(\d{1,2}[.,]\d+)/i]),
    cai: pickCore('CAI', [/(?:c[aá]lcio\s+i[oô]nico|c[aá]lcio\s+[il]onizado|\bcai\b|\bica\b)(?:[^\d\n-]{0,28}|(?:\s*\n\s*(?:m[eé]todo|material|resultado|c[aá]lcio)[^\n]*){1,4}\s*)(\d[.,]\d+)/i]),
    mg: pickCore('MG', [/(?:magn[eé]sio(?:\s*\(\s*mg\s*\))?(?:\s*,?\s*soro|\s+s[eé]rico)?)(?:[^\d\n-]{0,28}|(?:\s*\n\s*(?:magn[eé]sio|m[eé]todo|material|coletado|resultado)[^\n]*){1,5}\s*)(\d[.,]\d+)/i, /(?:^|\n)\s*mg(?:\s*2\+|\+\+)?\s*[:=]\s*(\d[.,]\d+)/i]),
    cr: pickCore('CR', [/(?:creatinina(?:\s+s[eé]rica)?|\bcr\b)[^\d\n-]{0,24}(\d+[.,]\d+)/i]),
    ur: pickCore('UR', [/(?:ureia|ur[eé]ia|\bur\b)[^\d\n-]{0,24}(\d+[.,]?\d*)/i]),
    tgo: pickCore('TGO', [/(?:\btgo\b|\bast\b|transaminase\s+oxalac[eé]tica|aspartato\s+amino\s*transferase)[^\d\n-]{0,28}(\d+[.,]?\d*)/i]),
    tgp: pickCore('TGP', [/(?:\btgp\b|\balt\b|transaminase\s+pir[uú]vica|alanina\s+amino\s*transferase)[^\d\n-]{0,28}(\d+[.,]?\d*)/i]),
    ggt: pickCore('GGT', [/(?:gama[\s-]*gt|gama[\s-]*glutamil(?:\s+transferase)?|\bggt\b)[^\d\n-]{0,28}(\d+[.,]?\d*)/i]),
    fa: pickCore('FA', [/(?:fosfatase\s+alcalina|\bfa\b(?!\s*ibrila))[^\d\n-]{0,26}(\d+[.,]?\d*)/i]),
    bt: pickCore('BT', [/(?:bilirrubina\s+total|\bbt\b)[^\d\n-]{0,26}(\d+[.,]?\d*)/i]),
    bd: pickCore('BD', [/(?:bilirrubina\s+(?:direta|conjugada)|\bbd\b)[^\d\n-]{0,26}(\d+[.,]?\d*)/i]),
    bi: pickCore('BI', [/(?:bilirrubina\s+indireta|\bbi\b)[^\d\n-]{0,26}(\d+[.,]?\d*)/i]),
    alb: pickCore('ALB', [/(?:albumina(?:\s+s[eé]rica)?|\balb\b)[^\d\n-]{0,24}(\d[.,]\d+)/i]),
    gli: pickCore('GLIC', [/(?:glicemia(?:\s+de\s+jejum)?|glicose(?:\s+s[eé]rica|\s+plasm[aá]tica|,\s*soro)?|\bglic\b)[^\d\n-]{0,28}(\d+[.,]?\d*)/i]),
    hba1c: pickCore('HBA1C', [/(?:hemoglobina\s+glicada(?:\s*\(a1c\))?|\bhba1c\b|\ba1c\b)[^\d\n-]{0,28}(\d+[.,]\d+)/i]),
    tsh: pickCore('TSH', [/(?:(?:horm[oô]nio\s+)?tire?oestimulante(?:\s*\(tsh\))?|\btsh\b)[^\d\n-]{0,28}(\d+[.,]\d+)/i]),
    t4l: pickCore('T4L', [/(?:tiroxina\s*(?:\(t4\)\s*)?livre|t4[l1]?\s*,?\s*livre|\bt4l\b|\bft4\b)[^\d\n-]{0,28}(\d+[.,]\d+)/i]),
    ferritina: pickCore('FERRITINA', [/ferritina[^\d\n-]{0,28}(\d+[.,]?\d*)/i]),
    ferro: pickCore('FERRO', [/(?:ferro\s+s[eé]rico|\bferro\s*,\s*soro|\bferro\b\s*[:.\-]{2,})[^\d\n-]{0,24}(\d+[.,]?\d*)/i]),
    vitd: pickCore('VIT D', [/(?:25[\s-]*oh[\s-]*vitamina\s*d|25[\s-]*hidroxi[\s-]*vitamina\s*d|vitamina\s*d(?:\s*[-–]?\s*25[\s-]*oh)?|\bvit\.?\s*d\b)(?:\s*\(25-oh\))?(?:[^\d\n-]{0,30}|(?:\s*\n\s*(?:25-hidroxi|m[eé]todo|material|coletado|resultado)[^\n]*){1,5}\s*)(\d+[.,]?\d*)/i]),
    b12: pickCore('VIT B12', [/(?:vitamina\s*b[\s-]*12|cianocobalamina|\bb[\s-]*12\b)(?:\s*,\s*dosagem)?(?:[^\d\n-]{0,30}|(?:\s*\n\s*(?:vitamina|eletroquimio|m[eé]todo|material|coletado|resultado)[^\n]*){1,5}\s*)(\d+[.,]?\d*)/i]),
    ct: pickCore('CT', [/(?:colesterol\s+total|\bct\b)[^\d\n-]{0,26}(\d+[.,]?\d*)/i]),
    hdl: pickCore('HDL', [/(?:hdl[\s-]*colesterol|colesterol\s+hdl|\bhdl\b)[^\d\n-]{0,26}(\d+[.,]?\d*)/i]),
    ldl: pickCore('LDL', [/(?:ldl[\s-]*colesterol|colesterol\s+ldl|\bldl\b)[^\d\n-]{0,26}(\d+[.,]?\d*)/i]),
    tg: pickCore('TG', [/(?:triglic[eé]rides|triglicer[ií]deos|\btg\b)[^\d\n-]{0,26}(\d+[.,]?\d*)/i]),
    ph: pickCore('PH', [/\bph\b(?!\s*(?:urin|fecal))[^\d\n-]{0,16}([67][.,]\d{2})/i]),
    pco2: pickCore('PCO2', [/\bp[acv]?co2\b[^\d\n-]{0,16}(\d+[.,]?\d*)/i]),
    po2: pickCore('PO2', [/\bp[av]?o2\b[^\d\n-]{0,16}(\d+[.,]?\d*)/i]),
    hco3: pickCore('HCO3', [/(?:\bc?hco3-?\b|bicarbonato|\bbic\b)[^\d\n-]{0,16}(\d+[.,]?\d*)/i]),
    be: pickCore('BE', [/(?:\bbe\b|\bcbase\b|base\s+excess)[^\d\n-]{0,16}(-?\d+[.,]?\d*)/i]),
    lact: pickCore('LACT', [/(?:lactato|\b[aá]cido\s+l[aá]tico\b|\blact\b)[^\d\n-]{0,18}(\d+[.,]?\d*)/i]),
    inr: pickCore('INR', [/(?:\binr\b|\brni\b)[^\d\n-]{0,16}(\d+[.,]\d+)/i])
  };

  // Captura referências tabulares do Hemograma / Bioquímica quando na mesma linha
  captureTabularRef('hem', /eritr[oó]citos[^\n]*?\d+[.,]\d+\s*milh[oõ]es\/mm[³3]\s+([^\n]+)/i);
  captureTabularRef('hb', /hemoglobina\s*:[^\n]*?\d+[.,]\d+\s*g\/dL\s+([^\n]+)/i);
  captureTabularRef('ht', /hemat[oó]crito\s*:[^\n]*?\d+[.,]\d+\s*%\s+([^\n]+)/i);
  captureTabularRef('hcm', /hemoglobina\s+corpuscular\s+m[eé]dia\s*:[^\n]*?\d+[.,]\d+\s*pg\s+([^\n]+)/i);
  captureTabularRef('vcm', /volume\s+corpuscular\s+m[eé]dio\s*:[^\n]*?\d+[.,]\d+\s*fL\s+([^\n]+)/i);
  captureTabularRef('chcm', /concentra[cç][aã]o\s+de\s+hemoglobina\s+corpuscular\s+m[eé]dia\s*:[^\n]*?\d+[.,]\d+\s*g\/dL\s+([^\n]+)/i);
  captureTabularRef('rdw', /volume\s+eritrocit[aá]rio\s*\(rdw\)\s*:[^\n]*?\d+[.,]\d+\s*%\s+([^\n]+)/i);
  captureTabularRef('leuco', /leuc[oó]citos\s+\d{1,3}(?:\.\d{3})+\s+([^\n]+)/i);
  captureTabularRef('plaq', /plaquetas\s*:\s*\d{1,3}(?:\.\d{3})+(?:\/mm[³3])?\s+([^\n]+)/i);
  captureTabularRef('vpm', /volume\s+plaquet[aá]rio\s+m[eé]dio\s*:\s*\d+[.,]\d+\s*fL\s+([^\n]+)/i);

  const specials = {
    urina1: urinaSummary || grabVal(cleaned, [/(?:urina\s*(?:tipo\s*)?(?:i|1)|eas|sum[aá]rio\s+de\s+urina)\s*[:\-]\s*([^\n]{3,120})/i]),
    urocultura: grabVal(txt, [/urocultura(?:\s+com\s+antibiograma)?\s*(?:,\s*urina)?\s*(?:\n\s*m[eé]todo[^\n]*)?(?:\n\s*resultado\s*)?[:\-]?\s*([^\n]{3,125})/i]),
    hemocultura: grabVal(txt, [/hemoculturas?(?:\s+automatizada)?\s*[:\-]?\s*([^\n]{3,125})/i]),
    ts: grabVal(txt, [/(?:tipo\s+sangu[ií]neo|tipagem\s+sangu[ií]nea|grupo\s+abo)\s*[:\-]?\s*([ABO]{1,2}\s*(?:positivo|negativo|pos|neg|[+-])?)/i]),
    rh: grabVal(txt, [/(?:fator\s*rh|\brh\b)\s*[:\-]?\s*(positivo|negativo|pos|neg|[+-])/i]),
    coombs: grabVal(txt, [/coombs\s*(?:direto|indireto)?\s*[:\-]?\s*(positivo|negativo|reagente|n[aã]o\s+reagente)/i]),
    tr_hiv: grabVal(txt, [/\bhiv(?:\s*1\s*e\s*2)?\b\s*[:\-]?\s*(reagente|n[aã]o\s+reagente|positivo|negativo|nr|\+|\-)/i]),
    tr_sifilis: grabVal(txt, [/(?:s[ií]filis|vdrl)\s*[:\-]?\s*(reagente(?:\s*1:\d+)?|n[aã]o\s+reagente|positivo|negativo|nr|\+|\-)/i]),
    tr_hepb: grabVal(txt, [/(?:hbsag|hep(?:atite)?\s*b)\s*[:\-]?\s*(reagente|n[aã]o\s+reagente|positivo|negativo|nr|\+|\-)/i]),
    tr_hepc: grabVal(txt, [/(?:anti[\s-]*hcv|hep(?:atite)?\s*c)\s*[:\-]?\s*(reagente|n[aã]o\s+reagente|positivo|negativo|nr|\+|\-)/i])
  };

  const coreSiglas = new Set(Object.keys(siglaToLabKey).concat(['BAST','SEG','LINF','LINF_ATIP','MONO','EOS','BASO','I/T']));
  const matchedSiglas = new Set();
  Object.entries(siglaToLabKey).forEach(([sig, lk]) => { if (labs[lk]) matchedSiglas.add(sig); });
  if (labs.bast) matchedSiglas.add('BAST');
  if (labs.seg || labs.neut) matchedSiglas.add('SEG');
  if (labs.linf) matchedSiglas.add('LINF');
  if (labs.mono) matchedSiglas.add('MONO');
  if (labs.eos) matchedSiglas.add('EOS');
  if (labs.baso) matchedSiglas.add('BASO');
  if (labs.it) matchedSiglas.add('I/T');

  const outros = [];
  const culturasExtras = [];
  const liquidosCito = [];
  const sorologiasExtras = [];

  // Primeiro: adiciona todos os exames não-core vindos de blocos estruturados (Fleury / Dasa / etc.)
  Object.keys(blockBySigla).forEach(sig => {
    if (coreSiglas.has(sig)) return;
    const b = blockBySigla[sig];
    matchedSiglas.add(sig);
    outros.push({
      sigla: b.item.sigla,
      nome: b.item.nome,
      valor: b.valor,
      unit: b.unit || b.item.unit,
      min: b.min != null ? b.min : b.item.min,
      max: b.max != null ? b.max : b.item.max,
      refStr: b.refStr || ''
    });
  });

  // Blocos estruturados de exames raros fora do catálogo
  extraBlocks.forEach(b => {
    if (window.EXAM_DICTIONARY && window.EXAM_DICTIONARY.parseUniversalRef) {
      const u = window.EXAM_DICTIONARY.parseUniversalRef(b.rawTitle, b.valor, b.unit, b.refStr, b.min, b.max);
      if (!matchedSiglas.has(u.sigla)) {
        matchedSiglas.add(u.sigla);
        outros.push(u);
      }
    }
  });

  // Segundo: varre o catálogo amplo (+370 exames) para capturar linhas tabulares/inline restantes
  if (window.EXAM_DICTIONARY && window.EXAM_DICTIONARY.CATALOG) {
    window.EXAM_DICTIONARY.CATALOG.forEach(item => {
      if (coreSiglas.has(item.sigla) || matchedSiglas.has(item.sigla)) return;
      if (item.cat === 'rotina' || item.cat === 'gaso' || item.cat === 'dif') {
        const m = txt.match(item.valRe);
        if (m && m[1]) {
          matchedSiglas.add(item.sigla);
          outros.push({
            sigla: item.sigla,
            nome: item.nome,
            valor: m[1].trim(),
            unit: item.unit,
            min: item.min,
            max: item.max
          });
        }
      } else if (item.cat === 'cultura' && item.sigla !== 'UROCULTURA' && item.sigla !== 'HEMOCULTURA') {
        const mq = txt.match(item.qualRe);
        if (mq && mq[1]) {
          matchedSiglas.add(item.sigla);
          culturasExtras.push(`${item.nome.toUpperCase()}: ${mq[1].trim()}`);
        }
      } else if (item.cat === 'liquido' || item.cat === 'cito' || item.cat === 'urina_fezes') {
        if (item.sigla === 'EAS') return;
        const mq = txt.match(item.qualRe);
        if (mq && mq[1]) {
          matchedSiglas.add(item.sigla);
          liquidosCito.push(`${item.nome.toUpperCase()}: ${mq[1].trim()}`);
        }
      } else if (item.cat === 'soro' && !['HIV','VDRL','HBSAG','ANTI_HCV','COOMBS_D'].includes(item.sigla)) {
        const mq = txt.match(item.qualRe);
        if (mq && mq[1]) {
          matchedSiglas.add(item.sigla);
          sorologiasExtras.push(`${item.sigla} ${mq[1].trim().slice(0, 50)}`);
        }
      }
    });

    // Terceiro: Fallback Universal tabular para qualquer exame raro restante
    const univ = window.EXAM_DICTIONARY.extractUniversalExams(txt, matchedSiglas);
    univ.forEach(u => {
      if (!matchedSiglas.has(u.sigla)) {
        matchedSiglas.add(u.sigla);
        outros.push(u);
      }
    });
  }

  // Exames de Imagem e Funcionais
  const imagens = [];
  const imgRe = /^(rx(?:\s+de)?\s+[a-zçãõáéíóú]+|radiografia[^\n:]{0,35}|usg?[^\n:]{0,35}|ultrassom[^\n:]{0,35}|tc\s+[^\n:]{0,30}|tomografia[^\n:]{0,30}|rm\s+[^\n:]{0,30}|resson[aâ]ncia[^\n:]{0,30}|eco(?:cardiograma)?[^\n:]{0,30}|ecg|eletrocardiograma|eda|endoscopia|colonoscopia|eeg|eletroencefalograma)\s*(?:\((\d{2}\/\d{2}\/\d{2,4})\))?\s*[:\-]\s*(.+)$/i;
  txt.split('\n').forEach(line => {
    const l = line.trim();
    const m = l.match(imgRe);
    if (m) {
      imagens.push({
        tipo: m[1].trim().toUpperCase(),
        data: m[2] ? normalizeDate(m[2]) : data,
        texto: m[3].trim()
      });
    }
  });

  // Exames Pendentes / Em Andamento
  const pendentes = [];
  if (specials.urocultura && /pendente|andamento|aguardando|an[aá]lise/i.test(specials.urocultura)) pendentes.push('UROCULTURA');
  if (specials.hemocultura && /pendente|andamento|aguardando|an[aá]lise/i.test(specials.hemocultura)) pendentes.push('HEMOCULTURA');
  txt.split('\n').forEach(line => {
    if (/(?:pendente|em\s+andamento|aguardando\s+resultado|em\s+an[aá]lise|coletado\s+aguardando)/i.test(line)) {
      const clean = line.replace(/(?:pendente|em\s+andamento|aguardando\s+resultado|em\s+an[aá]lise|coletado\s+aguardando).*/i, '').replace(/[:\-]+$/, '').trim();
      if (clean && clean.length >= 3 && clean.length <= 50) {
        const up = clean.toUpperCase();
        if (!pendentes.includes(up)) pendentes.push(up);
      }
    }
  });

  return { data, labs, labRefs, outros, specials, culturasExtras, liquidosCito, sorologiasExtras, imagens, pendentes };
}

function formatForProntuario(parsed){
  const { data, labs, specials, imagens } = parsed;
  const parts = [];
  if (labs.hb) parts.push(`HB ${fmtBR(labs.hb)}`);
  if (labs.ht) parts.push(`HT ${fmtBR(labs.ht)}${String(labs.ht).includes('%')?'':'%'}`);
  if (labs.vcm) parts.push(`VCM ${fmtBR(labs.vcm)}`);
  if (labs.hcm) parts.push(`HCM ${fmtBR(labs.hcm)}`);
  if (labs.chcm) parts.push(`CHCM ${fmtBR(labs.chcm)}`);
  if (labs.rdw) parts.push(`RDW ${fmtBR(labs.rdw)}${String(labs.rdw).includes('%')?'':'%'}`);

  if (labs.leuco) {
    const dif = [];
    const fmtDif = v => { const n = toNum(v); return (!isNaN(n) && n <= 100 && !String(v).includes('%')) ? fmtBR(v) + '%' : fmtBR(v); };
    if (labs.bast) dif.push(`BAST ${fmtDif(labs.bast)}`);
    if (labs.seg) dif.push(`SEG ${fmtDif(labs.seg)}`);
    else if (labs.neut) dif.push(`NEUT ${fmtDif(labs.neut)}`);
    if (labs.linf) dif.push(`LINF ${fmtDif(labs.linf)}`);
    if (labs.linf_atip) dif.push(`LINF ATÍP ${fmtDif(labs.linf_atip)}`);
    if (labs.mono) dif.push(`MONO ${fmtDif(labs.mono)}`);
    if (labs.eos) dif.push(`EOS ${fmtDif(labs.eos)}`);
    if (labs.baso) dif.push(`BASO ${fmtDif(labs.baso)}`);
    if (labs.it) dif.push(`I/T ${fmtBR(labs.it)}`);
    parts.push(`LEUCO ${labs.leuco}${dif.length ? ' (' + dif.join(' / ') + ')' : ''}`);
  } else if (labs.it) {
    parts.push(`I/T ${fmtBR(labs.it)}`);
  }

  if (labs.plaq) parts.push(`PLAQ ${labs.plaq}`);
  if (labs.vpm) parts.push(`VPM ${fmtBR(labs.vpm)}`);
  if (labs.pcr) parts.push(`PCR ${fmtBR(labs.pcr)}`);
  if (labs.vhs) parts.push(`VHS ${fmtBR(labs.vhs)}`);
  if (labs.na) parts.push(`NA ${fmtBR(labs.na)}`);
  if (labs.k) parts.push(`K ${fmtBR(labs.k)}`);
  if (labs.cl) parts.push(`CL ${fmtBR(labs.cl)}`);
  if (labs.ca) parts.push(`CA ${fmtBR(labs.ca)}`);
  if (labs.cai) parts.push(`CAI ${fmtBR(labs.cai)}`);
  if (labs.mg) parts.push(`MG ${fmtBR(labs.mg)}`);
  if (labs.cr) parts.push(`CR ${fmtBR(labs.cr)}`);
  if (labs.ur) parts.push(`UR ${fmtBR(labs.ur)}`);
  if (labs.tgo) parts.push(`TGO ${fmtBR(labs.tgo)}`);
  if (labs.tgp) parts.push(`TGP ${fmtBR(labs.tgp)}`);
  if (labs.ggt) parts.push(`GGT ${fmtBR(labs.ggt)}`);
  if (labs.fa) parts.push(`FA ${fmtBR(labs.fa)}`);

  if (labs.bt) {
    const bSub = [];
    if (labs.bd) bSub.push(`BD ${fmtBR(labs.bd)}`);
    if (labs.bi) bSub.push(`BI ${fmtBR(labs.bi)}`);
    parts.push(`BT ${fmtBR(labs.bt)}${bSub.length ? ' (' + bSub.join(' / ') + ')' : ''}`);
  }
  if (labs.alb) parts.push(`ALB ${fmtBR(labs.alb)}`);
  if (labs.gli) parts.push(`GLIC ${fmtBR(labs.gli)}`);
  if (labs.hba1c) parts.push(`HBA1C ${fmtBR(labs.hba1c)}${String(labs.hba1c).includes('%')?'':'%'}`);
  if (labs.tsh) parts.push(`TSH ${fmtBR(labs.tsh)}`);
  if (labs.t4l) parts.push(`T4L ${fmtBR(labs.t4l)}`);
  if (labs.ferritina) parts.push(`FERRITINA ${fmtBR(labs.ferritina)}`);
  if (labs.ferro) parts.push(`FERRO ${fmtBR(labs.ferro)}`);
  if (labs.vitd) parts.push(`VIT D ${fmtBR(labs.vitd)}`);
  if (labs.b12) parts.push(`VIT B12 ${fmtBR(labs.b12)}`);
  if (labs.ct) parts.push(`CT ${fmtBR(labs.ct)}`);
  if (labs.hdl) parts.push(`HDL ${fmtBR(labs.hdl)}`);
  if (labs.ldl) parts.push(`LDL ${fmtBR(labs.ldl)}`);
  if (labs.tg) parts.push(`TG ${fmtBR(labs.tg)}`);
  if (labs.inr) parts.push(`INR ${fmtBR(labs.inr)}`);

  const gaso = [];
  if (labs.ph) gaso.push(`PH ${fmtBR(labs.ph)}`);
  if (labs.pco2) gaso.push(`PCO2 ${fmtBR(labs.pco2)}`);
  if (labs.po2) gaso.push(`PO2 ${fmtBR(labs.po2)}`);
  if (labs.hco3) gaso.push(`HCO3 ${fmtBR(labs.hco3)}`);
  if (labs.be) gaso.push(`BE ${fmtBR(labs.be)}`);
  if (labs.lact) gaso.push(`LACT ${fmtBR(labs.lact)}`);
  if (gaso.length) parts.push(`GASO: ${gaso.join(' / ')}`);

  if (Array.isArray(parsed.outros) && parsed.outros.length) {
    parsed.outros.forEach(o => {
      if (o && o.sigla && o.valor) {
        parts.push(`${String(o.sigla).toUpperCase().trim()} ${fmtBR(o.valor)}`);
      }
    });
  }

  const blocks = [];
  if (parts.length) blocks.push(`LAB (${data}): ${parts.join(' / ')}`);

  const uriParts = [];
  if (specials.urina1) uriParts.push(`URINA I (${data}): ${specials.urina1}`);
  if (specials.urocultura) uriParts.push(`UROCULTURA (${data}): ${specials.urocultura.toUpperCase()}`);
  if (uriParts.length) blocks.push(uriParts.join(' / '));

  if (specials.hemocultura) blocks.push(`HEMOCULTURA (${data}): ${specials.hemocultura.toUpperCase()}`);

  (parsed.culturasExtras || []).forEach(c => blocks.push(`CULTURA (${data}): ${c.toUpperCase()}`));
  (parsed.liquidosCito || []).forEach(lc => blocks.push(`${lc} (${data})`));

  if (specials.ts || specials.rh || specials.coombs) {
    const tsLine = [];
    if (specials.ts) tsLine.push(`TIPO SANGUÍNEO ${specials.ts.toUpperCase()}`);
    if (specials.rh) tsLine.push(`RH ${specials.rh.toUpperCase()}`);
    if (specials.coombs) tsLine.push(`COOMBS ${specials.coombs.toUpperCase()}`);
    blocks.push(tsLine.join(' / '));
  }

  const trParts = [];
  if (specials.tr_hiv) trParts.push(`HIV ${specials.tr_hiv.toUpperCase()}`);
  if (specials.tr_sifilis) trParts.push(`SÍFILIS ${specials.tr_sifilis.toUpperCase()}`);
  if (specials.tr_hepb) trParts.push(`HEP B ${specials.tr_hepb.toUpperCase()}`);
  if (specials.tr_hepc) trParts.push(`HEP C ${specials.tr_hepc.toUpperCase()}`);
  (parsed.sorologiasExtras || []).forEach(s => trParts.push(s.toUpperCase()));
  if (trParts.length) blocks.push(`SOROLOGIAS / TR (${data}): ${trParts.join(' / ')}`);

  (imagens || []).forEach(im => {
    if (im && im.tipo && im.texto) {
      blocks.push(`${im.tipo.toUpperCase()} (${im.data || data}): ${im.texto}`);
    }
  });

  if (Array.isArray(parsed.pendentes) && parsed.pendentes.length) {
    blocks.push(`PENDENTES (${data}): ${parsed.pendentes.join(' / ')}`);
  }

  return blocks.join('\n\n');
}

function generateAlerts(parsed, ctx){
  const { data, labs, specials, pendentes } = parsed;
  const alerts = [];
  const ageM = ctx && ctx.ptAgeMonths ? ctx.ptAgeMonths() : 24;
  const isRN = ageM < 1;

  (pendentes || []).forEach(pend => {
    alerts.push({
      sev: 'amber',
      title: `⏳ Exame PENDENTE: ${pend}`,
      msg: `Checar resultado pendente de ${pend} (coletado em ${data}) na passagem/conduta e reavaliar conduta quando liberado.`
    });
  });

  const hb = toNum(labs.hb), leu = toNum(labs.leuco), it = toNum(labs.it), plaq = toNum(labs.plaq),
        pcr = toNum(labs.pcr), na = toNum(labs.na), k = toNum(labs.k), ca = toNum(labs.ca),
        gli = toNum(labs.gli), bt = toNum(labs.bt), bd = toNum(labs.bd), ph = toNum(labs.ph),
        be = toNum(labs.be), lact = toNum(labs.lact), tsh = toNum(labs.tsh),
        ferr = toNum(labs.ferritina), vitd = toNum(labs.vitd), hba1c = toNum(labs.hba1c), cr = toNum(labs.cr);

  if (!isNaN(gli)) {
    if ((isRN && gli < 45) || (!isRN && gli < 70)) {
      alerts.push({ sev:'red', title:`Hipoglicemia (GLIC ${fmtBR(labs.gli)} mg/dL)`, msg:'Corrigir glicemia imediatamente conforme protocolo para faixa etária e reavaliar HGT em 15–30 min.' });
    } else if (gli >= 200) {
      alerts.push({ sev:'red', title:`Hiperglicemia (GLIC ${fmtBR(labs.gli)} mg/dL)`, msg:'Checar cetonas, gasometria e sinais de CAD/descompensação diabética.' });
    }
  }
  if (!isNaN(ca) && ca < 7.5) alerts.push({ sev:'red', title:`Hipocalcemia (CA ${fmtBR(labs.ca)} mg/dL)`, msg:'Avaliar sintomas/QTc/albumina e necessidade de Gluconato de Cálcio 10% EV lento.' });
  if (!isNaN(k) && (k < 3.2 || k >= 5.5)) alerts.push({ sev:'red', title:`Potássio Crítico (K ${fmtBR(labs.k)} mEq/L)`, msg: k >= 5.5 ? 'Hipercalemia: ECG imediato e avaliar proteção miocárdica + shift intracelular!' : 'Hipocalemia importante: repor K+ (corrigindo Mg2+ junto).' });
  if (!isNaN(na) && (na < 130 || na > 150)) alerts.push({ sev:'amber', title:`Distúrbio do Sódio (NA ${fmtBR(labs.na)} mEq/L)`, msg:'Monitorar balanço hídrico e corrigir gradualmente (teto seguro 6–8 mEq/L em 24h na hiponatremia).' });
  if (!isNaN(hb) && ((isRN && hb < 12) || (!isRN && hb < 9.5))) alerts.push({ sev:'red', title:`Anemia Significativa (HB ${fmtBR(labs.hb)} g/dL)`, msg: hb < 7 ? 'Hb < 7 g/dL: avaliar estabilidade hemodinâmica e critério transfusional!' : 'Investigar etiologia e necessidade de reposição.' });
  if ((!isNaN(leu) && (leu < 4000 || leu > 22000)) || (!isNaN(it) && it >= 0.2) || (!isNaN(pcr) && pcr >= 5.0) || (!isNaN(plaq) && (plaq > 1000 ? plaq < 120000 : plaq < 120))) {
    alerts.push({ sev:'red', title:'Alteração Infecciosa / Hematológica', msg:`Revisar LEUCO ${labs.leuco||'-'}, I/T ${labs.it||'-'}, PLAQ ${labs.plaq||'-'}, PCR ${labs.pcr||'-'}.` });
  }
  if (!isNaN(bt) && bt >= 12) alerts.push({ sev:'amber', title:`Hiperbilirrubinemia (BT ${fmtBR(labs.bt)} mg/dL)`, msg:'Em RN, cruzar na curva AAP 2022 / SBP com horas de vida e IG.' });
  if (!isNaN(bd) && bd > 1.0) alerts.push({ sev:'red', title:`Bilirrubina Direta Elevada (BD ${fmtBR(labs.bd)} mg/dL)`, msg:'BD > 1,0 mg/dL exige investigação de colestase / vias biliares!' });
  if ((!isNaN(ph) && ph < 7.28) || (!isNaN(be) && be < -6) || (!isNaN(lact) && lact >= 2.2)) {
    alerts.push({ sev:'red', title:`Acidose / Hiperlactatemia (pH ${labs.ph||'-'}, BE ${labs.be||'-'}, Lact ${labs.lact||'-'})`, msg:'Avaliar perfusão tecidual, ventilação e ânion gap.' });
  }
  if (!isNaN(cr) && cr >= 1.5) alerts.push({ sev:'amber', title:`Creatinina Elevada (CR ${fmtBR(labs.cr)} mg/dL)`, msg:'Calcular ClCr/TFGe, suspender nefrotóxicos e ajustar doses renais de antibióticos.' });
  if (!isNaN(ferr) && ferr < 15) alerts.push({ sev:'amber', title:`Ferritina Baixa (${fmtBR(labs.ferritina)} ng/mL)`, msg:'Estoque de ferro reduzido — avaliar reposição.' });
  if (!isNaN(vitd) && vitd < 20) alerts.push({ sev:'amber', title:`Vitamina D < 20 ng/mL (${fmtBR(labs.vitd)} ng/mL)`, msg:'Avaliar reposição de colecalciferol.' });
  if (!isNaN(tsh) && (tsh > 5.5 || tsh < 0.3)) alerts.push({ sev:'amber', title:`TSH Alterado (${fmtBR(labs.tsh)} mUI/L)`, msg:'Correlacionar com T4 Livre e clínica tireoidiana.' });
  if (!isNaN(hba1c) && hba1c >= 6.5) alerts.push({ sev:'red', title:`HbA1c ≥ 6,5% (${fmtBR(labs.hba1c)}%)`, msg:'Faixa de diabetes ou controle glicêmico acima da meta.' });

  if (specials.coombs && /positivo|reagente/i.test(specials.coombs)) alerts.push({ sev:'red', title:'Coombs POSITIVO', msg:'Risco de hemólise imune — monitorar Hb, reticulócitos e bilirrubinas.' });
  if (specials.tr_hiv && /reagente|positivo|\+/i.test(specials.tr_hiv) && !/n[aã]o/i.test(specials.tr_hiv)) alerts.push({ sev:'red', title:'HIV REAGENTE', msg:'Acionar fluxo de confirmação/profilaxia imediata.' });
  if (specials.tr_sifilis && /reagente|positivo|\+/i.test(specials.tr_sifilis) && !/n[aã]o/i.test(specials.tr_sifilis)) alerts.push({ sev:'red', title:'Sífilis / VDRL REAGENTE', msg:'Avaliar titulação, histórico de tratamento e protocolo de sífilis.' });

  if (alerts.some(a => a.sev === 'red')) tocarPim();
  return alerts;
}

// Cria automaticamente quantas linhas forem necessárias para a Devolutiva Visual, priorizando o VR do próprio laudo!
function buildDevolutivaItems(parsed){
  if (Array.isArray(parsed.devolutiva) && parsed.devolutiva.length) return parsed.devolutiva;
  const { labs } = parsed;
  const labRefs = parsed.labRefs || {};
  const items = [];

  const add = (lk, nome, val, defUnit, defLow, defHigh, obsLow, obsOk, obsHigh) => {
    if (!val) return;
    const rOv = lk ? labRefs[lk] : null;
    const low = (rOv && (rOv.min != null || rOv.max != null)) ? rOv.min : defLow;
    const high = (rOv && (rOv.min != null || rOv.max != null)) ? rOv.max : defHigh;
    const unit = (rOv && rOv.unit) ? rOv.unit : defUnit;
    const n = toNum(val);
    let status = '● No ideal', obs = obsOk;
    if (!isNaN(n)) {
      if (low != null && n < low) { status = '▼ Abaixo do ideal'; obs = obsLow; }
      else if (high != null && n > high) { status = '▲ Acima do ideal'; obs = obsHigh; }
    }
    const refLbl = (rOv && rOv.refStr)
      ? ` (Ref: ${rOv.refStr})`
      : ((low != null && high != null) ? ` (Ref: ${fmtBR(low)}–${fmtBR(high)})` : (high != null ? ` (Ref: <${fmtBR(high)})` : (low != null ? ` (Ref: >${fmtBR(low)})` : '')));
    items.push({ nome, valor: `${fmtBR(val)} ${unit}${refLbl}`.trim(), status, obs });
  };

  add('hem', 'Eritrócitos (Hemácias)', labs.hem, 'milhões/mm³', 3.8, 5.8, 'Contagem um pouco abaixo da faixa — avaliar junto à hemoglobina.', 'Contagem de glóbulos vermelhos adequada.', 'Acima da faixa habitual — avaliar hidratação/índices hematimétricos.');
  add('hb', 'Hemoglobina (Hb)', labs.hb, 'g/dL', 11.0, 16.0, 'Um pouco abaixo do esperado — vamos avaliar anemia e estoques de ferro.', 'Valor adequado, sem sinais de anemia.', 'Acima da faixa habitual — avaliar hidratação/concentração.');
  add('ht', 'Hematócrito (Ht)', labs.ht, '%', 33, 48, 'Abaixo da faixa habitual — acompanhar junto à hemoglobina.', 'Proporção adequada de glóbulos vermelhos.', 'Acima da faixa habitual — reforçar hidratação e acompanhar.');
  add('vcm', 'VCM', labs.vcm, 'fL', 75, 98, 'Glóbulos vermelhos menores (comum na falta de ferro ou traço familiar).', 'Tamanho adequado dos glóbulos vermelhos.', 'Glóbulos vermelhos maiores — avaliar vitaminas B12/ácido fólico.');
  add('hcm', 'HCM', labs.hcm, 'pg', 25, 33, 'Conteúdo de hemoglobina por célula mais baixo — avaliar estoque de ferro.', 'Conteúdo médio de hemoglobina adequado.', 'Discretamente acima da faixa — interpretar junto ao VCM e Hb (sem repercussão isolada se Hb normal).');
  add('chcm', 'CHCM', labs.chcm, 'g/dL', 31, 36, 'Abaixo da faixa habitual.', 'Concentração corpuscular dentro do esperado.', 'Acima da faixa habitual — correlacionar com morfologia eritrocitária.');
  add('rdw', 'RDW', labs.rdw, '%', 11.5, 15.0, 'Dentro do esperado.', 'Uniformidade de tamanho dos glóbulos vermelhos preservada.', 'Maior variação no tamanho das hemácias — correlacionar com ferro e vitaminas.');
  add('leuco', 'Leucócitos (Defesa)', labs.leuco, '/mm³', 3400, 13000, 'Mais baixos — comum após quadros virais ou característica constitucional, acompanhar.', 'Células de defesa em quantidade adequada.', 'Elevados — geralmente reação do corpo a infecção ou inflamação.');
  add('plaq', 'Plaquetas (Coagulação)', labs.plaq, '/mm³', 150000, 450000, 'Abaixo da referência — requer atenção e acompanhamento.', 'Plaquetas em quantidade normal para a coagulação.', 'Elevadas — comum como reação transitória a inflamações.');
  add('vpm', 'Volume Plaquetário Médio (VPM)', labs.vpm, 'fL', 7.2, 12.6, 'Dentro do contexto clínico.', 'Tamanho médio das plaquetas adequado.', 'Plaquetas mais jovens/maiores em circulação — interpretar junto à contagem total.');
  add('ferritina', 'Ferritina (Estoque de Ferro)', labs.ferritina, 'ng/mL', 20, 180, 'Estoque de ferro reduzido — indicado reforço alimentar/suplementação.', 'Estoque de ferro adequado.', 'Acima da referência — pode elevar-se após inflamações recentes.');
  add('ferro', 'Ferro Sérico', labs.ferro, 'mcg/dL', 50, 170, 'Ferro circulante reduzido — avaliar junto à ferritina.', 'Ferro circulante adequado.', 'Oscilação acima da faixa (sofre variação diária com a alimentação; interpretar junto à ferritina).');
  add('vitd', 'Vitamina D (25-OH)', labs.vitd, 'ng/mL', 20, 100, 'Abaixo do ideal — vamos ajustar a suplementação de Vitamina D.', 'Nível adequado para saúde óssea e imunidade.', 'Acima do ideal — reavaliar dose do suplemento.');
  add('b12', 'Vitamina B12', labs.b12, 'pg/mL', 250, 950, 'Abaixo do ideal — avaliar alimentação e reposição.', 'Nível adequado de Vitamina B12.', 'Acima da referência.');
  add('tsh', 'TSH (Tireoide)', labs.tsh, 'mUI/L', 0.45, 5.0, 'Abaixo da referência — correlacionar com T4 Livre.', 'Funcionamento da tireoide dentro do esperado.', 'Um pouco elevado — acompanhar junto ao T4 Livre.');
  add('t4l', 'T4 Livre (Tireoide)', labs.t4l, 'ng/dL', 0.8, 1.8, 'Abaixo da referência — avaliar junto ao TSH.', 'Hormônio tireoidiano em nível adequado.', 'Acima da referência — avaliar junto ao TSH.');
  add('gli', 'Glicemia', labs.gli, 'mg/dL', 70, 99, 'Glicemia mais baixa — atenção ao tempo de jejum e sintomas.', 'Açúcar no sangue dentro da faixa normal.', 'Elevada — requer investigação e acompanhamento.');
  add('hba1c', 'Hemoglobina Glicada (HbA1c)', labs.hba1c, '%', null, 5.6, '', 'Média de açúcar dos últimos 3 meses adequada.', 'Elevada — indica necessidade de ajuste no plano de cuidados.');
  add('ct', 'Colesterol Total', labs.ct, 'mg/dL', null, 190, '', 'Dentro do valor desejável.', 'Elevado — reforçar alimentação equilibrada e movimento diário.');
  add('hdl', 'Colesterol HDL ("bom")', labs.hdl, 'mg/dL', 40, null, 'Um pouco baixo — atividade física e gorduras boas ajudam a elevar.', 'Bom nível de colesterol protetor.', '');
  add('ldl', 'Colesterol LDL ("ruim")', labs.ldl, 'mg/dL', null, 110, '', 'Dentro da faixa desejável.', 'Elevado — reduzir ultraprocessados/gorduras saturadas e acompanhar.');
  add('tg', 'Triglicérides', labs.tg, 'mg/dL', null, 150, '', 'Dentro do esperado.', 'Elevados — reduzir açúcares simples, sucos e ultraprocessados.');
  add('cr', 'Creatinina (Função Renal)', labs.cr, 'mg/dL', 0.2, 1.2, 'Valor baixo (comum em crianças pequenas).', 'Filtração dos rins dentro do esperado.', 'Elevada — avaliar hidratação e função renal.');
  add('ur', 'Ureia', labs.ur, 'mg/dL', 12, 45, 'Abaixo da faixa habitual.', 'Dentro do esperado.', 'Elevada — pode refletir hidratação ou aporte proteico.');
  add('na', 'Sódio (Na⁺)', labs.na, 'mEq/L', 135, 145, 'Abaixo da referência — avaliar hidratação.', 'Equilíbrio de sódio normal.', 'Acima da referência — avaliar hidratação.');
  add('k', 'Potássio (K⁺)', labs.k, 'mEq/L', 3.5, 5.2, 'Abaixo da referência — avaliar reposição.', 'Nível de potássio normal.', 'Acima da referência — conferir coleta/hidratação.');
  add('ca', 'Cálcio Total', labs.ca, 'mg/dL', 8.5, 10.6, 'Abaixo do esperado — avaliar cálcio e Vitamina D.', 'Nível adequado de cálcio.', 'Acima da faixa habitual.');
  add('cai', 'Cálcio Iônico', labs.cai, 'mmol/L', 1.12, 1.32, 'Abaixo da referência — avaliar equilíbrio do cálcio.', 'Fração ativa do cálcio normal.', 'Acima da referência.');
  add('mg', 'Magnésio', labs.mg, 'mg/dL', 1.7, 2.5, 'Abaixo da referência.', 'Nível adequado de magnésio.', 'Acima da referência.');
  add('tgo', 'TGO / AST (Fígado)', labs.tgo, 'U/L', null, 45, '', 'Enzima hepática dentro da normalidade.', 'Elevada — pode ocorrer após viroses ou medicações; acompanhar.');
  add('tgp', 'TGP / ALT (Fígado)', labs.tgp, 'U/L', null, 45, '', 'Enzima hepática dentro da normalidade.', 'Elevada — acompanhar evolução clínica.');
  add('ggt', 'GGT', labs.ggt, 'U/L', null, 55, '', 'Dentro da normalidade.', 'Elevada — avaliar vias biliares/fígado.');
  add('fa', 'Fosfatase Alcalina', labs.fa, 'U/L', null, 380, '', 'Compatível com a faixa (naturalmente maior na infância/crescimento).', 'Acima da faixa — avaliar crescimento ósseo e fígado.');
  add('bt', 'Bilirrubina Total', labs.bt, 'mg/dL', null, 1.2, '', 'Dentro da faixa esperada.', 'Elevada — avaliar frações e contexto clínico.');
  add('alb', 'Albumina', labs.alb, 'g/dL', 3.5, 5.2, 'Abaixo da referência — avaliar nutrição/inflamação.', 'Nível proteico adequado.', 'Acima da faixa habitual.');
  add('pcr', 'PCR (Inflamação)', labs.pcr, 'mg/dL', null, 0.5, '', 'Sem sinais de inflamação ativa.', 'Elevada — sugere resposta inflamatória ou infecciosa.');
  add('vhs', 'VHS', labs.vhs, 'mm/h', null, 15, '', 'Sem sinais inflamatórios significativos.', 'Elevado — marcador inespecífico de inflamação.');
  add('inr', 'INR (Coagulação)', labs.inr, '', 0.8, 1.2, 'Dentro da faixa.', 'Coagulação dentro da faixa esperada.', 'Alargado — avaliar coagulação/medicações.');

  if (Array.isArray(parsed.outros)) {
    parsed.outros.forEach(o => {
      if (!o || (!o.nome && !o.sigla) || !o.valor) return;
      if (o.status && o.obs) {
        const refTxt = o.refStr ? ` (Ref: ${o.refStr})` : '';
        items.push({ nome: o.nome || o.sigla, valor: `${fmtBR(o.valor)} ${o.unit||''}${refTxt}`.trim(), status: o.status, obs: o.obs });
      } else {
        const n = toNum(o.valor);
        let st = '● No ideal', ob = 'Resultado avaliado e dentro do esperado para o contexto clínico.';
        if (!isNaN(n)) {
          if (o.min != null && n < o.min) { st = '▼ Abaixo do ideal'; ob = 'Abaixo da faixa de referência — vamos avaliar em conjunto com o quadro clínico.'; }
          else if (o.max != null && n > o.max) { st = '▲ Acima do ideal'; ob = 'Acima da faixa de referência — vamos avaliar em conjunto com o quadro clínico.'; }
        }
        const refLbl = o.refStr
          ? ` (Ref: ${o.refStr})`
          : ((o.min != null && o.max != null) ? ` (Ref: ${fmtBR(o.min)}–${fmtBR(o.max)})` : (o.max != null ? ` (Ref: <${fmtBR(o.max)})` : (o.min != null ? ` (Ref: >${fmtBR(o.min)})` : '')));
        items.push({ nome: o.nome || o.sigla, valor: `${fmtBR(o.valor)} ${o.unit || ''}${refLbl}`.trim(), status: st, obs: ob });
      }
    });
  }

  const sp = parsed.specials || {};
  if (sp.urina1) items.push({ nome: 'Urina Tipo I (EAS)', valor: sp.urina1, status: /alterad|nitrito\s*positiv|esterase\s*positiv/i.test(sp.urina1) ? '▲ Acima do ideal' : '● No ideal', obs: 'Análise das características e elementos da urina.' });
  if (sp.urocultura) items.push({ nome: 'Urocultura', valor: sp.urocultura, status: /positiv|crescimento|escherichia|klebsiella|proteus|enterococcus/i.test(sp.urocultura) ? '▲ Acima do ideal' : '● No ideal', obs: 'Pesquisa microbiológica na urina.' });
  (parsed.culturasExtras || []).forEach(c => {
    const idx = c.indexOf(':');
    const k = idx > 0 ? c.slice(0, idx) : 'Cultura';
    const v = idx > 0 ? c.slice(idx + 1) : c;
    items.push({ nome: k.trim(), valor: v.trim(), status: '● No ideal', obs: 'Resultado microbiológico revisado em consulta.' });
  });
  return items;
}

// ===== RECONSTRUTOR ESPACIAL DE PÁGINAS DO PDF.js (SEPARA COLUNAS POR COORDENADA X/Y) =====
function reconstructPdfPageLines(textContent){
  const items = (textContent && textContent.items || [])
    .filter(it => it && typeof it.str === 'string' && it.str.trim().length > 0)
    .map(it => ({
      str: it.str,
      x: (it.transform && it.transform[4]) || 0,
      y: (it.transform && it.transform[5]) || 0,
      w: it.width || (it.str.length * 4.5)
    }));
  if (!items.length) return { isEvolutivo: false, text: '' };

  // Ordena de cima para baixo (Y decrescente no PDF) e da esquerda para a direita (X crescente)
  items.sort((a, b) => (Math.abs(b.y - a.y) > 3.2 ? b.y - a.y : a.x - b.x));

  const rows = [];
  for (const it of items) {
    if (!rows.length || Math.abs(it.y - rows[rows.length - 1].y) > 3.4) {
      rows.push({ y: it.y, tokens: [it] });
    } else {
      rows[rows.length - 1].tokens.push(it);
    }
  }
  rows.forEach(r => r.tokens.sort((a, b) => a.x - b.x));

  const joinTokens = (toks) => {
    let out = '';
    for (let i = 0; i < toks.length; i++) {
      if (i > 0) {
        const prevEnd = toks[i - 1].x + (toks[i - 1].w || 0);
        const gap = toks[i].x - prevEnd;
        out += gap > 22 ? '   ' : (gap > 1.2 ? ' ' : '');
      }
      out += toks[i].str;
    }
    return out.trim();
  };

  const plainPreview = rows.slice(0, 12).map(r => joinTokens(r.tokens)).join('\n');
  const isEvolutivo = /\b(?:LAUDO|QUADRO|MAPA)\s+EVOLUTIVO\b/i.test(plainPreview);

  // Detecta blocos de 2 colunas (RESULTADO à esquerda x < 130 e VALORES DE REFERÊNCIA à direita 155 <= x_ref < 245)
  const outLines = [];
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i];
    const lineTxt = joinTokens(r.tokens);
    const resTok = r.tokens.find(t => /^RESULTADO$/i.test(t.str.trim()) && t.x < 130);
    const refTok = r.tokens.find(t => /^(?:VALORES|VALOR|REFER[EÊ]NCIA)/i.test(t.str.trim()) && t.x >= 155 && t.x < 245);

    if (resTok && refTok && /REFER[EÊ]NCIA/i.test(lineTxt)) {
      const splitX = refTok.x - 14;
      const leftAcc = [], rightAcc = [];
      let j = i + 1;
      for (; j < Math.min(rows.length, i + 18); j++) {
        const rj = rows[j];
        const fullJ = joinTokens(rj.tokens);
        if (/^(?:NOTA\s*(?:\(\d+\))?\s*:|Ref\.?\s*:|Padr[aã]o\s+de\s+refer[eê]ncia|RECEBIDO\/COLETADO|Exame\s+liberado|Assinatura\s+digital)/i.test(fullJ)) break;
        if (/^[A-ZÀ-Ÿ0-9][A-ZÀ-Ÿ0-9\s\-()/.,+]{2,68},\s*(?:soro|sangue|plasma|urina|fezes)/i.test(fullJ)) break;
        const lToks = rj.tokens.filter(t => t.x < splitX);
        const rToks = rj.tokens.filter(t => t.x >= splitX);
        if (lToks.length) leftAcc.push(joinTokens(lToks));
        if (rToks.length) rightAcc.push(joinTokens(rToks));
      }
      if (leftAcc.length) {
        outLines.push(`RESULTADO: ${leftAcc.join(' ')}${rightAcc.length ? ' | VALORES DE REFERÊNCIA: ' + rightAcc.join(' ') : ''}`);
        i = j - 1;
        continue;
      }
    }
    outLines.push(lineTxt);
  }
  return { isEvolutivo, text: outLines.join('\n') };
}

// Realce leve de contraste em Canvas para melhorar OCR local (Tesseract) de fotos de celular
function preprocessImageToCanvas(imgOrCanvas){
  const w = imgOrCanvas.naturalWidth || imgOrCanvas.width;
  const h = imgOrCanvas.naturalHeight || imgOrCanvas.height;
  const canvas = document.createElement('canvas');
  const scale = w < 1500 ? Math.min(2.2, 1750 / Math.max(1, w)) : 1.0;
  canvas.width = Math.round(w * scale);
  canvas.height = Math.round(h * scale);
  const ctx = canvas.getContext('2d');
  ctx.drawImage(imgOrCanvas, 0, 0, canvas.width, canvas.height);
  try {
    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const d = imgData.data;
    for (let i = 0; i < d.length; i += 4) {
      const gray = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
      // Estica contraste preservando meios-tons dos caracteres
      const stretched = gray > 234 ? 255 : (gray < 55 ? 0 : Math.min(255, Math.max(0, (gray - 45) * 1.22)));
      d[i] = d[i + 1] = d[i + 2] = stretched;
    }
    ctx.putImageData(imgData, 0, 0);
  } catch(e){}
  return canvas;
}

// ===== OCR LOCAL NO NAVEGADOR (PDF.js + Tesseract.js PT-BR) =====
function loadScriptOnce(src){
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) return resolve();
    const s = document.createElement('script');
    s.src = src;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error('Biblioteca OCR ainda não salva em cache local (' + src + '). Abra uma vez com conexão ou cole o texto via Ctrl+A.'));
    document.head.appendChild(s);
  });
}

async function readFileOfflineOCR(file, customDate, onProgress){
  const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
  if (isPdf) {
    if (onProgress) onProgress('Lendo layout das páginas do PDF localmente...');
    await loadScriptOnce('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js');
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    const buf = await file.arrayBuffer();
    const pdf = await window.pdfjsLib.getDocument({ data: buf }).promise;

    const pagesData = [];
    for (let p = 1; p <= pdf.numPages; p++) {
      const page = await pdf.getPage(p);
      const tc = await page.getTextContent();
      pagesData.push(reconstructPdfPageLines(tc));
    }
    const hasRegularPages = pagesData.some(pg => !pg.isEvolutivo && pg.text.replace(/\s+/g, '').length > 35);
    const fullText = pagesData
      .filter(pg => !hasRegularPages || !pg.isEvolutivo)
      .map(pg => pg.text)
      .join('\n\n');

    if (fullText.replace(/\s+/g, '').length > 35) {
      const parsed = parseRawText(fullText, customDate);
      parsed.devolutiva = buildDevolutivaItems(parsed);
      return parsed;
    }

    // PDF escaneado como imagem -> renderiza páginas em canvas (até 15 págs) e passa no Tesseract PT-BR!
    await loadScriptOnce('https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js');
    let ocrPdfTxt = '';
    const maxP = Math.min(pdf.numPages, 40);
    for (let p = 1; p <= maxP; p++) {
      if (onProgress) onProgress(`OCR local na página escaneada ${p}/${maxP}...`);
      const page = await pdf.getPage(p);
      const vp = page.getViewport({ scale: 2.0 });
      const canvas = document.createElement('canvas');
      canvas.width = vp.width;
      canvas.height = vp.height;
      await page.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise;
      const sharpCanvas = preprocessImageToCanvas(canvas);
      const r = await window.Tesseract.recognize(sharpCanvas, 'por');
      ocrPdfTxt += ((r && r.data && r.data.text) || '') + '\n';
    }
    if (!ocrPdfTxt.trim()) throw new Error('Não foi possível extrair texto legível do PDF escaneado.');
    const parsedScan = parseRawText(ocrPdfTxt, customDate);
    parsedScan.devolutiva = buildDevolutivaItems(parsedScan);
    return parsedScan;
  }

  if (onProgress) onProgress('Executando OCR local na imagem (Tesseract PT-BR)...');
  await loadScriptOnce('https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js');
  let targetSource = file;
  try {
    const imgUrl = URL.createObjectURL(file);
    const imgEl = await new Promise((res, rej) => {
      const im = new Image();
      im.onload = () => res(im);
      im.onerror = rej;
      im.src = imgUrl;
    });
    targetSource = preprocessImageToCanvas(imgEl);
    URL.revokeObjectURL(imgUrl);
  } catch(e){ targetSource = file; }

  const res = await window.Tesseract.recognize(targetSource, 'por');
  const rawTxt = (res && res.data && res.data.text) || '';
  if (!rawTxt.trim()) throw new Error('OCR local não identificou texto legível nesta foto.');
  const parsed = parseRawText(rawTxt, customDate);
  parsed.devolutiva = buildDevolutivaItems(parsed);
  return parsed;
}

// ===== LEITURA MULTIMODAL COM IA GEMINI (PONTE NETLIFY C/ FATIADOR DE PDF GRANDE OU CHAVE DIRETA) =====
function normalizeParsedAiObj(obj, customDate){
  if (!obj || typeof obj !== 'object') return null;
  obj.data = customDate ? normalizeDate(customDate) : normalizeDate(obj.data);
  obj.labs = Object.assign({}, obj.labs || {});
  obj.specials = Object.assign({}, obj.specials || {});
  obj.imagens = Array.isArray(obj.imagens) ? obj.imagens : [];
  obj.pendentes = Array.isArray(obj.pendentes) ? obj.pendentes : [];
  obj.outros = Array.isArray(obj.outros) ? obj.outros : [];
  obj.culturasExtras = Array.isArray(obj.culturasExtras) ? obj.culturasExtras : [];
  obj.liquidosCito = Array.isArray(obj.liquidosCito) ? obj.liquidosCito : [];
  obj.sorologiasExtras = Array.isArray(obj.sorologiasExtras) ? obj.sorologiasExtras : [];
  return obj;
}

function mergeParsedAiBatches(batches, customDate){
  const base = normalizeParsedAiObj({ data: customDate || '', labs:{}, specials:{}, outros:[], culturasExtras:[], liquidosCito:[], sorologiasExtras:[], imagens:[], pendentes:[], devolutiva:[] }, customDate);
  const seenOutros = new Set();
  const seenDevol = new Set();
  const seenStr = (arr, v) => arr.some(x => String(x).toLowerCase() === String(v).toLowerCase());

  batches.forEach(b => {
    if (!b) return;
    if (b.data && (!base.data || base.data === todayBR())) base.data = b.data;
    Object.entries(b.labs || {}).forEach(([k, v]) => {
      if (v && !base.labs[k]) base.labs[k] = String(v).trim();
    });
    Object.entries(b.specials || {}).forEach(([k, v]) => {
      if (v && !base.specials[k]) base.specials[k] = String(v).trim();
    });
    (b.outros || []).forEach(o => {
      if (!o || (!o.sigla && !o.nome) || !o.valor) return;
      const key = String(o.sigla || o.nome).toUpperCase().trim();
      if (!seenOutros.has(key)) { seenOutros.add(key); base.outros.push(o); }
    });
    (b.culturasExtras || []).forEach(x => { if (x && !seenStr(base.culturasExtras, x)) base.culturasExtras.push(x); });
    (b.liquidosCito || []).forEach(x => { if (x && !seenStr(base.liquidosCito, x)) base.liquidosCito.push(x); });
    (b.sorologiasExtras || []).forEach(x => { if (x && !seenStr(base.sorologiasExtras, x)) base.sorologiasExtras.push(x); });
    (b.pendentes || []).forEach(x => { if (x && !seenStr(base.pendentes, x)) base.pendentes.push(x); });
    (b.imagens || []).forEach(im => { if (im && im.tipo && im.texto) base.imagens.push(im); });
    (b.devolutiva || []).forEach(d => {
      if (!d || !d.nome || !d.valor) return;
      const dk = String(d.nome).toLowerCase().trim();
      if (!seenDevol.has(dk)) { seenDevol.add(dk); base.devolutiva.push(d); }
    });
  });

  if (!base.devolutiva.length) {
    base.devolutiva = buildDevolutivaItems(base);
  }
  return base;
}

async function callGeminiJsonEndpoint({ prompt, extraText, attachments, cleanKey, pinCode }){
  let rawJsonTxt = '';
  if (!cleanKey) {
    const payload = {
      pin: pinCode || (window.MALUBOOK_CONFIG && window.MALUBOOK_CONFIG.PIN_CODE) || '0400',
      tipo: 'exames_json',
      wantJson: true,
      prompt
    };
    if (extraText) payload.texto = extraText;
    if (attachments && attachments.length === 1) {
      payload.arquivo = attachments[0];
      payload.imagem = attachments[0];
    } else if (attachments && attachments.length > 1) {
      payload.arquivos = attachments;
    }

    const resp = await fetch('/.netlify/functions/analisar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const rawResp = await resp.text();
    let j = {};
    try { j = JSON.parse(rawResp); } catch(e){}

    if (!resp.ok) {
      if (resp.status === 503 && (j.codigo === 'NO_API_KEY' || /n[aã]o\s+configurada|n[aã]o\s+injetada/i.test(j.erro || ''))) {
        throw new Error('A chave GEMINI_API_KEY ainda não foi injetada neste deploy do Netlify. No painel do Netlify vá em Deploys -> Trigger deploy -> Clear cache and deploy site.');
      }
      if (resp.status === 504 || resp.status === 408) {
        throw new Error('Tempo limite do servidor Netlify excedido (HTTP 504) ao processar o arquivo.');
      }
      if (resp.status === 413) {
        throw new Error('Arquivo muito pesado para envio único (HTTP 413).');
      }
      if (resp.status === 404) {
        throw new Error('Função /.netlify/functions/analisar não encontrada (HTTP 404). Verifique se a pasta netlify/functions/analisar.js está publicada no GitHub.');
      }
      throw new Error(j.erro || `Falha na leitura via Netlify Function (HTTP ${resp.status}).`);
    }
    rawJsonTxt = j.resultado || '';
  } else {
    const models = ['gemini-2.5-flash', 'gemini-2.5-flash-lite', 'gemini-2.0-flash'];
    const parts = [{ text: prompt }];
    if (extraText) parts.push({ text: 'Texto extraído do laudo:\n' + extraText });
    (attachments || []).forEach(att => {
      const m = String(att).match(/^data:([a-zA-Z0-9.+/-]+);base64,(.+)$/);
      if (m) parts.push({ inline_data: { mime_type: m[1], data: m[2] } });
    });
    const body = {
      contents: [{ parts }],
      generationConfig: { responseMimeType: 'application/json', temperature: 0.1 }
    };
    let data = null, lastErr = 'Falha na API Gemini.';
    for (let i = 0; i < models.length; i++) {
      try {
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${models[i]}:generateContent?key=${encodeURIComponent(cleanKey)}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body)
        });
        const json = await res.json().catch(() => ({}));
        if (res.ok && json && !json.error && Array.isArray(json.candidates) && json.candidates.length) {
          data = json;
          break;
        }
        lastErr = (json && json.error && json.error.message) || `HTTP ${res.status} em ${models[i]}`;
      } catch(e) { lastErr = e.message || String(e); }
    }
    if (!data) throw new Error('IA indisponível no momento (' + lastErr + ').');
    const cParts = (data.candidates[0].content && data.candidates[0].content.parts) || [];
    rawJsonTxt = cParts.filter(p => !p.thought && p.text).map(p => p.text).join('\n').trim() || cParts.map(p => p.text || '').join('\n').trim();
  }

  let txt = String(rawJsonTxt || '').replace(/^```(?:json)?\s*/i, '').replace(/\s*```\s*$/i, '').trim();
  let obj = null;
  try { obj = JSON.parse(txt); } catch(e1) {
    const jm = txt.match(/\{[\s\S]*\}/);
    if (jm) { try { obj = JSON.parse(jm[0]); } catch(e2){} }
  }
  return obj;
}

async function readFileWithGemini(file, apiKey, pinCode, customDate, onProgress){
  if (!navigator.onLine) {
    throw new Error('Sem internet no momento. Clique em "OCR Local Offline" ou cole o texto (Ctrl+A).');
  }
  const cleanKey = String(apiKey || '').trim();
  const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');

  const prompt = `Você é um assistente médico especialista em patologia clínica. Leia TODAS as páginas e TODOS os exames fornecidos (não omita nenhum exame: inclua hematologia, coagulação, bioquímica, função renal/hepática, eletrólitos, gasometria, hormônios, vitaminas, autoimunidade/celíaca/DM1, sorologias/TORCHS, urina, fezes, culturas, citologia/líquidos cavitários e imagem).
REGRAS:
1) Em "labs", para bast/seg/linf/mono/eos, informe o valor em PORCENTAGEM (%) quando disponível.
2) Em "outros", inclua TODOS os exames laboratoriais do documento que não tenham campo próprio em "labs" (ex.: PROLACTINA, DHEA-S, 17-OHP, FSH, LH, ESTRADIOL, TESTOSTERONA, CORTISOL, INSULINA, HOMA-IR, PTH, T3L, ANTI-TPO, TTG-IGA, IGA, ÁCIDO ÚRICO, ÁCIDO FÓLICO, HOMOCISTEÍNA, CERULOPLASMINA, FÓSFORO, SATURAÇÃO TRANSFERRINA, AMILASE, LIPASE, C3, C4, FAN, etc.), com sigla curta em MAIÚSCULO, nome, valor e unidade.
3) Em "culturasExtras" e "liquidosCito", inclua culturas e líquidos/citologia.
4) Em "devolutiva", gere UMA LINHA PARA CADA EXAME DO DOCUMENTO sem resumir nem pular nenhum item, com "nome" amigável, "valor" com unidade e referência do laudo, "status" ("● No ideal", "▼ Abaixo do ideal" ou "▲ Acima do ideal") e "obs" acolhedora e objetiva em 1 frase.
Retorne APENAS JSON válido nesta estrutura:
{
  "data": "DD/MM/YYYY",
  "labs": { "hb":"", "ht":"", "vcm":"", "leuco":"", "bast":"", "seg":"", "linf":"", "mono":"", "eos":"", "it":"", "plaq":"", "pcr":"", "vhs":"", "na":"", "k":"", "cl":"", "ca":"", "cai":"", "mg":"", "cr":"", "ur":"", "tgo":"", "tgp":"", "ggt":"", "fa":"", "bt":"", "bd":"", "bi":"", "alb":"", "gli":"", "hba1c":"", "tsh":"", "t4l":"", "ferritina":"", "ferro":"", "vitd":"", "b12":"", "ct":"", "hdl":"", "ldl":"", "tg":"", "ph":"", "pco2":"", "po2":"", "hco3":"", "be":"", "lact":"", "inr":"" },
  "outros": [ { "sigla":"PROLACTINA", "nome":"Prolactina", "valor":"31,0", "unit":"ng/mL" } ],
  "specials": { "urina1":"", "urocultura":"", "hemocultura":"", "ts":"", "rh":"", "coombs":"", "tr_hiv":"", "tr_sifilis":"", "tr_hepb":"", "tr_hepc":"" },
  "culturasExtras": [],
  "liquidosCito": [],
  "sorologiasExtras": [],
  "imagens": [ { "tipo":"RX TÓRAX", "data":"DD/MM/YYYY", "texto":"resumo objetivo" } ],
  "pendentes": [],
  "devolutiva": [ { "nome":"Nome do exame", "valor":"valor + unid (Ref: ...)", "status":"● No ideal", "obs":"Explicação simples" } ]
}`;

  // Se for PDF grande (> 1,4 MB) ou multipágina escaneado, extrai texto ou fatia em lotes leves JPEG p/ evitar timeout 504 no Netlify!
  if (isPdf && file.size > 1.4 * 1024 * 1024) {
    try {
      if (onProgress) onProgress('Preparando páginas do PDF grande para leitura rápida com IA...');
      await loadScriptOnce('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js');
      window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
      const buf = await file.arrayBuffer();
      const pdf = await window.pdfjsLib.getDocument({ data: buf }).promise;

      const pagesData = [];
      for (let p = 1; p <= pdf.numPages; p++) {
        const page = await pdf.getPage(p);
        const tc = await page.getTextContent();
        pagesData.push(reconstructPdfPageLines(tc));
      }
      const hasRegular = pagesData.some(pg => !pg.isEvolutivo && pg.text.replace(/\s+/g, '').length > 40);
      const pdfTxt = pagesData.filter(pg => !hasRegular || !pg.isEvolutivo).map(pg => pg.text).join('\n\n');

      if (pdfTxt.replace(/\s+/g, '').length > 180) {
        if (onProgress) onProgress('Analisando texto completo do PDF com IA Gemini...');
        const objTxt = await callGeminiJsonEndpoint({ prompt, extraText: pdfTxt.slice(0, 28000), attachments: [], cleanKey, pinCode });
        if (objTxt) {
          const norm = normalizeParsedAiObj(objTxt, customDate);
          if (!norm.devolutiva || !norm.devolutiva.length) norm.devolutiva = buildDevolutivaItems(norm);
          return norm;
        }
      }

      // PDF Escaneado sem texto: renderiza páginas em JPEGs compactos e envia em lotes de 6 páginas
      const totalP = Math.min(pdf.numPages, 40);
      const BATCH_SIZE = 6;
      const batchResults = [];
      for (let startP = 1; startP <= totalP; startP += BATCH_SIZE) {
        const endP = Math.min(totalP, startP + BATCH_SIZE - 1);
        if (onProgress) onProgress(`Lendo páginas ${startP} a ${endP} de ${totalP} com IA Gemini...`);
        const imgs = [];
        for (let p = startP; p <= endP; p++) {
          const page = await pdf.getPage(p);
          const vp1 = page.getViewport({ scale: 1.0 });
          const sc = Math.min(1.65, 1240 / Math.max(1, vp1.width));
          const vp = page.getViewport({ scale: sc });
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(vp.width);
          canvas.height = Math.round(vp.height);
          await page.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise;
          imgs.push(canvas.toDataURL('image/jpeg', 0.76));
        }
        const partObj = await callGeminiJsonEndpoint({ prompt, extraText: '', attachments: imgs, cleanKey, pinCode });
        if (partObj) batchResults.push(normalizeParsedAiObj(partObj, customDate));
      }
      if (batchResults.length) {
        return mergeParsedAiBatches(batchResults, customDate);
      }
    } catch (pdfPrepErr) {
      // Se foi erro explícito da API/chave, propaga a mensagem real; se foi só falha local do PDF.js, tenta envio direto abaixo
      if (/GEMINI_API_KEY|HTTP\s+\d+|PIN\s+inv[aá]lido|n[aã]o\s+encontrada/i.test(pdfPrepErr.message || '')) {
        throw pdfPrepErr;
      }
    }
  }

  const dataUrl = await new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = () => reject(new Error('Falha ao ler arquivo selecionado.'));
    r.readAsDataURL(file);
  });
  const mime = file.type || (isPdf ? 'application/pdf' : 'image/jpeg');
  const b64 = dataUrl.split(',')[1];
  const obj = await callGeminiJsonEndpoint({
    prompt,
    extraText: '',
    attachments: [`data:${mime};base64,${b64}`],
    cleanKey,
    pinCode
  });

  if (!obj || typeof obj !== 'object') {
    throw new Error('A IA não retornou dados estruturados válidos para este arquivo. Use "OCR Local Offline" ou Ctrl+A.');
  }
  const norm = normalizeParsedAiObj(obj, customDate);
  if (!Array.isArray(norm.devolutiva) || !norm.devolutiva.length) {
    norm.devolutiva = buildDevolutivaItems(norm);
  }
  return norm;
}

window.EXAM_READER = {
  tocarPim,
  todayBR,
  normalizeDate,
  parseRawText,
  formatForProntuario,
  generateAlerts,
  buildDevolutivaItems,
  readFileOfflineOCR,
  readFileWithGemini
};
})();
