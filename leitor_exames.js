/* =========================================================================
   MALUBOOK UNIFICADO — ETAPA 7A (PARTE 2: LEITOR & FORMATADOR DE EXAMES)
   - Camada 1 (Offline Imediato): Parser Ctrl+A integrado ao Dicionário (+440
     exames) + Extrator Universal + Alerta sonoro ("pim") + Pendências
   - Camada 2 (OCR Local no Navegador): PDF.js (texto nativo + renderização de
     páginas escaneadas) + Tesseract.js PT-BR para fotos e PDFs sem internet
   - Camada 3 (IA Multimodal Gemini): Ponte automática /.netlify/functions/analisar
     (PIN 0400) ou API Key local, lendo Fotos e PDFs multipágina sem omitir itens
   - Gerador Elástico para a Devolutiva Visual (cria quantas linhas forem precisas)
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
  return String(v).trim().replace('.', ',');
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

function parseRawText(raw, customDate){
  const txt = String(raw || '').replace(/\r/g, '\n');
  const dateFound = grabVal(txt, [
    /(?:data|coleta|emiss[aã]o|realiza[cç][aã]o|cadastro)[^\d\n]{0,18}(\d{2}\/\d{2}\/\d{2,4})/i,
    /\b(\d{2}\/\d{2}\/20\d{2})\b/
  ]);
  const data = customDate ? normalizeDate(customDate) : normalizeDate(dateFound);

  const labs = {
    hb: grabVal(txt, [/(?:hemoglobina(?!(?:\s+glicada|\s+a1c|\s+livre|\s+s\b|\s+f\b|\s+a2|\s+corpuscular))|\bhb\b)[^\d\n-]{0,20}(\d+[.,]\d+|\d+)/i]),
    ht: grabVal(txt, [/(?:hemat[oó]crito|\bht\b|\bhtc\b)[^\d\n-]{0,20}(\d+[.,]\d+|\d+)/i]),
    vcm: grabVal(txt, [/\bvcm\b[^\d\n-]{0,15}(\d+[.,]\d+|\d+)/i]),
    leuco: grabVal(txt, [/(?:leuc[oó]citos(?:\s+totais|\s+globais)?|\bleuco\b|\bwbc\b)[^\d\n-]{0,20}(\d{1,3}(?:\.\d{3})+|\d+[.,]?\d*)/i]),
    bast: grabVal(txt, [/(?:bastonetes|bast[oõ]es|\bbast\b)[^\d\n-]{0,15}(\d+[.,]?\d*)/i]),
    seg: grabVal(txt, [/(?:segmentados|\bseg\b)[^\d\n-]{0,15}(\d+[.,]?\d*)/i]),
    linf: grabVal(txt, [/(?:linf[oó]citos(?:\s+t[ií]picos)?|\blinf\b(?!\s*at[ií]p))[^\d\n-]{0,15}(\d+[.,]?\d*)/i]),
    mono: grabVal(txt, [/(?:mon[oó]citos|\bmono\b)[^\d\n-]{0,15}(\d+[.,]?\d*)/i]),
    eos: grabVal(txt, [/(?:eosin[oó]filos|\beos\b)[^\d\n-]{0,15}(\d+[.,]?\d*)/i]),
    it: grabVal(txt, [/(?:rela[cç][aã]o\s+i\/t|\bi\/t\b)[^\d\n-]{0,12}(\d+[.,]\d+)/i]),
    plaq: grabVal(txt, [/(?:plaquetas|\bplaq\b|\bplt\b)[^\d\n-]{0,20}(\d{1,3}(?:\.\d{3})+|\d+)/i]),
    pcr: grabVal(txt, [/(?:prote[ií]na\s+c\s+reativa|\bpcr\b(?!\s*[-:]?\s*(?:cmv|covid|vsr|influenza|hsv|hiv|tb)))[^\d\n-]{0,20}([<>]?\s*\d+[.,]?\d*)/i]),
    vhs: grabVal(txt, [/\bvhs\b[^\d\n-]{0,15}(\d+[.,]?\d*)/i]),
    na: grabVal(txt, [/(?:s[oó]dio(?:\s+s[eé]rico)?|\bna\+?\b)[^\d\n-]{0,18}(\d{3}(?:[.,]\d+)?)/i]),
    k: grabVal(txt, [/(?:pot[aá]ssio(?:\s+s[eé]rico)?|\bk\+?\b)[^\d\n-]{0,18}(\d[.,]\d+)/i]),
    cl: grabVal(txt, [/(?:cloretos?(?:\s+s[eé]ricos?)?|\bcloro\b|\bcl-?\b(?!\s*cr))[^\d\n-]{0,18}(\d{2,3}(?:[.,]\d+)?)/i]),
    ca: grabVal(txt, [/(?:c[aá]lcio(?:\s+total)?|\bca\b(?!\s*(?:125|19|15|i[oô]nico)))[^\d\n-]{0,18}(\d{1,2}[.,]\d+)/i]),
    cai: grabVal(txt, [/(?:c[aá]lcio\s+i[oô]nico|c[aá]lcio\s+ionizado|\bcai\b)[^\d\n-]{0,18}(\d[.,]\d+)/i]),
    mg: grabVal(txt, [/(?:magn[eé]sio|\bmg\b(?!\s*\/))[^\d\n-]{0,18}(\d[.,]\d+)/i]),
    cr: grabVal(txt, [/(?:creatinina(?:\s+s[eé]rica)?|\bcr\b)[^\d\n-]{0,18}(\d+[.,]\d+)/i]),
    ur: grabVal(txt, [/(?:ureia|ur[eé]ia|\bur\b)[^\d\n-]{0,18}(\d+[.,]?\d*)/i]),
    tgo: grabVal(txt, [/(?:\btgo\b|\bast\b)[^\d\n-]{0,18}(\d+[.,]?\d*)/i]),
    tgp: grabVal(txt, [/(?:\btgp\b|\balt\b)[^\d\n-]{0,18}(\d+[.,]?\d*)/i]),
    ggt: grabVal(txt, [/(?:gama[\s-]*gt|\bggt\b)[^\d\n-]{0,18}(\d+[.,]?\d*)/i]),
    fa: grabVal(txt, [/(?:fosfatase\s+alcalina|\bfa\b(?!\s*ibrila))[^\d\n-]{0,18}(\d+[.,]?\d*)/i]),
    bt: grabVal(txt, [/(?:bilirrubina\s+total|\bbt\b)[^\d\n-]{0,18}(\d+[.,]?\d*)/i]),
    bd: grabVal(txt, [/(?:bilirrubina\s+(?:direta|conjugada)|\bbd\b)[^\d\n-]{0,18}(\d+[.,]?\d*)/i]),
    bi: grabVal(txt, [/(?:bilirrubina\s+indireta|\bbi\b)[^\d\n-]{0,18}(\d+[.,]?\d*)/i]),
    alb: grabVal(txt, [/(?:albumina(?:\s+s[eé]rica)?|\balb\b)[^\d\n-]{0,18}(\d[.,]\d+)/i]),
    gli: grabVal(txt, [/(?:glicemia(?:\s+de\s+jejum)?|glicose(?:\s+s[eé]rica)?|\bglic\b)[^\d\n-]{0,20}(\d+[.,]?\d*)/i]),
    hba1c: grabVal(txt, [/(?:hemoglobina\s+glicada|\bhba1c\b|\ba1c\b)[^\d\n-]{0,20}(\d+[.,]\d+)/i]),
    tsh: grabVal(txt, [/\btsh\b[^\d\n-]{0,18}(\d+[.,]\d+)/i]),
    t4l: grabVal(txt, [/(?:t4\s+livre|\bt4l\b)[^\d\n-]{0,18}(\d+[.,]\d+)/i]),
    ferritina: grabVal(txt, [/ferritina[^\d\n-]{0,18}(\d+[.,]?\d*)/i]),
    ferro: grabVal(txt, [/ferro\s+s[eé]rico[^\d\n-]{0,18}(\d+[.,]?\d*)/i]),
    vitd: grabVal(txt, [/(?:25[\s-]*oh[\s-]*vitamina\s*d|25[\s-]*hidroxivitamina\s*d|vitamina\s*d|\bvit\.?\s*d\b)[^\d\n-]{0,22}(\d+[.,]?\d*)/i]),
    b12: grabVal(txt, [/(?:vitamina\s*b12|cianocobalamina|\bb12\b)[^\d\n-]{0,18}(\d+[.,]?\d*)/i]),
    ct: grabVal(txt, [/(?:colesterol\s+total|\bct\b)[^\d\n-]{0,18}(\d+[.,]?\d*)/i]),
    hdl: grabVal(txt, [/\bhdl\b[^\d\n-]{0,18}(\d+[.,]?\d*)/i]),
    ldl: grabVal(txt, [/\bldl\b[^\d\n-]{0,18}(\d+[.,]?\d*)/i]),
    tg: grabVal(txt, [/(?:triglic[eé]rides|triglicer[ií]deos|\btg\b)[^\d\n-]{0,18}(\d+[.,]?\d*)/i]),
    ph: grabVal(txt, [/\bph\b(?!\s*(?:urin|fecal))[^\d\n-]{0,12}([67][.,]\d{2})/i]),
    pco2: grabVal(txt, [/\bpco2\b[^\d\n-]{0,12}(\d+[.,]?\d*)/i]),
    po2: grabVal(txt, [/\bpo2\b[^\d\n-]{0,12}(\d+[.,]?\d*)/i]),
    hco3: grabVal(txt, [/(?:\bhco3\b|bicarbonato|\bbic\b)[^\d\n-]{0,12}(\d+[.,]?\d*)/i]),
    be: grabVal(txt, [/(?:\bbe\b|base\s+excess)[^\d\n-]{0,12}(-?\d+[.,]?\d*)/i]),
    lact: grabVal(txt, [/(?:lactato|\blact\b)[^\d\n-]{0,15}(\d+[.,]?\d*)/i]),
    inr: grabVal(txt, [/(?:\binr\b|\brni\b)[^\d\n-]{0,12}(\d+[.,]\d+)/i])
  };

  const specials = {
    urina1: grabVal(txt, [/(?:urina\s*(?:tipo\s*)?(?:i|1)|eas|sum[aá]rio\s+de\s+urina)\s*[:\-]?\s*([^\n]{2,115})/i]),
    urocultura: grabVal(txt, [/urocultura\s*[:\-]?\s*([^\n]{2,115})/i]),
    hemocultura: grabVal(txt, [/hemoculturas?\s*[:\-]?\s*([^\n]{2,115})/i]),
    ts: grabVal(txt, [/(?:tipo\s+sangu[ií]neo|tipagem\s+sangu[ií]nea|grupo\s+abo)\s*[:\-]?\s*([ABO]{1,2}\s*(?:positivo|negativo|pos|neg|[+-])?)/i]),
    rh: grabVal(txt, [/(?:fator\s*rh|\brh\b)\s*[:\-]?\s*(positivo|negativo|pos|neg|[+-])/i]),
    coombs: grabVal(txt, [/coombs\s*(?:direto|indireto)?\s*[:\-]?\s*(positivo|negativo|reagente|n[aã]o\s+reagente)/i]),
    tr_hiv: grabVal(txt, [/\bhiv(?:\s*1\s*e\s*2)?\b\s*[:\-]?\s*(reagente|n[aã]o\s+reagente|positivo|negativo|nr|\+|\-)/i]),
    tr_sifilis: grabVal(txt, [/(?:s[ií]filis|vdrl)\s*[:\-]?\s*(reagente(?:\s*1:\d+)?|n[aã]o\s+reagente|positivo|negativo|nr|\+|\-)/i]),
    tr_hepb: grabVal(txt, [/(?:hbsag|hep(?:atite)?\s*b)\s*[:\-]?\s*(reagente|n[aã]o\s+reagente|positivo|negativo|nr|\+|\-)/i]),
    tr_hepc: grabVal(txt, [/(?:anti[\s-]*hcv|hep(?:atite)?\s*c)\s*[:\-]?\s*(reagente|n[aã]o\s+reagente|positivo|negativo|nr|\+|\-)/i])
  };

  const coreSiglas = new Set(['HB','HT','VCM','LEUCO','BAST','SEG','LINF','MONO','EOS','I/T','PLAQ','PCR','VHS','NA','K','CL','CA','CAI','MG','CR','UR','TGO','TGP','GGT','FA','BT','BD','BI','ALB','GLIC','HBA1C','TSH','T4L','FERRITINA','FERRO','VIT D','VIT B12','CT','HDL','LDL','TG','PH','PCO2','PO2','HCO3','BE','LACT','INR']);
  const matchedSiglas = new Set();
  Object.entries(labs).forEach(([k, v]) => { if (v) matchedSiglas.add(k.toUpperCase()); });
  if (labs.gli) matchedSiglas.add('GLIC');
  if (labs.vitd) matchedSiglas.add('VIT D');
  if (labs.b12) matchedSiglas.add('VIT B12');
  if (labs.it) matchedSiglas.add('I/T');

  const outros = [];
  const culturasExtras = [];
  const liquidosCito = [];
  const sorologiasExtras = [];

  if (window.EXAM_DICTIONARY && window.EXAM_DICTIONARY.CATALOG) {
    window.EXAM_DICTIONARY.CATALOG.forEach(item => {
      if (coreSiglas.has(item.sigla)) return;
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

    // Fallback Universal p/ qualquer exame fora da lista que traga Resultado + Unidade (+ VR do laudo)
    const univ = window.EXAM_DICTIONARY.extractUniversalExams(txt, matchedSiglas);
    univ.forEach(u => {
      outros.push({
        sigla: u.sigla,
        nome: u.nome,
        valor: u.valor,
        unit: u.unit,
        min: u.min,
        max: u.max,
        refStr: u.refStr,
        status: u.status,
        obs: u.obs
      });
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

  return { data, labs, outros, specials, culturasExtras, liquidosCito, sorologiasExtras, imagens, pendentes };
}

function formatForProntuario(parsed){
  const { data, labs, specials, imagens } = parsed;
  const parts = [];
  if (labs.hb) parts.push(`HB ${fmtBR(labs.hb)}`);
  if (labs.ht) parts.push(`HT ${fmtBR(labs.ht)}${String(labs.ht).includes('%')?'':'%'}`);
  if (labs.vcm) parts.push(`VCM ${fmtBR(labs.vcm)}`);

  if (labs.leuco) {
    const dif = [];
    const fmtDif = v => { const n = toNum(v); return (!isNaN(n) && n <= 100 && !String(v).includes('%')) ? fmtBR(v) + '%' : fmtBR(v); };
    if (labs.bast) dif.push(`BAST ${fmtDif(labs.bast)}`);
    if (labs.seg) dif.push(`SEG ${fmtDif(labs.seg)}`);
    if (labs.linf) dif.push(`LINF ${fmtDif(labs.linf)}`);
    if (labs.mono) dif.push(`MONO ${fmtDif(labs.mono)}`);
    if (labs.eos) dif.push(`EOS ${fmtDif(labs.eos)}`);
    if (labs.it) dif.push(`I/T ${fmtBR(labs.it)}`);
    parts.push(`LEUCO ${labs.leuco}${dif.length ? ' (' + dif.join(' / ') + ')' : ''}`);
  } else if (labs.it) {
    parts.push(`I/T ${fmtBR(labs.it)}`);
  }

  if (labs.plaq) parts.push(`PLAQ ${labs.plaq}`);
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
  if (labs.hba1c) parts.push(`HBA1C ${fmtBR(labs.hba1c)}%`);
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

// Cria automaticamente quantas linhas forem necessárias para a Devolutiva Visual!
function buildDevolutivaItems(parsed){
  if (Array.isArray(parsed.devolutiva) && parsed.devolutiva.length) return parsed.devolutiva;
  const { labs } = parsed;
  const items = [];
  const add = (nome, val, unit, low, high, obsLow, obsOk, obsHigh) => {
    if (!val) return;
    const n = toNum(val);
    let status = '● No ideal', obs = obsOk;
    if (!isNaN(n)) {
      if (low != null && n < low) { status = '▼ Abaixo do ideal'; obs = obsLow; }
      else if (high != null && n > high) { status = '▲ Acima do ideal'; obs = obsHigh; }
    }
    const refLbl = (low != null && high != null) ? ` (Ref: ${fmtBR(low)}–${fmtBR(high)})` : (high != null ? ` (Ref: <${fmtBR(high)})` : (low != null ? ` (Ref: >${fmtBR(low)})` : ''));
    items.push({ nome, valor: `${fmtBR(val)} ${unit}${refLbl}`.trim(), status, obs });
  };

  add('Hemoglobina (Hb)', labs.hb, 'g/dL', 11.0, 16.0, 'Um pouco abaixo do esperado — vamos avaliar anemia e estoques de ferro.', 'Valor adequado, sem sinais de anemia.', 'Acima da faixa habitual — avaliar hidratação/concentração.');
  add('Hematócrito (Ht)', labs.ht, '%', 33, 48, 'Abaixo da faixa habitual — acompanhar junto à hemoglobina.', 'Proporção adequada de glóbulos vermelhos.', 'Acima da faixa habitual — reforçar hidratação e acompanhar.');
  add('VCM', labs.vcm, 'fL', 75, 98, 'Glóbulos vermelhos menores (comum na falta de ferro ou traço familiar).', 'Tamanho adequado dos glóbulos vermelhos.', 'Glóbulos vermelhos maiores — avaliar vitaminas B12/ácido fólico.');
  add('Leucócitos (Defesa)', labs.leuco, '/mm³', 4000, 13000, 'Mais baixos — comum após quadros virais, vamos acompanhar.', 'Células de defesa em quantidade adequada.', 'Elevados — geralmente reação do corpo a infecção ou inflamação.');
  add('Plaquetas (Coagulação)', labs.plaq, '/mm³', 150000, 450000, 'Abaixo da referência — requer atenção e acompanhamento.', 'Plaquetas em quantidade normal para a coagulação.', 'Elevadas — comum como reação transitória a inflamações.');
  add('Ferritina (Estoque de Ferro)', labs.ferritina, 'ng/mL', 20, 180, 'Estoque de ferro reduzido — indicado reforço alimentar/suplementação.', 'Estoque de ferro adequado.', 'Acima da referência — pode elevar-se após inflamações recentes.');
  add('Ferro Sérico', labs.ferro, 'mcg/dL', 50, 170, 'Ferro circulante reduzido — avaliar junto à ferritina.', 'Ferro circulante adequado.', 'Acima da faixa habitual.');
  add('Vitamina D (25-OH)', labs.vitd, 'ng/mL', 20, 100, 'Abaixo do ideal — vamos ajustar a suplementação de Vitamina D.', 'Nível adequado para saúde óssea e imunidade.', 'Acima do ideal — reavaliar dose do suplemento.');
  add('Vitamina B12', labs.b12, 'pg/mL', 250, 950, 'Abaixo do ideal — avaliar alimentação e reposição.', 'Nível adequado de Vitamina B12.', 'Acima da referência.');
  add('TSH (Tireoide)', labs.tsh, 'mUI/L', 0.45, 5.0, 'Abaixo da referência — correlacionar com T4 Livre.', 'Funcionamento da tireoide dentro do esperado.', 'Um pouco elevado — acompanhar junto ao T4 Livre.');
  add('T4 Livre (Tireoide)', labs.t4l, 'ng/dL', 0.8, 1.8, 'Abaixo da referência — avaliar junto ao TSH.', 'Hormônio tireoidiano em nível adequado.', 'Acima da referência — avaliar junto ao TSH.');
  add('Glicemia', labs.gli, 'mg/dL', 70, 99, 'Glicemia mais baixa — atenção ao tempo de jejum e sintomas.', 'Açúcar no sangue dentro da faixa normal.', 'Elevada — requer investigação e acompanhamento.');
  add('Hemoglobina Glicada (HbA1c)', labs.hba1c, '%', null, 5.6, '', 'Média de açúcar dos últimos 3 meses adequada.', 'Elevada — indica necessidade de ajuste no plano de cuidados.');
  add('Colesterol Total', labs.ct, 'mg/dL', null, 170, '', 'Dentro do valor desejável.', 'Elevado — reforçar alimentação equilibrada e movimento diário.');
  add('Colesterol HDL ("bom")', labs.hdl, 'mg/dL', 45, null, 'Um pouco baixo — atividade física e gorduras boas ajudam a elevar.', 'Bom nível de colesterol protetor.', '');
  add('Colesterol LDL ("ruim")', labs.ldl, 'mg/dL', null, 110, '', 'Dentro da faixa desejável.', 'Elevado — reduzir ultraprocessados/gorduras saturadas e acompanhar.');
  add('Triglicérides', labs.tg, 'mg/dL', null, 110, '', 'Dentro do esperado.', 'Elevados — reduzir açúcares simples, sucos e ultraprocessados.');
  add('Creatinina (Função Renal)', labs.cr, 'mg/dL', 0.2, 1.2, 'Valor baixo (comum em crianças pequenas).', 'Filtração dos rins dentro do esperado.', 'Elevada — avaliar hidratação e função renal.');
  add('Ureia', labs.ur, 'mg/dL', 12, 45, 'Abaixo da faixa habitual.', 'Dentro do esperado.', 'Elevada — pode refletir hidratação ou aporte proteico.');
  add('Sódio (Na⁺)', labs.na, 'mEq/L', 135, 145, 'Abaixo da referência — avaliar hidratação.', 'Equilíbrio de sódio normal.', 'Acima da referência — avaliar hidratação.');
  add('Potássio (K⁺)', labs.k, 'mEq/L', 3.5, 5.2, 'Abaixo da referência — avaliar reposição.', 'Nível de potássio normal.', 'Acima da referência — conferir coleta/hidratação.');
  add('Cálcio Total', labs.ca, 'mg/dL', 8.5, 10.6, 'Abaixo do esperado — avaliar cálcio e Vitamina D.', 'Nível adequado de cálcio.', 'Acima da faixa habitual.');
  add('Magnésio', labs.mg, 'mg/dL', 1.7, 2.5, 'Abaixo da referência.', 'Nível adequado de magnésio.', 'Acima da referência.');
  add('TGO / AST (Fígado)', labs.tgo, 'U/L', null, 45, '', 'Enzima hepática dentro da normalidade.', 'Elevada — pode ocorrer após viroses ou medicações; acompanhar.');
  add('TGP / ALT (Fígado)', labs.tgp, 'U/L', null, 45, '', 'Enzima hepática dentro da normalidade.', 'Elevada — acompanhar evolução clínica.');
  add('GGT', labs.ggt, 'U/L', null, 55, '', 'Dentro da normalidade.', 'Elevada — avaliar vias biliares/fígado.');
  add('Fosfatase Alcalina', labs.fa, 'U/L', null, 380, '', 'Compatível com a faixa (naturalmente maior na infância/crescimento).', 'Acima da faixa — avaliar crescimento ósseo e fígado.');
  add('Bilirrubina Total', labs.bt, 'mg/dL', null, 1.2, '', 'Dentro da faixa esperada.', 'Elevada — avaliar frações e contexto clínico.');
  add('Albumina', labs.alb, 'g/dL', 3.5, 5.2, 'Abaixo da referência — avaliar nutrição/inflamação.', 'Nível proteico adequado.', 'Acima da faixa habitual.');
  add('PCR (Inflamação)', labs.pcr, 'mg/dL', null, 0.5, '', 'Sem sinais de inflamação ativa.', 'Elevada — sugere resposta inflamatória ou infecciosa.');
  add('VHS', labs.vhs, 'mm/h', null, 15, '', 'Sem sinais inflamatórios significativos.', 'Elevado — marcador inespecífico de inflamação.');
  add('INR (Coagulação)', labs.inr, '', 0.8, 1.2, 'Dentro da faixa.', 'Coagulação dentro da faixa esperada.', 'Alargado — avaliar coagulação/medicações.');

  if (Array.isArray(parsed.outros)) {
    parsed.outros.forEach(o => {
      if (!o || (!o.nome && !o.sigla) || !o.valor) return;
      if (o.status && o.obs) {
        const refTxt = o.refStr ? ` (Ref: ${o.refStr})` : '';
        items.push({ nome: o.nome || o.sigla, valor: `${fmtBR(o.valor)} ${o.unit||''}${refTxt}`.trim(), status: o.status, obs: o.obs });
      } else {
        add(
          o.nome || o.sigla,
          o.valor,
          o.unit || '',
          o.min != null ? o.min : null,
          o.max != null ? o.max : null,
          'Abaixo da faixa de referência — vamos avaliar em conjunto com o quadro clínico.',
          'Resultado avaliado e dentro do esperado para o contexto clínico.',
          'Acima da faixa de referência — vamos avaliar em conjunto com o quadro clínico.'
        );
      }
    });
  }

  const sp = parsed.specials || {};
  if (sp.urina1) items.push({ nome: 'Urina Tipo I (EAS)', valor: sp.urina1, status: /alterad|leuc[oó]cit|nitrito\s*pos/i.test(sp.urina1) ? '▲ Acima do ideal' : '● No ideal', obs: 'Análise das características e elementos da urina.' });
  if (sp.urocultura) items.push({ nome: 'Urocultura', valor: sp.urocultura, status: /positiv|crescimento|escherichia|klebsiella|proteus|enterococcus/i.test(sp.urocultura) ? '▲ Acima do ideal' : '● No ideal', obs: 'Pesquisa microbiológica na urina.' });
  (parsed.culturasExtras || []).forEach(c => {
    const idx = c.indexOf(':');
    const k = idx > 0 ? c.slice(0, idx) : 'Cultura';
    const v = idx > 0 ? c.slice(idx + 1) : c;
    items.push({ nome: k.trim(), valor: v.trim(), status: '● No ideal', obs: 'Resultado microbiológico revisado em consulta.' });
  });
  return items;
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
    if (onProgress) onProgress('Lendo páginas do PDF localmente...');
    await loadScriptOnce('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js');
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    const buf = await file.arrayBuffer();
    const pdf = await window.pdfjsLib.getDocument({ data: buf }).promise;
    let fullText = '';
    for (let p = 1; p <= pdf.numPages; p++) {
      const page = await pdf.getPage(p);
      const tc = await page.getTextContent();
      fullText += tc.items.map(i => i.str).join(' ') + '\n';
    }
    if (fullText.replace(/\s+/g, '').length > 35) {
      const parsed = parseRawText(fullText, customDate);
      parsed.devolutiva = buildDevolutivaItems(parsed);
      return parsed;
    }
    // PDF escaneado como imagem -> renderiza páginas em canvas (até 4 págs) e passa no Tesseract PT-BR!
    await loadScriptOnce('https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js');
    let ocrPdfTxt = '';
    const maxP = Math.min(pdf.numPages, 4);
    for (let p = 1; p <= maxP; p++) {
      if (onProgress) onProgress(`OCR local na página escaneada ${p}/${maxP}...`);
      const page = await pdf.getPage(p);
      const vp = page.getViewport({ scale: 1.8 });
      const canvas = document.createElement('canvas');
      canvas.width = vp.width;
      canvas.height = vp.height;
      await page.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise;
      const r = await window.Tesseract.recognize(canvas, 'por');
      ocrPdfTxt += ((r && r.data && r.data.text) || '') + '\n';
    }
    if (!ocrPdfTxt.trim()) throw new Error('Não foi possível extrair texto legível do PDF escaneado.');
    const parsedScan = parseRawText(ocrPdfTxt, customDate);
    parsedScan.devolutiva = buildDevolutivaItems(parsedScan);
    return parsedScan;
  }

  if (onProgress) onProgress('Executando OCR local na imagem (Tesseract PT-BR)...');
  await loadScriptOnce('https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js');
  const res = await window.Tesseract.recognize(file, 'por');
  const rawTxt = (res && res.data && res.data.text) || '';
  if (!rawTxt.trim()) throw new Error('OCR local não identificou texto legível nesta foto.');
  const parsed = parseRawText(rawTxt, customDate);
  parsed.devolutiva = buildDevolutivaItems(parsed);
  return parsed;
}

// ===== LEITURA MULTIMODAL COM IA GEMINI (PONTE NETLIFY OU CHAVE DIRETA) =====
async function readFileWithGemini(file, apiKey, pinCode){
  if (!navigator.onLine) {
    throw new Error('Sem internet no momento. Clique em "OCR Local Offline" ou cole o texto (Ctrl+A).');
  }
  const dataUrl = await new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = () => reject(new Error('Falha ao ler arquivo selecionado.'));
    r.readAsDataURL(file);
  });
  const b64 = dataUrl.split(',')[1];
  const mime = file.type || (file.name.toLowerCase().endsWith('.pdf') ? 'application/pdf' : 'image/jpeg');

  const prompt = `Você é um assistente médico especialista em patologia clínica. Leia TODAS as páginas e TODOS os exames desta imagem ou PDF (não omita nenhum exame: inclua hematologia, coagulação, bioquímica, função renal/hepática, eletrólitos, gasometria, hormônios, vitaminas, autoimunidade/celíaca/DM1, sorologias/TORCHS, urina, fezes, culturas, citologia/líquidos cavitários e imagem).
REGRAS:
1) Em "labs", para bast/seg/linf/mono/eos, informe o valor em PORCENTAGEM (%) quando disponível.
2) Em "outros", inclua TODOS os exames laboratoriais do documento que não tenham campo próprio em "labs" (ex.: PROLACTINA, DHEA-S, 17-OHP, FSH, LH, ESTRADIOL, TESTOSTERONA, CORTISOL, INSULINA, PTH, ANTI-TPO, TTG-IGA, IGA, ÁCIDO ÚRICO, AMILASE, LIPASE, C3, C4, FAN, etc.), com sigla curta em MAIÚSCULO, nome, valor e unidade.
3) Em "culturasExtras" e "liquidosCito", inclua culturas (orofaringe, secreção, GBS, coprocultura, BAAR) e líquidos/citologia (LCR, pleural, ascítico, citologia/biópsia).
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

  let rawJsonTxt = '';
  const cleanKey = String(apiKey || '').trim();

  if (!cleanKey) {
    // Usa automaticamente a função serverless segura do Netlify
    const resp = await fetch('/.netlify/functions/analisar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        pin: pinCode || (window.MALUBOOK_CONFIG && window.MALUBOOK_CONFIG.PIN_CODE) || '0400',
        tipo: 'exames_json',
        wantJson: true,
        prompt,
        texto: prompt,
        arquivo: `data:${mime};base64,${b64}`,
        imagem: `data:${mime};base64,${b64}`
      })
    });
    const j = await resp.json().catch(() => ({}));
    if (!resp.ok) {
      throw new Error(j.erro || 'Configure GEMINI_API_KEY nas variáveis do Netlify ou use o botão "OCR Local Offline" / Ctrl+A.');
    }
    rawJsonTxt = j.resultado || '';
  } else {
    const models = ['gemini-helium', 'gemini-3.8-flash', 'gemini-3.5-flash-lite', 'gemini-3.5-flash', 'gemini-2.5-flash'];
    const body = {
      contents: [{ parts: [{ text: prompt }, { inline_data: { mime_type: mime, data: b64 } }] }],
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
        const json = await res.json();
        if (res.ok && json && !json.error && Array.isArray(json.candidates) && json.candidates.length) {
          data = json;
          break;
        }
        lastErr = (json && json.error && json.error.message) || `HTTP ${res.status} em ${models[i]}`;
      } catch(e) { lastErr = e.message || String(e); }
    }
    if (!data) throw new Error('IA indisponível no momento (' + lastErr + '). Use "OCR Local Offline" ou Ctrl+A.');
    const parts = (data.candidates[0].content && data.candidates[0].content.parts) || [];
    rawJsonTxt = parts.filter(p => !p.thought && p.text).map(p => p.text).join('\n').trim() || parts.map(p => p.text||'').join('\n').trim();
  }

  let txt = String(rawJsonTxt || '').replace(/^```(?:json)?\s*/i, '').replace(/\s*```\s*$/i, '').trim();
  let obj = null;
  try { obj = JSON.parse(txt); } catch(e1) {
    const jm = txt.match(/\{[\s\S]*\}/);
    if (jm) { try { obj = JSON.parse(jm[0]); } catch(e2){} }
  }
  if (!obj || typeof obj !== 'object') {
    const fb = parseRawText(txt);
    fb.devolutiva = buildDevolutivaItems(fb);
    return fb;
  }
  obj.data = normalizeDate(obj.data);
  obj.labs = Object.assign({}, obj.labs || {});
  obj.specials = Object.assign({}, obj.specials || {});
  obj.imagens = Array.isArray(obj.imagens) ? obj.imagens : [];
  obj.pendentes = Array.isArray(obj.pendentes) ? obj.pendentes : [];
  obj.outros = Array.isArray(obj.outros) ? obj.outros : [];
  obj.culturasExtras = Array.isArray(obj.culturasExtras) ? obj.culturasExtras : [];
  obj.liquidosCito = Array.isArray(obj.liquidosCito) ? obj.liquidosCito : [];
  obj.sorologiasExtras = Array.isArray(obj.sorologiasExtras) ? obj.sorologiasExtras : [];
  if (!Array.isArray(obj.devolutiva) || !obj.devolutiva.length) {
    obj.devolutiva = buildDevolutivaItems(obj);
  }
  return obj;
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
