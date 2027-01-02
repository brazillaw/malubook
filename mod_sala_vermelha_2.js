/* =========================================================================
   MALUBOOK UNIFICADO — ETAPA 5B (UNIDADE 4 PARTE 2: SALA VERMELHA)
   - 9. Anafilaxia & Choque Anafilático (Adulto & Pediátrico — Adrenalina IM
        1:1.000 pura no vasto lateral, BIC refratária, Glucagon p/ betabloq,
        observação bifásica e receita de alta + autoinjetor)
   - 10. Intoxicações Exógenas Agudas, Toxíndromes, Semáforo Interativo do
         Carvão Ativado (PHAILS / janela / múltiplas doses) & Antídotos
         Calculados ao Vivo (Adulto & Ped — NAC 21h/72h, Naloxona, Flumazenil,
         Atropina, NaHCO3, Glucagon/HIET, Azul de Metileno, Intralipid, etc.)
   - 11. Emergências Eletrolíticas & Neurológicas Críticas (Hipercalemia com
         Salbutamol 5 mg/mL auditado, NaCl 3% na Hiponatremia Grave, Hipocalemia,
         Hipocalcemia e Linha do Tempo 0–60 min do Status Epilepticus)
   ========================================================================= */
(function(){
'use strict';

const BLOCKS = [
  {
    title: '⚡ ANAFILAXIA, TOXICOLOGIA / ANTÍDOTOS & EMERGÊNCIAS METABÓLICAS / NEURO',
    mods: [
      { id:'u4_anafilaxia', ico:'🐝', t:'9. Anafilaxia & Choque Anafilático (Adulto & Ped)', s:'Adrenalina IM 1:1.000 pura, BIC refratária, Glucagon (betabloq) e receita de alta', c:'red', kw:'anafilaxia choque anafilatico sampson adrenalina intramuscular vasto lateral glucagon alergia grave epipen' },
      { id:'u4_intox', ico:'☠️', t:'10. Intoxicações, Semáforo Carvão & Antídotos', s:'Toxíndromes, semáforo do carvão ativado (1 g/kg) e 15 antídotos calculados Adulto/Ped', c:'red', kw:'intoxicacao exogena ciatox carvao ativado antidotos paracetamol acetilcisteina nac naloxona flumazenil organofosforado chumbinho atropina triciclico bicarbonato metemoglobina azul metileno intralipid biperideno' },
      { id:'u4_eletro_crit', ico:'🧪', t:'11. Eletrólitos Críticos (K⁺ / NaCl 3%) & Status Convulsivo', s:'Hipercalemia (Salbutamol 5mg/mL auditado), NaCl 3% exato e Status Epilepticus 0–60m', c:'purple', kw:'hipercalemia solucao polarizante gluconato calcio salbutamol hiponatremia grave salina hipertonica nacl 3 status epilepticus mal epiletico convulsao fenitoina fenobarbital' }
    ]
  }
];


// ===== 0. CHECKLIST DE ASSUNÇÃO DE PLANTÃO — SALA VERMELHA & CARRINHO DE PARADA =====
const SV_CHECKLIST_STATIONS = [
  {
    id: 'gases',
    title: '1. Gases Medicinais, Vácuo / Aspiração & Ventilação Manual (O₂ / BVM)',
    items: [
      { k:'g1', scope:'all', txt:'Rede de Oxigênio (O₂) e Ar Comprimido com pressão adequada + fluxômetros (15 L/min) operantes + cilindro de O₂ portátil cheio c/ manômetro p/ transporte' },
      { k:'g2', scope:'all', txt:'Vácuo de parede / aspirador elétrico TESTADO com pressão negativa efetiva, frasco coletor, látex conectado + sondas flexíveis (10–16 Fr) e ponta rígida (Yankauer)' },
      { k:'g3', scope:'ped', txt:'Sondas de aspiração pediátricas e neonatais (nº 6, 8 e 10 Fr) disponíveis e desobstruídas' },
      { k:'g4', scope:'ad',  txt:'Bolsa-Válvula-Máscara (AMBU) Adulto íntegra c/ reservatório de O₂ acoplado, válvula unidirecional testada, válvula de PEEP e máscaras transparentes (P, M e G)' },
      { k:'g5', scope:'ped', txt:'AMBU Pediátrico (450–500 mL) e Neonatal (250 mL) c/ válvula limitadora de pressão (pop-off 35–40 cmH₂O), reservatório e máscaras acolchoadas (00, 0, 1, 2 e 3)' },
      { k:'g6', scope:'all', txt:'Máscaras Não Reinalantes (com reservatório) adulto/infantil, cateteres nasais e kits de micronebulização prontos p/ uso' }
    ]
  },
  {
    id: 'va',
    title: '2. Via Aérea Avançada & Via Aérea Difícil (IOT / Resgate)',
    items: [
      { k:'v1', scope:'all', txt:'2 cabos de Laringoscópio testados (luz forte e firme, sem mau contato) + pilhas/lâmpadas extras no carrinho (e Videolaringoscópio ligado/testado, se disponível)' },
      { k:'v2', scope:'ad',  txt:'Lâminas curvas Macintosh nº 3 e 4 com encaixe e iluminação conferidos' },
      { k:'v3', scope:'ped', txt:'Lâminas retas Miller nº 00, 0 e 1 + lâmina nº 2 (reta/curva) testadas' },
      { k:'v4', scope:'ad',  txt:'Tubos Orotraqueais Adulto (6,5 / 7,0 / 7,5 / 8,0 / 8,5 mm c/ cuff) + seringa 20 mL p/ cuff, fixador/cadarço, fio-guia adulto e Bougie' },
      { k:'v5', scope:'ped', txt:'Tubos Orotraqueais Pediátricos/RN (2,5 / 3,0 / 3,5 s/ cuff e 3,0 a 6,0 mm c/ cuff) + fios-guia finos e lubrificante hidrossolúvel' },
      { k:'v6', scope:'all', txt:'Cânulas de Guedel (00 a 5), Pinça de Magill, Capnógrafo (sensor ETCO₂ em onda testado no monitor!), Máscaras Laríngeas (nº 1 a 5) e Kit de Cricotireoidostomia (bisturi lâmina 11, jelco 14G, pinça Kelly, cânula/TOT 6,0)' }
    ]
  },
  {
    id: 'monit',
    title: '3. Monitorização, Desfibrilador / MPTC, ECG & Ventilador Mecânico',
    items: [
      { k:'m1', scope:'all', txt:'Desfibrilador / Cardioversor Bifásico ligado na rede elétrica (bateria carregada!), autoteste aprovado, gel condutor presente e papel térmico instalado' },
      { k:'m2', scope:'all', txt:'Pás rígidas + Pás Adesivas Multifunção dentro da validade + cabo de Marcapasso Transcutâneo (MPTC) e botão de sincronismo (SYNC) operante' },
      { k:'m3', scope:'ped', txt:'Adaptador / pás rígidas infantis (ou pás adesivas pediátricas atenuadoras p/ < 10 kg / < 1 ano)' },
      { k:'m4', scope:'ad',  txt:'Monitor Multiparamétrico por leito: cabo ECG 3/5 vias + eletrodos, oxímetro de pulso adulto e manguitos de PNI (adulto padrão e obeso)' },
      { k:'m5', scope:'ped', txt:'Sensor de oximetria neonatal/pediátrico (fita/Y) e manguitos de PNI infantil e neonatal' },
      { k:'m6', scope:'all', txt:'Aparelho de ECG de 12 derivações operante c/ papel (pronto p/ meta Porta-ECG ≤ 10 min) + Glicosímetro (HGT) c/ fitas válidas e lancetas' },
      { k:'m7', scope:'all', txt:'Ventilador Mecânico conectado em O₂/Ar e tomada, com circuito estéril montado/pronto, filtro HME/HEPA e teste de ciclagem aprovado + Bombas de Infusão (mín. 2–3 livres)' }
    ]
  },
  {
    id: 'acesso',
    title: '4. Acessos Vasculares, Intraósseo, Trauma & Procedimentos Invasivos',
    items: [
      { k:'a1', scope:'all', txt:'Punção venosa periférica: jelcos calibrosos 14G, 16G, 18G e 20G (+ 22G e 24G p/ Ped/RN), torneirinhas 3 vias, extensores, equipos macrogotas e bolsa pressórica' },
      { k:'a2', scope:'all', txt:'Kit de Acesso Intraósseo (IO): driver/pistola (ex.: EZ-IO c/ bateria OK) + agulhas 15 mm (rosa 3–39 kg), 25 mm (azul ≥40 kg) e 45 mm (amarela) — ou agulha IO manual' },
      { k:'a3', scope:'all', txt:'Kit de Acesso Venoso Central (CVC duplo/triplo lúmen adulto e 4–5 Fr ped; cateter umbilical 3,5/5 Fr se RN), clorexidina alcoólica, campos estéreis, lidocaína s/ vaso e Nylon 2-0/3-0' },
      { k:'a4', scope:'all', txt:'Toracocentese & Drenagem Pleural: jelco 14G longo, drenos tubulares (28–36 Fr adulto; 10–20 Fr ped), frasco em selo d’água e bandeja estéril de drenagem/pequena cirurgia' },
      { k:'a5', scope:'all', txt:'Trauma & Suporte: colares cervicais reguláveis, prancha/coxins, torniquete tático, lençol p/ pelve, manta térmica, sondas (SNG/SOG, SVD + coletor fechado), EPIs e USG POCUS (se disponível)' }
    ]
  },
  {
    id: 'drogas',
    title: '5. Carrinho de Parada — Drogas Críticas, SRI, Vasoativos & Antídotos',
    items: [
      { k:'d1', scope:'all', txt:'Lacre, planilha de validade e organização do Carrinho + PCR/Arritmias: Adrenalina (1 mg/mL — mín. 10–20 amp), Amiodarona (150 mg/3 mL), Atropina (0,25/0,5 mg/mL), Adenosina (6 mg/2 mL — mín. 3 amp), Lidocaína 2% s/ vaso e Metoprolol/Deslanosídeo' },
      { k:'d2', scope:'all', txt:'Drogas de SRI & Sedoanalgesia (acesso rápido/psicotrópicos conferidos!): Etomidato, Cetamina, Propofol 1%, Midazolam, Fentanil, Morfina, Rocurônio (conferir conservação!) e Succinilcolina' },
      { k:'d3', scope:'all', txt:'Vasoativos, Vasodilatadores & Broncodilatadores: Noradrenalina (mín. 8–12 amp), Dobutamina, Vasopressina, Dopamina, Nipride (c/ equipo fotossensível), Tridil, Hidralazina, Salbutamol, Ipratrópio e Hidrocortisona/Metilprednisolona' },
      { k:'d4', scope:'all', txt:'Eletrólitos, Glicose, Anticonvulsivantes & Reversores: Glicose 50%, SG 10% (essencial p/ Ped/RN!), Gluconato de Cálcio 10%, Sulfato de Magnésio 50%, Bicarbonato 8,4%, KCl 19,1% e NaCl 20% (segregados), Fenitoína, Fenobarbital EV, Diazepam, Naloxona, Flumazenil e Insulina Regular' },
      { k:'d5', scope:'all', txt:'Trombólise / SCA / Trauma / Toxicologia: AAS 100 mg, Clopidogrel, Enoxaparina, HNF, Ácido Tranexâmico, localização confirmada do Fibrinolítico (Tenecteplase ou Alteplase), Carvão Ativado, Acetilcisteína EV e cristaloides aquecidos (RL/SF)' }
    ]
  }
];

function getVisibleSvItems(profFilter){
  const list = [];
  SV_CHECKLIST_STATIONS.forEach(st => {
    st.items.forEach(it => {
      if (profFilter === 'ad' && it.scope === 'ped') return;
      if (profFilter === 'ped' && it.scope === 'ad') return;
      list.push(Object.assign({ stationId: st.id, stationTitle: st.title }, it));
    });
  });
  return list;
}

function buildSvShiftReportText(ctx){
  const prof = ctx.subTab.u4_chk_sv_prof || 'all';
  const profLbl = prof === 'ad' ? 'Perfil Adulto' : (prof === 'ped' ? 'Perfil Pediátrico & Neonatal' : 'Perfil Geral (Adulto + Pediatria)');
  const map = ctx.state.checklists.sv_chk || {};
  const meta = ctx.state.checklists.sv_meta || {};
  const visible = getVisibleSvItems(prof);
  const doneList = visible.filter(it => !!map[it.k]);
  const pendList = visible.filter(it => !map[it.k]);

  const unitName = (meta.unit || ctx.STATE.doc4Unit || 'Unidade de Emergência / Sala Vermelha').trim();
  const nurseName = (meta.nurse || '').trim();
  const dtStr = (meta.dt || ctx.fmtDateTime()).trim();
  const obsNotes = (meta.notes || '').trim();

  const lines = [
    'TERMO DE CONFERÊNCIA DE SALA VERMELHA E CARRINHO DE PARADA (ASSUNÇÃO DE PLANTÃO)',
    `Data/Hora da Conferência: ${dtStr}`,
    `Unidade / Serviço: ${unitName}`,
    `Médica Plantonista: ${ctx.CFG.DOCTOR.name} (${ctx.CFG.DOCTOR.crm})`,
    nurseName ? `Enfermeiro(a) / RT Ciente: ${nurseName}` : '',
    `Escopo Conferido: ${profLbl} — Itens conformes: ${doneList.length}/${visible.length}`,
    ''
  ].filter(Boolean);

  if (pendList.length === 0 && !obsNotes) {
    lines.push('STATUS GERAL: CONFORME (100% dos equipamentos críticos, materiais de via aérea, monitorização/desfibrilação, acessos e fármacos essenciais conferidos e operantes na assunção do plantão).');
  } else {
    lines.push('NÃO CONFORMIDADES / PENDÊNCIAS IDENTIFICADAS NA ASSUNÇÃO DO PLANTÃO:');
    if (obsNotes) {
      lines.push(obsNotes);
    }
    if (pendList.length > 0) {
      lines.push('');
      lines.push(`Itens pendentes de validação/reposição (${pendList.length}):`);
      pendList.forEach((it, idx) => lines.push(`${idx + 1}. ${it.txt}`));
    }
    lines.push('');
    lines.push('PROVIDÊNCIA SOLICITADA (Res. CFM nº 2.077/2014): Comunicado formalmente à Coordenação de Enfermagem / Direção Técnica para reposição, manutenção ou contingência imediata dos itens acima listados, visando à segurança assistencial.');
  }

  lines.push('');
  lines.push('RESUMO DAS ESTAÇÕES CONFERIDAS COMO OPERANTES:');
  SV_CHECKLIST_STATIONS.forEach(st => {
    const stVis = st.items.filter(it => !(prof === 'ad' && it.scope === 'ped') && !(prof === 'ped' && it.scope === 'ad'));
    const stOk = stVis.filter(it => !!map[it.k]);
    lines.push(`• ${st.title}: ${stOk.length}/${stVis.length} OK`);
  });

  return lines.join('\n');
}

function renderChecklistSalaVermelha(ctx){
  const { esc } = ctx;
  const prof = ctx.subTab.u4_chk_sv_prof || 'all';
  ctx.state.checklists.sv_chk = ctx.state.checklists.sv_chk || {};
  ctx.state.checklists.sv_meta = ctx.state.checklists.sv_meta || {};
  const map = ctx.state.checklists.sv_chk;
  const meta = ctx.state.checklists.sv_meta;
  if (!meta.dt) meta.dt = ctx.fmtDateTime();
  if (!meta.unit && ctx.STATE.doc4Unit) meta.unit = ctx.STATE.doc4Unit;

  const visible = getVisibleSvItems(prof);
  const doneCount = visible.filter(it => !!map[it.k]).length;
  const totalCount = visible.length;
  const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;
  const allOk = doneCount === totalCount && totalCount > 0;

  return `
    <div class="pills">
      <button class="pill ${prof==='all'?'active':''}" data-subtab="u4_chk_sv_prof:all">Geral: Adulto + Ped (${getVisibleSvItems('all').length} itens)</button>
      <button class="pill ${prof==='ad'?'active':''}" data-subtab="u4_chk_sv_prof:ad">Plantão Só Adulto (${getVisibleSvItems('ad').length} itens)</button>
      <button class="pill ${prof==='ped'?'active':''}" data-subtab="u4_chk_sv_prof:ped">Plantão Só Pediatria / Neo (${getVisibleSvItems('ped').length} itens)</button>
    </div>

    <div class="card" style="border-left:4px solid var(--banner-bd);">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:8px;">
        <div>
          <h3 style="margin:0;">Conferência de Assunção de Plantão — Sala Vermelha &amp; Carrinho de Parada</h3>
          <div class="muted">Ronda rápida de 3 min ao assumir novo local de plantão (proteção assistencial e resguardo técnico — Res. CFM nº 2.077/2014)</div>
        </div>
        <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
          <span class="badge ${allOk ? 'green' : (doneCount > 0 ? 'amber' : 'red')}" style="font-size:13px;padding:4px 10px;">
            ${doneCount}/${totalCount} conferidos (${pct}%)
          </span>
          <button class="btn-primary btn-sm" data-action="u4-svchk-mark-all">✓ Marcar Todos OK</button>
          <button class="btn-outline btn-sm" data-action="u4-svchk-clear">↺ Novo Plantão (Limpar)</button>
        </div>
      </div>

      <div style="height:8px;background:var(--line);border-radius:999px;overflow:hidden;margin-bottom:12px;">
        <div style="height:100%;width:${pct}%;background:${allOk ? '#047857' : (pct >= 60 ? '#D97706' : '#6E1D34')};transition:width .25s;"></div>
      </div>

      <div class="form-grid-3">
        <div class="field"><label>Hospital / UPA / Serviço</label>
          <input type="text" id="sv_meta_unit" value="${esc(meta.unit || '')}" placeholder="Ex.: UPA / PS Hospital...">
        </div>
        <div class="field"><label>Data e Hora da Conferência</label>
          <input type="text" id="sv_meta_dt" value="${esc(meta.dt || '')}">
        </div>
        <div class="field"><label>Enfermeiro(a) / RT Ciente (opcional)</label>
          <input type="text" id="sv_meta_nurse" value="${esc(meta.nurse || '')}" placeholder="Ex.: Enf. Plantonista / COREN...">
        </div>
      </div>
    </div>

    ${SV_CHECKLIST_STATIONS.map(st => {
      const stItems = st.items.filter(it => !(prof === 'ad' && it.scope === 'ped') && !(prof === 'ped' && it.scope === 'ad'));
      if (!stItems.length) return '';
      const stDone = stItems.filter(it => !!map[it.k]).length;
      const stComplete = stDone === stItems.length;
      return `
        <div class="card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
            <h3 style="margin:0;">${esc(st.title)}</h3>
            <div style="display:flex;gap:6px;align-items:center;">
              <span class="badge ${stComplete ? 'green' : 'blue'}">${stDone}/${stItems.length}</span>
              ${!stComplete ? `<button class="btn-outline btn-sm" style="min-height:26px;padding:2px 8px;font-size:11.5px;" data-action="u4-svchk-station-ok" data-stid="${st.id}">Marcar Estação</button>` : ''}
            </div>
          </div>
          ${stItems.map(it => {
            const chk = !!map[it.k];
            const scopeTag = prof === 'all' && it.scope === 'ped'
              ? ' <span class="badge blue" style="font-size:10.5px;">Ped/Neo</span>'
              : (prof === 'all' && it.scope === 'ad' ? ' <span class="badge gray" style="font-size:10.5px;">Adulto</span>' : '');
            return `<label class="chk-item ${chk ? 'done' : ''}">
              <input type="checkbox" data-chk-group="sv_chk" data-chk-idx="${it.k}" ${chk ? 'checked' : ''}>
              <span>${esc(it.txt)}${scopeTag}</span>
            </label>`;
          }).join('')}
        </div>`;
    }).join('')}

    <div class="card" style="border-left:4px solid var(--banner-bd);">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
        <h3 style="margin:0;">Registro de Pendências &amp; Termo de Assunção de Plantão</h3>
        <button class="btn-outline btn-sm" data-action="u4-svchk-pull-missing">↳ Puxar Itens Desmarcados p/ Pendências</button>
      </div>
      <p class="muted" style="margin-bottom:8px;">Se faltar algum equipamento/lâmina/medicamento ou houver aparelho inoperante, registre abaixo e envie formalmente à Enfermagem / Direção Técnica (WhatsApp, e-mail ou livro de ocorrências) logo no início do plantão.</p>
      <div class="field">
        <label>Observações / Materiais Faltantes ou Inoperantes</label>
        <textarea id="sv_meta_notes" style="min-height:92px;" placeholder="Ex.: Lâmina Miller nº 0 com lâmpada queimada; ausência de pás pediátricas no box 2 — solicitado reposição imediata à supervisão de enfermagem...">${esc(meta.notes || '')}</textarea>
      </div>
      <div class="btn-row">
        <button class="btn-primary btn-sm" data-action="u4-svchk-copy">📋 Copiar Termo de Conferência / Notificação</button>
        <button class="btn-outline btn-sm" data-action="u4-svchk-wa">💬 Enviar p/ WhatsApp (RT / Coordenação)</button>
        <button class="btn-outline btn-sm" data-action="u4-svchk-print" data-mode="limpo">📄 Imprimir Relatório A4 Limpo</button>
        <button class="btn-outline btn-sm" data-action="u4-svchk-print" data-mode="timbrado">🖨️ Imprimir no Timbrado A4</button>
        <button class="btn-outline btn-sm" data-action="u4-svchk-save-pt">💾 Salvar na Ficha</button>
      </div>
    </div>`;
}


// ===== PROTOCOLOS DINÂMICOS GUIADOS POR TEMPO: CÓDIGO AVC & CÓDIGO DOR TORÁCICA / SCA =====
const CODE_TIMERS = {
  avc: { running: false, startMs: 0, accumSec: 0, marks: {} },
  sca: { running: false, startMs: 0, accumSec: 0, marks: {} }
};

function getCodeSec(key){
  const t = CODE_TIMERS[key];
  if (!t) return 0;
  return t.accumSec + (t.running ? Math.max(0, Math.floor((Date.now() - t.startMs) / 1000)) : 0);
}

function fmtPortaMMSS(sec){
  const s = Math.max(0, Math.floor(sec || 0));
  const mm = Math.floor(s / 60), ss = s % 60;
  return String(mm).padStart(2, '0') + ':' + String(ss).padStart(2, '0');
}

function nowClockHHMM(){
  const d = new Date();
  return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
}

function nowClockHHMMSS(){
  const d = new Date();
  return nowClockHHMM() + ':' + String(d.getSeconds()).padStart(2, '0');
}

function startCodeTimer(key){
  const t = CODE_TIMERS[key];
  if (!t || t.running) return;
  t.startMs = Date.now();
  t.running = true;
}

function pauseCodeTimer(key){
  const t = CODE_TIMERS[key];
  if (!t || !t.running) return;
  t.accumSec += Math.max(0, Math.floor((Date.now() - t.startMs) / 1000));
  t.running = false;
}

function resetCodeTimer(key){
  const t = CODE_TIMERS[key];
  if (!t) return;
  t.running = false;
  t.startMs = 0;
  t.accumSec = 0;
  t.marks = {};
}

const AVC_STATE = {
  wakeup: false,
  lkwHHMM: '',
  arrHHMM: '',
  manualDeltaH: '',
  pas: '',
  pad: '',
  hgt: '',
  tcBranch: 'avci_tromb', // 'avci_tromb' | 'avci_sem' | 'avch' | 'hsa'
  lytic: 'alteplase',     // 'alteplase' | 'tenecteplase'
  ogvSuspect: false,
  checks: {},
  cis: {},
  nihss: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  abcd2: {},
  rxTab: 'dapt21',
  log: []
};

const SCA_STATE = {
  deltaDorH: '',
  estCateMin: '',
  pas: '',
  pad: '',
  fc: '',
  killip: 1,
  stDev: false,
  tropPos: false,
  pcrAdm: false,
  vdOrPde5: false,
  branch: 'iamcsst',      // 'iamcsst' | 'scassst' | 'indet'
  lytic: 'tenecteplase',  // 'tenecteplase' | 'alteplase' | 'estreptoquinase'
  reperf60: '',           // '' | 'ok' | 'fail'
  checks: {},
  cis: {},
  vhr: {},                // Critérios de Muito Alto Risco (<2h)
  timi: {},
  heart: [0, 0, 0, 0, 0],
  feveRed: false,
  log: []
};

window._mbResetSubCalcStates = function(){
  AVC_STATE.lkwHHMM = ''; AVC_STATE.arrHHMM = ''; AVC_STATE.manualDeltaH = '';
  AVC_STATE.pas = ''; AVC_STATE.pad = ''; AVC_STATE.hgt = '';
  SCA_STATE.deltaDorH = ''; SCA_STATE.estCateMin = ''; SCA_STATE.pas = ''; SCA_STATE.pad = ''; SCA_STATE.fc = '';
};

function addCodeLog(key, msg){
  const st = key === 'avc' ? AVC_STATE : SCA_STATE;
  const sec = getCodeSec(key);
  st.log.unshift({ clock: nowClockHHMMSS(), porta: fmtPortaMMSS(sec), msg });
}

// Atualizador leve de 1s apenas para os relógios de Porta (AVC e SCA) sem re-renderizar inputs!
setInterval(() => {
  const elAvc = document.getElementById('avcPortaClock');
  if (elAvc && (CODE_TIMERS.avc.running || CODE_TIMERS.avc.accumSec > 0)) {
    const sec = getCodeSec('avc');
    const min = Math.floor(sec / 60);
    elAvc.textContent = `${fmtPortaMMSS(sec)} (${min} min)`;
    elAvc.style.color = min > 60 ? 'var(--red)' : (min > 45 ? 'var(--amber)' : 'var(--green)');
  }
  const elSca = document.getElementById('scaPortaClock');
  if (elSca && (CODE_TIMERS.sca.running || CODE_TIMERS.sca.accumSec > 0)) {
    const sec = getCodeSec('sca');
    const min = Math.floor(sec / 60);
    elSca.textContent = `${fmtPortaMMSS(sec)} (${min} min)`;
    elSca.style.color = min > 30 ? 'var(--red)' : (min > 10 ? 'var(--amber)' : 'var(--green)');
  }
}, 1000);

// Cálculo de ΔT do AVC em minutos (via HH:MM ou via horas diretas)
function computeAvcDeltaMin(){
  if (AVC_STATE.lkwHHMM && /^\d{2}:\d{2}$/.test(AVC_STATE.lkwHHMM)) {
    const arr = (AVC_STATE.arrHHMM && /^\d{2}:\d{2}$/.test(AVC_STATE.arrHHMM)) ? AVC_STATE.arrHHMM : nowClockHHMM();
    const [h1, m1] = AVC_STATE.lkwHHMM.split(':').map(Number);
    const [h2, m2] = arr.split(':').map(Number);
    let diff = (h2 * 60 + m2) - (h1 * 60 + m1);
    if (diff < 0) diff += 1440; // virou meia-noite
    return diff + Math.floor(getCodeSec('avc') / 60);
  }
  const rawDh = String(AVC_STATE.manualDeltaH ?? '').trim();
  if (rawDh !== '') {
    const h = parseFloat(rawDh.replace(',', '.'));
    if (!isNaN(h) && h >= 0) return Math.round(h * 60) + Math.floor(getCodeSec('avc') / 60);
  }
  return null;
}

const NIHSS_ITEMS = [
  { lbl:'1a. Nível de Consciência', opts:[[0,'0 — Alerta'],[1,'1 — Sonolento, desperta ao estímulo menor'],[2,'2 — Estupor / exige estímulo repetido ou doloroso'],[3,'3 — Coma / apenas respostas reflexas ou flácido']] },
  { lbl:'1b. Orientação (Mês atual e Idade)', opts:[[0,'0 — Responde ambas corretas'],[1,'1 — Uma correta (ou TOT/disartria grave)'],[2,'2 — Nenhuma correta / afásico / estupor']] },
  { lbl:'1c. Comandos (Abrir/fechar olhos e mão não parética)', opts:[[0,'0 — Realiza ambos'],[1,'1 — Realiza apenas um'],[2,'2 — Nenhum']] },
  { lbl:'2. Melhor Olhar Conjugado Horizontal', opts:[[0,'0 — Normal'],[1,'1 — Paralisia parcial do olhar'],[2,'2 — Desvio forçado do olhar (não vence c/ oculocefálico)']] },
  { lbl:'3. Campos Visuais', opts:[[0,'0 — Sem perda visual'],[1,'1 — Hemianopsia parcial / quadrantanopsia / extinção'],[2,'2 — Hemianopsia homônima completa'],[3,'3 — Hemianopsia bilateral / cegueira cortical']] },
  { lbl:'4. Paralisia Facial', opts:[[0,'0 — Simetria normal'],[1,'1 — Paresia menor (apagamento sulco nasolabial)'],[2,'2 — Paralisia parcial (face inferior — central)'],[3,'3 — Paralisia completa uni ou bilateral']] },
  { lbl:'5a. Motor Braço Direito (estender 90°/45° por 10s)', opts:[[0,'0 — Sem queda por 10s'],[1,'1 — Queda parcial antes de 10s s/ tocar leito'],[2,'2 — Algum esforço contra gravidade, mas toca o leito'],[3,'3 — Sem esforço contra gravidade (cai imediato)'],[4,'4 — Nenhum movimento']] },
  { lbl:'5b. Motor Braço Esquerdo (por 10s)', opts:[[0,'0 — Sem queda por 10s'],[1,'1 — Queda parcial <10s s/ tocar leito'],[2,'2 — Algum esforço contra gravidade, toca leito'],[3,'3 — Sem esforço contra gravidade'],[4,'4 — Nenhum movimento']] },
  { lbl:'6a. Motor Perna Direita (elevar 30° por 5s)', opts:[[0,'0 — Sem queda por 5s'],[1,'1 — Queda parcial <5s s/ tocar leito'],[2,'2 — Algum esforço contra gravidade, toca leito'],[3,'3 — Sem esforço contra gravidade'],[4,'4 — Nenhum movimento']] },
  { lbl:'6b. Motor Perna Esquerda (por 5s)', opts:[[0,'0 — Sem queda por 5s'],[1,'1 — Queda parcial <5s s/ tocar leito'],[2,'2 — Algum esforço contra gravidade, toca leito'],[3,'3 — Sem esforço contra gravidade'],[4,'4 — Nenhum movimento']] },
  { lbl:'7. Ataxia de Membros (Índex-nariz / Calcanhar-joelho)', opts:[[0,'0 — Ausente (ou paralisado/incompreensível)'],[1,'1 — Presente em 1 membro'],[2,'2 — Presente em 2 membros']] },
  { lbl:'8. Sensibilidade Dolorosa', opts:[[0,'0 — Normal'],[1,'1 — Hipoestesia leve a moderada'],[2,'2 — Perda grave / anestesia (ou coma/quadriplegia)']] },
  { lbl:'9. Melhor Linguagem (Afasia)', opts:[[0,'0 — Normal / sem afasia'],[1,'1 — Afasia leve a moderada'],[2,'2 — Afasia grave (Broca/Wernicke fragmentada)'],[3,'3 — Mutismo / afasia global (ou coma)']] },
  { lbl:'10. Disartria (Articulação)', opts:[[0,'0 — Articulação normal (ou intubado)'],[1,'1 — Disartria leve a moderada'],[2,'2 — Disartria grave / fala ininteligível ou anartria']] },
  { lbl:'11. Extinção e Desatenção (Negligência)', opts:[[0,'0 — Sem anormalidade'],[1,'1 — Desatenção/extinção em 1 modalidade (visual/tátil/auditiva)'],[2,'2 — Heminegligência profunda / anosognosia (>1 modalidade)']] }
];

const AVC_CONTRAINDICATIONS = [
  'Hemorragia intracraniana aguda na TC ou hipodensidade franca extensa (>1/3 do território da ACM)',
  'História prévia de Hemorragia Intracraniana (em qualquer época da vida)',
  'AVC isquêmico ou TCE grave ou cirurgia intracraniana/espinhal nos últimos 3 meses',
  'Suspeita clínica de Hemorragia Subaracnoidea (HSA) ou Dissecção Aguda de Aorta ou Endocardite Infecciosa',
  'Neoplasia intracraniana intra-axial ou neoplasia gastrointestinal maligna / sangramento GI ou urinário ativo (<21 dias)',
  'PA persistente > 185 × 110 mmHg refratária à terapia anti-hipertensiva EV',
  'Coagulopatia ativa: Plaquetas < 100.000/mm³, INR > 1,7, TTPa alargado por HNF (48h), Enoxaparina plena (<24h) ou uso de DOAC nas últimas 48h'
];

// Cálculo Oficial do GRACE In-Hospital Risk Score (0–372 pts — cortes ESC/SBC: ≤108 Baixo | 109–140 Interm | >140 Alto)
function calcGraceScore(age, hr, sbp, cr, killip, stDev, tropPos, pcrAdm){
  let pts = 0;
  // 1. Idade
  if (age < 30) pts += 0;
  else if (age <= 39) pts += 8;
  else if (age <= 49) pts += 25;
  else if (age <= 59) pts += 41;
  else if (age <= 69) pts += 58;
  else if (age <= 79) pts += 75;
  else if (age <= 89) pts += 91;
  else pts += 100;
  // 2. FC
  if (hr < 50) pts += 0;
  else if (hr <= 69) pts += 3;
  else if (hr <= 89) pts += 9;
  else if (hr <= 109) pts += 15;
  else if (hr <= 149) pts += 24;
  else if (hr <= 199) pts += 38;
  else pts += 46;
  // 3. PAS
  if (sbp < 80) pts += 58;
  else if (sbp <= 99) pts += 53;
  else if (sbp <= 119) pts += 43;
  else if (sbp <= 139) pts += 34;
  else if (sbp <= 159) pts += 24;
  else if (sbp <= 199) pts += 10;
  else pts += 0;
  // 4. Creatinina
  if (cr < 0.4) pts += 1;
  else if (cr < 0.8) pts += 4;
  else if (cr < 1.2) pts += 7;
  else if (cr < 1.6) pts += 10;
  else if (cr < 2.0) pts += 13;
  else if (cr < 4.0) pts += 21;
  else pts += 28;
  // 5. Killip
  if (killip === 2) pts += 20;
  else if (killip === 3) pts += 39;
  else if (killip >= 4) pts += 59;
  // 6. Binários
  if (pcrAdm) pts += 39;
  if (stDev) pts += 28;
  if (tropPos) pts += 14;
  return pts;
}

// ===== RENDERIZADOR 1: PROTOCOLO DINÂMICO DE AVC AGUDO (u4_avc_din) =====
function renderAvcDinamico(ctx){
  const tab = ctx.subTab.u4_avc_din || 'fluxo';
  const A = ctx.getAd();
  const { F, R, esc } = ctx;
  const kg = A.kg;

  const nihssTotal = AVC_STATE.nihss.reduce((a, b) => a + (Number(b) || 0), 0);
  const abcd2Total = Object.values(AVC_STATE.abcd2).reduce((a, b) => a + (Number(b) || 0), 0);
  const portaSec = getCodeSec('avc');
  const portaMin = Math.floor(portaSec / 60);
  const deltaMin = computeAvcDeltaMin();
  const hasDelta = deltaMin !== null;
  const deltaHStr = hasDelta ? `${Math.floor(deltaMin / 60)}h ${String(deltaMin % 60).padStart(2, '0')}m` : 'não informado';
  const rem45Min = hasDelta ? (270 - deltaMin) : 0;
  const hasCI = Object.values(AVC_STATE.cis).some(Boolean);

  // Doses dos Fibrinolíticos para o peso no AVCi
  const altTotalMg = Math.min(90, R(kg * 0.9, 1));
  const altBolusMg = R(altTotalMg * 0.1, 1);
  const altInfMg = R(altTotalMg - altBolusMg, 1);
  // Tenecteplase no AVCi: 0,25 mg/kg (TETO ESTRITO 25 MG = 5 mL da solução 5 mg/mL!)
  const tnkAvcMg = Math.min(25, R(kg * 0.25, 1));
  const tnkAvcMl = R(tnkAvcMg / 5, 2);

  // Semáforo da Janela ΔT
  let winCls = 'green', winTitle = '', winSub = '';
  if (!hasDelta && !AVC_STATE.wakeup) {
    winCls = 'blue';
    winTitle = 'AGUARDANDO HORÁRIO DO ICTUS / ΔT';
    winSub = 'Informe a Hora do Ictus (ou o ΔT em horas) acima para calcular a janela exata de Trombólise EV (≤4,5h) e Trombectomia Mecânica (≤6–24h).';
  } else if (AVC_STATE.wakeup) {
    winCls = 'amber';
    winTitle = `WAKE-UP STROKE / INÍCIO DESCONHECIDO (Último visto normal há ~${deltaHStr})`;
    winSub = 'Trombólise EV convencional contraindicada sem imagem avançada → elegível a Trombólise EV SE RM mostrar mismatch DWI(+)/FLAIR(−) (<4,5h do despertar — estudo WAKE-UP) ou TC Perfusão favorável (EXTEND). SOLICITAR ANGIOTC IMEDIATA p/ avaliar Trombectomia Mecânica (até 24h — DAWN/DEFUSE-3)!';
  } else if (deltaMin <= 270) {
    winCls = 'green';
    winTitle = `DENTRO DA JANELA DE TROMBÓLISE EV (ΔT = ${deltaHStr} ≤ 4,5h • Restam ${rem45Min} min!)`;
    winSub = `Elegível a Fibrinolítico EV (meta Porta-Agulha ≤ 60 min)${nihssTotal >= 6 || AVC_STATE.ogvSuspect ? ' + SOLICITAR ANGIOTC IMEDIATA p/ Trombectomia Mecânica (NIHSS ≥6 ou sinal cortical de OGV)!' : ' + avaliar AngioTC se suspeita de Oclusão de Grande Vaso.'}`;
  } else if (deltaMin <= 360) {
    winCls = 'amber';
    winTitle = `FORA DA JANELA PADRÃO DE 4,5h P/ TROMBÓLISE EV (ΔT = ${deltaHStr}), MAS DENTRO DE 6h P/ TROMBECTOMIA!`;
    winSub = 'Fibrinolítico EV apenas se protocolo de imagem avançada (4,5–9h c/ TC Perfusão/RM penumbra). PRIORIDADE MÁXIMA: AngioTC imediata p/ TROMBECTOMIA MECÂNICA (oclusão ACI / ACM-M1 / Basilar c/ ASPECTS ≥ 6)!';
  } else if (deltaMin <= 1440) {
    winCls = 'amber';
    winTitle = `JANELA ESTENDIDA 6 A 24 HORAS (ΔT = ${deltaHStr}) — AVALIAR TROMBECTOMIA MECÂNICA!`;
    winSub = 'Fora de janela p/ trombólise EV padrão. Se NIHSS ≥ 6 ou déficit cortical/tronco importante → realizar AngioTC + TC Perfusão / RM urgente (critérios DAWN / DEFUSE-3 na circulação anterior ou até 24h na oclusão de Artéria Basilar)!';
  } else {
    winCls = 'red';
    winTitle = `ΔT > 24 HORAS (${deltaHStr}) — FORA DE JANELA DE REPERFUSÃO AGUDA`;
    winSub = 'Foco em neuroproteção clínica, controle pressórico permissivo, triagem de disfagia, prevenção secundária precoce e investigação etiológica.';
  }

  const navPills = `
    <div class="pills">
      <button class="pill ${tab==='fluxo'?'active':''}" data-subtab="u4_avc_din:fluxo">1. Fluxo Dinâmico, ΔT &amp; Trombólise / Trombectomia</button>
      <button class="pill ${tab==='escalas'?'active':''}" data-subtab="u4_avc_din:escalas">2. Escala NIHSS (${nihssTotal} pts) &amp; ABCD² (${abcd2Total} pts)</button>
      <button class="pill ${tab==='pos'?'active':''}" data-subtab="u4_avc_din:pos">3. Pós-AVC (24h), Complicações &amp; Receitas de Alta</button>
    </div>`;

  if (tab === 'escalas') {
    const nihssInterp = nihssTotal === 0 ? '0 — Sem déficit mensurável (atenção: sintomas de fossa posterior/vertigem/ataxia troncular podem pontuar 0!)'
      : (nihssTotal <= 4 ? `${nihssTotal} pts — AVC Leve (se déficit incapacitante como afasia, hemianopsia ou mão dominante → AINDA elegível a trombólise! Se não incapacitante e sem rtPA → DAPT 21 dias!)`
      : (nihssTotal <= 15 ? `${nihssTotal} pts — AVC Moderado (forte benefício de reperfusão; NIHSS ≥ 6 sugere Oclusão de Grande Vaso → pedir AngioTC!)`
      : (nihssTotal <= 20 ? `${nihssTotal} pts — AVC Moderado a Grave (alta probabilidade de OGV → AngioTC + Trombectomia!)`
      : `${nihssTotal} pts — AVC Grave (>20 pts: vigiar via aérea/Glasgow ≤8 e maior risco de transformação hemorrágica, mas benefício mantido se dentro da janela e sem hipodensidade extensa!)`)));

    const abcd2Items = [
      ['a', 'A — Idade ≥ 60 anos', 1],
      ['b', 'B — PA inicial ≥ 140 × 90 mmHg', 1],
      ['c2', 'C — Clínica: Fraqueza unilateral focal (+2 pts)', 2],
      ['c1', 'C — Clínica: Alteração isolada da fala SEM fraqueza (+1 pt — marque só um C)', 1],
      ['d2', 'D — Duração do AIT ≥ 60 minutos (+2 pts)', 2],
      ['d1', 'D — Duração do AIT 10 a 59 minutos (+1 pt — marque só um D)', 1],
      ['dm', 'D — Diabetes Mellitus', 1]
    ];

    return ctx.renderAdBar('compact') + navPills + `
      <div class="card" style="border-left:4px solid var(--banner-bd);">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
          <div>
            <h3 style="margin:0;">Escala NIHSS Interativa Completa (11 Domínios • 0 a 42 pontos)</h3>
            <div class="muted">Pontue exatamente o que o paciente faz (não o que você acha que ele conseguiria fazer)</div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn-primary btn-sm" data-action="u4-avc-apply-nihss">↳ Salvar NIHSS (${nihssTotal}) &amp; Voltar ao Fluxo</button>
            <button class="btn-outline btn-sm" data-action="u4-avc-zero-nihss">↺ Zerar NIHSS</button>
          </div>
        </div>
        <div class="alert ${nihssTotal >= 6 ? 'red' : (nihssTotal > 0 ? 'amber' : 'green')}" style="margin-top:0;">
          <strong>NIHSS Total: ${nihssInterp}</strong>
        </div>
        ${NIHSS_ITEMS.map((it, idx) => `
          <div class="calc-row">
            <label><b>${esc(it.lbl)}</b></label>
            <select data-avc-nihss="${idx}">
              ${it.opts.map(o => `<option value="${o[0]}" ${Number(AVC_STATE.nihss[idx])===o[0]?'selected':''}>${esc(o[1])}</option>`).join('')}
            </select>
          </div>`).join('')}
      </div>

      <div class="card">
        <h3>Escore ABCD² — Estratificação de Ataque Isquêmico Transitório / AIT (Déficit 100% Revertido)</h3>
        ${abcd2Items.map(([k, lbl, pts]) => `
          <label class="calc-check">
            <input type="checkbox" data-avc-abcd2="${k}" data-pts="${pts}" ${AVC_STATE.abcd2[k]?'checked':''}>
            <span>${esc(lbl)}</span>
            <span class="pts">+${pts} pt</span>
          </label>`).join('')}
        <div class="alert ${abcd2Total >= 4 ? 'red' : 'amber'}" style="margin-top:10px;margin-bottom:0;">
          <strong>ABCD² = ${abcd2Total}/7 pontos:</strong> ${abcd2Total >= 4
            ? 'ALTO RISCO de AVCi nos próximos 2–7 dias! Internar / investigação hospitalar acelerada (TC/RM, AngioTC/Doppler carótidas em <24h, ECG/Holter, Eco) + INICIAR DAPT POR 21 DIAS (AAS 300 mg ataque → 100 mg/d + Clopidogrel 300 mg ataque → 75 mg/d) + Atorvastatina 40–80 mg!'
            : 'Risco baixo/moderado (0–3): realizar neuroimagem + imagem cervical + ECG antes de qualquer alta; se sem fonte cardioembólica, AAS 100 mg/d (ou DAPT curta se estenose intracraniana/alto risco clínico) + Estatina.'}
        </div>
      </div>`;
  }

  if (tab === 'pos') {
    const rxModels = {
      dapt21: {
        title: 'PREVENÇÃO SECUNDÁRIA — AVCi MENOR (NIHSS ≤ 3 S/ TROMBÓLISE) OU AIT DE ALTO RISCO (ABCD² ≥ 4)',
        body: `PREVENÇÃO SECUNDÁRIA PÓS-AVCi MENOR / AIT DE ALTO RISCO (ESTUDOS CHANCE / POINT):
1) ÁCIDO ACETILSALICÍLICO (AAS) 100 MG (SUS) -------------------------------- USO CONTÍNUO
   ATAQUE NO D1: 300 MG (3 CPS) VO (SE NÃO FEITO). MANUTENÇÃO: TOMAR 01 COMPRIMIDO (100 MG) APÓS O ALMOÇO TODOS OS DIAS.
2) BISSULFATO DE CLOPIDOGREL 75 MG (SUS / $) -------------------------------- USO POR 21 DIAS
   ATAQUE NO D1: 300 MG (4 CPS) VO. MANUTENÇÃO: TOMAR 01 COMPRIMIDO (75 MG) VO 1X/DIA POR EXATAMENTE 21 DIAS (APÓS 21 DIAS, SUSPENDER O CLOPIDOGREL E MANTER APENAS O AAS 100 MG/DIA, SALVO ORIENTAÇÃO DO NEUROLOGISTA).
3) OMEPRAZOL 20 MG (SUS) ---------------------------------------------------- USO DURANTE DAPT
   TOMAR 01 CÁPSULA EM JEJUM PELA MANHÃ ENQUANTO EM DUPLA ANTIAGREGAÇÃO.
4) ATORVASTATINA 40 MG OU 80 MG (SUS ALTO CUSTO / $) ------------------------ USO CONTÍNUO
   TOMAR 01 COMPRIMIDO (80 MG; OU 40 MG SE >75 ANOS/INTOLERÂNCIA) VO À NOITE (META LDL < 50–70 MG/DL).
5) CONTROLE ANTI-HIPERTENSIVO (META AMBULATORIAL < 130×80 MMHG):
   PREFERIR ASSOCIAÇÃO IECA (ENALAPRIL 10–20 MG 12/12H) OU BRA (LOSARTANA 50 MG 12/12H) + TIAZÍDICO (HIDROCLOROTIAZIDA 25 MG OU INDAPAMIDA) OU ANLODIPINO 5–10 MG/DIA.
ORIENTAÇÕES:
- RETORNO IMEDIATO AO PRONTO-SOCORRO (192) SE QUALQUER NOVO DÉFICIT MOTOR, ASSIMETRIA FACIAL, ALTERAÇÃO DA FALA OU VISÃO.
- SEGUIMENTO COM NEUROLOGIA + FISIOTERAPIA / FONOAUDIOLOGIA + CESSAÇÃO DO TABAGISMO.`
      },
      atero: {
        title: 'PREVENÇÃO SECUNDÁRIA — AVCi NÃO CARDIOEMBÓLICO (INICIAR 24H PÓS-TROMBÓLISE APÓS TC DE CONTROLE LIMPA!)',
        body: `PREVENÇÃO SECUNDÁRIA — AVC ISQUÊMICO ATEROTROMBÓTICO / LACUNAR:
1) ÁCIDO ACETILSALICÍLICO (AAS) 100 MG (SUS) -------------------------------- USO CONTÍNUO
   TOMAR 01 COMPRIMIDO (100 MG), VIA ORAL, APÓS O ALMOÇO, TODOS OS DIAS.
   [ATENÇÃO: SE FEZ TROMBÓLISE EV, SÓ INICIAR APÓS 24 HORAS E COM TC DE CRÂNIO DE CONTROLE SEM SANGRAMENTO!]
2) ATORVASTATINA 80 MG (OU ROSUVASTATINA 20–40 MG) -------------------------- USO CONTÍNUO
   TOMAR 01 COMPRIMIDO À NOITE, USO CONTÍNUO (META LDL < 50–70 MG/DL; ASSOCIAR EZETIMIBA 10 MG SE NECESSÁRIO).
3) CONTROLE PRESSÓRICO AMBULATORIAL (REINICIAR/TITULAR APÓS 24–72H DE ESTABILIDADE NEUROLÓGICA):
   META < 130×80 MMHG (IECA/BRA + ANLODIPINO OU TIAZÍDICO).
4) RASTREIO OBRIGATÓRIO CONCLUÍDO OU ENCAMINHADO:
   DOPPLER/ANGIOTC DE CARÓTIDAS (SE ESTENOSE SINTOMÁTICA 70–99% IPSILATERAL → ENDARTERECTOMIA IDEALMENTE EM ATÉ 14 DIAS!), ECOCARDIOGRAMA, HOLTER 24H, HBA1C E PERFIL LIPÍDICO.`
      },
      fa: {
        title: 'PREVENÇÃO SECUNDÁRIA — AVCi CARDIOEMBÓLICO (FIBRILAÇÃO ATRIAL • REGRA 1–3–6–12 DIAS)',
        body: `PREVENÇÃO SECUNDÁRIA — AVC ISQUÊMICO CARDIOEMBÓLICO (FIBRILAÇÃO ATRIAL NÃO VALVAR):
• MOMENTO SEGURO P/ INICIAR ANTICOAGULAÇÃO PLENA (REGRA 1–3–6–12 DIAS, APÓS TC DE CONTROLE SEM TRANSFORMAÇÃO HEMORRÁGICA):
  - AIT (sem infarto na imagem): Dia 1
  - AVCi pequeno / leve (NIHSS < 8): Dia 3
  - AVCi moderado (NIHSS 8–15): Dia 6
  - AVCi extenso / grave (NIHSS ≥ 16): Dia 12 a 14 (repetir TC crânio antes de iniciar!).
  (Nota: NÃO fazer "ponte" com heparina plena na fase aguda do AVCi — aumenta sangramento cerebral sem benefício!).

PRESCRIÇÃO AMBULATORIAL (APÓS LIBERAÇÃO PELA JANELA ACIMA • ClCr ${F(A.clcr,0)} mL/min):
1) APIXABANA 5 MG ($) ------------------------------------------------------- USO CONTÍNUO
   TOMAR 01 COMPRIMIDO DE 12/12 HORAS (REDUZIR P/ 2,5 MG 12/12H SOMENTE SE ≥2 CRITÉRIOS: IDADE ≥80A, PESO ≤60KG OU CR ≥1,5 MG/DL).
   [OU RIVAROXABANA ${A.clcr < 50 ? '15 MG (ClCr 15–49)' : '20 MG'} 1X/DIA JUNTO COM O JANTAR | OU VARFARINA 5 MG (SUS) AJUSTADA P/ INR 2,0–3,0 (OBRIGATÓRIA SE PRÓTESE MECÂNICA OU ESTENOSE MITRAL MOD/GRAVE!)].
   *SUSPENDER O AAS QUANDO INICIAR O ANTICOAGULANTE ORAL (SALVO STENT CORONARIANO RECENTE).*
2) ATORVASTATINA 40 MG (SUS / $) -------------------------------------------- 01 CP À NOITE
3) CONTROLE DE PA (<130×80 MMHG) E CONTROLE DE FC DA FA (BETABLOQUEADOR).`
      }
    };
    const curRx = rxModels[AVC_STATE.rxTab] || rxModels.dapt21;

    return ctx.renderAdBar('compact') + navPills + `
      <div class="card" style="border-left:4px solid var(--banner-bd);">
        <h3>Monitorização Pós-Trombólise EV nas Primeiras 24 Horas &amp; Manejo de Complicações</h3>
        <div class="tbl-wrap"><table class="med-tbl">
          <thead><tr><th>Item de Vigilância (UTI / UAVC)</th><th>Protocolo Estrito das Primeiras 24 Horas Pós-rtPA / TNK</th></tr></thead>
          <tbody>
            <tr><td><b>Frequência de PA &amp; Exame Neurológico (NIHSS)</b></td><td class="td-calc">• <b>Primeiras 2 horas:</b> a cada <b>15 minutos</b><br>• <b>Da 3ª à 8ª hora (6h seguintes):</b> a cada <b>30 minutos</b><br>• <b>Da 9ª à 24ª hora (16h seguintes):</b> a cada <b>60 minutos</b></td></tr>
            <tr><td><b>Meta Pressórica Pós-Trombólise</b></td><td class="td-warn">Manter rigorosamente <b>PA &lt; 180 × 105 mmHg</b> durante e pelas 24h seguintes (Metoprolol EV, Hidralazina EV, Nipride ou Nicardipino/Labetalol).</td></tr>
            <tr><td><b>Travas das Primeiras 24 Horas</b></td><td>• <b>PROIBIDO AAS, Clopidogrel, Heparina ou Enoxaparina nas primeiras 24h!</b> Realizar <b>TC de Crânio sem contraste com 24h</b> antes de iniciar antitrombóticos e profilaxia farmacológica de TEV (usar compressão pneumática intermitente no D1).<br>• Evitar SNG, SVD e punções arteriais/venosas centrais nas primeiras 24h; manter <b>Jejum (NPO)</b> até avaliação fonoaudiológica de disfagia!</td></tr>
            <tr><td><b>🚨 Deterioração Neurológica / Sangramento Pós-rtPA</b></td><td class="td-warn">Cefaleia aguda intensa, náuseas/vômitos, queda ≥ 4 pts no NIHSS/Glasgow ou pico hipertensivo:<br>1) <b>INTERROMPER A INFUSÃO DE ALTEPLASE IMEDIATAMENTE!</b><br>2) <b>TC de Crânio de emergência</b> + colher Hb, Plaquetas, TP/TTPa, Fibrinogênio e tipagem.<br>3) Confirmada hemorragia sintomática: <b>Crioprecipitado 10 Unidades EV</b> (repetir se Fibrinogênio &lt; 150 mg/dL) + <b>Ácido Tranexâmico 1.000 mg EV em 10 min</b> + acionar Neurocirurgia e Hematologia.</td></tr>
            <tr><td><b>🚨 Angioedema Orolingual Pós-rtPA (1–5%, maior c/ IECA!)</b></td><td>1) Parar infusão de rtPA e inspecionar língua/úvula/laringe (se progressão posterior/estridor → <b>IOT precoce acordado/videolaringo</b>!).<br>2) <b>Metilprednisolona 125 mg EV</b> + <b>Difenidramina 50 mg EV</b> + <b>Famotidina 20 mg EV</b> (+ Adrenalina 1:1.000 0,3 mL IM ou 3–5 mL nebulizada se edema laríngeo ameaçador).</td></tr>
          </tbody>
        </table></div>
      </div>

      <div class="card">
        <h3>Investigação Etiológica Hospitalar (TOAST) &amp; Prescrições Prontas para Alta</h3>
        <div class="alert blue" style="margin-top:0;">
          <strong>Pacote Investigativo Pós-AVCi / AIT:</strong> 1) <b>Imagem Vascular Cervical e Intracraniana</b> (AngioTC / AngioRM ou Doppler de Carótidas — se estenose carotídea sintomática 70–99%, revascularizar idealmente em até 14 dias!); 2) <b>ECG + Monitorização / Holter ≥ 24–72h</b> (rastrear FA oculta); 3) <b>Ecocardiograma Transtorácico</b> (e Transesofágico c/ microbolhas em &lt;60a criptogênico p/ FOP/trombo AE); 4) <b>Perfil Lipídico, HbA1c, Função Renal, Sorologias (Sífilis/HIV/Chagas conforme epidemiologia)</b>.
        </div>
        <div class="pills">
          <button class="pill ${AVC_STATE.rxTab==='dapt21'?'active':''}" data-action="u4-avc-rxtab" data-rt="dapt21">AVCi Menor (NIHSS ≤3) / AIT Alto Risco (DAPT 21d)</button>
          <button class="pill ${AVC_STATE.rxTab==='atero'?'active':''}" data-action="u4-avc-rxtab" data-rt="atero">AVCi Não Cardioembólico (Pós-24h)</button>
          <button class="pill ${AVC_STATE.rxTab==='fa'?'active':''}" data-action="u4-avc-rxtab" data-rt="fa">AVCi Cardioembólico / FA (Regra 1–3–6–12d)</button>
        </div>
        <div class="tpl-box">
          <div class="tpl-head">
            <b>${esc(curRx.title)}</b>
            <div class="tpl-acts">
              <button class="btn-copy" onclick="doCopy(${ctx.regCopy(curRx.body, 'Prescrição pós-AVC copiada!')})">📋 Copiar</button>
              <button class="btn-copy" onclick="doPrintRx(${ctx.regPrint(curRx.title, curRx.body)})">🖨️ Imprimir A4</button>
            </div>
          </div>
          <div class="tpl-pre">${esc(curRx.body)}</div>
        </div>
      </div>`;
  }

  // ABA 1: FLUXO DINÂMICO DO CÓDIGO AVC
  const mks = CODE_TIMERS.avc.marks;
  const markBtn = (id, lbl, limMin) => {
    const val = mks[id];
    const ok = val != null && val <= limMin;
    const cls = val == null ? '' : (ok ? 'active' : '');
    const style = val == null ? '' : (ok ? 'background:var(--green);border-color:var(--green);color:#fff;' : 'background:var(--red-bd);border-color:var(--red-bd);color:#fff;');
    return `<button class="pill ${cls}" style="min-height:31px;font-size:12px;${style}" data-action="u4-avc-stamp" data-mk="${id}" data-lbl="${esc(lbl)}" data-lim="${limMin}">
      ${val != null ? `✓ ${esc(lbl)}: ${val}m (meta ≤${limMin}m)` : `⏱️ Carimbar ${esc(lbl)} (≤${limMin}m)`}
    </button>`;
  };

  const quickChks = [
    ['hgt', 'HGT Capilar Feito'],
    ['pa2', 'PA nos 2 Braços (s/ Dissecção)'],
    ['spo2', 'SpO₂ ≥94% (O₂ só se <94%)'],
    ['acesso', '2 Acessos EV + Lab Coletado'],
    ['ecg', 'ECG 12d (s/ atrasar TC)'],
    ['npo', 'Jejum Absoluto (NPO)'],
    ['angiotc', 'AngioTC solicitada (suspeita OGV)']
  ];

  const logPlain = [
    `CÓDIGO AVC AGUDO — FOLHA CRONOMETRADA (${F(kg,0)} kg • ${A.idade}a • NIHSS ${nihssTotal})`,
    `ΔT estimado: ${deltaHStr}${AVC_STATE.wakeup ? ' (Wake-Up Stroke)' : ''} | PA: ${AVC_STATE.pas}×${AVC_STATE.pad} mmHg | HGT: ${AVC_STATE.hgt} mg/dL`,
    ...AVC_STATE.log.slice().reverse().map(l => `[${l.clock} | Porta+${l.porta}] ${l.msg}`)
  ].join('\n');

  return ctx.renderAdBar('compact') + navPills + `
    <div class="card" style="border-left:4px solid var(--banner-bd);">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:8px;">
        <div>
          <h3 style="margin:0;">Código AVC Agudo — Tempos Porta-TC / Porta-Agulha &amp; Janela ΔT</h3>
          <div class="muted">"Tempo é Cérebro" (~1,9 milhão de neurônios/min) • Metas: Porta-TC ≤ 25m | Porta-Laudo ≤ 45m | Porta-Agulha ≤ 60m</div>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button class="btn-primary btn-sm" data-action="u4-avc-timer-start">▶ Chegada na Porta (T0)</button>
          <button class="btn-outline btn-sm" data-action="u4-avc-timer-pause">⏸ Pausar</button>
          <button class="btn-danger btn-sm" data-action="u4-avc-reset">↺ Zerar Caso</button>
        </div>
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:8px 12px;background:var(--zebra);border:1px solid var(--line);border-radius:8px;margin-bottom:8px;">
        <div>
          <span class="muted" style="font-weight:700;">Tempo de Porta:</span>
          <strong id="avcPortaClock" style="font-size:21px;margin-left:6px;font-variant-numeric:tabular-nums;color:${portaMin>60?'var(--red)':(portaMin>45?'var(--amber)':'var(--green)')};">${fmtPortaMMSS(portaSec)} (${portaMin} min)</strong>
        </div>
        <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
          <span class="badge ${nihssTotal>=6?'red':'blue'}" style="cursor:pointer;" data-subtab="u4_avc_din:escalas">NIHSS: ${nihssTotal} pts (clique p/ calcular)</span>
        </div>
      </div>

      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
        ${markBtn('med', 'Médico', 10)}
        ${markBtn('tc', 'TC Crânio', 25)}
        ${markBtn('laudo', 'Laudo TC', 45)}
        ${markBtn('agulha', 'Porta-Agulha', 60)}
        ${markBtn('virilha', 'Porta-Virilha', 90)}
      </div>

      <div class="form-grid-3" style="margin-bottom:6px;">
        <div class="field"><label>Hora do Ictus / Último Visto Bem (HH:MM)</label>
          <input type="time" id="avc_lkw_t" value="${esc(AVC_STATE.lkwHHMM)}">
        </div>
        <div class="field"><label>Hora da Chegada / Avaliação (HH:MM)</label>
          <div style="display:flex;gap:5px;">
            <input type="time" id="avc_arr_t" value="${esc(AVC_STATE.arrHHMM)}" style="flex:1;">
            <button class="btn-outline btn-sm" data-action="u4-avc-set-now" title="Preencher hora atual">Agora</button>
          </div>
        </div>
        <div class="field"><label>OU ΔT Direto em Horas (se s/ hora exata)</label>
          <input type="number" step="0.25" min="0" max="72" id="avc_man_dh" value="${esc(AVC_STATE.manualDeltaH)}" placeholder="Ex: 1.5">
        </div>
      </div>

      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
        <button class="pill ${AVC_STATE.wakeup?'active':''}" style="min-height:30px;font-size:12.2px;" data-action="u4-avc-toggle" data-k="wakeup">
          ${AVC_STATE.wakeup ? '✓ ' : ''}Wake-Up Stroke / Acordou c/ Déficit
        </button>
        <button class="pill ${AVC_STATE.ogvSuspect||nihssTotal>=6?'active':''}" style="min-height:30px;font-size:12.2px;" data-action="u4-avc-toggle" data-k="ogvSuspect">
          ${(AVC_STATE.ogvSuspect||nihssTotal>=6) ? '✓ ' : ''}Suspeita de OGV (Desvio olhar / Afasia / Negligência / NIHSS ≥6)
        </button>
      </div>

      <div class="alert ${winCls}" style="margin-top:0;margin-bottom:10px;">
        <strong>${esc(winTitle)}</strong><br>${esc(winSub)}
      </div>

      <!-- PARÂMETROS VITAIS CRÍTICOS DE PORTA (PA E HGT) + CHECKS -->
      <div class="form-grid-3" style="margin-bottom:8px;">
        <div class="field"><label>PA Sistólica Atual (mmHg)</label><input type="number" id="avc_pas" value="${AVC_STATE.pas}" placeholder="Ex: 168"></div>
        <div class="field"><label>PA Diastólica Atual (mmHg)</label><input type="number" id="avc_pad" value="${AVC_STATE.pad}" placeholder="Ex: 96"></div>
        <div class="field"><label>HGT Capilar Imediato (mg/dL)</label><input type="number" id="avc_hgt" value="${AVC_STATE.hgt}" placeholder="Ex: 112"></div>
      </div>

      ${(AVC_STATE.hgt !== '' && Number(AVC_STATE.hgt) > 0 && Number(AVC_STATE.hgt) < 60) ? `<div class="alert red" style="margin-top:0;"><strong>🚨 HIPOGLICEMIA (${AVC_STATE.hgt} mg/dL &lt; 60 mg/dL — PRINCIPAL MIMIC DE AVC!):</strong> Administrar <b>20 a 40 mL de Glicose 50% EV imediatamente</b> (+ Tiamina 100 mg se etilista/desnutrido) e reavaliar o déficit neurológico!</div>` : ''}
      ${(AVC_STATE.hgt !== '' && Number(AVC_STATE.hgt) > 180) ? `<div class="alert amber" style="margin-top:0;"><strong>Hiperglicemia (${AVC_STATE.hgt} mg/dL &gt; 180 mg/dL — piora área de penumbra!):</strong> Corrigir com Insulina Regular visando manter glicemia entre <b>140 e 180 mg/dL</b> (evitando hipoglicemia!).</div>` : ''}

      <div style="font-size:12px;font-weight:800;color:var(--muted);text-transform:uppercase;margin-bottom:5px;">Estabilização &amp; Exames Simultâneos (toque p/ ticar e registrar):</div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;">
        ${quickChks.map(([k, lbl]) => `<button class="pill ${AVC_STATE.checks[k]?'active':''}" style="min-height:30px;font-size:12px;" data-action="u4-avc-chk" data-k="${k}" data-lbl="${esc(lbl)}">${AVC_STATE.checks[k]?'✓ ':''}${esc(lbl)}</button>`).join('')}
      </div>

      <!-- RAMIFICAÇÃO PÓS-TC DE CRÂNIO -->
      <div style="padding-top:10px;border-top:1px solid var(--line);">
        <div style="font-size:12px;font-weight:800;color:var(--muted);text-transform:uppercase;margin-bottom:6px;">Resultado da TC de Crânio sem Contraste (selecione o caminho):</div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
          <button class="pill ${AVC_STATE.tcBranch==='avci_tromb'?'active':''}" data-action="u4-avc-branch" data-b="avci_tromb">AVCi — Candidato a Reperfusão (Trombólise ± Trombectomia)</button>
          <button class="pill ${AVC_STATE.tcBranch==='avci_sem'?'active':''}" data-action="u4-avc-branch" data-b="avci_sem">AVCi Sem Trombólise / AIT</button>
          <button class="pill ${AVC_STATE.tcBranch==='avch'?'active':''}" data-action="u4-avc-branch" data-b="avch">AVCh Intraparenquimatoso (Sangue na TC)</button>
          <button class="pill ${AVC_STATE.tcBranch==='hsa'?'active':''}" data-action="u4-avc-branch" data-b="hsa">HSA (Subaracnoidea)</button>
        </div>

        ${AVC_STATE.tcBranch === 'avci_tromb' ? `
          ${(AVC_STATE.pas >= 185 || AVC_STATE.pad >= 110) ? `
            <div class="alert red">
              <strong>🛑 TRAVA PRESSÓRICA PRÉ-TROMBÓLISE (PA Atual ${AVC_STATE.pas}×${AVC_STATE.pad} ≥ 185×110 mmHg!):</strong><br>
              Baixar PA com segurança para <strong>&lt; 185 × 110 mmHg ANTES</strong> do bolus do fibrinolítico (e manter &lt; 180×105 por 24h):<br>
              • <b>Metoprolol EV (5 mg/5 mL):</b> 5 mg EV lento (1 mg/min) a cada 5–10 min (máx 15–20 mg) <i>[se s/ asma/bradicardia/IC descomp.]</i><br>
              • <b>Hidralazina EV (20 mg/1 mL + 19 mL AD = 1 mg/mL):</b> 5 a 10 mg EV lento a cada 20 min<br>
              • <b>Nitroprussiato em BIC (50 mg + 248 mL SG5% = 200 mcg/mL):</b> iniciar 0,25–0,5 mcg/kg/min = <b>${F(0.25*kg*60/200,1)} a ${F(0.5*kg*60/200,1)} mL/h</b> (equipo fotossensível!)<br>
              • <b>Labetalol EV:</b> 10–20 mg em 1–2 min (pode repetir 1×) ou <b>Nicardipino BIC</b> 5–15 mg/h (se disponíveis).
            </div>
          ` : (AVC_STATE.pas && AVC_STATE.pad ? `<div class="alert green"><strong>✓ PA Pré-Trombólise Elegível (${AVC_STATE.pas}×${AVC_STATE.pad} &lt; 185×110 mmHg):</strong> após iniciar fibrinolítico, manter PA estritamente <b>&lt; 180 × 105 mmHg</b> pelas próximas 24h.</div>` : `<div class="alert amber"><strong>⚠️ Informe PA Sistólica, PA Diastólica e HGT acima</strong> para validar elegibilidade pressórica (&lt;185×110 mmHg) e excluir hipoglicemia.</div>`)}

          <div class="card" style="background:var(--zebra);margin-bottom:10px;">
            <h4 style="margin-top:0;">Checklist de Segurança — Contraindicações à Trombólise EV (marque apenas se PRESENTE)</h4>
            ${AVC_CONTRAINDICATIONS.map((c, ci) => `
              <label class="chk-item" style="padding:5px 4px;">
                <input type="checkbox" data-avc-ci="${ci}" ${AVC_STATE.cis[ci]?'checked':''}>
                <span style="${AVC_STATE.cis[ci]?'color:var(--red);font-weight:800;text-decoration:none;':''}">${esc(c)}</span>
              </label>`).join('')}
            ${hasCI ? `<div class="alert red" style="margin-top:8px;margin-bottom:0;"><strong>🚫 CONTRAINDICAÇÃO À TROMBÓLISE EV PRESENTE!</strong> NÃO administrar fibrinolítico endovenoso. Se houver suspeita/confirmação de <b>Oclusão de Grande Vaso (OGV)</b> na AngioTC, acionar imediatamente <b>TROMBECTOMIA MECÂNICA ISOLADA</b> (a maioria das CIs sistêmicas ao rtPA NÃO contraindica trombectomia mecânica!).</div>` : ''}
          </div>

          <div class="res-box" style="border-left:4px solid var(--banner-bd);">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
              <strong style="font-size:15px;color:var(--heading);">Escolha o Fibrinolítico Disponível no Serviço (Calculado p/ ${F(kg,1)} kg):</strong>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button class="pill ${AVC_STATE.lytic==='alteplase'?'active':''}" style="min-height:31px;font-size:12.2px;" data-action="u4-avc-lytic" data-ly="alteplase">Alteplase (rtPA 0,9 mg/kg)</button>
                <button class="pill ${AVC_STATE.lytic==='tenecteplase'?'active':''}" style="min-height:31px;font-size:12.2px;" data-action="u4-avc-lytic" data-ly="tenecteplase">Tenecteplase AVC (0,25 mg/kg • máx 25 mg)</button>
              </div>
            </div>

            ${!A.hasKg ? `<div class="alert amber"><strong>⚠️ Informe o Peso Real (kg) na barra superior</strong> para calcular o bolus e a infusão do fibrinolítico sem dose fictícia.</div>` : (AVC_STATE.lytic === 'alteplase' ? `
              <div class="res-big">Alteplase (Actilyse® 1 mg/mL) — Dose Total (0,9 mg/kg, teto 90 mg): ${F(altTotalMg, 1)} mg (${F(altTotalMg, 1)} mL)</div>
              <ul class="tight" style="margin-top:6px;">
                <li><b>1) BOLUS EV (10% da dose em 1 minuto):</b> <b><u>${F(altBolusMg, 1)} mg = ${F(altBolusMg, 1)} mL</u></b> EV em 1 minuto.</li>
                <li><b>2) INFUSÃO EM BOMBA (90% restantes em 60 minutos):</b> <b><u>${F(altInfMg, 1)} mg = ${F(altInfMg, 1)} mL</u></b> correr a <b>${F(altInfMg, 1)} mL/h</b> por 1 hora (ao término, lavar o equipo com 20–30 mL de SF 0,9% na mesma vazão para infundir o volume residual do circuito!).</li>
                <li><b>Descartar excesso do frasco ANTES de conectar:</b> se usando 2 frascos de 50 mg (100 mg), retirar e desprezar <b>${F(100 - altTotalMg, 1)} mL</b> antes de montar a bomba para evitar sobredose acidental!</li>
              </ul>
            ` : `
              <div class="res-big">Tenecteplase no AVCi (Metalyse® 5 mg/mL) — Dose 0,25 mg/kg (TETO 25 MG!): ${F(tnkAvcMg, 1)} mg = ${F(tnkAvcMl, 2)} mL</div>
              <ul class="tight" style="margin-top:6px;">
                <li><b>ADMINISTRAÇÃO:</b> <b><u>${F(tnkAvcMg, 1)} mg (${F(tnkAvcMl, 2)} mL da solução reconstituída 5 mg/mL)</u></b> em <b>BOLUS ÚNICO EV em 5 a 10 segundos</b> (+ flush SF 0,9%), sem necessidade de bomba de 1 hora (prático p/ transporte à Trombectomia — estudos AcT / EXTEND-IA TNK).</li>
                <li><span style="color:var(--red);font-weight:800;">⚠️ TRAVA DE SEGURANÇA CRÍTICA:</span> No AVC isquêmico a dose é <b>0,25 mg/kg com TETO MÁXIMO DE 25 MG (5 mL)</b> — NUNCA usar a tabela de 30–50 mg do IAMCSST (0,5 mg/kg aumenta hemorragia intracraniana)!</li>
              </ul>
            `)}
            <div class="btn-row">
              <button class="btn-primary btn-sm" ${hasCI ? 'disabled style="opacity:.45;cursor:not-allowed;"' : ''} data-action="u4-avc-give-lytic">💉 Registrar Fibrinolítico Administrado (Carimbar Porta-Agulha!)</button>
              <button class="btn-outline btn-sm" data-action="u4-avc-call-mt">🧠 Registrar Acionamento de Trombectomia Mecânica (OGV)</button>
            </div>
          </div>
        ` : AVC_STATE.tcBranch === 'avci_sem' ? `
          <div class="res-box" style="border-left:4px solid var(--banner-bd);">
            <div class="res-big">AVCi Sem Trombólise EV / AIT — Manejo Agudo &amp; Prevenção Secundária Precoce</div>
            <ul class="tight" style="margin-top:6px;">
              <li><b>1. Hipertensão Permissiva (primeiras 24–48h):</b> NÃO baixar a PA agudamente a menos que <b>PA &gt; 220 × 120 mmHg</b> (ou se houver IAM, EAP, dissecção de aorta ou encefalopatia hipertensiva → nesse caso reduzir apenas ~15% nas primeiras 24h!).</li>
              <li><b>2. Antiagregação Precoce (após TC descartar sangramento e triagem de deglutição):</b><br>
                • Se <b>AVCi menor (NIHSS ≤ 3) ou AIT de alto risco (ABCD² ≥ 4):</b> iniciar <b>DAPT por 21 dias</b> (AAS 300 mg ataque → 100 mg/d + Clopidogrel 300 mg ataque → 75 mg/d) + Omeprazol 20 mg.<br>
                • Se <b>AVCi moderado/extenso (NIHSS ≥ 4):</b> iniciar <b>AAS 160–300 mg</b> no D1 → manutenção 100 mg/dia.</li>
              <li><b>3. Estatina de Alta Potência desde D1:</b> Atorvastatina 40–80 mg/dia VO/SNG + Profilaxia de TEV + avaliar Trombectomia se ΔT ≤ 24h com OGV!</li>
            </ul>
          </div>
        ` : AVC_STATE.tcBranch === 'avch' ? `
          <div class="res-box" style="border-left:4px solid var(--red-bd);">
            <div class="res-big" style="color:var(--red);">AVCh Intraparenquimatoso — Controle Pressórico, Reversão &amp; Neurocirurgia</div>
            <ul class="tight" style="margin-top:6px;">
              <li><b>1. Controle Pressórico Rápido e Suave (INTERACT / AHA):</b> se PAS 150–220 mmHg, reduzir para <b>PAS alvo ~140 mmHg (faixa segura 130–150 mmHg)</b> na 1ª hora com anti-hipertensivo EV titulável (evitar queda &gt;60 mmHg em 1h ou PAS &lt;130 pelo risco de LRA/hipoperfusão!).</li>
              <li><b>2. Reversão IMEDIATA de Anticoagulantes / Plaquetas:</b><br>
                • <b>Varfarina (INR &gt; 1,4):</b> Complexo Protrombínico (CCP 4 fatores) 25–50 UI/kg EV rápido (<b>${R(kg*35,0)} UI</b>) + <b>Vitamina K1 10 mg EV lento</b> (em 30m). <i>(Se s/ CCP: PFC 15–20 mL/kg = ${R(kg*15,0)} mL).</i><br>
                • <b>Dabigatrana:</b> Idarucizumabe (Praxbind®) 5 g (2 frascos de 2,5 g) EV.<br>
                • <b>Rivaroxabana / Apixabana / Edoxabana:</b> CCP 50 UI/kg (<b>${R(kg*50,0)} UI</b>, máx 4.000 UI) EV (ou Andexanet alfa).<br>
                • <b>Heparina (HNF / HBPM):</b> Sulfato de Protamina 1 mg p/ cada 100 UI de HNF das últimas 2–3h (máx 50 mg EV lento).</li>
              <li><b>3. Neuroproteção &amp; Neurocirurgia Urgente:</b> Cabeceira 30°, normoglicemia, normotermia (tratar febre), IOT se Glasgow ≤ 8, NaCl 3% (150 mL) se sinais de herniação. <b>Indicação Cirúrgica Clássica:</b> Hematoma cerebelar &gt; 3 cm ou com compressão de tronco / hidrocefalia obstrutiva (DVE), ou hematoma lobar superficial volumoso com deterioração.</li>
            </ul>
          </div>
        ` : `
          <div class="res-box" style="border-left:4px solid var(--red-bd);">
            <div class="res-big" style="color:var(--red);">Hemorragia Subaracnoidea Aneurismática (HSA) — Pacote de Emergência</div>
            <ul class="tight" style="margin-top:6px;">
              <li><b>1. Prevenção de Ressangramento:</b> Repouso absoluto no leito, analgesia/controle de náuseas, laxativo suave e manter <b>PAS &lt; 160 mmHg</b> (PAM &lt; 110) até exclusão do aneurisma.</li>
              <li><b>2. Prevenção de Isquemia Cerebral Tardia / Vasoespasmo (OBRIGATÓRIO):</b> <b>NIMODIPINO 60 mg (2 cps de 30 mg) VO ou por SNG de 4/4 horas por 21 dias</b> (se causar hipotensão arterial, fracionar 30 mg de 2/2h) + manter <b>Euvolemia</b> com SF 0,9%.</li>
              <li><b>3. Imagem Vascular &amp; Intervenção Precoce (&lt;24–72h):</b> AngioTC arterial intracraniana / Arteriografia cerebral + avaliação Neurocirurgia / Neurorradiologia Intervencionista (embolização endovascular ou clipagem microcirúrgica + DVE se hidrocefalia aguda).</li>
            </ul>
          </div>
        `}
      </div>

      <!-- FOLHA CRONOMETRADA DO CÓDIGO AVC -->
      <div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--line);">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
          <strong style="font-size:13.6px;color:var(--heading);">Folha Cronometrada do Código AVC (${AVC_STATE.log.length} registro(s))</strong>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn-copy" onclick="doCopy(${ctx.regCopy(logPlain, 'Folha Código AVC copiada!')})">📋 Copiar Folha AVC</button>
            <button class="btn-outline btn-sm" data-action="save-note" data-title="Protocolo Código AVC" data-detail="${esc(logPlain)}">💾 Salvar no Prontuário</button>
          </div>
        </div>
        ${AVC_STATE.log.length ? `<div style="max-height:150px;overflow-y:auto;background:var(--zebra);border:1px solid var(--line);border-radius:7px;padding:8px 10px;font-size:12.4px;font-family:ui-monospace,monospace;">
          ${AVC_STATE.log.map(l => `<div style="padding:2px 0;border-bottom:1px dashed var(--line);"><b>[${esc(l.clock)} | Porta+${esc(l.porta)}]</b> ${esc(l.msg)}</div>`).join('')}
        </div>` : '<p class="muted">Os marcos Porta-TC / Porta-Agulha e condutas clicadas acima ficam registrados aqui com horário exato.</p>'}
      </div>
    </div>`;
}

// ===== RENDERIZADOR 2: PROTOCOLO DINÂMICO DE DOR TORÁCICA & SCA (u4_sca_din) =====
function renderScaDinamico(ctx){
  const tab = ctx.subTab.u4_sca_din || 'fluxo';
  const A = ctx.getAd();
  const { F, R, esc } = ctx;
  const kg = A.kg, age = A.idade, clcr = A.clcr;

  // Calcula escores em tempo real
  const hasGraceInputs = Boolean(A.hasAge && A.hasCr && SCA_STATE.fc !== '' && Number(SCA_STATE.fc) > 0 && SCA_STATE.pas !== '' && Number(SCA_STATE.pas) > 0);
  const gracePts = hasGraceInputs ? calcGraceScore(age, Number(SCA_STATE.fc), Number(SCA_STATE.pas), A.cr, SCA_STATE.killip, SCA_STATE.stDev, SCA_STATE.tropPos, SCA_STATE.pcrAdm) : 0;
  const timiPts = Object.values(SCA_STATE.timi).filter(Boolean).length;
  const heartPts = SCA_STATE.heart.reduce((a, b) => a + (Number(b) || 0), 0);
  const hasVhr = Object.values(SCA_STATE.vhr).some(Boolean) || SCA_STATE.killip >= 3 || (SCA_STATE.pas !== '' && Number(SCA_STATE.pas) > 0 && Number(SCA_STATE.pas) < 90);

  // Determina janela exata para o CATE no IAM sem Supra / Angina Instável (SBC / ESC)
  let cateCls = 'green', cateTiming = '', cateDetail = '';
  if (hasVhr) {
    cateCls = 'red';
    cateTiming = '🚨 MUITO ALTO RISCO ➜ CATE IMEDIATO EM < 2 HORAS!';
    cateDetail = 'Presença de instabilidade hemodinâmica/choque, dor refratária, IC aguda/EAP (Killip ≥ III), arritmia ventricular maligna/PCR ou supra intermitente. Transferir p/ Hemodinâmica em < 2h (NÃO pré-tratar c/ P2Y12 antes de conhecer a anatomia!).';
  } else if (gracePts > 140 || SCA_STATE.tropPos || SCA_STATE.stDev) {
    cateCls = 'red';
    cateTiming = `🔴 ALTO RISCO (GRACE ${gracePts}${SCA_STATE.tropPos?' • Troponina+':''}${SCA_STATE.stDev?' • Desvio ST':''}) ➜ CATE PRECOCE EM < 24 HORAS!`;
    cateDetail = 'Internar em UCO/Sala Vermelha monitorizado + AAS 300 mg + Anticoagulação plena (Enoxaparina/HNF/Fondaparinux) + Estatina alta potência e realizar Cinecoronariografia nas primeiras 24h.';
  } else if (gracePts >= 109 || timiPts >= 2) {
    cateCls = 'amber';
    cateTiming = `🟠 RISCO INTERMEDIÁRIO (GRACE ${gracePts} • TIMI ${timiPts}/7) ➜ CATE INVASIVO EM < 72 HORAS!`;
    cateDetail = 'Indicada estratégia invasiva em até 72h (também aplicável se DM, DRC TFG <60, FEVE <40%, angina pós-IAM ou ICP/CRM prévia) ou AngioTC/teste funcional conforme disponibilidade.';
  } else {
    cateCls = 'green';
    cateTiming = `🟢 BAIXO RISCO (GRACE ${gracePts} ≤ 108 • TIMI ${timiPts}/7) ➜ ESTRATÉGIA CONSERVADORA / TESTE NÃO INVASIVO`;
    cateDetail = 'Sem critérios de risco alto/intermediário: completar seriação de Troponina (0h/1h ou 0h/3h) e ECG; mantendo negativos e sem recorrência de dor, estratificar de forma não invasiva.';
  }

  // Doses de Fibrinolíticos no IAMCSST (calculadas para peso e idade)
  const isElderly75 = age >= 75;
  const tnkFullMg = kg < 60 ? 30 : (kg < 70 ? 35 : (kg < 80 ? 40 : (kg < 90 ? 45 : 50)));
  const tnkFullMl = tnkFullMg / 5; // 5 mg/mL
  const tnkStreamMg = tnkFullMg / 2;
  const tnkStreamMl = tnkFullMl / 2;

  const altIam30Mg = Math.min(50, R(kg * 0.75, 1));
  const altIam60Mg = Math.min(35, R(kg * 0.50, 1));
  const altIamTot = R(15 + altIam30Mg + altIam60Mg, 1);

  // Dose de Enoxaparina ajustada p/ Idade (<75 vs >=75) e ClCr (<30 vs >=30)
  const enoxFibrinolise = (A.hasClcr && clcr < 30)
    ? `⚠️ ClCr ${F(clcr,0)} < 30 mL/min: SEM bolus EV! Enoxaparina 1 mg/kg (${R(Math.min(100,kg),0)} mg) SC 1x/dia (24/24h) — OU preferir HNF EV (bolus 60 UI/kg [máx 4.000 UI = ${Math.min(4000,R(kg*60,0))} UI] + 12 UI/kg/h [máx 1.000 UI/h = ${Math.min(1000,R(kg*12,0))} UI/h])`
    : (isElderly75
        ? `Idoso ≥ 75 anos (${age}a): SEM bolus EV! Enoxaparina 0,75 mg/kg = ${R(Math.min(75, kg*0.75), 0)} mg SC de 12/12h (teto 75 mg nas 2 primeiras doses)`
        : `< 75 anos (${age}a): Bolus 30 mg EV + 15 min após iniciar 1 mg/kg = ${R(Math.min(100, kg*1), 0)} mg SC de 12/12h (teto 100 mg nas 2 primeiras doses)`);

  const enoxScassst = (A.hasClcr && clcr < 30)
    ? `⚠️ ClCr ${F(clcr,0)} < 30 mL/min: Preferir HNF EV em BIC (ataque 60 UI/kg [máx 4.000 UI] + 12 UI/kg/h guiada por TTPa) ou Enoxaparina 1 mg/kg (${R(kg,0)} mg) SC 24/24h (Fondaparinux é contraindicado se ClCr < 20!)`
    : `Enoxaparina 1 mg/kg = ${R(kg, 0)} mg SC de 12/12h (ou Fondaparinux 2,5 mg SC 1x/dia — menor sangramento no SCASSST; se for ao CATE sob Fondaparinux, fazer HNF na sala!)`;

  const portaSec = getCodeSec('sca');
  const portaMin = Math.floor(portaSec / 60);
  const hasScaCI = Object.values(SCA_STATE.cis).some(Boolean);

  const navPills = `
    <div class="pills">
      <button class="pill ${tab==='fluxo'?'active':''}" data-subtab="u4_sca_din:fluxo">1. Fluxo Dinâmico, Tempos &amp; Fibrinólise / CATE</button>
      <button class="pill ${tab==='escores'?'active':''}" data-subtab="u4_sca_din:escores">2. GRACE (${gracePts}) • TIMI (${timiPts}) • HEART (${heartPts}) → Tempo p/ CATE</button>
      <button class="pill ${tab==='pos'?'active':''}" data-subtab="u4_sca_din:pos">3. Pós-IAM (UCO / Killip) &amp; Receita p/ Casa</button>
    </div>`;

  if (tab === 'escores') {
    const vhrItems = [
      ['inst_hemo', 'Instabilidade hemodinâmica ou Choque Cardiogênico'],
      ['dor_refrat', 'Dor torácica isquêmica recorrente ou refratária ao tratamento clínico otimizado'],
      ['arrit_maligna', 'Arritmias ventriculares ameaçadoras à vida (FV / TV sustentada) ou Pós-PCR'],
      ['comp_mec', 'Complicação mecânica do IAM (insuf. mitral aguda, CIV, tamponamento)'],
      ['ic_aguda', 'Insuficiência cardíaca aguda / Edema Agudo de Pulmão claramente relacionado à SCA'],
      ['st_dinam', ' Supra de ST intermitente ou alterações dinâmicas recorrentes de ST-T']
    ];
    const timiItems = [
      ['t1', '1. Idade ≥ 65 anos'],
      ['t2', '2. ≥ 3 Fatores de risco p/ DAC (HAS, DM, Dislipidemia, Tabagismo, HF precoce)'],
      ['t3', '3. DAC conhecida (estenose coronariana prévia ≥ 50%)'],
      ['t4', '4. Uso de AAS nos últimos 7 dias'],
      ['t5', '5. Angina grave recente (≥ 2 episódios nas últimas 24 horas)'],
      ['t6', '6. Desvio do segmento ST ≥ 0,5 mm no ECG'],
      ['t7', '7. Marcador de necrose miocárdica positivo (Troponina elevada)']
    ];
    const heartRows = [
      { lbl:'H — História Clínica da Dor', opts:[[0,'0 — Pouco suspeita (atípica, pontada, reprodutível à palpação)'],[1,'1 — Moderadamente suspeita (elementos típicos e atípicos)'],[2,'2 — Altamente suspeita (opressiva retroesternal, irradiação MSE/mandíbula, sudorese)']] },
      { lbl:'E — ECG de 12 Derivações', opts:[[0,'0 — Normal'],[1,'1 — Alteração inespecífica repolarização / BRE antigo / HVE / Marcapasso'],[2,'2 — Depressão ou desvio significativo novo de ST (s/ BRE/HVE)']] },
      { lbl:'A — Idade (Age)', opts:[[0,'0 — < 45 anos'],[1,'1 — 45 a 64 anos'],[2,'2 — ≥ 65 anos']] },
      { lbl:'R — Fatores de Risco (HAS, DM, DLP, Tabagismo, Obesidade, HF)', opts:[[0,'0 — Nenhum fator conhecido'],[1,'1 — 1 ou 2 fatores de risco'],[2,'2 — ≥ 3 fatores OU história de DAC/IAM/AVC/DAP prévios']] },
      { lbl:'T — Troponina Inicial', opts:[[0,'0 — ≤ Limite superior da normalidade (LSN)'],[1,'1 — Entre 1× e 3× o LSN'],[2,'2 — > 3× o LSN']] }
    ];

    return ctx.renderAdBar('compact') + navPills + `
      <div class="alert ${cateCls}" style="margin-top:0;">
        <div style="font-size:15.5px;font-weight:800;margin-bottom:3px;">${esc(cateTiming)}</div>
        <div>${esc(cateDetail)}</div>
      </div>

      <div class="card" style="border-left:4px solid var(--banner-bd);">
        <h3>1. Gatilhos Clínicos de Muito Alto Risco no IAM sem Supra / AI (CATE Imediato &lt; 2h)</h3>
        ${vhrItems.map(([k, lbl]) => `
          <label class="chk-item" style="padding:5px 4px;">
            <input type="checkbox" data-sca-vhr="${k}" ${SCA_STATE.vhr[k]?'checked':''}>
            <span>${esc(lbl)}</span>
          </label>`).join('')}
      </div>

      <div class="form-grid">
        <div class="card">
          <h3>2. GRACE Risk Score Oficial (${gracePts} pts)</h3>
          <p class="muted" style="margin-bottom:8px;">Idade (${age}a) e Creatinina (${A.cr} mg/dL) vêm da barra do paciente acima. Cortes p/ CATE: <b>&le;108 Baixo</b> | <b>109–140 Interm (&lt;72h)</b> | <b>&gt;140 Alto (&lt;24h)</b>.</p>
          <div class="form-grid">
            <div class="field"><label>FC Admissão (bpm)</label><input type="number" id="sca_gr_fc" value="${SCA_STATE.fc}" placeholder="Ex: 84"></div>
            <div class="field"><label>PAS Admissão (mmHg)</label><input type="number" id="sca_gr_pas" value="${SCA_STATE.pas}" placeholder="Ex: 132"></div>
          </div>
          <div class="field"><label>Classe Killip na Admissão</label>
            <select id="sca_gr_killip">
              <option value="1" ${SCA_STATE.killip===1?'selected':''}>Killip I — Sem sinais de IC (ausculta limpa)</option>
              <option value="2" ${SCA_STATE.killip===2?'selected':''}>Killip II — Estertores em bases (&lt;50%), B3 ou turgência jugular (+20)</option>
              <option value="3" ${SCA_STATE.killip===3?'selected':''}>Killip III — Edema Agudo de Pulmão franco (+39 • CATE &lt;2h!)</option>
              <option value="4" ${SCA_STATE.killip===4?'selected':''}>Killip IV — Choque Cardiogênico (+59 • CATE &lt;2h!)</option>
            </select>
          </div>
          <label class="calc-check"><input type="checkbox" id="sca_gr_st" ${SCA_STATE.stDev?'checked':''}><span>Desvio do segmento ST no ECG</span><span class="pts">+28 pt</span></label>
          <label class="calc-check"><input type="checkbox" id="sca_gr_tr" ${SCA_STATE.tropPos?'checked':''}><span>Troponina / Enzimas cardíacas elevadas</span><span class="pts">+14 pt</span></label>
          <label class="calc-check"><input type="checkbox" id="sca_gr_pcr" ${SCA_STATE.pcrAdm?'checked':''}><span>PCR na admissão</span><span class="pts">+39 pt</span></label>
        </div>

        <div class="card">
          <h3>3. TIMI Risk Score — SCASSST (${timiPts}/7 pts)</h3>
          <p class="muted" style="margin-bottom:8px;">0–1: Baixo (~5%) • 2–4: Intermediário (~13–20% → CATE &lt;72h) • 5–7: Alto (~26–41% → CATE precoce).</p>
          ${timiItems.map(([k, lbl]) => `
            <label class="calc-check">
              <input type="checkbox" data-sca-timi="${k}" ${SCA_STATE.timi[k]?'checked':''}>
              <span>${esc(lbl)}</span>
              <span class="pts">+1 pt</span>
            </label>`).join('')}
        </div>
      </div>

      <div class="card">
        <h3>4. HEART Score — Dor Torácica na Sala de Emergência (${heartPts}/10 pts)</h3>
        ${heartRows.map((r, idx) => `
          <div class="calc-row">
            <label><b>${esc(r.lbl)}</b></label>
            <select data-sca-heart="${idx}">
              ${r.opts.map(o => `<option value="${o[0]}" ${Number(SCA_STATE.heart[idx])===o[0]?'selected':''}>${esc(o[1])}</option>`).join('')}
            </select>
          </div>`).join('')}
        <div class="alert ${heartPts >= 7 ? 'red' : (heartPts >= 4 ? 'amber' : 'green')}" style="margin-top:10px;margin-bottom:0;">
          <strong>HEART = ${heartPts}/10 pontos:</strong> ${heartPts <= 3
            ? 'BAIXO RISCO (~0,9–1,7% MACE em 6 sem): se 2ª Troponina (0h/1h hs-cTn ou 0h/3h) negativa e ECG sem isquemia nova → candidato a ALTA SEGURA com investigação ambulatorial.'
            : (heartPts <= 6
                ? 'RISCO MODERADO (~12–16% MACE): manter em observação monitorizada, seriar Troponina + ECG e realizar estratificação anatômica/funcional (AngioTC coronariana, Eco estresse ou Cintilografia).'
                : 'ALTO RISCO (~50–65% MACE): internar como SCA e indicar estratégia invasiva precoce (CATE)!')}
        </div>
      </div>`;
  }

  if (tab === 'pos') {
    const rxCasaIam = `RECEITUÁRIO DE ALTA HOSPITALAR — PÓS-INFARTO AGUDO DO MIOCÁRDIO / PÓS-ANGIOPLASTIA (PREVENÇÃO SECUNDÁRIA):
1) ÁCIDO ACETILSALICÍLICO (AAS) 100 MG (SUS) -------------------------------- USO CONTÍNUO
   TOMAR 01 COMPRIMIDO (100 MG), VIA ORAL, APÓS O ALMOÇO, TODOS OS DIAS (NÃO SUSPENDER POR CONTA PRÓPRIA!).

2) SEGUNDO ANTIAGREGANTE PLAQUETÁRIO — DAPT POR 12 MESES (ESCOLHER 01 OPÇÃO; NUNCA INTERROMPER PRECOCEMENTE RISCO DE TROMBOSE AGUDA DE STENT!):
   • TICAGRELOR 90 MG ($ / ALTO CUSTO): TOMAR 01 COMPRIMIDO DE 12/12 HORAS POR 12 MESES;
   [OU PRASUGREL 10 MG ($ — 5 MG SE <60 KG OU ≥75A; CONTRAINDICADO SE AVC/AIT PRÉVIO!): 01 CP 1X/DIA | OU CLOPIDOGREL 75 MG (SUS): 01 CP 1X/DIA POR 12 MESES].

3) OMEPRAZOL 20 MG OU PANTOPRAZOL 40 MG (SUS) ------------------------------- PROTEÇÃO GÁSTRICA
   TOMAR 01 CÁPSULA EM JEJUM PELA MANHÃ ENQUANTO EM USO DE DUPLA ANTIAGREGAÇÃO.

4) ESTATINA DE ALTA POTÊNCIA (META LDL-C < 50 MG/DL!):
   • ATORVASTATINA 80 MG (OU 40 MG — SUS ALTO CUSTO / $) OU ROSUVASTATINA 20 A 40 MG ($):
   TOMAR 01 COMPRIMIDO À NOITE, USO CONTÍNUO (REAVALIAR PERFIL LIPÍDICO EM 4–6 SEMANAS; SE LDL ≥ 50 MG/DL, ASSOCIAR EZETIMIBA 10 MG/DIA).

5) BETABLOQUEADOR (INICIAR/TITULAR ATÉ DOSE MÁXIMA TOLERADA — FC ALVO 55–65 BPM):
   • CARVEDILOL (SUS — PREFERENCIAL SE FEVE ≤ 40%): INICIAR 3,125 A 6,25 MG DE 12/12H E TITULAR ATÉ 25 MG DE 12/12H
   [OU SUCCINATO DE METOPROLOL 25 A 200 MG 1X/DIA | OU BISOPROLOL 2,5 A 10 MG 1X/DIA].

6) IECA OU BRA (REMODELAMENTO VENTRICULAR E PROTEÇÃO CARDIORRENAL):
   • ENALAPRIL 2,5 A 20 MG DE 12/12H (SUS) OU RAMIPRIL 2,5 A 10 MG/DIA [SE TOSSE: LOSARTANA 25 A 50 MG 12/12H; SE ICFEr SINTOMÁTICA: CONSIDERAR SACUBITRIL/VALSARTANA].

${SCA_STATE.feveRed ? `7) FEVE ≤ 40% / DISFUNÇÃO SISTÓLICA PÓS-IAM (TERAPIA QUÁDRUPLA):
   • ESPIRONOLACTONA 25 MG (SUS): TOMAR 01 COMPRIMIDO 1X/DIA (SE CREATININA ADEQUADA E K+ < 5,0 MEQ/L).
   • DAPAGLIFLOZINA 10 MG OU EMPAGLIFLOZINA 10 MG (SUS ALTO CUSTO / $): TOMAR 01 COMPRIMIDO 1X/DIA.` : ''}

ORIENTAÇÕES GERAIS DE ALTA:
- ENCAMINHAMENTO PARA REABILITAÇÃO CARDIOVASCULAR SUPERVISIONADA E AMBULATÓRIO DE CARDIOLOGIA.
- CESSAÇÃO ABSOLUTA DO TABAGISMO + VACINAÇÃO ANUAL INFLUENZA E PNEUMOCÓCICA.
- PROIBIDO USO DE ANTI-INFLAMATÓRIOS (DICLOFENACO, IBUPROFENO, NIMESULIDA, CETOPROFENO).
- RETORNAR IMEDIATAMENTE AO PRONTO-SOCORRO (SAMU 192) SE DOR NO PEITO EM APERTO > 5–10 MIN, FALTA DE AR SÚBITA, DESMAIO OU SANGRAMENTO.`;

    return ctx.renderAdBar('compact') + navPills + `
      <div class="card" style="border-left:4px solid var(--banner-bd);">
        <h3>Cuidados Pós-IAM nas Primeiras 24–48h (UCO) &amp; Complicações Agudas</h3>
        <div class="tbl-wrap"><table class="med-tbl">
          <thead><tr><th>Eixo de Cuidado Pós-IAM</th><th>Conduta Prática na Unidade Coronariana / Sala Vermelha</th></tr></thead>
          <tbody>
            <tr><td><b>1. Monitorização &amp; Eletrólitos</b></td><td>Monitor ECG contínuo por ≥ 24–48h • Manter <b>K⁺ &gt; 4,0 mEq/L</b> e <b>Mg²⁺ &gt; 2,0 mg/dL</b> (reduz risco de FV/TV!) • Glicemia entre 140–180 mg/dL • Repouso inicial nas primeiras 12–24h.</td></tr>
            <tr><td><b>2. Ecocardiograma Transtorácico</b></td><td>Realizar em todos os pacientes antes da alta (e <b>de urgência</b> se instabilidade hemodinâmica ou sopro novo!): avalia <b>FEVE</b>, contratilidade segmentar, função de VD, derrame pericárdico e trombo apical de VE.</td></tr>
            <tr><td><b>3. Quando Iniciar Betabloqueador VO (&le;24h)</b></td><td class="td-calc">Iniciar VO em dose baixa nas primeiras 24h <b>SOMENTE SE estável</b>! <b>SEGURAR BETABLOQUEADOR SE:</b> sinais de IC aguda / congestão pulmonar (Killip ≥ II–III), baixo débito / risco de choque cardiogênico (idade &gt;70a + PAS &lt;120 + FC &gt;110!), FC &lt; 60 bpm, PR &gt; 0,24s, BAV 2º/3º grau ou broncoespasmo ativo!</td></tr>
            <tr><td><b>4. IECA / BRA, Estatina, Espironolactona &amp; iSGLT2</b></td><td>• <b>Estatina de alta potência</b> (Atorvastatina 80 mg): iniciar já na admissão.<br>• <b>IECA</b> (Enalapril/Captopril/Ramipril): iniciar nas primeiras 24h (se PAS ≥ 100 e sem LRA aguda), essencial no IAM anterior, FEVE ≤ 40%, HAS ou DM.<br>• <b>Espironolactona 25 mg/d</b> + <b>iSGLT2</b>: adicionar se FEVE ≤ 40% com IC ou DM (com K⁺ &lt; 5,0 e ClCr &gt; 30).</td></tr>
            <tr><td><b>5. Sopro Novo / Choque Súbito (2º–7º dia)</b></td><td class="td-warn">Suspeitar de <b>Complicação Mecânica do IAM</b> → POCUS/Eco IMEDIATO + Cirurgia Cardíaca:<br>• <b>Rotura de Músculo Papilar (IM aguda):</b> EAP fulminante + sopro holossistólico apical (às vezes silencioso!).<br>• <b>CIV Pós-IAM:</b> choque + sopro rude em borda esternal esquerda c/ frêmito + salto oximétrico VD.<br>• <b>Rotura de Parede Livre:</b> dissociação eletromecânica (AESP) súbita + tamponamento cardíaco.</td></tr>
          </tbody>
        </table></div>
      </div>

      <div class="card">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
          <h3 style="margin:0;">Prescrição Pronta para Casa — Alta Pós-IAM / Pós-Stent</h3>
          <label class="chk-item" style="border:none;padding:0;">
            <input type="checkbox" id="sca_pos_feve" ${SCA_STATE.feveRed?'checked':''}>
            <span><b>Incluir Terapia p/ FEVE ≤ 40% / IC (Espironolactona + iSGLT2)</b></span>
          </label>
        </div>
        <div class="tpl-box">
          <div class="tpl-head">
            <b>RECEITUÁRIO COMPLETO DE PREVENÇÃO SECUNDÁRIA PÓS-SCA</b>
            <div class="tpl-acts">
              <button class="btn-copy" onclick="doCopy(${ctx.regCopy(rxCasaIam, 'Receita de alta pós-IAM copiada!')})">📋 Copiar</button>
              <button class="btn-copy" onclick="doPrintRx(${ctx.regPrint('RECEITUÁRIO — ALTA PÓS-IAM (PREVENÇÃO SECUNDÁRIA)', rxCasaIam)})">🖨️ Imprimir A4</button>
            </div>
          </div>
          <div class="tpl-pre">${esc(rxCasaIam)}</div>
        </div>
      </div>`;
  }

  // ABA 1: FLUXO DINÂMICO DO CÓDIGO DOR TORÁCICA & SCA
  const mks = CODE_TIMERS.sca.marks;
  const markScaBtn = (id, lbl, limMin) => {
    const val = mks[id];
    const ok = val != null && val <= limMin;
    const style = val == null ? '' : (ok ? 'background:var(--green);border-color:var(--green);color:#fff;' : 'background:var(--red-bd);border-color:var(--red-bd);color:#fff;');
    return `<button class="pill ${val!=null?'active':''}" style="min-height:31px;font-size:12px;${style}" data-action="u4-sca-stamp" data-mk="${id}" data-lbl="${esc(lbl)}" data-lim="${limMin}">
      ${val != null ? `✓ ${esc(lbl)}: ${val}m (meta ≤${limMin}m)` : `⏱️ Carimbar ${esc(lbl)} (≤${limMin}m)`}
    </button>`;
  };

  const scaQuickChks = [
    ['monit', 'Monitor + Desfibrilador ao lado'],
    ['pa2', 'PA nos 2 Braços (s/ Dissecção Aorta)'],
    ['v3r', 'V3R/V4R rodados (se Supra Inferior)'],
    ['v79', 'V7–V9 rodados (se Infra V1–V3 / suspeita CX)'],
    ['spo2', 'O₂ só se SpO₂ < 90%'],
    ['acesso', 'Acesso EV (poupada Radial D p/ CATE!) + Trop/Lab']
  ];

  const usePrimaryPci = SCA_STATE.estCateMin <= 120;
  const logPlain = [
    `CÓDIGO DOR TORÁCICA / SCA — FOLHA CRONOMETRADA (${F(kg,0)} kg • ${age}a • ClCr ${F(clcr,0)} mL/min)`,
    `Cenário: ${SCA_STATE.branch.toUpperCase()} | ΔT dor: ${SCA_STATE.deltaDorH}h | GRACE=${gracePts} | TIMI=${timiPts} | HEART=${heartPts}`,
    ...SCA_STATE.log.slice().reverse().map(l => `[${l.clock} | Porta+${l.porta}] ${l.msg}`)
  ].join('\n');

  return ctx.renderAdBar('compact') + navPills + `
    <div class="card" style="border-left:4px solid var(--banner-bd);">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:8px;">
        <div>
          <h3 style="margin:0;">Código Dor Torácica &amp; SCA — Porta-ECG / Porta-Agulha / Porta-Balão</h3>
          <div class="muted">Metas: Porta-ECG laudado ≤ 10 min | Porta-Agulha (Fibrinólise) ≤ 30 min | Porta-Balão ≤ 90 min (≤ 120 min se transf.)</div>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button class="btn-primary btn-sm" data-action="u4-sca-timer-start">▶ Chegada na Porta (T0)</button>
          <button class="btn-outline btn-sm" data-action="u4-sca-timer-pause">⏸ Pausar</button>
          <button class="btn-danger btn-sm" data-action="u4-sca-reset">↺ Zerar Caso</button>
        </div>
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:8px 12px;background:var(--zebra);border:1px solid var(--line);border-radius:8px;margin-bottom:8px;">
        <div>
          <span class="muted" style="font-weight:700;">Tempo de Porta:</span>
          <strong id="scaPortaClock" style="font-size:21px;margin-left:6px;font-variant-numeric:tabular-nums;color:${portaMin>30?'var(--red)':(portaMin>10?'var(--amber)':'var(--green)')};">${fmtPortaMMSS(portaSec)} (${portaMin} min)</strong>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <span class="badge ${gracePts>140?'red':(gracePts>=109?'amber':'green')}" style="cursor:pointer;" data-subtab="u4_sca_din:escores">GRACE: ${gracePts}</span>
          <span class="badge blue" style="cursor:pointer;" data-subtab="u4_sca_din:escores">TIMI: ${timiPts}/7</span>
          <span class="badge gray" style="cursor:pointer;" data-subtab="u4_sca_din:escores">HEART: ${heartPts}/10</span>
        </div>
      </div>

      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
        ${markScaBtn('ecg', 'Porta-ECG', 10)}
        ${markScaBtn('aas', 'AAS Administrado', 15)}
        ${markScaBtn('agulha', 'Porta-Agulha (Lítico)', 30)}
        ${markScaBtn('balao', 'Porta-Balão (CATE)', 90)}
      </div>

      <div style="font-size:12px;font-weight:800;color:var(--muted);text-transform:uppercase;margin-bottom:5px;">Checagem Inicial (&lt;10 min), Derivações Adicionais &amp; Diferenciais Fatais:</div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
        ${scaQuickChks.map(([k, lbl]) => `<button class="pill ${SCA_STATE.checks[k]?'active':''}" style="min-height:30px;font-size:12px;" data-action="u4-sca-chk" data-k="${k}" data-lbl="${esc(lbl)}">${SCA_STATE.checks[k]?'✓ ':''}${esc(lbl)}</button>`).join('')}
        <button class="pill ${SCA_STATE.vdOrPde5?'active':''}" style="min-height:30px;font-size:12px;${SCA_STATE.vdOrPde5?'background:var(--red-bd);border-color:var(--red-bd);color:#fff;':''}" data-action="u4-sca-toggle-vd">
          ${SCA_STATE.vdOrPde5 ? '🚨 IAM de VD / PAS <90 / Sildenafila ATIVO!' : 'Marcar se IAM de VD (V4R+) / Hipotensão / Sildenafila'}
        </button>
      </div>

      ${SCA_STATE.vdOrPde5 ? `
        <div class="alert red" style="margin-top:0;">
          <strong>🚫 TRAVA DE IAM DE VENTRÍCULO DIREITO / HIPOTENSÃO / INIBIDOR PDE-5:</strong><br>
          • <b>PROIBIDO NITRATOS (Isordil/Tridil), MORFINA e FUROSEMIDA</b> (causam queda abrupta da pré-carga e choque refratário!).<br>
          • Se IAM de VD com hipotensão e ausculta pulmonar limpa: realizar <b>prova volêmica com SF 0,9% 250 a 500 mL EV</b> reavaliando bases pulmonares + reperfusão coronariana imediata (+ Dobutamina/Nora se persistir choque).
        </div>` : ''}

      <!-- SELETOR DO CENÁRIO CLÍNICO / ECG -->
      <div style="padding-top:10px;border-top:1px solid var(--line);">
        <div style="font-size:12px;font-weight:800;color:var(--muted);text-transform:uppercase;margin-bottom:6px;">Classificação após o ECG de 12 Derivações (selecione o protocolo):</div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
          <button class="pill ${SCA_STATE.branch==='iamcsst'?'active':''}" data-action="u4-sca-branch" data-b="iamcsst">1. IAM COM SUPRA DE ST (IAMCSST / OCA)</button>
          <button class="pill ${SCA_STATE.branch==='scassst'?'active':''}" data-action="u4-sca-branch" data-b="scassst">2. IAM SEM SUPRA / ANGINA INSTÁVEL (SCASSST)</button>
          <button class="pill ${SCA_STATE.branch==='indet'?'active':''}" data-action="u4-sca-branch" data-b="indet">3. Dor Torácica Indeterminada (HEART + Delta Trop)</button>
        </div>

        ${SCA_STATE.branch === 'iamcsst' ? `
          <div class="form-grid" style="margin-bottom:8px;">
            <div class="field"><label>ΔT desde o Início da Dor Isquêmica (horas)</label>
              <input type="number" step="0.5" min="0" max="72" id="sca_dt_dor" value="${SCA_STATE.deltaDorH}" placeholder="Ex: 2.0">
            </div>
            <div class="field"><label>Tempo Estimado até Abrir a Artéria em CATE / ICP (minutos)</label>
              <input type="number" step="10" min="15" max="600" id="sca_t_cate" value="${SCA_STATE.estCateMin}" placeholder="Ex: 150">
            </div>
          </div>

          <div class="alert ${SCA_STATE.deltaDorH > 12 ? 'amber' : (usePrimaryPci ? 'green' : 'red')}" style="margin-top:0;">
            ${SCA_STATE.deltaDorH > 12
              ? `<strong>ΔT = ${SCA_STATE.deltaDorH}h (&gt; 12 horas):</strong> Fibrinólise NÃO indicada após 12h! Encaminhar para <b>ICP Primária</b> se houver dor isquêmica persistente, instabilidade hemodinâmica/elétrica ou entre 12–48h em centro com hemodinâmica.`
              : (usePrimaryPci
                  ? `<strong>✅ TEMPO ESTIMADO ATÉ ICP = ${SCA_STATE.estCateMin} MIN (≤ 120 MIN) ➜ ANGIOPLASTIA PRIMÁRIA (ICP)!</strong><br>Meta Porta-Balão ≤ 90 min (≤ 60 min se hospital c/ CATE). Ataque imediato: <b>AAS 300 mg</b> mastigado + <b>Ticagrelor 180 mg</b> (ou Prasugrel 60 mg na sala se &lt;75a e ≥60kg s/ AVC prévio; ou Clopidogrel 600 mg) + <b>HNF 70–100 UI/kg EV</b> (${R(kg*80,0)} UI) ou Enoxaparina 0,5 mg/kg EV.`
                  : `<strong>🚨 TEMPO ATÉ ICP = ${SCA_STATE.estCateMin} MIN (&gt; 120 MIN) E ΔT ≤ 12H ➜ FIBRINÓLISE IMEDIATA (META PORTA-AGULHA ≤ 30 MIN) + ESTRATÉGIA FÁRMACO-INVASIVA!</strong><br>Não retarde a reperfusão esperando vaga de transferência! Administrar fibrinolítico abaixo (se sem contraindicação) e transferir em seguida para CATE entre 2 e 24h (ou imediato se falha de reperfusão!).`)}
          </div>

          <div class="res-box" style="border-left:4px solid var(--banner-bd);">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
              <strong style="font-size:15px;color:var(--heading);">Fibrinolítico Disponível no Serviço (${F(kg,0)} kg • ${age} anos):</strong>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button class="pill ${SCA_STATE.lytic==='tenecteplase'?'active':''}" style="min-height:30px;font-size:12px;" data-action="u4-sca-lytic" data-ly="tenecteplase">Tenecteplase (TNK Bolus)</button>
                <button class="pill ${SCA_STATE.lytic==='alteplase'?'active':''}" style="min-height:30px;font-size:12px;" data-action="u4-sca-lytic" data-ly="alteplase">Alteplase (rtPA 90 min)</button>
                <button class="pill ${SCA_STATE.lytic==='estreptoquinase'?'active':''}" style="min-height:30px;font-size:12px;" data-action="u4-sca-lytic" data-ly="estreptoquinase">Estreptoquinase (1,5 MUI)</button>
              </div>
            </div>

            ${(!A.hasKg || !A.hasAge) ? `<div class="alert amber"><strong>⚠️ Informe o Peso Real (kg) e a Idade (anos) na barra acima</strong> para calcular a dose exata do fibrinolítico (incluindo a redução obrigatória de 50% da Tenecteplase em ≥75 anos!).</div>` : (SCA_STATE.lytic === 'tenecteplase' ? `
              <div class="res-big">Tenecteplase (Metalyse® 5 mg/mL) — ${isElderly75 ? `Idoso ≥75a (50% STREAM): ${F(tnkStreamMg,1)} mg (${F(tnkStreamMl,1)} mL)` : `Dose p/ ${F(kg,0)} kg: ${tnkFullMg} mg (${tnkFullMl} mL)`} EV em Bolus Único (5–10s)</div>
              <div style="font-size:13px;margin-top:4px;">
                ${isElderly75 ? `<span style="color:var(--red);font-weight:800;">⚠️ Ajuste Automático ≥ 75 anos (${age}a — Estudo STREAM / Diretriz SBC-ESC):</span> dose reduzida à metade (<b>${F(tnkStreamMg,1)} mg = ${F(tnkStreamMl,1)} mL</b> da dose plena de ${tnkFullMg} mg) para reduzir risco de AVCh!<br>` : ''}
                <span class="muted">Tabela por peso (&lt;75a): &lt;60 kg = 30 mg (6 mL) | 60–69 kg = 35 mg (7 mL) | 70–79 kg = 40 mg (8 mL) | 80–89 kg = 45 mg (9 mL) | ≥90 kg = 50 mg (10 mL). Lavar acesso c/ SF 0,9% antes e após (precipita em SG!).</span>
              </div>
            ` : SCA_STATE.lytic === 'alteplase' ? `
              <div class="res-big">Alteplase (Actilyse® 1 mg/mL — Regime Acelerado 90 min no IAMCSST): Total ${F(altIamTot, 1)} mg (teto 100 mg)</div>
              <ul class="tight" style="margin-top:5px;">
                <li><b>1) Bolus EV imediato:</b> <b>15 mg (15 mL)</b> EV em 1–2 min;</li>
                <li><b>2) Em 30 minutos (0,75 mg/kg, máx 50 mg):</b> <b>${F(altIam30Mg, 1)} mg (${F(altIam30Mg, 1)} mL)</b> correr em BIC a <b>${F(altIam30Mg * 2, 1)} mL/h</b> por 30 min;</li>
                <li><b>3) Em 60 minutos (0,50 mg/kg, máx 35 mg):</b> <b>${F(altIam60Mg, 1)} mg (${F(altIam60Mg, 1)} mL)</b> correr em BIC a <b>${F(altIam60Mg, 1)} mL/h</b> por 60 min.</li>
              </ul>
            ` : `
              <div class="res-big">Estreptoquinase — 1.500.000 UI EV em 30 a 60 minutos</div>
              <div style="font-size:13px;margin-top:4px;">Diluir <b>1.500.000 UI em 100 mL de SF 0,9% ou SG 5%</b> e infundir em BI em 30 a 60 min (correr a 100–200 mL/h). Vigiar hipotensão arterial (se ocorrer, pausar/reduzir velocidade e elevar MMII) e alergia; <b>proibida</b> se uso prévio de Estreptoquinase há &gt;5 dias!</div>
            `)}

            <div style="margin-top:8px;padding-top:8px;border-top:1px dashed var(--border);font-size:13.2px;">
              <strong>Pacote Antitrombótico Adjuvante à Fibrinólise (${age}a • ${F(kg,0)} kg • ClCr ${F(clcr,0)} mL/min):</strong>
              <ul class="tight" style="margin-top:4px;">
                <li><b>1) AAS:</b> <b>300 mg</b> (3 cps de 100 mg) VO mastigados imediatamente (manutenção 100 mg/dia).</li>
                <li><b>2) Clopidogrel (único P2Y12 validado junto ao trombolítico!):</b> <b>${isElderly75 ? '75 mg (1 cp) VO SEM dose de ataque (≥ 75 anos!)' : '300 mg (4 cps de 75 mg) VO de ataque (< 75 anos)'}</b> → manutenção 75 mg/dia.</li>
                <li><b>3) Anticoagulação Parenteral:</b> <b>${esc(enoxFibrinolise)}</b> (manter até revascularização ou alta, máx 8 dias).</li>
              </ul>
            </div>

            <div class="btn-row">
              <button class="btn-primary btn-sm" data-action="u4-sca-give-lytic">💉 Registrar Fibrinolítico Administrado (Carimbar Porta-Agulha!)</button>
              <button class="btn-outline btn-sm" data-action="u4-sca-reperf" data-st="ok">✓ ECG 60–90m: Supra reduziu ≥50% (Sucesso → CATE 2–24h)</button>
              <button class="btn-danger btn-sm" data-action="u4-sca-reperf" data-st="fail">🚨 ECG 60–90m: Redução &lt;50% / Dor (ICP de RESGATE Imediata!)</button>
            </div>
            ${SCA_STATE.reperf60 === 'ok' ? `<div class="alert green" style="margin-top:8px;margin-bottom:0;"><strong>✓ CRITÉRIOS DE REPERFUSÃO PRESENTES (60–90 min):</strong> Redução ≥ 50% do supradesnivelamento de ST e alívio da dor. Transferir para <b>Angiografia Fármaco-Invasiva entre 2 e 24 horas</b>!</div>` : ''}
            ${SCA_STATE.reperf60 === 'fail' ? `<div class="alert red" style="margin-top:8px;margin-bottom:0;"><strong>🚨 FALHA DE REPERFUSÃO (&lt;50% de queda do Supra aos 60–90 min ou instabilidade/dor):</strong> NÃO repetir trombolítico! Acionar transferência de emergência para <b>ANGIOPLASTIA (ICP) DE RESGATE IMEDIATA</b>!</div>` : ''}
          </div>
        ` : SCA_STATE.branch === 'scassst' ? `
          <div class="alert ${cateCls}" style="margin-top:0;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <strong>${esc(cateTiming)}</strong>
              <button class="btn-outline btn-sm" data-subtab="u4_sca_din:escores">Ajustar GRACE / TIMI →</button>
            </div>
            <div style="margin-top:4px;">${esc(cateDetail)}</div>
          </div>

          <div class="res-box" style="border-left:4px solid var(--banner-bd);">
            <div class="res-big">Prescrição Inicial na Sala Vermelha — IAM sem Supra / Angina Instável (${F(kg,0)} kg • ClCr ${F(clcr,0)} mL/min)</div>
            <ul class="tight" style="margin-top:6px;">
              <li><b>1. Antiagregação Inicial:</b> <b>AAS 300 mg VO mastigado</b> imediato → 100 mg/dia.<br>
                <span class="muted"><b>E o 2º Antiagregante (P2Y12) antes do CATE?</b> Pelas diretrizes atuais (ESC/SBC — estudo ACCOAST), em pacientes que irão para <b>CATE precoce (&lt;24h)</b>, <b>EVITAR pré-tratamento rotineiro com P2Y12</b> antes de conhecer a anatomia coronariana (caso seja triarterial cirúrgico ou dissecção de aorta, poupa 5–7 dias de espera cirúrgica!). Fazer o ataque de Prasugrel 60 mg ou Ticagrelor 180 mg na sala de hemodinâmica logo após ver a anatomia. Se estratégia conservadora ou CATE for demorar &gt;24–48h sem alto risco cirúrgico: Clopidogrel 300 mg (ou Ticagrelor 180 mg).</span></li>
              <li><b>2. Anticoagulação Plena Parenteral:</b> <b>${esc(enoxScassst)}</b>.</li>
              <li><b>3. Anti-isquêmicos &amp; Estatina:</b><br>
                • <b>Atorvastatina 80 mg VO</b> já na admissão.<br>
                • <b>Nitrato (se dor ativa, PAS ≥ 100, SEM IAM de VD e SEM sildenafila &lt;24h/tadalafila &lt;48h):</b> Dinitrato de Isossorbida 5 mg SL a cada 5 min (até 3×) → se dor persistente, IC ou HAS: <b>Nitroglicerina (Tridil) EV em BIC</b> (50 mg + 240 mL SG5% = 200 mcg/mL → iniciar 5–10 mcg/min = 1,5–3 mL/h e titular).<br>
                • <b>Morfina:</b> <b>EVITAR de rotina</b> (retarda absorção oral dos antiagregantes P2Y12!); reservar 2–4 mg EV lento apenas para dor refratária intensa apesar de nitrato EV.<br>
                • <b>Betabloqueador VO nas primeiras 24h</b> se estável e sem congestão pulmonar/choque (Killip I).</li>
            </ul>
          </div>
        ` : `
          <div class="res-box" style="border-left:4px solid var(--banner-bd);">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <div class="res-big">Algoritmo de Dor Torácica na Emergência — HEART (${heartPts}/10) + Delta Troponina</div>
              <button class="btn-outline btn-sm" data-subtab="u4_sca_din:escores">Calcular HEART →</button>
            </div>
            <ul class="tight" style="margin-top:6px;">
              <li><b>1. Protocolo 0h / 1h (ou 0h / 2h) — Troponina Ultrassensível (hs-cTn):</b><br>
                • <b>Rule-Out (Descarte Rápido):</b> 0h muito baixa (abaixo do LoD se dor &gt;3h) OU 0h baixa + <b>variação absoluta (Δ 0–1h) ausente/mínima</b> conforme kit do laboratório + <b>HEART ≤ 3</b> + ECG sem isquemia → <b>Alta Segura do PS</b>!<br>
                • <b>Zona de Observação ("Observe"):</b> repetir 3ª amostra na <b>3ª hora (0h/3h)</b> + Ecocardiograma / AngioTC coronariana.<br>
                • <b>Rule-In (Confirma Injúria Aguda):</b> 0h francamente elevada OU <b>Δ 0–1h positivo significativo</b> → se contexto isquêmico = <b>IAMSSST</b> (mudar para aba 2 acima e estratificar GRACE p/ CATE!).</li>
              <li><b>2. Se Troponina Convencional (não ultrassensível):</b> seriar obrigatoriamente em <b>0h e 3h–6h</b> (nunca dar alta com curva única se dor iniciou há &lt; 6 horas!).</li>
              <li><b>3. Lembrar Injúria Miocárdica Não-Isquêmica vs IAM Tipo 2:</b> TEP, miocardite/pericardite, sepse, taquiarritmia, crise hipertensiva, DRC e dissecção de aorta também elevam troponina — interpretar sempre junto à clínica, ECG e POCUS!</li>
            </ul>
          </div>
        `}
      </div>

      <!-- FOLHA CRONOMETRADA DO CÓDIGO IAM / DOR TORÁCICA -->
      <div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--line);">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
          <strong style="font-size:13.6px;color:var(--heading);">Folha Cronometrada do Código Dor Torácica / SCA (${SCA_STATE.log.length} registro(s))</strong>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn-copy" onclick="doCopy(${ctx.regCopy(logPlain, 'Folha Código SCA copiada!')})">📋 Copiar Folha SCA</button>
            <button class="btn-outline btn-sm" data-action="save-note" data-title="Protocolo Código Dor Torácica / SCA" data-detail="${esc(logPlain)}">💾 Salvar no Prontuário</button>
          </div>
        </div>
        ${SCA_STATE.log.length ? `<div style="max-height:150px;overflow-y:auto;background:var(--zebra);border:1px solid var(--line);border-radius:7px;padding:8px 10px;font-size:12.4px;font-family:ui-monospace,monospace;">
          ${SCA_STATE.log.map(l => `<div style="padding:2px 0;border-bottom:1px dashed var(--line);"><b>[${esc(l.clock)} | Porta+${esc(l.porta)}]</b> ${esc(l.msg)}</div>`).join('')}
        </div>` : '<p class="muted">Os tempos Porta-ECG / Porta-Agulha / Porta-Balão e condutas clicadas acima ficam registrados aqui.</p>'}
      </div>
    </div>`;
}

// ===== BANCO DO SEMÁFORO DO CARVÃO ATIVADO =====
const CHARCOAL_SUBSTANCES = [
  { id:'adsorv_comum', cat:'ok', nome:'Medicamentos orais comuns (AINEs, Antidepressivos, Anticonvulsivantes, Betabloq, BCC, Benzodiazepínicos, Paracetamol)' },
  { id:'multi_dose', cat:'multi', nome:'Carbamazepina, Fenobarbital, Dapsona, Teofilina ou Quinina (elegíveis a Múltiplas Doses!)' },
  { id:'xr_anticol', cat:'ext', nome:'Formulação XR/SR (liberação prolongada), Salicilato maciço, Tricíclico/Anticolinérgico ou Opioide (janela estendida!)' },
  { id:'caustico', cat:'ban', nome:'🚫 Cáusticos — Ácidos ou Álcalis (Soda cáustica, água sanitária conc., desentupidor, limpa-forno, amônia)' },
  { id:'hidrocarb', cat:'ban', nome:'🚫 Hidrocarbonetos / Derivados de Petróleo (Querosene, gasolina, aguarrás, thinner, óleo mineral, cera líquida)' },
  { id:'ferro_litio', cat:'ban', nome:'🚫 Metais e Íons Inorgânicos (Sulfato Ferroso / Ferro, Lítio, Chumbo, Mercúrio, Arsênio, Potássio, Flúor)' },
  { id:'alcoois', cat:'ban', nome:'🚫 Álcoois Tóxicos (Etanol, Metanol, Etilenoglicol, Isopropanol)' },
  { id:'cianeto_acido', cat:'ban', nome:'🚫 Cianeto ou Ácido Bórico' }
];

const TOXIDROMES = [
  ['Colinérgica ("SLUDGE / DUMBBELS")','Organofosforados, Carbamatos ("chumbinho"), Fisostigmina, Pilocarpina','Miose puntiforme, sialorreia/broncorreia intensa ("afogamento seco"), sudorese, vômitos/diarreia, bradicardia, fasciculações/fraqueza','O₂ + Aspirar VA + Atropina EV dobrando a cada 5 min até secar pulmão! (+ Pralidoxima se organofosforado)'],
  ['Anticolinérgica ("Seco, Quente, Vermelho, Cego, Louco")','Atropina, Escopolamina, Anti-H1 (dimenidrinato/prometazina), Tricíclicos, Biperideno, Datura ("saia-branca")','Midríase, pele/mucosas muito secas e quentes, rubor, hipertermia, taquicardia, retenção urinária (bexigoma!), RHA↓, delirium/agitação','Resfriamento, hidratação, SVD (esvaziar bexigoma!), Benzodiazepínico p/ agitação, ECG (se QRS >100ms → NaHCO₃!)'],
  ['Simpatomimética','Cocaína, Crack, Anfetaminas/MDMA, Cafeína, Teofilina, Descongestionantes (nafazolina em lactentes*: bradicardia/rebote!)','Midríase, DIAFORESE (pele úmida — diferencia da anticolinérgica!), HAS, taquicardia, hipertermia, agitação/psicose, convulsão, SCA','Benzodiazepínico EV generoso (Diazepam/Midazolam) + resfriamento + Nitratos/Fentolamina se HAS/SCA. EVITAR Betabloqueador puro na cocaína!'],
  ['Opioide','Morfina, Fentanil, Metadona, Oxicodona, Tramadol (também dá convulsão!), Codeína, Loperamida alta dose','Miose puntiforme + Depressão respiratória (FR < 12 / apneia — principal preditor!) + Rebaixamento do sensório, bradicardia, RHA↓','Ventilar com BVM + O₂ 100% IMEDIATO + Naloxona EV/IM/IN titulada p/ restaurar ventilação espontânea (vigiar rebote — meia-vida curta!)'],
  ['Sedativo-Hipnótica','Benzodiazepínicos, Barbitúricos, Zolpidem, Etanol, Baclofeno, Pregabalina','Sonolência, fala arrastada, ataxia, hiporreflexia, pupilas normais/médias; FR geralmente preservada no BZD oral isolado (cai se associado a álcool/opioide)','Suporte ABC + HGT (+ Tiamina se etilista). EVITAR Flumazenil de rotina (só usar em depressão resp. por BZD isolado comprovado s/ epilepsia/uso crônico)'],
  ['Serotoninérgica','ISRS, IRSN, Tramadol, Linezolida, IMAO, MDMA, Triptanos (associações)','Tríade rápida (<24h): alteração mental/agitação + hiperatividade autonômica (febre/taquicardia/diaforese) + CLÔNUS ocular/induzível e HIPERREFLEXIA (MMII > MMSS!)','Suspender agentes + Benzodiazepínicos + Resfriamento ativo + Hidratação + Ciproeptadina VO/SNG (12 mg ataque + 2 mg 2/2h se mod/grave) + IOT/Rocurônio se T >41°C']
];

// ===== 9. ANAFILAXIA & CHOQUE ANAFILÁTICO (ADULTO & PEDIÁTRICO) =====
function renderAnafilaxia(ctx){
  const mode = ctx.subTab.u4_anafilaxia || 'ad';
  const A = ctx.getAd();
  const P = ctx.getPed();
  const { F, R, esc } = ctx;

  const isAd = mode === 'ad';
  const kg = isAd ? A.kg : P.kg;

  const adrImMg = isAd ? 0.5 : Math.min(P.idadeAnos >= 12 || kg >= 30 ? 0.5 : 0.3, R(kg * 0.01, 2));
  const adrImMl = adrImMg; // Ampola pura 1 mg/mL!
  const sfBolus = isAd ? '1.000 a 2.000 mL EV rápido' : `${Math.min(1000, R(kg * 20, 0))} mL (20 mL/kg) EV rápido em 10–15 min (repetir até 60 mL/kg se choque)`;
  const salbPuffs = isAd ? '4 a 10 jatos c/ espaçador (ou NBZ Salbutamol 5 mg = 1 mL)' : `${Math.max(2, Math.min(10, R(kg / 3, 0)))} jatos c/ espaçador a cada 20 min`;
  const cortTxt = isAd
    ? 'Hidrocortisona 200–300 mg EV OU Metilprednisolona 60–80 mg EV (ou Prednisona 40–60 mg VO se leve/resolvida)'
    : `Hidrocortisona ${Math.min(250, R(kg * 5, 0))} mg (5 mg/kg) EV OU Metilprednisolona ${Math.min(60, R(kg * 1.5, 0))} mg (1–2 mg/kg) EV (ou Prednisolona 3mg/mL: ${F(Math.min(20, kg/3), 1)} mL VO)`;
  const glucTxt = isAd
    ? 'Glucagon 1 a 5 mg EV lento em 5 min (seguido de 5–15 mcg/min em BIC) — contorna o receptor beta bloqueado!'
    : `Glucagon 20–30 mcg/kg = ${F(Math.min(1, kg * 0.025), 2)} mg (máx 1 mg) EV lento em 5 min`;

  // Receita de alta + plano de ação + autoinjetor
  const autoInj = isAd
    ? 'ADRENALINA AUTOINJETORA 0,30 MG (EpiPen® $) — 02 canetas (portar sempre consigo).'
    : (kg < 7.5
        ? 'Autoinjetor: em <7,5 kg avaliar ampola/seringa graduada com alergista (ou caneta 0,15 mg entre 7,5 e 25 kg $).'
        : (kg < 25 ? 'ADRENALINA AUTOINJETORA 0,15 MG (EpiPen Jr® $) — 02 canetas (portar sempre consigo).' : 'ADRENALINA AUTOINJETORA 0,30 MG (EpiPen® $) — 02 canetas (portar sempre consigo).'));

  const rxAlta = isAd
    ? `ALTA PÓS-ANAFILAXIA (ADULTO):\n1) PREDNISONA 20 MG (SUS) --------------------------------------------------- 06 A 10 CPS\n   TOMAR 02 COMPRIMIDOS (40 MG), VIA ORAL, PELA MANHÃ, POR 3 A 5 DIAS.\n2) LORATADINA 10 MG (SUS) --------------------------------------------------- 05 CPS\n   TOMAR 01 COMPRIMIDO, VIA ORAL, 1X/DIA, POR 05 DIAS.\n3) ${autoInj}\nORIENTAÇÕES:\n- EVITAR ESTRITAMENTE O ALÉRGENO SUSPEITO E PORTAR CARTÃO DE IDENTIFICAÇÃO DE ALERGIA GRAVE.\n- ATENÇÃO À REAÇÃO BIFÁSICA NAS PRÓXIMAS 24–72H: SE RETORNO DE PLACAS, INCHAÇO LABIAL/LÍNGUA, ROUQUIDÃO, CHIADO OU TONTURA, RETORNAR IMEDIATAMENTE AO PRONTO-SOCORRO / LIGAR 192!\n- ENCAMINHAMENTO AO ALERGISTA / IMUNOLOGISTA.`
    : `ALTA PÓS-ANAFILAXIA (PEDIATRIA — ${F(kg,1)} kg):\n1) PREDNISOLONA SOLUÇÃO ORAL 3 MG/ML (SUS) ---------------------------------- 01 FRASCO\n   DAR ${F(Math.min(20, kg/3),1)} ML (1 MG/KG), VIA ORAL, 1X/DIA PELA MANHÃ, POR 3 A 5 DIAS.\n2) ${P.idadeAnos < 2 ? `HIDROXIZINA XAROPE 2 MG/ML ($): DAR ${F(Math.min(12.5, kg*0.5/2),1)} ML DE 8/8H POR 5 DIAS` : `LORATADINA XAROPE 1 MG/ML (SUS): DAR ${kg<30?'5 ML':'10 ML'} VO 1X/DIA POR 5 DIAS`}.\n3) ${autoInj}\nORIENTAÇÕES:\n- EXCLUSÃO TOTAL DO ALÉRGENO SUSPEITO + PLANO DE AÇÃO POR ESCRITO PARA CASA E ESCOLA.\n- RETORNO IMEDIATO AO PS SE RECIDIVA DE SINTOMAS NAS PRÓXIMAS 24–72H (REAÇÃO BIFÁSICA). ENCAMINHAMENTO AO ALERGISTA PEDIÁTRICO.`;

  if (!isAd && !P.hasKg) {
    return `
      <div class="pills">
        <button class="pill" data-subtab="u4_anafilaxia:ad">🩺 Anafilaxia Adulto${A.hasKg?` (${F(A.kg,1)} kg)`:""}</button>
        <button class="pill active" data-subtab="u4_anafilaxia:ped">🧸 Anafilaxia Pediátrica</button>
      </div>
      ${ctx.renderPedBar(true)}
      <div class="alert amber"><strong>⚠️ Informe o Peso da criança na barra acima</strong> para calcular Adrenalina IM (0,01 mg/kg), expansão volêmica e receita de alta pós-anafilaxia.</div>`;
  }

  return `
    <div class="pills">
      <button class="pill ${isAd?'active':''}" data-subtab="u4_anafilaxia:ad">🩺 Anafilaxia Adulto${A.hasKg?` (${F(A.kg,1)} kg)`:""}</button>
      <button class="pill ${!isAd?'active':''}" data-subtab="u4_anafilaxia:ped">🧸 Anafilaxia Pediátrica${P.hasKg?` (${F(P.kg,P.kg<5?2:1)} kg)`:""}</button>
    </div>
    ${isAd ? ctx.renderAdBar('compact') : ctx.renderPedBar(true)}

    <div class="card">
      <h3>🐝 Manejo Imediato da Anafilaxia (${isAd ? `Adulto • ${F(kg,1)} kg` : `Pediatria • ${F(kg,kg<5?2:1)} kg`})</h3>
      <div class="alert red" style="margin-top:0;">
        <strong>🚨 AÇÃO Nº 1 (NÃO ATRASAR POR ANTI-HISTAMÍNICO OU CORTICOIDE!):</strong><br>
        <strong>ADRENALINA PURA (1:1.000 = 1 mg/mL): aplicar <u>${F(adrImMl, 2)} mL</u> (${F(adrImMg, 2)} mg) INTRAMUSCULAR PROFUNDO na face anterolateral da coxa (vasto lateral)!</strong><br>
        • Pode repetir a cada <strong>5 a 15 minutos</strong> se não houver resolução respiratória/hemodinâmica.<br>
        • <strong>Posição obrigatória:</strong> Decúbito dorsal horizontal com <strong>MMII elevados</strong> (NUNCA colocar o paciente sentado ou em pé de repente — previne colapso cardiovascular fatal!). Se vômitos: decúbito lateral; se gestante: DLE.
      </div>

      <div class="tbl-wrap"><table class="med-tbl">
        <thead><tr><th>Etapa</th><th>Conduta &amp; Dose Calculada (${F(kg,1)} kg)</th></tr></thead>
        <tbody>
          <tr><td><b>1. Afastar Gatilho + O₂ + Monitor</b></td><td>Interromper infusão suspeita imediatamente (ATB, AINE, contraste, hemocomponente, soro antiveneno) + O₂ máscara não reinalante 10–15 L/min + 2 acessos calibrosos.</td></tr>
          <tr><td><b>2. Adrenalina IM (1ª Linha Salvadora)</b></td><td class="td-calc"><b>${F(adrImMl, 2)} mL (${F(adrImMg, 2)} mg) da ampola PURA 1 mg/mL IM no vasto lateral</b> a cada 5–15 min. (Atenção: NÃO confundir com a diluição 1:10.000 usada na PCR EV!).</td></tr>
          <tr><td><b>3. Expansão Volêmica Rápida</b></td><td class="td-calc">${esc(sfBolus)} (extravasamento capilar pode deslocar até 35% da volemia em minutos!).</td></tr>
          <tr><td><b>4. Via Aérea Precoce (se Edema Glote)</b></td><td>Rouquidão, estridor, disfagia ou edema de língua/úvula progressivo → <b>preparar IOT precoce</b> com tubo 0,5–1,0 mm menor + material de via aérea cirúrgica pronto!</td></tr>
          <tr><td><b>5. Choque Refratário (após 2–3 doses IM)</b></td><td class="td-calc">Iniciar <b>Adrenalina EV Contínua em BIC</b>: ${isAd
            ? `6 amp (6 mL) + 94 mL SF = 60 mcg/mL → iniciar 0,05–0,1 mcg/kg/min (${A.hasKg ? `<b>${F(0.05*kg*60/60,1)} a ${F(0.1*kg*60/60,1)} mL/h</b>` : 'informe peso acima p/ mL/h'})`
            : `Seringa 50 mL (${kg<15?'1,5 mL amp + 48,5 mL SF = 30 mcg/mL':'3 mL amp + 47 mL SF = 60 mcg/mL'}) → iniciar 0,05–0,1 mcg/kg/min (<b>${F(0.05*kg*60/(kg<15?30:60),2)} a ${F(0.1*kg*60/(kg<15?30:60),2)} mL/h</b>)`}.</td></tr>
          <tr><td><b>6. Refratário em Uso de Betabloqueador</b></td><td class="td-calc">${esc(glucTxt)}</td></tr>
          <tr><td><b>7. Adjuvantes (2ª Linha — Só Após Estabilizar!)</b></td><td>• <b>Broncoespasmo:</b> Salbutamol ${esc(salbPuffs)}<br>• <b>Corticoide:</b> ${esc(cortTxt)}<br>• <b>Anti-H1 (apenas alívio cutâneo/prurido):</b> ${isAd ? 'Difenidramina 25–50 mg EV lento ou Prometazina 25 mg IM ou Loratadina 10 mg VO' : 'Difenidramina 1 mg/kg EV/IM (máx 50 mg) ou Cetirizina/Loratadina VO (evitar Prometazina em <2 anos!)'}</td></tr>
        </tbody>
      </table></div>

      <div class="tpl-box">
        <div class="tpl-head">
          <b>Observação Mínima (4–8h; 12–24h se hipotensão/edema glote) &amp; Receita de Alta</b>
          <div class="tpl-acts">
            <button class="btn-copy" onclick="doCopy(${ctx.regCopy(rxAlta,'Receita pós-anafilaxia copiada!')})">📋 Copiar Alta</button>
            <button class="btn-copy" onclick="doPrintRx(${ctx.regPrint('RECEITUÁRIO E PLANO DE AÇÃO — ALTA PÓS-ANAFILAXIA', rxAlta)})">🖨️ Imprimir A4</button>
          </div>
        </div>
        <div class="tpl-pre">${esc(rxAlta)}</div>
      </div>
    </div>`;
}

// ===== 10. INTOXICAÇÕES EXÓGENAS, SEMÁFORO DO CARVÃO & ANTÍDOTOS =====
function renderIntox(ctx){
  const tab = ctx.subTab.u4_intox || 'carvao';
  const A = ctx.getAd();
  const P = ctx.getPed();
  const { F, R, esc } = ctx;

  // Antídotos calculados simultaneamente para Adulto (A.kg) e Pediátrico (P.kg)
  const adKg = A.kg, pedKg = P.kg;
  const ANTIDOTES = [
    {
      tox:'Paracetamol / Acetaminofeno (>150–200 mg/kg ou nível tóxico em Rumack-Matthew ≥4h)',
      ant:'N-Acetilcisteína (NAC — Fluimucil EV 10% = 100 mg/mL)',
      ad:`Protocolo EV 21h (${F(adKg,0)} kg — teto cálculo 100 kg): 1ª) 150 mg/kg = ${R(Math.min(100,adKg)*150,0)} mg (${F(Math.min(100,adKg)*1.5,0)} mL) em 200 mL SG5% correr em 60 min → 2ª) 50 mg/kg = ${R(Math.min(100,adKg)*50,0)} mg (${F(Math.min(100,adKg)*0.5,0)} mL) em 500 mL SG5% em 4h → 3ª) 100 mg/kg = ${R(Math.min(100,adKg)*100,0)} mg (${F(Math.min(100,adKg)*1.0,0)} mL) em 1.000 mL SG5% em 16h.`,
      ped:`Protocolo EV 21h (${F(pedKg,1)} kg — diluir em volume ajustado p/ evitar hiponatremia!): 1ª) ${R(pedKg*150,0)} mg (${F(pedKg*1.5,1)} mL) em ${R(pedKg*3,0)} mL SG5% em 60m → 2ª) ${R(pedKg*50,0)} mg (${F(pedKg*0.5,1)} mL) em ${R(pedKg*7,0)} mL SG5% em 4h → 3ª) ${R(pedKg*100,0)} mg (${F(pedKg*1.0,1)} mL) em ${R(pedKg*14,0)} mL SG5% em 16h. (VO 72h: 140 mg/kg ataque + 70 mg/kg 4/4h ×17).`
    },
    {
      tox:'Opioides (Morfina, Fentanil, Metadona, Heroína, Codeína, Tramadol — FR <12/apneia)',
      ant:'Naloxona (Amp 0,4 mg / 1 mL)',
      ad:'Dependente crônico (evitar abstinência violenta): diluir 1 amp + 9 mL SF (= 0,04 mg/mL) → fazer 0,04 a 0,4 mg (1–10 mL) EV a cada 2–3 min. Apneia/PCR: 0,4 a 2 mg EV/IM/IN (até 10 mg). Infusão contínua se opioide longo (2/3 da dose de reversão por hora).',
      ped:`<20 kg ou <5a: 0,1 mg/kg = ${F(Math.min(2,pedKg*0.1),2)} mg (${F(Math.min(5,pedKg*0.1/0.4),2)} mL) EV/IO/IM/IN (≥20 kg: 2 mg = 5 amp). Se só hipoventilação leve pós-analgesia terapêutica: titular 0,01 mg/kg (${F(pedKg*0.01/0.4,2)} mL).`
    },
    {
      tox:'Organofosforados & Carbamatos ("Chumbinho" — broncorreia, miose, bradicardia)',
      ant:'Atropina EV + Pralidoxima (só Organofosforado)',
      ad:'Atropina 1 a 3 mg EV bolus; DOBRAR a dose a cada 5 min (2 → 4 → 8 → 16 mg...) até secar secreções pulmonares (ausculta limpa = endpoint de atropinização; taquicardia/midríase NÃO impedem repetir!). Pralidoxima: 1–2 g EV em 30 min.',
      ped:`Atropina 0,05 mg/kg = ${F(Math.max(0.1,pedKg*0.05),2)} mg (${F(Math.max(0.4,pedKg*0.05/0.25),1)} mL da amp 0,25 mg/mL) EV; DOBRAR a cada 5 min até secar pulmão! Descontaminar pele/roupas com EPI.`
    },
    {
      tox:'Antidepressivos Tricíclicos (Amitriptilina/Nortriptilina — QRS >100 ms, arritmia ou hipotensão)',
      ant:'Bicarbonato de Sódio 8,4% (1 mEq/mL)',
      ad:`Bolus 1 a 2 mEq/kg = ${R(adKg*1.5,0)} mL de NaHCO₃ 8,4% EV direto rápido (repetir a cada 3–5 min até QRS <100 ms) → Manutenção: 150 mL NaHCO₃ 8,4% + 850 mL SG 5% a 150–250 mL/h (alvo pH arterial 7,45–7,55; vigiar K⁺!).`,
      ped:`Bolus 1 a 2 mEq/kg = ${R(Math.min(100,pedKg*1.5),0)} mL EV em 5–10 min (em RN/lactente diluir 1:1 c/ AD = 4,2%) até estreitar QRS + manutenção isotônica.`
    },
    {
      tox:'Benzodiazepínicos (SOMENTE intoxicação pura/iatrogênica c/ depressão resp., SEM tricíclico/epilepsia/uso crônico!)',
      ant:'Flumazenil (Amp 0,5 mg / 5 mL = 0,1 mg/mL)',
      ad:'0,2 mg (2 mL) EV em 15–30 seg; pode repetir 0,2–0,3 mg a cada 1 min (máx 1–3 mg). PROIBIDO se suspeita de co-ingestão de tricíclico ou uso crônico de BZD (precipita Status Epilepticus refratário!).',
      ped:`0,01 mg/kg (máx 0,2 mg) = ${F(Math.min(0.2,pedKg*0.01),2)} mg (${F(Math.min(2,pedKg*0.1),2)} mL) EV em 15–30 seg.`
    },
    {
      tox:'Betabloqueadores (Propranolol, Atenolol, Carvedilol — bradicardia + choque)',
      ant:'Glucagon EV + Cálcio + Insulina Alta Dose (HIET)',
      ad:`1) Atropina 1 mg → 2) Glucagon 3–5 mg EV lento + 3–5 mg/h → 3) Gluconato Ca 10% 20 mL → 4) HIET: Insulina Regular 1 UI/kg (${R(adKg,0)} UI) bolus + 0,5–1 UI/kg/h + Glicose 50%/SG10% contínua p/ manter HGT 100–180 e K⁺ >3,5!`,
      ped:`Glucagon 0,05–0,15 mg/kg (máx 5 mg) = ${F(Math.min(5,pedKg*0.1),2)} mg EV + Gluconato Ca 10% ${F(Math.min(20,pedKg*0.6),1)} mL + HIET (Insulina Reg ${F(pedKg*1,1)} UI bolus + 0,5–1 UI/kg/h c/ SG10% e HGT 30/30m).`
    },
    {
      tox:'Bloqueadores de Canal de Cálcio (Anlodipino, Nifedipino, Verapamil, Diltiazem)',
      ant:'Cálcio EV + Insulina Alta Dose Euglicêmica (HIET) + Nora',
      ad:`1) Gluconato Ca 10% 20–30 mL (2–3 amp) EV em 10 min (repetir/BIC) → 2) HIET precoce: Insulina Regular ${R(adKg,0)} UI bolus + 0,5–1 UI/kg/h + SG contínuo → 3) Noradrenalina em alta dose → 4) Emulsão Lipídica 20% se refratário.`,
      ped:`Gluconato Ca 10% 0,6 mL/kg (${F(Math.min(20,pedKg*0.6),1)} mL) EV lento + HIET (1 UI/kg = ${F(pedKg,1)} UI + 0,5–1 UI/kg/h + SG10%) + Noradrenalina/Adrenalina.`
    },
    {
      tox:'Metemoglobinemia (Dapsona, Fenazopiridina, Benzocaína, Nitritos — cianose + SpO₂ ~85% refratária a O₂)',
      ant:'Azul de Metileno 1% (10 mg/mL)',
      ad:`1 a 2 mg/kg = ${R(adKg*1.5,0)} mg (${F(adKg*0.15,1)} mL) EV lento em 5 min + flush SF (indicar se MetHb >20% sintomática ou >30%). 🚫 CONTRAINDICADO em deficiência de G6PD (causa hemólise maciça)!`,
      ped:`1 a 2 mg/kg = ${F(pedKg*1.5,1)} mg (${F(pedKg*0.15,2)} mL da sol. 1%) EV em 5 min (em RN: 0,3–1 mg/kg; checar G6PD!).`
    },
    {
      tox:'Ferro / Sulfato Ferroso (>60 mg de Ferro elementar/kg, acidose, choque ou Fe sérico >500 mcg/dL)',
      ant:'Desferroxamina EV (NÃO usar carvão ativado! RX abdome vê comprimidos radiopacos)',
      ad:'Infusão EV contínua: 15 mg/kg/h (máx habitual 6 g/24h; urina "vinho rosé" confirma quelação). Considerar irrigação intestinal total c/ PEG se múltiplos comprimidos no RX.',
      ped:`Infusão EV contínua: 15 mg/kg/h = ${R(pedKg*15,0)} mg/h EV + expansão volêmica.`
    },
    {
      tox:'Metanol ou Etilenoglicol (Acidose metabólica grave AG alto + Gap Osmolar >10 + alteração visual/cristais oxalato)',
      ant:'Fomepizol ($) ou Etanol + Bicarbonato + Cofatores + Hemodiálise',
      ad:'Fomepizol 15 mg/kg ataque + 10 mg/kg 12/12h OU Etanol 10% EV (ataque 8 mL/kg em 60m + 1–2 mL/kg/h p/ alcoolemia ~100 mg/dL) + NaHCO₃ + Ác. Folínico 50 mg 6/6h (Metanol) ou Tiamina+Piridoxina 100 mg (Etileno) + Hemodiálise urgente!',
      ped:`Mesmo regime por kg (Fomepizol 15 mg/kg preferencial em crianças pelo risco de hipoglicemia com Etanol) + Nefrologia p/ Hemodiálise.`
    },
    {
      tox:'Anestésico Local Sistêmico — LAST (Bupivacaína/Ropivacaína/Lidocaína — convulsão, QRS largo, PCR)',
      ant:'Emulsão Lipídica 20% (Intralipid® 20%)',
      ad:`Bolus 1,5 mL/kg = ${R(adKg*1.5,0)} mL EV em 1 min (pode repetir até 2x se PCR persistir) + Infusão 0,25 mL/kg/min (${R(adKg*0.25*60,0)} mL/h; máx total ~10–12 mL/kg). Evitar Lidocaína/Vasopressina na PCR por LAST!`,
      ped:`Bolus 1,5 mL/kg = ${F(pedKg*1.5,1)} mL EV em 1 min + Infusão 0,25 mL/kg/min (${R(pedKg*15,0)} mL/h).`
    },
    {
      tox:'Síndrome Extrapiramidal / Distonia Aguda (Metoclopramida, Bromoprida, Haloperidol, Risperidona)',
      ant:'Biperideno (Akineton® amp 5 mg/1 mL) ou Difenidramina',
      ad:'Biperideno 5 mg (1 amp) IM ou EV lento em 2–3 min (melhora dramática em minutos!) + Biperideno 2 mg VO 12/12h por 48h para evitar recidiva.',
      ped:`Biperideno 0,04 a 0,1 mg/kg (máx 5 mg) = ${F(Math.min(5,pedKg*0.06),2)} mg (${F(Math.min(1,pedKg*0.06/5),2)} mL) IM/EV lento OU Difenidramina 1 mg/kg (${F(Math.min(50,pedKg),0)} mg) EV/IM.`
    },
    {
      tox:'Monóxido de Carbono (Incêndio, aquecedor a gás — cefaleia, confusão, COHb elevada)',
      ant:'Oxigênio Normobárico 100% / Câmara Hiperbárica',
      ad:'O₂ 100% em máscara não reinalante com reservatório 15 L/min (ou FiO₂ 100% se intubado) até COHb <5% e assintomático. Indicar O₂ Hiperbárico se síncope/coma, isquemia cardíaca, COHb >25% (>15% em gestante!).',
      ped:'O₂ 100% contínuo imediato (oxímetro de pulso comum NÃO detecta COHb — solicitar co-oximetria na gasometria!).'
    },
    {
      tox:'Cumarínicos / Raticidas Anticoagulantes ("Supervarfarinas") & Isoniazida (Convulsão)',
      ant:'Vitamina K1 + CCP/PFC (Cumarínico) | Piridoxina EV (Isoniazida)',
      ad:'Cumarínico c/ sangramento grave: Vitamina K1 10 mg EV lento (30m) + Complexo Protrombínico 25–50 UI/kg (ou PFC 15 mL/kg). Isoniazida c/ convulsão: Piridoxina (Vit B6) 1 g por grama ingerido (se dose desconhecida: 5 g EV).',
      ped:`Cumarínico: Vit K1 0,3 mg/kg (máx 10 mg = ${F(Math.min(10,pedKg*0.3),1)} mg) EV lento + PFC 15 mL/kg (${R(pedKg*15,0)} mL) se sangramento. Isoniazida: Piridoxina 70 mg/kg (máx 5 g = ${Math.min(5000,R(pedKg*70,0))} mg).`
    }
  ];

  return `
    <div class="alert red" style="margin-top:0;">
      <strong>☎️ SUPORTE TOXICOLÓGICO 24H GRATUITO:</strong> <strong>CIATox Nacional / Disque-Intoxicação ANVISA: 0800-722-6001</strong> • <strong>Hospital Vital Brazil (Butantan/SP): (11) 2627-9529 / 2627-9530</strong> • Notificação obrigatória no SINAN (Intoxicação Exógena; se tentativa de autoextermínio, notificar também Violência Autoprovocada em até 24h!).
    </div>

    <div class="pills">
      <button class="pill ${tab==='carvao'?'active':''}" data-subtab="u4_intox:carvao">🚦 1. Semáforo do Carvão Ativado</button>
      <button class="pill ${tab==='antid'?'active':''}" data-subtab="u4_intox:antid">💉 2. Antídotos Calculados (Adulto &amp; Ped)</button>
      <button class="pill ${tab==='sind'?'active':''}" data-subtab="u4_intox:sind">🧠 3. Síndromes Tóxicas (Toxíndromes)</button>
    </div>

    ${tab === 'carvao' ? `
      <div class="card">
        <h3>🚦 Semáforo de Decisão &amp; Calculadora do Carvão Ativado</h3>
        <div class="form-grid-3">
          <div class="field"><label>Peso do Paciente (kg)</label><input type="number" step="0.5" id="ca_kg" value="${P.hasKg ? P.kg : (A.hasKg ? A.kg : '')}" placeholder="Ex: 20 ou 70"></div>
          <div class="field"><label>Tempo desde a Ingestão (horas)</label><input type="number" step="0.25" min="0" id="ca_horas" value="" placeholder="Ex: 1"></div>
          <div class="field"><label>Via Aérea &amp; Nível de Consciência</label>
            <select id="ca_va">
              <option value="ok">Alerta, reflexos preservados OU já Intubado c/ cuff (VA protegida)</option>
              <option value="rebaix">Rebaixado / Sonolento / Convulsionando SEM intubação</option>
            </select>
          </div>
        </div>
        <div class="field"><label>Classe da Substância Ingerida</label>
          <select id="ca_subst">
            ${CHARCOAL_SUBSTANCES.map(s => `<option value="${s.id}">${esc(s.nome)}</option>`).join('')}
          </select>
        </div>
        <button class="btn-primary btn-block" data-action="u4-calc-carvao">🚦 Avaliar Indicação e Calcular Dose de Carvão Ativado</button>
        <div id="ca_out"></div>
      </div>
    ` : tab === 'antid' ? `
      ${ctx.renderPedBar(true)}
      <div class="filter-bar">
        <input type="search" id="u4_ant_q" value="${esc(ctx.STATE.filterText)}" placeholder="Filtrar agente tóxico ou antídoto (ex.: paracetamol, opioide, chumbinho, tricíclico, ferro, metoclopramida)...">
      </div>
      <div class="tbl-wrap"><table class="med-tbl">
        <thead><tr><th>Agente Tóxico / Quadro</th><th>Antídoto Específico</th><th>Dose Adulto (${F(adKg,0)} kg)</th><th>Dose Pediátrica (${F(pedKg,1)} kg)</th></tr></thead>
        <tbody>
          ${ANTIDOTES.filter(x => !ctx.STATE.filterText || JSON.stringify(x).toLowerCase().includes(ctx.STATE.filterText.toLowerCase())).map(x => `
            <tr>
              <td><b>${esc(x.tox)}</b></td>
              <td><span class="badge red">${esc(x.ant)}</span></td>
              <td>${esc(x.ad)}</td>
              <td class="td-calc">${esc(x.ped)}</td>
            </tr>`).join('')}
        </tbody>
      </table></div>
    ` : `
      <div class="card">
        <h3>🧠 Diagnóstico Diferencial Rápido das Síndromes Tóxicas (Toxíndromes)</h3>
        <p class="muted" style="margin-bottom:8px;">Em toda intoxicação desconhecida: checar <strong>ABCDE + HGT imediato + ECG 12 derivações (medir QRS e QTc!) + Gasometria c/ Ânion Gap + Paracetamol sérico se tentativa suicida</strong>.</p>
        <div class="tbl-wrap"><table class="med-tbl">
          <thead><tr><th>Toxíndrome</th><th>Principais Causadores</th><th>Achados Clínicos Chave (Pupilas, Pele, SSVV)</th><th>Manejo Direcionado</th></tr></thead>
          <tbody>${TOXIDROMES.map(r => `<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td><td>${esc(r[2])}</td><td class="td-calc">${esc(r[3])}</td></tr>`).join('')}</tbody>
        </table></div>
      </div>
    `}`;
}

// ===== 11. ELETRÓLITOS CRÍTICOS (HIPERK, NaCl 3%) & STATUS EPILEPTICUS =====
function renderEletroCrit(ctx){
  const tab = ctx.subTab.u4_eletro_crit || 'hiperk';
  const A = ctx.getAd();
  const P = ctx.getPed();
  const { F, R, esc } = ctx;

  return `
    <div class="pills">
      <button class="pill ${tab==='hiperk'?'active':''}" data-subtab="u4_eletro_crit:hiperk">⚡ Hipercalemia &amp; Hipocalemia Graves</button>
      <button class="pill ${tab==='nacl3'?'active':''}" data-subtab="u4_eletro_crit:nacl3">🧠 Hiponatremia Crítica (Preparo Exato NaCl 3%)</button>
      <button class="pill ${tab==='status'?'active':''}" data-subtab="u4_eletro_crit:status">🚨 Status Epilepticus (Linha do Tempo 0–60 min)</button>
    </div>

    ${tab === 'hiperk' ? `
      ${ctx.renderPedBar(true)}
      <div class="card">
        <h3>⚡ Manejo Escalonado da Hipercalemia Grave (K⁺ &gt; 6,0–6,5 mEq/L ou Alteração no ECG)</h3>
        <div class="alert amber" style="margin-top:0;"><strong>Progressão no ECG:</strong> Onda T apiculada ("em tenda") → achatamento/perda da onda P e PR longo → <strong>alargamento do QRS</strong> → padrão sinusoidal → FV / Assistolia. Qualquer alteração eletrocardiográfica exige <strong>Gluconato de Cálcio EV imediato!</strong></div>

        <div class="met-step urgent">
          <h4>PASSO 1 — Estabilização da Membrana Miocárdica (Ação em 1–3 min • Dura 30–60 min • NÃO baixa o K⁺!)</h4>
          <ul>
            <li><b>Adulto:</b> <b>Gluconato de Cálcio 10% — 10 a 20 mL (1–2 amp)</b> diluído em 50–100 mL SF 0,9% ou SG 5%, EV lento em 2–5 min com monitor cardíaco (pode repetir após 5 min se ECG mantiver alteração).</li>
            <li><b>Pediatria${P.hasKg?` (${F(P.kg,1)} kg)`:""}:</b> <b>Gluconato de Cálcio 10% — 0,5 a 1 mL/kg${P.hasKg?` = ${F(Math.min(20,P.kg*0.6),1)} a ${F(Math.min(20,P.kg*1),1)} mL`:" (informe peso acima)"}</b> (máx 20 mL) diluído 1:1 em SF 0,9%, EV lento em 5–10 min (parar se bradicardia!).</li>
          </ul>
        </div>

        <div class="met-step shift">
          <h4>PASSO 2 — Shift Intracelular de Potássio (Ação em 15–30 min • Dura 2–4h)</h4>
          <ul>
            <li><b>Solução Polarizante Adulto:</b> <b>Insulina Regular 10 UI</b> (reduzir p/ <b>5 UI se DRC/ClCr &lt;30</b> pelo alto risco de hipoglicemia tardia!) + <b>100 mL de Glicose 50%</b> (= 50 g glicose; ou 500 mL SG 10%) EV em 15–30 min. Checar HGT 1h, 2h e 4h após!</li>
            <li><b>Solução Polarizante Pediátrica${P.hasKg?` (${F(P.kg,1)} kg)`:""}:</b> <b>Insulina Regular 0,1 UI/kg${P.hasKg?` (${F(Math.min(10,P.kg*0.1),1)} UI)`:""}</b> + <b>SG 10% 5 mL/kg${P.hasKg?` (${R(Math.min(250,P.kg*5),0)} mL = 0,5 g/kg glicose)`:" (informe peso acima)"}</b> EV em 30 min.</li>
            <li><b>Beta-2 Agonista Inalatório em Dose Alta (AUDITADO):</b><br>
              • <b>Adulto:</b> Nebulização com <b>SALBUTAMOL solução 5 mg/mL: 10 a 20 mg (2 a 4 mL = 40 a 80 gotas em 4 mL SF)</b> OU <b>Salbutamol Spray 100 mcg: 10 a 20 jatos</b> com espaçador.<br>
              • <b>Pediatria${P.hasKg?` (${F(P.kg,1)} kg)`:""}:</b> Salbutamol Spray 100 mcg <b>${P.hasKg ? Math.max(4,Math.min(12,R(P.kg/2,0)))+" jatos" : "4–12 jatos (informe peso)"}</b> c/ espaçador (ou NBZ Salbutamol 5mg/mL: &lt;25kg 2,5 mg [0,5 mL = 10 gts]; &ge;25kg 5 mg [1 mL = 20 gts]).<br>
              <span style="color:var(--red);font-weight:800;">🚫 ALERTA ANTI-ERRO CRÍTICO: NUNCA usar 40 a 80 gotas de Fenoterol (Berotec®)! Essa dose alta é exclusiva do Salbutamol solução para nebulização!</span></li>
            <li><b>Bicarbonato de Sódio 8,4% (SE acidose metabólica associada pH &lt;7,2):</b> Adulto 50 mEq (50 mL) EV em 15–20 min; Ped 1 mEq/kg (${R(Math.min(50,P.kg),0)} mL; diluir 1:1 em AD no RN) — NUNCA correr na mesma via do Cálcio!</li>
          </ul>
        </div>

        <div class="met-step elim">
          <h4>PASSO 3 — Eliminação Corporal Real do Potássio</h4>
          <ul>
            <li><b>Diurético de Alça (se hipervolêmico/euvolêmico c/ diurese preservada):</b> Furosemida Adulto 40–80 mg EV | Ped 1 mg/kg (${F(Math.min(40,P.kg),1)} mg) EV.</li>
            <li><b>Quelantes Intestinais:</b> Ciclossilicato de Zircônio (Lokelma® $ 10 g VO 8/8h — início mais rápido e seguro) ou Poliestirenossulfonato de Cálcio (Sorcal® SUS 30 g VO; Ped 0,5–1 g/kg — evitar em pós-op abdominal/RN pelo risco de necrose intestinal).</li>
            <li><b>Hemodiálise de Urgência:</b> refratariedade, K⁺ &gt; 6,5 persistente, anúria/oligúria ou rabdomiólise/lise tumoral maciça.</li>
          </ul>
        </div>
      </div>

      <div class="card">
        <h3>📉 Hipocalemia Grave (K⁺ &lt; 2,5–3,0 mEq/L, Onda U / Arritmia ou Fraqueza Muscular)</h3>
        <ul class="tight">
          <li><strong>Regra Obrigatória:</strong> Dosar e <strong>repor Magnésio junto</strong> (MgSO₄ 50% Adulto 2 g = 4 mL em 100 mL SF em 1h; Ped 25–50 mg/kg = ${F(Math.min(4,P.kg*40/500),2)} mL) — sem magnésio a bomba Na/K-ATPase não retém potássio!</li>
          <li><strong>Limites Seguros de KCl 19,1% (1 amp 10 mL ≈ 25,6 mEq = 2,56 mEq/mL • 🚫 PROIBIDO BOLUS!):</strong><br>
            • <b>Veia Periférica Adulto (conc. máx 40 mEq/L • vel. máx 10 mEq/h por acesso):</b> diluir <b>7,8 mL de KCl 19,1% (20 mEq)</b> em <b>500 mL de SF 0,9%</b> (= 40 mEq/L; evitar SG pois insulina endógena baixa ainda mais o K⁺ inicialmente!) e correr em 2 a 4 horas (5–10 mEq/h; se urgência sem CVC, até 20 mEq/h apenas dividindo em 2 veias periféricas calibrosas simultâneas a 10 mEq/h cada c/ monitor).<br>
            • <b>Acesso Venoso Central (CVC + Bomba de Infusão + Monitor ECG Contínuo):</b> até 60–80 mEq/L e velocidade habitual <b>10 a 20 mEq/h</b> (velocidades de 20–40 mEq/h restritas a risco iminente de PCR / CAD com K⁺ &lt;3,3 exclusivamente em CVC + BIC + monitor contínuo).<br>
            • <b>Pediatria${P.hasKg?` (${F(P.kg,1)} kg)`:""}:</b> ${P.hasKg ? `0,5 mEq/kg = <b>${F(Math.min(20,P.kg*0.5),1)} mEq (${F(Math.min(20,P.kg*0.5)/2.56,2)} mL de KCl 19,1%)</b> diluído em pelo menos <b>${R(Math.max(50,(Math.min(20,P.kg*0.5)/40)*1000),0)} mL de SF 0,9%</b> (≤40 mEq/L periférico) para correr em 1 a 2 horas em BI com monitorização cardíaca!` : "0,5 mEq/kg (máx 20 mEq/dose, ≤40 mEq/L periférico) em 1–2h em BI (informe peso acima p/ volume exato)."}</li>
        </ul>
      </div>
    ` : tab === 'nacl3' ? `
      <div class="card">
        <h3>🧠 Hiponatremia Sintomática Grave (Convulsão, Coma, Vômitos/Cefaleia por Edema Cerebral) — NaCl 3%</h3>
        <div class="alert green" style="margin-top:0;">
          <strong>🧪 RECEITAS EXATAS DE PREPARO À BEIRA DO LEITO — SALINA HIPERTÔNICA NaCl 3% (~513 mEq/L):</strong><br>
          • <strong>Frasco de 100 mL (pronto p/ bolus rápido):</strong> <strong>11 mL de NaCl 20% + 89 mL de SF 0,9%</strong> <i>(ou 15 mL de NaCl 20% + 85 mL de Água Destilada)</i>.<br>
          • <strong>Frasco de 500 mL:</strong> <strong>55 mL de NaCl 20% + 445 mL de SF 0,9%</strong> <i>(ou 75 mL de NaCl 20% + 425 mL de Água Destilada)</i>.
        </div>

        <div class="form-grid-3">
          <div class="field"><label>Perfil</label><select id="na3_perf"><option value="ad">Adulto</option><option value="ped">Pediátrico</option></select></div>
          <div class="field"><label>Peso (kg)</label><input type="number" step="0.5" id="na3_kg" value="${A.hasKg ? A.kg : (P.hasKg ? P.kg : '')}" placeholder="Ex: 70"></div>
          <div class="field"><label>Sódio Atual (mEq/L)</label><input type="number" step="1" id="na3_atual" value="" placeholder="Ex: 114"></div>
        </div>
        <button class="btn-primary btn-block" data-action="u4-calc-nacl3">⚡ Calcular Bolus de Resgate de NaCl 3% &amp; Variação Estimada (Adrogué-Madias)</button>
        <div id="na3_out"></div>

        <div class="alert red" style="margin-top:12px;">
          <strong>🛑 TRAVA CONTRA DESMIELINIZAÇÃO OSMÓTICA (MIELINÓLISE PONTINA):</strong><br>
          O objetivo da emergência é elevar o Na⁺ em <strong>4 a 6 mEq/L nas primeiras horas</strong> (suficiente para reduzir o edema cerebral em ~50% e cessar convulsões!). <strong>TETO MÁXIMO EM 24 HORAS: ≤ 6 a 8 mEq/L</strong> (especialmente se hiponatremia crônica &gt;48h, etilista, desnutrido, hepatopata ou hipocalêmico). Dosar Na⁺ sérico a cada 2h inicialmente! Se ocorrer hipercorreção por aquaresis súbita: infundir SG 5% ± Desmopressina (DDAVP).
        </div>
      </div>
    ` : `
      ${ctx.renderPedBar(true)}
      <div class="card">
        <h3>🚨 Estado de Mal Epiléptico (Status Epilepticus ≥ 5 min) — Linha do Tempo 0 a 60 min</h3>
        <div class="tbl-wrap"><table class="med-tbl">
          <thead><tr><th>Janela Temporal</th><th>Conduta Adulto${A.hasKg?` (${F(A.kg,0)} kg)`:""}</th><th>Conduta Pediátrica / Neonatal${P.hasKg?` (${F(P.kg,1)} kg)`:""}</th></tr></thead>
          <tbody>
            <tr>
              <td><b>0 a 5 min<br>(Estabilização)</b></td>
              <td>ABC, decúbito lateral, O₂ MNR 15 L/min, acesso venoso, <b>HGT IMEDIATO</b> (se &lt;70: Tiamina 100 mg + 40 mL Glicose 50% EV!).</td>
              <td>ABC, O₂, <b>HGT IMEDIATO</b> (se hipoglicemia: RN 2 mL/kg SG10%${P.hasKg?` = <b>${F(P.kg*2,1)} mL</b>`:""} | Ped 5 mL/kg SG10%${P.hasKg?` = <b>${R(Math.min(250,P.kg*5),0)} mL</b>`:""}). Checar Ca²⁺/Na⁺.</td>
            </tr>
            <tr>
              <td><b>5 a 10 min<br>(1ª Linha — BZD)</b></td>
              <td class="td-calc">• Com acesso EV: <b>Diazepam 10 mg (2 mL) EV lento puro</b> (repetir +10 mg após 5 min se persistir)<br>• Sem acesso EV: <b>Midazolam 10 mg (2 mL da amp 5mg/mL) IM vasto lateral</b> (dose única).</td>
              <td class="td-calc">${!P.hasKg ? "⚠️ Informe o peso na barra pediátrica acima para calcular volumes de Diazepam/Midazolam/Fenobarbital." : (P.isNeo
                ? `<b>⚠️ NEONATO (&le;28d):</b> Pular BZD como 1ª linha → fazer <b>FENOBARBITAL 20 mg/kg = ${R(P.kg*20,0)} mg (${F(P.kg*20/100,2)} mL da amp 100mg/mL)</b> EV lento em 15–20 min!`
                : `• Com EV: <b>Diazepam 0,2–0,3 mg/kg = ${F(Math.min(10,P.kg*0.25),1)} mg (${F(Math.min(2,P.kg*0.25/5),2)} mL)</b> EV puro<br>• Sem EV: <b>Midazolam 0,2 mg/kg = ${F(Math.min(10,P.kg*0.2),1)} mg (${F(Math.min(2,P.kg*0.2/5),2)} mL) IM ou Intranasal</b>. Pode repetir 1× após 5 min.`)}</td>
            </tr>
            <tr>
              <td><b>10 a 30 min<br>(2ª Linha — Ataque)</b></td>
              <td class="td-calc">• <b>Fenitoína 20 mg/kg${A.hasKg?` = ${Math.min(1500,R(A.kg*20,0))} mg (${F(Math.min(30,A.kg*20/50),1)} mL)`:" (máx 1.500 mg — informe peso Adulto)"}</b> diluída <b>SÓ EM SF 0,9%</b> (250 mL) em 25–30 min (máx 50 mg/min; repetir +10 mg/kg se preciso)<br>• Alternativas (ESETT): Levetiracetam EV 60 mg/kg (máx 4.500 mg) ou Valproato EV 40 mg/kg (máx 3.000 mg) em 15 min.</td>
              <td class="td-calc">${!P.hasKg ? "20 mg/kg de Fenitoína (SÓ em SF 0,9%) ou Fenobarbital 20 mg/kg EV lento (informe peso acima)." : (P.isNeo
                ? `Se persistir no RN: <b>2º bolus de Fenobarbital +10 a 20 mg/kg (${R(P.kg*10,0)}–${R(P.kg*20,0)} mg)</b> até 40 mg/kg total → depois Fenitoína 20 mg/kg (${R(P.kg*20,0)} mg em SF 0,9% lento).`
                : `• <b>Fenitoína 20 mg/kg = ${Math.min(1500,R(P.kg*20,0))} mg (${F(Math.min(30,P.kg*20/50),1)} mL)</b> em SF 0,9% (≤6,7 mg/mL) correr em 20–30 min (máx 1 mg/kg/min)<br>• Se &lt;2 anos ou falha: <b>Fenobarbital 20 mg/kg = ${Math.min(1000,R(P.kg*20,0))} mg (${F(Math.min(10,P.kg*20/100),2)} mL)</b> EV em 15–20 min.`)}</td>
            </tr>
            <tr>
              <td><b>&gt; 30–40 min<br>(Refratário — UTI)</b></td>
              <td><b>SRI + Intubação Orotraqueal</b> (evitar BNM de longa duração sem EEG contínuo p/ não mascarar crise!) + Infusão contínua de <b>Midazolam</b> (0,2 mg/kg bolus + 0,1–2 mg/kg/h), <b>Propofol</b> (1–2 mg/kg + 2–5 mg/kg/h) ou <b>Cetamina</b>.</td>
              <td><b>IOT + Ventilação Mecânica + Midazolam contínuo</b> (ataque 0,2 mg/kg + 0,1 a 0,5 mg/kg/h) ou <b>Cetamina contínua</b> (1–2 mg/kg + 1–3 mg/kg/h) + EEG contínuo na UTIP/UTIN (+ considerar Piridoxina 100 mg EV em lactentes jovens refratários!).</td>
            </tr>
          </tbody>
        </table></div>
      </div>
    `}`;
}

// ===== HOOKS DO MÓDULO =====
function render(modId, ctx){
  if (modId === 'u4_chk_sv') return renderChecklistSalaVermelha(ctx);
  if (modId === 'u4_avc_din') return renderAvcDinamico(ctx);
  if (modId === 'u4_sca_din') return renderScaDinamico(ctx);
  if (modId === 'u4_anafilaxia') return renderAnafilaxia(ctx);
  if (modId === 'u4_intox') return renderIntox(ctx);
  if (modId === 'u4_eletro_crit') return renderEletroCrit(ctx);
  return null;
}

function postRender(modId, ctx){
  if (modId === 'u4_chk_sv') {
    const syncMeta = () => {
      ctx.state.checklists.sv_meta = ctx.state.checklists.sv_meta || {};
      const u = document.getElementById('sv_meta_unit');
      const d = document.getElementById('sv_meta_dt');
      const n = document.getElementById('sv_meta_nurse');
      const o = document.getElementById('sv_meta_notes');
      if (u) ctx.state.checklists.sv_meta.unit = u.value;
      if (d) ctx.state.checklists.sv_meta.dt = d.value;
      if (n) ctx.state.checklists.sv_meta.nurse = n.value;
      if (o) ctx.state.checklists.sv_meta.notes = o.value;
      ctx.saveState();
    };
    ['sv_meta_unit', 'sv_meta_dt', 'sv_meta_nurse', 'sv_meta_notes'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.oninput = syncMeta;
    });
  }
  if (modId === 'u4_avc_din') {
    const bindVal = (id, key, isNum) => {
      const el = document.getElementById(id);
      if (el) el.onchange = () => {
        AVC_STATE[key] = isNum ? (parseFloat(el.value) || 0) : el.value;
        ctx.refreshDynamic();
      };
    };
    bindVal('avc_lkw_t', 'lkwHHMM', false);
    bindVal('avc_arr_t', 'arrHHMM', false);
    bindVal('avc_man_dh', 'manualDeltaH', false);
    bindVal('avc_pas', 'pas', true);
    bindVal('avc_pad', 'pad', true);
    bindVal('avc_hgt', 'hgt', true);

    document.querySelectorAll('[data-avc-ci]').forEach(ch => {
      ch.onchange = () => {
        AVC_STATE.cis[ch.dataset.avcCi] = ch.checked;
        ctx.refreshDynamic();
      };
    });
    document.querySelectorAll('[data-avc-nihss]').forEach(sel => {
      sel.onchange = () => {
        AVC_STATE.nihss[Number(sel.dataset.avcNihss)] = Number(sel.value) || 0;
        ctx.refreshDynamic();
      };
    });
    document.querySelectorAll('[data-avc-abcd2]').forEach(ch => {
      ch.onchange = () => {
        AVC_STATE.abcd2[ch.dataset.avcAbcd2] = ch.checked ? (Number(ch.dataset.pts) || 1) : 0;
        ctx.refreshDynamic();
      };
    });
  }
  if (modId === 'u4_sca_din') {
    const bindSca = (id, key) => {
      const el = document.getElementById(id);
      if (el) el.onchange = () => {
        SCA_STATE[key] = parseFloat(el.value) || 0;
        ctx.refreshDynamic();
      };
    };
    bindSca('sca_dt_dor', 'deltaDorH');
    bindSca('sca_t_cate', 'estCateMin');
    bindSca('sca_gr_fc', 'fc');
    bindSca('sca_gr_pas', 'pas');
    const klEl = document.getElementById('sca_gr_killip');
    if (klEl) klEl.onchange = () => { SCA_STATE.killip = Number(klEl.value) || 1; ctx.refreshDynamic(); };
    const stEl = document.getElementById('sca_gr_st');
    if (stEl) stEl.onchange = () => { SCA_STATE.stDev = stEl.checked; ctx.refreshDynamic(); };
    const trEl = document.getElementById('sca_gr_tr');
    if (trEl) trEl.onchange = () => { SCA_STATE.tropPos = trEl.checked; ctx.refreshDynamic(); };
    const pcEl = document.getElementById('sca_gr_pcr');
    if (pcEl) pcEl.onchange = () => { SCA_STATE.pcrAdm = pcEl.checked; ctx.refreshDynamic(); };
    const fvEl = document.getElementById('sca_pos_feve');
    if (fvEl) fvEl.onchange = () => { SCA_STATE.feveRed = fvEl.checked; ctx.refreshDynamic(); };

    document.querySelectorAll('[data-sca-vhr]').forEach(ch => {
      ch.onchange = () => { SCA_STATE.vhr[ch.dataset.scaVhr] = ch.checked; ctx.refreshDynamic(); };
    });
    document.querySelectorAll('[data-sca-timi]').forEach(ch => {
      ch.onchange = () => { SCA_STATE.timi[ch.dataset.scaTimi] = ch.checked; ctx.refreshDynamic(); };
    });
    document.querySelectorAll('[data-sca-heart]').forEach(sel => {
      sel.onchange = () => { SCA_STATE.heart[Number(sel.dataset.scaHeart)] = Number(sel.value) || 0; ctx.refreshDynamic(); };
    });
  }
  if (modId === 'u4_intox') {
    const q = document.getElementById('u4_ant_q');
    if (q) q.oninput = () => { ctx.STATE.filterText = q.value; ctx.refreshDynamic(); };
  }
}

function handleAction(action, target, ctx){
  const { valN, valS, F, R, esc } = ctx;

  // --- 0. CHECKLIST SALA VERMELHA & CARRINHO DE PARADA ---
  if (action === 'u4-svchk-mark-all') {
    const prof = ctx.subTab.u4_chk_sv_prof || 'all';
    ctx.state.checklists.sv_chk = ctx.state.checklists.sv_chk || {};
    getVisibleSvItems(prof).forEach(it => { ctx.state.checklists.sv_chk[it.k] = true; });
    ctx.saveState();
    ctx.refreshDynamic();
    ctx.toast('Todos os itens do perfil marcados como conferidos!');
    return true;
  }
  if (action === 'u4-svchk-station-ok') {
    const prof = ctx.subTab.u4_chk_sv_prof || 'all';
    const stId = target.dataset.stid;
    const st = SV_CHECKLIST_STATIONS.find(x => x.id === stId);
    if (st) {
      ctx.state.checklists.sv_chk = ctx.state.checklists.sv_chk || {};
      st.items.forEach(it => {
        if (prof === 'ad' && it.scope === 'ped') return;
        if (prof === 'ped' && it.scope === 'ad') return;
        ctx.state.checklists.sv_chk[it.k] = true;
      });
      ctx.saveState();
      ctx.refreshDynamic();
    }
    return true;
  }
  if (action === 'u4-svchk-clear') {
    if (target.dataset.confirmed !== '1') {
      target.dataset.confirmed = '1';
      target.textContent = '⚠️ Confirmar Limpar?';
      return true;
    }
    ctx.state.checklists.sv_chk = {};
    ctx.state.checklists.sv_meta = {
      unit: (ctx.state.checklists.sv_meta && ctx.state.checklists.sv_meta.unit) || '',
      dt: ctx.fmtDateTime(),
      nurse: '',
      notes: ''
    };
    ctx.saveState();
    ctx.refreshDynamic();
    ctx.toast('Checklist zerado para novo plantão!');
    return true;
  }
  if (action === 'u4-svchk-pull-missing') {
    const prof = ctx.subTab.u4_chk_sv_prof || 'all';
    const map = ctx.state.checklists.sv_chk || {};
    const missing = getVisibleSvItems(prof).filter(it => !map[it.k]);
    if (!missing.length) {
      ctx.toast('Todos os itens já estão marcados como OK!');
      return true;
    }
    const txt = missing.map((it, idx) => `• [PENDENTE] ${it.txt}`).join('\n');
    ctx.state.checklists.sv_meta = ctx.state.checklists.sv_meta || {};
    const cur = (ctx.state.checklists.sv_meta.notes || '').trim();
    ctx.state.checklists.sv_meta.notes = cur ? (cur + '\n' + txt) : txt;
    ctx.saveState();
    ctx.refreshDynamic();
    ctx.toast(`${missing.length} pendência(s) listada(s) no campo de observações.`);
    return true;
  }
  if (action === 'u4-svchk-copy' || action === 'u4-svchk-wa' || action === 'u4-svchk-print' || action === 'u4-svchk-save-pt') {
    const rep = buildSvShiftReportText(ctx);
    if (action === 'u4-svchk-copy') ctx.copyText(rep, 'Termo de Conferência da Sala Vermelha copiado!');
    else if (action === 'u4-svchk-wa') window.open('https://wa.me/?text=' + encodeURIComponent(rep), '_blank');
    else if (action === 'u4-svchk-print') ctx.printDocument('CHECKLIST SALA VERMELHA', rep, target.dataset.mode === 'timbrado', { skipAutoLog: true });
    else if (action === 'u4-svchk-save-pt') ctx.addTimeline('Checklist Sala Vermelha (Assunção de Plantão)', rep, 'Checklist');
    return true;
  }

  // --- AÇÕES DO CÓDIGO AVC AGUDO DINÂMICO ---
  if (action === 'u4-avc-timer-start') {
    if (!CODE_TIMERS.avc.running && CODE_TIMERS.avc.accumSec === 0) {
      if (!AVC_STATE.arrHHMM) AVC_STATE.arrHHMM = nowClockHHMM();
      addCodeLog('avc', 'Chegada na Porta (T0) — Código AVC acionado');
    }
    startCodeTimer('avc');
    ctx.refreshDynamic();
    return true;
  }
  if (action === 'u4-avc-timer-pause') { pauseCodeTimer('avc'); ctx.refreshDynamic(); return true; }
  if (action === 'u4-avc-reset') {
    if (target.dataset.confirmed !== '1') { target.dataset.confirmed = '1'; target.textContent = '⚠️ Confirmar?'; return true; }
    resetCodeTimer('avc');
    AVC_STATE.checks = {}; AVC_STATE.cis = {}; AVC_STATE.log = []; AVC_STATE.nihss = [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];
    ctx.refreshDynamic();
    ctx.toast('Código AVC zerado.');
    return true;
  }
  if (action === 'u4-avc-set-now') {
    AVC_STATE.arrHHMM = nowClockHHMM();
    ctx.refreshDynamic();
    return true;
  }
  if (action === 'u4-avc-stamp') {
    if (!CODE_TIMERS.avc.running && CODE_TIMERS.avc.accumSec === 0) startCodeTimer('avc');
    const min = Math.floor(getCodeSec('avc') / 60);
    const mk = target.dataset.mk;
    CODE_TIMERS.avc.marks[mk] = min;
    addCodeLog('avc', `Marco ${target.dataset.lbl}: ${min} min de Porta (meta ≤ ${target.dataset.lim} min)`);
    ctx.refreshDynamic();
    return true;
  }
  if (action === 'u4-avc-toggle') {
    const k = target.dataset.k;
    AVC_STATE[k] = !AVC_STATE[k];
    ctx.refreshDynamic();
    return true;
  }
  if (action === 'u4-avc-chk') {
    const k = target.dataset.k;
    AVC_STATE.checks[k] = !AVC_STATE.checks[k];
    if (AVC_STATE.checks[k]) addCodeLog('avc', `✓ ${target.dataset.lbl}`);
    ctx.refreshDynamic();
    return true;
  }
  if (action === 'u4-avc-branch') {
    AVC_STATE.tcBranch = target.dataset.b || 'avci_tromb';
    addCodeLog('avc', `Ramo pós-TC selecionado: ${AVC_STATE.tcBranch.toUpperCase()}`);
    ctx.refreshDynamic();
    return true;
  }
  if (action === 'u4-avc-lytic') {
    AVC_STATE.lytic = target.dataset.ly || 'alteplase';
    ctx.refreshDynamic();
    return true;
  }
  if (action === 'u4-avc-give-lytic') {
    const kg = ctx.getAd().kg;
    if (!CODE_TIMERS.avc.running && CODE_TIMERS.avc.accumSec === 0) startCodeTimer('avc');
    const min = Math.floor(getCodeSec('avc') / 60);
    CODE_TIMERS.avc.marks['agulha'] = min;
    const msg = AVC_STATE.lytic === 'alteplase'
      ? `💉 ALTEPLASE INICIADA (Porta-Agulha = ${min} min): Total ${F(Math.min(90,R(kg*0.9,1)),1)} mg (Bolus 10% + BIC 60m)`
      : `💉 TENECTEPLASE AVC INICIADA (Porta-Agulha = ${min} min): Bolus ${F(Math.min(25,R(kg*0.25,1)),1)} mg EV`;
    addCodeLog('avc', msg);
    ctx.refreshDynamic();
    ctx.toast(`Porta-Agulha registrado (${min} min)!`);
    return true;
  }
  if (action === 'u4-avc-call-mt') {
    addCodeLog('avc', '🧠 Acionada Hemodinâmica / Transferência para Trombectomia Mecânica (OGV)');
    ctx.refreshDynamic();
    ctx.toast('Trombectomia registrada na folha do AVC!');
    return true;
  }
  if (action === 'u4-avc-apply-nihss') {
    const tot = AVC_STATE.nihss.reduce((a, b) => a + (Number(b) || 0), 0);
    addCodeLog('avc', `NIHSS calculado: ${tot} pontos`);
    ctx.subTab.u4_avc_din = 'fluxo';
    ctx.rerender();
    return true;
  }
  if (action === 'u4-avc-zero-nihss') {
    AVC_STATE.nihss = [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];
    ctx.refreshDynamic();
    return true;
  }
  if (action === 'u4-avc-rxtab') {
    AVC_STATE.rxTab = target.dataset.rt || 'dapt21';
    ctx.refreshDynamic();
    return true;
  }

  // --- AÇÕES DO CÓDIGO DOR TORÁCICA & SCA DINÂMICO ---
  if (action === 'u4-sca-timer-start') {
    if (!CODE_TIMERS.sca.running && CODE_TIMERS.sca.accumSec === 0) {
      addCodeLog('sca', 'Chegada na Porta (T0) — Código Dor Torácica / SCA iniciado');
    }
    startCodeTimer('sca');
    ctx.refreshDynamic();
    return true;
  }
  if (action === 'u4-sca-timer-pause') { pauseCodeTimer('sca'); ctx.refreshDynamic(); return true; }
  if (action === 'u4-sca-reset') {
    if (target.dataset.confirmed !== '1') { target.dataset.confirmed = '1'; target.textContent = '⚠️ Confirmar?'; return true; }
    resetCodeTimer('sca');
    SCA_STATE.checks = {}; SCA_STATE.vhr = {}; SCA_STATE.timi = {}; SCA_STATE.log = []; SCA_STATE.reperf60 = ''; SCA_STATE.vdOrPde5 = false;
    ctx.refreshDynamic();
    ctx.toast('Código Dor Torácica / SCA zerado.');
    return true;
  }
  if (action === 'u4-sca-stamp') {
    if (!CODE_TIMERS.sca.running && CODE_TIMERS.sca.accumSec === 0) startCodeTimer('sca');
    const min = Math.floor(getCodeSec('sca') / 60);
    const mk = target.dataset.mk;
    CODE_TIMERS.sca.marks[mk] = min;
    addCodeLog('sca', `Marco ${target.dataset.lbl}: ${min} min de Porta (meta ≤ ${target.dataset.lim} min)`);
    ctx.refreshDynamic();
    return true;
  }
  if (action === 'u4-sca-chk') {
    const k = target.dataset.k;
    SCA_STATE.checks[k] = !SCA_STATE.checks[k];
    if (SCA_STATE.checks[k]) addCodeLog('sca', `✓ ${target.dataset.lbl}`);
    ctx.refreshDynamic();
    return true;
  }
  if (action === 'u4-sca-toggle-vd') {
    SCA_STATE.vdOrPde5 = !SCA_STATE.vdOrPde5;
    if (SCA_STATE.vdOrPde5) addCodeLog('sca', '🚨 Alerta ativado: IAM de VD / Hipotensão / Uso de inibidor PDE-5 (Nitratos bloqueados!)');
    ctx.refreshDynamic();
    return true;
  }
  if (action === 'u4-sca-branch') {
    SCA_STATE.branch = target.dataset.b || 'iamcsst';
    addCodeLog('sca', `Classificação ECG selecionada: ${SCA_STATE.branch.toUpperCase()}`);
    ctx.refreshDynamic();
    return true;
  }
  if (action === 'u4-sca-lytic') {
    SCA_STATE.lytic = target.dataset.ly || 'tenecteplase';
    ctx.refreshDynamic();
    return true;
  }
  if (action === 'u4-sca-give-lytic') {
    const A = ctx.getAd();
    if (!CODE_TIMERS.sca.running && CODE_TIMERS.sca.accumSec === 0) startCodeTimer('sca');
    const min = Math.floor(getCodeSec('sca') / 60);
    CODE_TIMERS.sca.marks['agulha'] = min;
    const tnkBase = A.kg < 60 ? 30 : (A.kg < 70 ? 35 : (A.kg < 80 ? 40 : (A.kg < 90 ? 45 : 50)));
    const doseStr = SCA_STATE.lytic === 'tenecteplase'
      ? `Tenecteplase ${A.idade >= 75 ? (tnkBase/2)+' mg (50% ≥75a)' : tnkBase+' mg'} EV bolus`
      : (SCA_STATE.lytic === 'alteplase' ? 'Alteplase regime acelerado 90 min' : 'Estreptoquinase 1.500.000 UI EV');
    addCodeLog('sca', `💉 FIBRINÓLISE INICIADA (Porta-Agulha = ${min} min): ${doseStr} — reavaliar ST em 60–90 min!`);
    ctx.refreshDynamic();
    ctx.toast(`Porta-Agulha registrado (${min} min)!`);
    return true;
  }
  if (action === 'u4-sca-reperf') {
    SCA_STATE.reperf60 = target.dataset.st || '';
    addCodeLog('sca', SCA_STATE.reperf60 === 'ok'
      ? '✓ Reperfusão confirmada aos 60–90 min (queda ST ≥50%) → CATE Fármaco-Invasivo 2–24h'
      : '🚨 FALHA DE REPERFUSÃO aos 60–90 min (queda ST <50% / dor) → Acionada ICP de RESGATE IMEDIATA!');
    ctx.refreshDynamic();
    return true;
  }

  // --- SEMÁFORO DO CARVÃO ATIVADO ---
  if (action === 'u4-calc-carvao') {
    if (!valN('ca_kg') || valS('ca_horas')==='') { ctx.toast('Informe o Peso (kg) e o Tempo desde a ingestão (horas).'); return true; }
    const kg = Math.max(2, valN('ca_kg'));
    const horas = valN('ca_horas');
    const va = valS('ca_va');
    const subId = valS('ca_subst');
    const sub = CHARCOAL_SUBSTANCES.find(s => s.id === subId) || CHARCOAL_SUBSTANCES[0];

    const doseG = Math.min(50, R(kg * 1, 0));
    const multiG = Math.min(25, R(kg * 0.5, 1));
    const volAgua = doseG * 8; // diluição 1:8 em água/SF

    let cls = 'green', title = '', body = '';
    if (sub.cat === 'ban') {
      cls = 'red';
      title = '🔴 PROIBIDO / CONTRAINDICADO FAZER CARVÃO ATIVADO!';
      body = `A substância selecionada (${sub.nome}) NÃO é adsorvida pelo carvão ativado e/ou causa grave risco de aspiração, perfuração ou impede endoscopia digestiva de urgência. Seguir suporte ABCDE + antídoto específico / contato imediato CIATox (0800-722-6001).`;
    } else if (va === 'rebaix') {
      cls = 'red';
      title = '🔴 CONTRAINDICADO SEM PROTEÇÃO PRÉVIA DA VIA AÉREA!';
      body = 'Paciente rebaixado/convulsionando sem intubação tem altíssimo risco de broncoaspiração grave de carvão ativado (pneumonite química grave/fatal). Se a intoxicação for potencialmente letal e houver indicação real de descontaminação, proteger a via aérea (IOT com cuff insuflado) ANTES de administrar por SNG.';
    } else if (horas <= 1.5 || (horas <= 2 && sub.cat !== 'ok')) {
      cls = 'green';
      title = '🟢 CARVÃO ATIVADO INDICADO (Dentro da Janela Ótima e Via Aérea Segura)';
      body = `Dose Única Calculada (1 g/kg, máx 50 g): <strong>${doseG} g</strong> diluídos em ~<strong>${volAgua} mL</strong> de água potável ou SF 0,9% (proporção 1:8 a 1:10), por via oral (se alerta/cooperativo) ou SNG.` +
        (sub.cat === 'multi' ? `<br><strong>♻️ Elegível a Múltiplas Doses ("Diálise Gastrointestinal"):</strong> para Carbamazepina, Fenobarbital, Dapsona, Teofilina ou Quinina, considerar manter <strong>${multiG} g (0,5 g/kg) de 4/4h a 6/6h</strong> (confirmando sempre presença de RHA+ / ausência de íleo!).` : '');
    } else if (sub.cat === 'ext' || sub.cat === 'multi') {
      cls = 'amber';
      title = `🟡 JANELA ESTENDIDA (${horas}h) — CONSIDERAR CARVÃO ATIVADO`;
      body = `Embora > 1–2 horas, substâncias de liberação prolongada (XR/SR), anticolinérgicos, opioides ou doses maciças de salicilatos retardam o esvaziamento gástrico / têm recirculação entero-hepática. Dose se indicado (discutir CIATox 0800-722-6001): <strong>${doseG} g</strong> diluídos em <strong>${volAgua} mL</strong> VO/SNG.`;
    } else {
      cls = 'amber';
      title = `🟡 BENEFÍCIO REDUZIDO APÓS ${horas} HORAS`;
      body = `Para comprimidos de liberação imediata, a eficácia do carvão ativado cai acentuadamente após 1 a 2 horas da ingestão. Não administrar de rotina; considerar apenas em ingestão maciça potencialmente letal em conjunto com o CIATox (dose caso indicado: ${doseG} g).`;
    }

    document.getElementById('ca_out').innerHTML = `
      <div class="alert ${cls}" style="margin-top:12px;">
        <div style="font-size:16px;font-weight:800;margin-bottom:4px;">${title}</div>
        <div>${body}</div>
      </div>`;
    return true;
  }

  // --- CÁLCULO NaCl 3% NA HIPONATREMIA GRAVE ---
  if (action === 'u4-calc-nacl3') {
    if (!valN('na3_kg') || !valN('na3_atual')) { ctx.toast('Informe o Peso (kg) e o Sódio Atual (mEq/L).'); return true; }
    const isPed = valS('na3_perf') === 'ped';
    const kg = Math.max(2, valN('na3_kg'));
    const na = valN('na3_atual') || 114;
    const act = kg * (isPed ? 0.6 : 0.55);
    // Adrogué-Madias: variação por 1.000 mL de NaCl 3% (513 mEq/L) = (513 - Na) / (ACT + 1)
    const deltaPerLiter = (513 - na) / (act + 1);
    const bolusMl = isPed ? Math.min(150, R(kg * 3, 0)) : 150;
    const deltaBolus = deltaPerLiter * (bolusMl / 1000);

    document.getElementById('na3_out').innerHTML = `
      <div class="res-box" style="margin-top:12px;">
        <div class="res-big">Bolus de Resgate de NaCl 3%: ${bolusMl} mL EV em 15 a 20 minutos</div>
        <div><strong>Elevação estimada por este bolus (${bolusMl} mL):</strong> +<strong>${F(deltaBolus, 1)} mEq/L</strong> (1 litro de NaCl 3% elevaria ~${F(deltaPerLiter, 1)} mEq/L para ACT estimada de ${F(act, 1)} L).</div>
        <div style="margin-top:4px;">• Se persistirem convulsões ou coma grave, pode repetir bolus de ${bolusMl} mL até 1–2× visando ganho agudo de <strong>4 a 6 mEq/L</strong>, interrompendo a salina hipertônica assim que cessar o sintoma grave e respeitando o <strong>teto total ≤ 6–8 mEq/L em 24 horas</strong>!</div>
      </div>`;
    return true;
  }

  return false;
}

function searchItems(){
  return [
    { kind:'mod', modId:'u4_avc_din', title:'Protocolo Dinâmico de AVC Agudo (Código AVC — Porta-Agulha, NIHSS & Trombectomia)', snip:'ΔT de trombólise/trombectomia, escolha Alteplase vs Tenecteplase 0,25mg/kg, PA, NIHSS, vigilância 24h e alta', kw:'codigo avc protocolo dinamico avci avch hsa trombolise alteplase tenecteplase trombectomia porta agulha nihss abcd2 dapt', onSelect(c){ c.openModule('u4','u4_avc_din'); } },
    { kind:'mod', modId:'u4_sca_din', title:'Protocolo Dinâmico de Dor Torácica & SCA (Código IAM — Porta-Balão, GRACE, TIMI & HEART)', snip:'IAMCSST (Tenecteplase/Alteplase/SK vs ICP), IAMSSST (GRACE/TIMI → tempo p/ CATE <2h/<24h/<72h), HEART e receita de alta', kw:'codigo iam dor toracica sca iamcsst iamssst grace timi heart cate porta agulha porta balao tenecteplase alteplase estreptoquinase', onSelect(c){ c.openModule('u4','u4_sca_din'); } },
    { kind:'mod', modId:'u4_chk_sv', title:'Checklist da Sala Vermelha & Carrinho de Parada (Início de Plantão)', snip:'Conferência de O₂/vácuo, laringoscópio, TOT, desfibrilador/MPTC, VM, IO, drogas de SRI e Termo CFM', kw:'checklist sala vermelha carrinho de parada inicio assuncao plantao materiais equipamentos laringoscopio desfibrilador cfm', onSelect(c){ c.openModule('u4','u4_chk_sv'); } },
    { kind:'mod', modId:'u4_anafilaxia', title:'Anafilaxia & Choque Anafilático (Adulto & Pediátrico)', snip:'Adrenalina IM 1:1.000 pura no vasto lateral, BIC refratária, Glucagon e alta', kw:'anafilaxia choque anafilatico adrenalina im glucagon epipen alergia grave', onSelect(c){ c.openModule('u4','u4_anafilaxia'); } },
    { kind:'mod', modId:'u4_intox', title:'Semáforo do Carvão Ativado & Intoxicações Agudas', snip:'Dose 1 g/kg, múltiplas doses e contraindicações (cáusticos, hidrocarbonetos, ferro, lítio)', kw:'carvao ativado intoxicacao exogena ciatox caustico chumbinho', onSelect(c){ c.subTab.u4_intox='carvao'; c.openModule('u4','u4_intox'); } },
    { kind:'mod', modId:'u4_intox', title:'Tabela Calculada de Antídotos (Adulto & Pediátrico)', snip:'NAC (Paracetamol), Naloxona, Atropina, Flumazenil, NaHCO₃, Glucagon/HIET, Azul de Metileno, Intralipid, Biperideno', kw:'antidotos paracetamol acetilcisteina nac naloxona flumazenil atropina organofosforado triciclico metemoglobina intralipid biperideno', onSelect(c){ c.subTab.u4_intox='antid'; c.openModule('u4','u4_intox'); } },
    { kind:'mod', modId:'u4_eletro_crit', title:'Hipercalemia Grave — Protocolo Escalonado Auditado', snip:'Gluconato de Cálcio + Solução Polarizante + Salbutamol 5 mg/mL (sem erro c/ Fenoterol!)', kw:'hipercalemia potassio alto polarizante gluconato calcio salbutamol', onSelect(c){ c.subTab.u4_eletro_crit='hiperk'; c.openModule('u4','u4_eletro_crit'); } },
    { kind:'mod', modId:'u4_eletro_crit', title:'Salina Hipertônica NaCl 3% — Hiponatremia Sintomática Grave', snip:'Preparo exato (11 mL NaCl 20% + 89 mL SF 0,9%) + bolus Adulto/Ped', kw:'hiponatremia grave salina hipertonica nacl 3 mielinolise convulsao', onSelect(c){ c.subTab.u4_eletro_crit='nacl3'; c.openModule('u4','u4_eletro_crit'); } },
    { kind:'mod', modId:'u4_eletro_crit', title:'Status Epilepticus (0–60 min — Adulto, Pediátrico & Neonatal)', snip:'Diazepam/Midazolam IM/IN, Fenitoína em SF 0,9%, Fenobarbital 1ª linha no RN e IOT', kw:'status epilepticus mal epiletico crise convulsiva fenitoina fenobarbital midazolam', onSelect(c){ c.subTab.u4_eletro_crit='status'; c.openModule('u4','u4_eletro_crit'); } }
  ];
}

const TOP_CHECKLIST_BLOCK = {
  title: 'CONFERÊNCIA DE PLANTÃO & PROTOCOLOS DINÂMICOS GUIADOS POR TEMPO (AVC & DOR TORÁCICA)',
  mods: [
    { id:'u4_chk_sv', t:'Checklist de Sala Vermelha & Carrinho de Parada (Assunção de Plantão)', s:'Conferência rápida de O₂/aspirador, via aérea/laringo, desfibrilador/MPTC, VM, IO, drogas críticas e Termo CFM', c:'red', kw:'checklist sala vermelha carrinho parada materiais equipamentos plantao laringoscopio desfibrilador ventilador drogas' },
    { id:'u4_avc_din', t:'Protocolo Dinâmico de AVC Agudo (Código AVC — Porta-Agulha & Trombectomia)', s:'Cronômetro Porta-TC/Agulha, ΔT, NIHSS, escolha Alteplase vs Tenecteplase, vigilância 24h e receitas de alta', c:'red', kw:'codigo avc avci avch hsa trombolise alteplase tenecteplase trombectomia nihss abcd2 porta agulha' },
    { id:'u4_sca_din', t:'Protocolo Dinâmico de Dor Torácica & SCA (Código IAM — GRACE, TIMI & HEART)', s:'Cronômetro Porta-ECG/Agulha/Balão, fibrinolítico do serviço, janela p/ CATE (<2h/<24h/<72h), UCO e receita p/ casa', c:'red', kw:'codigo iam dor toracica sca iamcsst iamssst grace timi heart cate porta balao porta agulha tenecteplase' }
  ]
};

if (window.MB_REGISTER) {
  window.MB_REGISTER('u4', { blocks: BLOCKS, render, postRender, handleAction, searchItems });
  if (window.MB_UNITS && window.MB_UNITS.u4 && Array.isArray(window.MB_UNITS.u4.blocks)) {
    window.MB_UNITS.u4.blocks.unshift(TOP_CHECKLIST_BLOCK);
  }
}
})();
