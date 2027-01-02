/* =========================================================================
   MALUBOOK UNIFICADO — ETAPA 4B (UNIDADE 3 PARTE 2: SUBMÓDULO GO & OBSTETRÍCIA)
   - 8. Calculadoras Pré-Natal & Biometria USG (IG/DPP por DUM vs USG/CCN com
        regra oficial de redatação FEBRASGO/ACOG, Curva de Ganho de Peso por
        IMC pré-gestacional IOM/MS, Altura Uterina CLAP/MS e Biometria Fetal
        CCN + Percentil de Circunferência Abdominal Hadlock)
   - 9. Cartão da Gestante (Checklist MS Ticável: Vacinas dTpa/VSR/Influenza,
        Suplementações Ác. Fólico/Ferro/Cálcio/AAS) & Exames por Trimestre
        (1º, 2º/TOTG 75g e 3º/GBS 35–37s com Gerador de Pedido A4 1-clique)
   - 10. Sangramentos da 1ª Metade: Formas Clínicas de Abortamento, Gestação
         Ectópica (Elegibilidade MTX 50 mg/m² + Calculadora de Curva β-hCG
         D1/D4/D7) & Gestação Molar / DTG (Seguimento Pós-Molar & FIGO NTG)
   - 11. Sangramentos da 2ª Metade (DPP, Placenta Prévia, Rotura Uterina, Vasa
         Prévia) & Emergências Obstétricas (Pré-Eclâmpsia/Zuspan/Pritchard,
         HELLP, Hiperêmese, ITU Gestante e Fármacos na Gestação/Lactação)
   ========================================================================= */
(function(){
'use strict';

const BLOCKS = [
  {
    title: '🤰 SUBMÓDULO GINECOLOGIA, PRÉ-NATAL & EMERGÊNCIAS OBSTÉTRICAS (FEBRASGO / MS)',
    mods: [
      { id:'u3_go_calc', ico:'🤰', t:'8. GO: IG/DPP (DUM vs USG), Peso, AU & Biometria (CCN/CA)', s:'Regra FEBRASGO DUM vs USG, ganho ponderal IOM/MS, altura uterina e percentil CA/CCN', c:'purple', kw:'go obstetricia idade gestacional ig dpp dum usg ccn regra febrasgo ganho de peso gestante imc altura uterina circunferencia abdominal hadlock rcf ciur macrossomia' },
      { id:'u3_go_cartao', ico:'📒', t:'9. GO: Cartão da Gestante MS & Exames por Consulta', s:'Checklist pré-natal (dTpa, VSR, Cálcio, AAS) + Pedidos A4 prontos 1º, 2º (TOTG) e 3º trim (GBS)', c:'green', kw:'cartao da gestante pre natal exames primeiro segundo terceiro trimestre totg 75g dmg diabetes gestacional gbs estreptococo vacina vsr dtpa calcio aas pre eclampsia' },
      { id:'u3_go_1metade', ico:'🩸', t:'10. GO: 1ª Metade — Aborto, Ectópica (MTX) & Mola (DTG)', s:'Formas de abortamento, Ectópica (MTX 50 mg/m² + queda β-hCG D4/D7) e seguimento pós-molar FIGO', c:'red', kw:'sangramento primeira metade abortamento ameaca retido infectado amiu misoprostol gestacao ectopica metotrexato mtx beta hcg d4 d7 mola hidatiforme doença trofoblastica ntg figo' },
      { id:'u3_go_2metade', ico:'🚨', t:'11. GO: 2ª Metade (DPP/PP) & Emergências (PE/HELLP)', s:'DPP vs Placenta Prévia vs Rotura, Zuspan/Pritchard (MgSO₄), Hiperêmese, ITU e Fármacos seguros', c:'red', kw:'sangramento segunda metade descolamento prematuro placenta dpp placenta previa rotura uterina vasa previa pre eclampsia eclampsia hellp sulfato magnesio zuspan pritchard hidralazina nifedipino hiperemese farmacos gestacao lactacao' }
    ]
  }
];

// Referência de Circunferência Abdominal Fetal (CA em mm) — Hadlock (Mediana P50 e DP aproximado de 16 a 40 semanas)
// [IG_sem, Mediana_mm, DP_mm]
const HADLOCK_AC = [
  [16,102,8.5],[18,125,9.5],[20,148,10.5],[22,171,11.5],[24,194,12.5],
  [26,217,13.5],[28,240,14.8],[30,262,16.0],[32,284,17.2],[34,305,18.5],
  [36,325,19.8],[38,344,21.0],[40,362,22.0]
];

function interpAC(igW){
  if (igW <= HADLOCK_AC[0][0]) return HADLOCK_AC[0].slice(1);
  if (igW >= HADLOCK_AC[HADLOCK_AC.length - 1][0]) return HADLOCK_AC[HADLOCK_AC.length - 1].slice(1);
  for (let i = 0; i < HADLOCK_AC.length - 1; i++) {
    const a = HADLOCK_AC[i], b = HADLOCK_AC[i + 1];
    if (igW >= a[0] && igW <= b[0]) {
      const t = (igW - a[0]) / (b[0] - a[0]);
      return [a[1] + t * (b[1] - a[1]), a[2] + t * (b[2] - a[2])];
    }
  }
  return [262, 16];
}

// Estima IG em dias pelo CCN (mm) — Robinson & Fleming / Hadlock (5 a 84 mm)
function igDaysFromCCN(ccnMm){
  if (!(ccnMm > 0)) return 0;
  // Fórmula validada Robinson-Fleming: IG (dias) = 8.052 * sqrt(CCN * 1.037) + 23.73
  return Math.round(8.052 * Math.sqrt(ccnMm * 1.037) + 23.73);
}

function fmtIG(totalDays){
  const d = Math.max(0, Math.round(totalDays));
  return `${Math.floor(d / 7)}s ${d % 7}d`;
}

function parseDateMidday(str){
  if (!str) return null;
  const d = new Date(str + 'T12:00:00');
  return isNaN(d.getTime()) ? null : d;
}

const PRENATAL_EXAMS = {
  t1: {
    title: 'SOLICITAÇÃO DE EXAMES — PRÉ-NATAL (1ª CONSULTA / 1º TRIMESTRE)',
    items: [
      'Tipagem sanguínea ABO e Fator Rh (se Rh negativo: solicitar Coombs Indireto)',
      'Hemograma completo com contagem de plaquetas',
      'Glicemia de jejum (Atenção: ≥ 92 a 125 mg/dL na gestante já fecha Diabetes Gestacional!)',
      'Sorologia / Teste Rápido para HIV 1 e 2',
      'Teste Rápido Treponêmico para Sífilis e VDRL quantitativo',
      'HBsAg (Hepatite B) e Anti-HCV (Hepatite C)',
      'Toxoplasmose IgG e IgM (se IgG e IgM reagentes com IG < 16 semanas: solicitar Teste de Avidez de IgG na mesma amostra)',
      'Urina Tipo I (EAS) e Urocultura com Antibiograma (tratar mesmo bacteriúria assintomática!)',
      'Eletroforese de Hemoglobina (rastreio de hemoglobinopatias — rotina MS)',
      'TSH e T4 Livre (se fatores de risco tireoidiano / história pessoal ou familiar / DM1)',
      'Citologia Oncótica Cervicovaginal (se dentro da faixa de rastreio 25–64a e em atraso — sem escova endocervical profunda)',
      'Ultrassonografia Obstétrica de 1º Trimestre / Morfológica de 11s a 13s6d (CCN 45–84 mm) com Translucência Nucal e Doppler de Artérias Uterinas'
    ]
  },
  t2: {
    title: 'SOLICITAÇÃO DE EXAMES — PRÉ-NATAL (2º TRIMESTRE • 24 A 28 SEMANAS)',
    items: [
      'Teste Oral de Tolerância à Glicose com 75 g de dextrosol (TOTG 75g — Basal, 1 hora e 2 horas; realizar entre 24 e 28 semanas se glicemia do 1º trim < 92 mg/dL) [Cortes DMG: Jejum ≥ 92 | 1h ≥ 180 | 2h ≥ 153 mg/dL]',
      'Hemograma completo',
      'VDRL / Teste Rápido para Sífilis e HIV (conforme protocolo municipal/estadual)',
      'Toxoplasmose IgG e IgM (repetir a cada 1–3 meses em TODAS as gestantes suscetíveis — IgG e IgM negativos!)',
      'Coombs Indireto mensal (se gestante Rh negativo com parceiro Rh positivo/desconhecido → programar Imunoglobulina Anti-D 300 mcg IM na 28ª semana se Coombs negativo!)',
      'Urina Tipo I (EAS) e Urocultura com Antibiograma',
      'Ultrassonografia Morfológica de 2º Trimestre (ideal entre 20 e 24 semanas) + Medida do Comprimento do Colo Uterino por via transvaginal (se colo ≤ 25 mm: iniciar Progesterona micronizada vaginal 200 mg/noite!)'
    ]
  },
  t3: {
    title: 'SOLICITAÇÃO DE EXAMES — PRÉ-NATAL (3º TRIMESTRE & RASTREIO GBS 35–37 SEM)',
    items: [
      'Hemograma completo (28–32 semanas)',
      'Sorologia / Teste Rápido para HIV 1 e 2 (3º trimestre)',
      'VDRL quantitativo / Teste Rápido para Sífilis (3º trimestre)',
      'HBsAg (Hepatite B — 3º trimestre)',
      'Toxoplasmose IgG e IgM (se gestante suscetível)',
      'Urina Tipo I (EAS) e Urocultura com Antibiograma',
      'Cultura específica (Swab vaginal inferior e anorretal) para Streptococcus agalactiae (Estreptococo do Grupo B — GBS) — coletar entre 35s0d e 37s0d!'
    ]
  }
};

// ===== 8. CALCULADORAS PRÉ-NATAL & BIOMETRIA USG (IG/DPP, PESO, AU, CCN/CA) =====
function renderGoCalc(ctx){
  const tab = ctx.subTab.u3_go_calc || 'datacao';
  const G = ctx.getGest();
  const todayIso = new Date().toISOString().slice(0, 10);

  return `
    <div class="pills">
      <button class="pill ${tab==='datacao'?'active':''}" data-subtab="u3_go_calc:datacao">📅 1. IG &amp; DPP (DUM vs USG / Regra FEBRASGO)</button>
      <button class="pill ${tab==='peso_au'?'active':''}" data-subtab="u3_go_calc:peso_au">⚖️ 2. Ganho de Peso (IMC) &amp; Altura Uterina</button>
      <button class="pill ${tab==='biom'?'active':''}" data-subtab="u3_go_calc:biom">🖥️ 3. Biometria Fetal USG (CCN &amp; Percentil CA)</button>
    </div>

    ${tab === 'datacao' ? `
      <div class="card">
        <h3>📅 Datação Gestacional Oficial (DUM vs. USG / CCN — Regra de Redatação FEBRASGO / ACOG)</h3>
        <p class="muted" style="margin-bottom:10px;">Preencha a DUM e/ou o 1º Ultrassom (por semanas/dias do laudo ou diretamente pelo CCN em mm). O sistema compara a discrepância e define automaticamente qual datação e DPP prevalecem.</p>
        <div class="form-grid-3">
          <div class="field"><label>Data de Referência ("Hoje")</label><input type="date" id="go_dt_ref" value="${todayIso}"></div>
          <div class="field"><label>DUM (Data da Última Menstruação)</label><input type="date" id="go_dum" value="${ctx.esc(G.dum || '')}"></div>
          <div class="field"><label>Ciclo Menstrual Regular?</label><select id="go_ciclo"><option value="sim">Sim (regular ~28d, sem ACO recente)</option><option value="nao">Incerto / Irregular (prevalece USG!)</option></select></div>
          <div class="field"><label>Data do 1º Ultrassom (USG)</label><input type="date" id="go_usg_dt" value="${ctx.esc(G.usgData || '')}"></div>
          <div class="field"><label>IG no USG — Semanas + Dias</label>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
              <input type="number" min="4" max="41" id="go_usg_s" placeholder="Sem (ex: 8)" value="${ctx.esc(G.usgSem)}">
              <input type="number" min="0" max="6" id="go_usg_d" placeholder="Dias (0-6)" value="${ctx.esc(G.usgDias)}">
            </div>
          </div>
          <div class="field"><label>OU CCN no 1º USG (mm — 5 a 84 mm)</label><input type="number" step="0.5" id="go_usg_ccn" placeholder="Opcional (calcula IG do USG)" value="${ctx.esc(G.ccnMm || '')}"></div>
        </div>
        <button class="btn-primary btn-block" data-action="u3-calc-datacao">📅 Calcular IG Hoje, DPP &amp; Aplicar Regra FEBRASGO (DUM vs USG)</button>
        <div id="go_dat_out"></div>
      </div>
    ` : tab === 'peso_au' ? `
      <div class="card">
        <h3>⚖️ Curva de Ganho de Peso Materno (IOM / MS) &amp; Altura Uterina Esperada (CLAP)</h3>
        <div class="form-grid-3">
          <div class="field"><label>IG Atual (Semanas)</label><input type="number" min="4" max="42" id="go_p_sem" value="" placeholder="Ex: 28"></div>
          <div class="field"><label>Peso Pré-Gestacional (kg)</label><input type="number" step="0.1" id="go_p_pre" value="${G.pesoPre || ''}" placeholder="Ex: 62"></div>
          <div class="field"><label>Estatura Materna (cm)</label><input type="number" step="0.5" id="go_p_alt" value="${G.altCm || ''}" placeholder="Ex: 163"></div>
          <div class="field"><label>Peso Atual na Consulta (kg)</label><input type="number" step="0.1" id="go_p_atu" value="${G.pesoAtual || ''}" placeholder="Ex: 70"></div>
          <div class="field"><label>Altura Uterina Medida — AU (cm — opc.)</label><input type="number" step="0.5" id="go_p_au" placeholder="Ex: 27" value="${ctx.esc(G.auCm || '')}"></div>
        </div>
        <button class="btn-primary btn-block" data-action="u3-calc-peso-au">⚖️ Avaliar IMC Pré-Gestacional, Meta de Ganho Ponderal &amp; Altura Uterina</button>
        <div id="go_peso_out"></div>
      </div>
    ` : `
      <div class="card">
        <h3>🖥️ Interpretação de Biometria Fetal USG — CCN (1º Trim) &amp; Circunferência Abdominal / CA (Hadlock)</h3>
        <div class="form-grid">
          <div style="border:1px solid var(--border);border-radius:9px;padding:12px;">
            <h4>1. CCN (Comprimento Cabeça-Nádega) &amp; Viabilidade Inicial</h4>
            <div class="field"><label>CCN Medido (mm — 3 a 85 mm)</label><input type="number" step="0.5" id="go_b_ccn" value="" placeholder="Ex: 48"></div>
            <div class="field"><label>Diâmetro Médio do Saco Gestacional — DMSG (mm — opc.)</label><input type="number" step="0.5" id="go_b_sg" placeholder="Ex: 26 (alerta se ≥25mm s/ embrião)"></div>
            <div class="field"><label>BCF ao USG</label><select id="go_b_bcf"><option value="pres">Presente (normal 110–170 bpm)</option><option value="aus">Ausente (checar corte diagnóstico de óbito!)</option></select></div>
            <button class="btn-primary btn-block" data-action="u3-calc-ccn">🔍 Interpretar CCN &amp; Janela Morfológica</button>
            <div id="go_ccn_out"></div>
          </div>

          <div style="border:1px solid var(--border);border-radius:9px;padding:12px;">
            <h4>2. Circunferência Abdominal Fetal — CA (16 a 40 sem • RCF &amp; DMG)</h4>
            <div class="field"><label>IG no Exame USG (Semanas)</label><input type="number" step="0.5" min="16" max="41" id="go_b_igca" value="" placeholder="Ex: 32"></div>
            <div class="field"><label>Circunferência Abdominal Medida</label><input type="number" step="0.5" id="go_b_ca" value="" placeholder="Ex: 282 (mm) ou 28.2 (cm)"></div>
            <div class="field"><label>Unidade da CA</label><select id="go_b_ca_u"><option value="mm" selected>Milímetros (mm)</option><option value="cm">Centímetros (cm)</option></select></div>
            <button class="btn-primary btn-block" data-action="u3-calc-ca">📏 Calcular Percentil da CA (Hadlock)</button>
            <div id="go_ca_out"></div>
          </div>
        </div>
      </div>
    `}`;
}

// ===== 9. CARTÃO DA GESTANTE (CHECKLIST MS) & EXAMES POR TRIMESTRE =====
function renderGoCartao(ctx){
  const tab = ctx.subTab.u3_go_cartao || 'chk';
  const trim = ctx.subTab.u3_go_trim || 't1';
  const curEx = PRENATAL_EXAMS[trim] || PRENATAL_EXAMS.t1;
  const exText = `${curEx.title}\n\nSolicito:\n` + curEx.items.map(x => `• ${x}`).join('\n') + `\n\nIndicação clínica: Rotina de acompanhamento pré-natal.`;

  return `
    <div class="pills">
      <button class="pill ${tab==='chk'?'active':''}" data-subtab="u3_go_cartao:chk">📒 1. Checklist do Cartão da Gestante (MS)</button>
      <button class="pill ${tab==='ex'?'active':''}" data-subtab="u3_go_cartao:ex">🧾 2. Exames a Solicitar por Trimestre / Consulta + GBS</button>
    </div>

    ${tab === 'chk' ? `
      ${ctx.renderChecklist('go_cartao', [
        'Datação confirmada e registrada no Cartão (DUM confiável vs 1º USG precoce pela regra FEBRASGO) + Estratificação de risco obstétrico em toda consulta',
        'Suplementação 1º Trimestre: Ácido Fólico 0,4 mg/dia VO (4 a 5 mg/dia se epilepsia/uso anticonvulsivante, DM prévio ou DTN anterior) iniciado idealmente 30d antes até ≥ 12 semanas',
        'Prevenção Universal/Direcionada de Pré-Eclâmpsia (iniciar entre 12 e 16 semanas!): Carbonato de Cálcio 1.000 a 1.500 mg de cálcio elementar/dia (longe do ferro!) + AAS 100 a 150 mg VO à noite até 36 semanas se ≥ 1 fator de alto risco ou ≥ 2 de moderado risco!',
        'Suplementação de Ferro: Sulfato Ferroso 40 mg de Ferro elementar/dia (1 cp de 200 mg SUS) longe de leite/cálcio até 3 meses pós-parto',
        'Tipagem ABO/Rh e Coombs Indireto conferidos: se gestante Rh NEGATIVO e Coombs negativo → agendar Imunoglobulina Anti-D 300 mcg IM na 28ª semana (e em até 72h após qualquer sangramento ou parto de RN Rh+)',
        'Vacina dTpa acelular aplicada a partir da 20ª semana EM TODA GESTAÇÃO (protege o RN contra Coqueluche maligna!) + esquema antitetânico completo',
        'Vacina Influenza (qualquer IG na campanha anual), Hepatite B (3 doses se não imune) e Covid-19 conferidas',
        'Vacina Materna contra VSR (Abrysvo® — PNI/SBIm): orientar/aplicar dose única entre 28 e 36 semanas para prevenção de bronquiolite grave no lactente',
        'Rastreio de Diabetes Gestacional concluído: Glicemia de jejum na 1ª consulta (<92) + TOTG 75g entre 24 e 28 semanas (cortes: 92 / 180 / 153 mg/dL)',
        'Sorologias de 1º e 3º trimestres registradas no Cartão (HIV, Sífilis/VDRL — tratar parceiro e documentar datas das doses de Penicilina Benzatina até 30 dias antes do parto! —, HBsAg, HCV e Toxoplasmose seriada se suscetível)',
        'Swab vaginal e retal para Estreptococo do Grupo B (GBS) coletado entre 35 e 37 semanas e resultado anotado em destaque no Cartão da Gestante',
        'Avaliação odontológica realizada, vinculação à maternidade de referência explicada, sinais de trabalho de parto/alarme orientados e frequência de consultas cumprida (mensal até 28s, quinzenal 28–36s, semanal ≥36s — NÃO existe "alta do pré-natal"!)'
      ], 'Checklist Completo do Cartão da Gestante (Ministério da Saúde / FEBRASGO)')}
    ` : `
      <div class="card">
        <h3>🧾 Exames de Rotina Pré-Natal por Trimestre + Pedido Pronto para Impressão A4</h3>
        <div class="pills">
          <button class="pill ${trim==='t1'?'active':''}" data-subtab="u3_go_trim:t1">1º Trimestre / 1ª Consulta</button>
          <button class="pill ${trim==='t2'?'active':''}" data-subtab="u3_go_trim:t2">2º Trimestre (24–28s • TOTG 75g)</button>
          <button class="pill ${trim==='t3'?'active':''}" data-subtab="u3_go_trim:t3">3º Trimestre &amp; Swab GBS (35–37s)</button>
        </div>
        <div class="field"><label>Pedido Editável</label>
          <textarea id="go_ex_txt" style="min-height:220px;line-height:1.5;">${ctx.esc(exText)}</textarea>
        </div>
        <div class="btn-row">
          <button class="btn-primary btn-sm" data-action="u3-go-print-ex" data-mode="timbrado" data-title="${ctx.esc(curEx.title)}">🖨️ Imprimir no Timbrado A4</button>
          <button class="btn-outline btn-sm" data-action="u3-go-print-ex" data-mode="limpo" data-title="${ctx.esc(curEx.title)}">📄 Imprimir Limpo (SUS)</button>
          <button class="btn-outline btn-sm" data-action="u3-go-copy-ex">📋 Copiar Pedido</button>
          <button class="btn-outline btn-sm" data-action="u3-go-save-ex" data-title="${ctx.esc(curEx.title)}">💾 Salvar na Ficha</button>
        </div>
      </div>

      <div class="card">
        <h3>🦠 Quem Recebe Profilaxia Intraparto para Estreptococo B (GBS)?</h3>
        <ul class="tight">
          <li><strong>Indicações de Penicilina G Cristalina EV intraparto</strong> (Ataque 5 milhões UI EV + 2,5 milhões UI 4/4h até o clampeamento; alternativa SUS: Ampicilina 2 g EV ataque + 1 g 4/4h): <strong>1)</strong> Swab vaginal/retal positivo colhido entre 35–37s; <strong>2)</strong> Bacteriúria/ITU por GBS em qualquer momento da gestação atual (dispensa swab — já tem indicação!); <strong>3)</strong> Filho anterior com sepse neonatal invasiva por GBS; <strong>4)</strong> Status de GBS desconhecido no trabalho de parto COM qualquer fator de risco: <strong>Trabalho de parto &lt; 37 semanas</strong>, <strong>Bolsa rota ≥ 18 horas</strong> ou <strong>Temperatura intraparto ≥ 38,0°C</strong>.</li>
          <li><strong>Quem NÃO precisa de profilaxia intraparto:</strong> Cesárea eletiva realizada <strong>ANTES do início do trabalho de parto e com bolsa ÍNTEGRA</strong> (mesmo que o swab GBS seja positivo!).</li>
        </ul>
      </div>
    `}`;
}

// ===== 10. SANGRAMENTOS DA 1ª METADE: ABORTO, ECTÓPICA (MTX + D4/D7) & MOLA =====
function renderGo1Metade(ctx){
  const tab = ctx.subTab.u3_go_1metade || 'aborto';
  const G = ctx.getGest();

  return `
    <div class="pills">
      <button class="pill ${tab==='aborto'?'active':''}" data-subtab="u3_go_1metade:aborto">🩸 1. Formas Clínicas de Abortamento</button>
      <button class="pill ${tab==='ectopica'?'active':''}" data-subtab="u3_go_1metade:ectopica">💉 2. Gestação Ectópica (MTX 50 mg/m² &amp; Curva D4/D7)</button>
      <button class="pill ${tab==='mola'?'active':''}" data-subtab="u3_go_1metade:mola">🍇 3. Gestação Molar (DTG) &amp; Seguimento Pós-Molar FIGO</button>
    </div>

    ${tab === 'aborto' ? `
      <div class="card">
        <h3>🩸 Diagnóstico Diferencial &amp; Conduta nos Abortamentos (&lt; 20–22 sem ou &lt; 500 g)</h3>
        <div class="alert red" style="margin-top:0;"><strong>💉 Regra Universal Rh:</strong> Em TODA gestante <strong>Rh NEGATIVO (Coombs indireto negativo)</strong> com qualquer forma de sangramento, abortamento, AMIU, ectópica ou mola → administrar <strong>Imunoglobulina Anti-D 300 mcg IM</strong> (ou 50–150 mcg se &lt;12s conforme disponibilidade; no SUS usa-se a ampola padrão de 300 mcg) em até 72 horas!</div>
        <div class="tbl-wrap"><table class="med-tbl">
          <thead><tr><th>Forma Clínica</th><th>Exame Especular / Toque (Colo)</th><th>Achado USG Transvaginal</th><th>Conduta Prática (FEBRASGO / MS)</th></tr></thead>
          <tbody>
            <tr><td><b>Ameaça de Abortamento</b></td><td>Sangramento discreto/moderado, cólica leve, <b>COLO FECHADO</b></td><td>Saco gestacional tópico íntegro, embrião vivo (BCF+) ± hematoma subcoriônico</td><td>Orientação tranquilizadora, abstinência sexual temporária, analgesia simples (Paracetamol/Escopolamina — evitar AINE), Progesterona vaginal se indicado e controle USG.</td></tr>
            <tr><td><b>Aborto Inevitável</b></td><td>Sangramento intenso, cólicas fortes, <b>COLO ABERTO</b>, bolsa herniando/rota</td><td>SG baixo/descolando no canal cervical, líquido reduzido</td><td>Internação, estabilização volêmica + esvaziamento uterino (&le;12s: AMIU preferencial ± Misoprostol; &gt;12s: Misoprostol p/ expulsão fetal seguido de curetagem/AMIU se restos).</td></tr>
            <tr><td><b>Aborto Incompleto</b></td><td>Sangramento vivo/coágulos, saída parcial de material, <b>COLO ABERTO</b></td><td>Endométrio heterogêneo espessado (&gt;15 mm) com fluxo ao Doppler / restos ovulares</td><td>Se sangramento intenso: <b>AMIU</b> (1ª escolha &le;12s — menor risco de sinéquia/perfuração!) ou curetagem. Se estável s/ infecção: opção medicamentosa (Misoprostol 600 mcg VO ou 400 mcg SL; ou 800 mcg vaginal) ou expectante.</td></tr>
            <tr><td><b>Aborto Completo</b></td><td>Sangramento mínimo cessando, cólica aliviada, <b>COLO FECHADO</b></td><td>Cavidade uterina vazia / linha endometrial fina (&lt;15 mm) com gestação tópica prévia documentada</td><td>Observação clínica, checar Rh (Anti-D se Rh−), orientações contraceptivas e acolhimento emocional (encaminhar AP se material coletado).</td></tr>
            <tr><td><b>Aborto Retido (Óbito Embrionário / Anembrionada)</b></td><td>Assintomática ou borra escura discreta, <b>COLO FECHADO</b></td><td><b>Critérios absolutos de perda:</b> CCN <b>&ge; 7 mm SEM BCF</b> OU DMSG <b>&ge; 25 mm SEM embrião</b> (ou ausência de embrião c/ BCF ≥14d após SG s/ VV ou ≥11d após SG c/ VV)</td><td>Discutir opções: Expectante (até 2–4 sem, vigiando coagulograma se prolongado), Medicamentosa (Misoprostol 800 mcg vaginal, repetir em 24h se preciso) ou Cirúrgica (AMIU ambulatorial/hospitalar).</td></tr>
            <tr><td><b>Aborto Infectado / Séptico</b></td><td>Febre, taquicardia, dor à mobilização cervical, <b>secreção fétida/purulenta</b></td><td>Restos ovulares intracavitários ± coleção pélvica</td><td class="td-red"><b>EMERGÊNCIA SÉPTICA:</b> Pacote 1ªh Sepse + ATB EV amplo espectro IMEDIATO (<b>Clindamicina 900 mg EV 8/8h + Gentamicina 5 mg/kg 24/24h</b> OU Ampicilina 2g 6/6h + Genta + Metronidazol 500mg 8/8h) + <b>Esvaziamento uterino cirúrgico logo após estabilização/1ª dose ATB!</b> (Histerectomia se necrose uterina/choque refratário/Clostridium).</td></tr>
          </tbody>
        </table></div>
      </div>
    ` : tab === 'ectopica' ? `
      <div class="card">
        <h3>💉 Gestação Ectópica — Elegibilidade ao Metotrexato (MTX) &amp; Curva de β-hCG (D1 / D4 / D7)</h3>
        <div class="alert amber" style="margin-top:0;">
          <strong>Tríade Clássica:</strong> Atraso menstrual + Dor pélvica unilateral + Sangramento vaginal discreto. <strong>β-hCG acima da Zona Discriminatória (~1.500–2.000 a 3.500 mUI/mL)</strong> com útero vazio à USG transvaginal sugere fortemente Ectópica! Se <strong>instabilidade hemodinâmica, dor intensa/Blumberg+, líquido livre além da pelve ou queda de Hb = ECTÓPICA ROTA → Laparoscopia / Laparotomia (Salpingectomia) IMEDIATA!</strong>
        </div>

        <div class="form-grid-3">
          <div class="field"><label>Peso da Paciente (kg)</label><input type="number" step="0.5" id="ec_kg" value="${G.pesoAtual || ''}" placeholder="Ex: 64"></div>
          <div class="field"><label>Altura da Paciente (cm)</label><input type="number" step="0.5" id="ec_alt" value="${G.altCm || ''}" placeholder="Ex: 163"></div>
          <div class="field"><label>β-hCG no D1 (dia da aplicação IM)</label><input type="number" step="1" id="ec_d1" value="" placeholder="Ex: 2400"></div>
          <div class="field"><label>β-hCG no D4 (pode subir fisiologicamente!)</label><input type="number" step="1" id="ec_d4" value="" placeholder="Ex: 2850"></div>
          <div class="field"><label>β-hCG no D7 (meta: queda ≥ 15% vs D4!)</label><input type="number" step="1" id="ec_d7" value="" placeholder="Ex: 2280"></div>
        </div>
        <button class="btn-primary btn-block" data-action="u3-calc-mtx">💉 Calcular Dose MTX (50 mg/m² IM) &amp; Avaliar Queda D4 → D7</button>
        <div id="ec_out"></div>

        <div class="form-grid" style="margin-top:12px;">
          <div class="dil-box ok">
            <b class="db-t">✅ Critérios para Metotrexato Dose Única (50 mg/m² IM)</b>
            • Estabilidade hemodinâmica absoluta e sem sinais de rotura/irritação peritoneal<br>
            • Massa anexial <b>&le; 3,5 a 4,0 cm</b> e <b>AUSÊNCIA de BCF embrionário</b><br>
            • β-hCG basal idealmente <b>&lt; 5.000 mUI/mL</b><br>
            • Hemograma, plaquetas, TGO/TGP e Creatinina normais (colher no D1)<br>
            • Paciente compreende sinais de alarme e tem acesso fácil ao hospital
          </div>
          <div class="dil-box no">
            <b class="db-t">🚫 Contraindicações &amp; Orientações Pós-MTX</b>
            • <b>CI Absolutas:</b> instabilidade/hemoperitônio, BCF+, gestação heterotópica tópica viável, amamentação, imunodeficiência, hepatopatia/nefropatia, plaq &lt;100k/leuco &lt;2k, úlcera péptica ativa.<br>
            • <b>Durante o tratamento:</b> suspender ácido fólico/polivitamínicos, evitar AINEs, álcool, sol intenso, relações sexuais e exercícios vigorosos até β-hCG negativar (&lt;5 mUI/mL). Aguardar ~3 meses para nova gestação.
          </div>
        </div>
      </div>
    ` : `
      <div class="card">
        <h3>🍇 Doença Trofoblástica Gestacional (Mola Hidatiforme) &amp; Seguimento Pós-Molar (FEBRASGO / FIGO)</h3>
        <div class="tbl-wrap"><table class="med-tbl">
          <thead><tr><th>Característica</th><th>Mola Hidatiforme COMPLETA</th><th>Mola Hidatiforme PARCIAL</th></tr></thead>
          <tbody>
            <tr><td><b>Cariótipo / Origem</b></td><td><b>46,XX (90%) ou 46,XY</b> — exclusivamente paterno (diândrica diploide)</td><td><b>69,XXX, 69,XXY ou 69,XYY</b> — triploide (1 óvulo + 2 espermatozoides)</td></tr>
            <tr><td><b>Feto / Embrião / Hemácias fetais</b></td><td><b>Ausentes</b></td><td><b>Presentes</b> (geralmente feto malformado/inviável)</td></tr>
            <tr><td><b>Quadro Clínico &amp; USG</b></td><td>Útero &gt; IG, sangramento em "suco de ameixa"/vesículas, β-hCG muito alto (&gt;100.000), cistos tecaluteínicos, hiperêmese, hipertireoidismo, PE precoce (&lt;20s!). USG em "flocos de neve".</td><td>Geralmente simula abortamento retido/incompleto; β-hCG menos elevado; diagnóstico muitas vezes firmado no anatomopatológico!</td></tr>
            <tr><td><b>Risco de evolução p/ NTG maligna</b></td><td class="td-red"><b>15% a 20%</b> (invasora / coriocarcinoma)</td><td><b>1% a 5%</b></td></tr>
            <tr><td><b>Tempo de β-hCG Mensal APÓS Negativar</b></td><td class="td-calc"><b>6 meses</b> após a 1ª de 3 dosagens semanais negativas (liberar gestação após!)</td><td class="td-calc"><b>1 mês</b> (1 dosagem confirmatória 30 dias após as 3 semanais negativas — FIGO/FEBRASGO!)</td></tr>
          </tbody>
        </table></div>

        <h4>Verificador Interativo de Seguimento Pós-Molar &amp; Critérios FIGO de Neoplasia Trofoblástica (NTG)</h4>
        <p class="muted" style="margin-bottom:8px;">Após vácuo-aspiração molar, dosar β-hCG semanal/quinzenal no mesmo laboratório. Insira até 4 dosagens semanais consecutivas (D1, D7, D14, D21) para checar automaticamente se há platô ou ascensão compatíveis com NTG pós-molar:</p>
        <div class="form-grid-3">
          <div class="field"><label>β-hCG Semana 1 (D1)</label><input type="number" id="ml_v1" value="" placeholder="Ex: 1800"></div>
          <div class="field"><label>β-hCG Semana 2 (D7)</label><input type="number" id="ml_v2" value="" placeholder="Ex: 1720"></div>
          <div class="field"><label>β-hCG Semana 3 (D14)</label><input type="number" id="ml_v3" value="" placeholder="Ex: 1760"></div>
          <div class="field"><label>β-hCG Semana 4 (D21 — p/ critério de platô)</label><input type="number" id="ml_v4" value="" placeholder="Ex: 1690"></div>
        </div>
        <button class="btn-primary btn-block" data-action="u3-calc-mola">🍇 Avaliar Curva Pós-Molar Pelos Critérios FIGO de NTG</button>
        <div id="ml_out"></div>

        <div class="alert blue" style="margin-top:12px;">
          <strong>🛡️ Regras Essenciais no Seguimento Pós-Molar:</strong><br>
          • <strong>Esvaziamento uterino:</strong> preferir <strong>vácuo-aspiração elétrica ou manual (AMIU)</strong> + Ocitocina EV iniciada após dilatação/início da aspiração + enviar TODO material ao Anatomopatológico + RX de tórax basal + Anti-D se Rh−.<br>
          • <strong>Contracepção obrigatória durante todo o seguimento:</strong> Anticoncepcional hormonal oral ou injetável é 1ª escolha (evita nova gravidez que confundiria a curva do β-hCG!). <strong>🚫 DIU É CONTRAINDICADO até a normalização completa do β-hCG</strong> (risco de perfuração uterina e hemorragia!).
        </div>
      </div>
    `}`;
}

// ===== 11. SANGRAMENTOS DA 2ª METADE & EMERGÊNCIAS OBSTÉTRICAS (PE / ZUSPAN / PRITCHARD / HELLP) =====
function renderGo2Metade(ctx){
  const tab = ctx.subTab.u3_go_2metade || 'sang2';
  const sec1 = (window.KIT && window.KIT.anexo5_sections && window.KIT.anexo5_sections[0]) || null;

  return `
    <div class="pills">
      <button class="pill ${tab==='sang2'?'active':''}" data-subtab="u3_go_2metade:sang2">🩸 1. Sangramentos da 2ª Metade (&gt;20s: DPP, PP, Rotura, Vasa Prévia)</button>
      <button class="pill ${tab==='pe_emerg'?'active':''}" data-subtab="u3_go_2metade:pe_emerg">🚨 2. Pré-Eclâmpsia/MgSO₄, HELLP, Hiperêmese, ITU &amp; Fármacos Seguros</button>
    </div>

    ${tab === 'sang2' ? `
      <div class="card">
        <h3>🩸 Diagnóstico Diferencial &amp; Conduta nos Sangramentos da 2ª Metade da Gestação (&gt; 20 semanas)</h3>
        <div class="alert red" style="margin-top:0;">
          <strong>🚫 REGRA DE OURO INVIOLÁVEL NA PORTA OBSTÉTRICA:</strong><br>
          Em TODA gestante &gt; 20 semanas com sangramento vaginal, é <strong>ESTRITAMENTE PROIBIDO REALIZAR TOQUE VAGINAL</strong> antes de confirmar a localização placentária por ultrassonografia (o toque em uma Placenta Prévia pode desencadear hemorragia exsanguinante!). Realizar estabilização (2 acessos + RL + BCF + Tipagem/Coombs) e exame especular cuidadoso.
        </div>

        <div class="tbl-wrap"><table class="med-tbl">
          <thead><tr><th>Parâmetro</th><th>Descolamento Prematuro de Placenta (DPP)</th><th>Placenta Prévia (PP)</th><th>Rotura Uterina</th><th>Vasa Prévia</th></tr></thead>
          <tbody>
            <tr><td><b>Fatores de Risco</b></td><td><b>HAS / Pré-eclâmpsia (principal!)</b>, trauma abdominal, tabagismo, cocaína/crack, polidrâmnio/gemelar (descompressão súbita), RPMO</td><td>Cesáreas prévias (avaliar <b>Acretismo Placentário</b> c/ Doppler!), curetagens, idade avançada, multiparidade, gemelar</td><td>Cicatriz uterina prévia (cesárea corporal/miomectomia), hiperestimulação ocitócica, parto obstruído, Kristeller (proibido!)</td><td>Inserção velamentosa do cordão, placenta bilobada/sucocenturiada, placenta baixa no 2º trim, FIV</td></tr>
            <tr><td><b>Sangramento &amp; Dor</b></td><td>Início súbito, <b>DOR ABDOMINAL INTENSA CONTÍNUA</b>, sangue escuro (em 20% fica oculto retroplacentário — hemoâmnio!)</td><td><b>VERMELHO-VIVO, INDOLOR</b>, imotivado, autolimitado, recorrente e progressivamente mais volumoso</td><td><b>Iminência (Bandl-Frommel):</b> dor lancinante + anel patológico.<br><b>Consumada:</b> dor súbita que "alivia" + parada das contrações + sangramento + choque!</td><td>Sangramento vaginal <b>IMEDIATAMENTE APÓS AMNIORREXE</b> (rotura da bolsa), indolor para a mãe!</td></tr>
            <tr><td><b>Tônus Uterino &amp; Feto</b></td><td class="td-red"><b>HIPERTONIA / ÚTERO LENHOSO</b> ("em tábua") + taquissistolia + <b>sofrimento fetal grave precoce ou óbito fetal!</b> Alto risco de <b>CIVD</b> e útero de Couvelaire!</td><td><b>Tônus uterino NORMAL (flácido/indolor)</b> e vitalidade fetal geralmente preservada (exceto se choque materno grave)</td><td class="td-red">Partes fetais facilmente palpáveis sob a pele abdominal, subida da apresentação no toque (<b>Sinal de Reasens</b>), enfisema SC (<b>Clark</b>), BCF grave/ausente!</td><td class="td-red">Tônus normal, mãe estável, mas <b>SOFRIMENTO FETAL AGUDO DRAMÁTICO</b> (bradicardia/padrão sinusoidal — o sangue perdido é 100% FETAL!)</td></tr>
            <tr><td><b>Diagnóstico &amp; Conduta</b></td><td class="td-calc"><b>Diagnóstico CLÍNICO</b> (NÃO atrasar por USG!). Estabilizar + Coagulograma/Fibrinogênio + <b>Amniotomia imediata</b>.<br>• <b>Feto vivo:</b> via mais rápida (Cesárea imediata; parto vaginal só se iminente!).<br>• <b>Feto morto estável:</b> preferir parto vaginal se rápido (&lt;4–6h) vigiando CIVD!</td><td class="td-calc"><b>Diagnóstico por USG Transvaginal</b> (segura!).<br>• <b>Termo (36–37s) ou sangramento maciço:</b> Cesárea.<br>• <b>Pré-termo estável (&lt;34s):</b> internação, corticoide (Betametasona 12 mg IM 24/24h ×2), reserva de sangue e Anti-D se Rh−.</td><td class="td-calc"><b>Iminência:</b> suspender ocitocina + Cesárea de emergência.<br><b>Consumada:</b> <b>Laparotomia de emergência imediata</b> (extração fetal + rafia uterina ou histerectomia subtotal).</td><td class="td-calc">Rastrear no morfológico c/ Doppler colorido se fatores de risco (cesárea eletiva 34–36s). Na rotura aguda c/ bradicardia: <b>Cesárea de emergência imediata (&lt;15–20 min)!</b></td></tr>
          </tbody>
        </table></div>
      </div>
    ` : `
      <div class="card">
        <h3>🚨 Pré-Eclâmpsia Grave, Eclâmpsia (Zuspan &amp; Pritchard), HELLP, Hiperêmese, ITU &amp; Fármacos</h3>
        ${sec1 ? (sec1.blocks || []).map(b => {
          if (b.type === 'card_title' || b.type === 'subheading') return `<h4 style="margin-top:16px;padding-top:8px;border-top:1px solid var(--line);font-size:14.5px;color:var(--heading);">${ctx.esc(b.text)}</h4>`;
          if (b.type === 'field') return `<div class="kv-row ${b.isExam?'kv-exam':''}">${ctx.renderRichRuns(b.runs)}</div>`;
          if (b.type === 'box') return `<div class="alert-box ${b.kind}"><div class="ab-t">${ctx.esc(b.title)}</div><ul>${b.lines.map(ln=>'<li>'+ctx.renderRichRuns(ln)+'</li>').join('')}</ul></div>`;
          if (b.type === 'table') return `<div class="tbl-wrap"><table class="med-tbl">
            <thead><tr>${b.headers.map(h=>`<th>${ctx.esc(h)}</th>`).join('')}</tr></thead>
            <tbody>${b.rows.map(r=>`<tr>${r.map((c,ci)=>`<td>${ci===0?'<b>'+ctx.esc(c)+'</b>':ctx.esc(c)}</td>`).join('')}</tr>`).join('')}</tbody>
          </table></div>`;
          return '';
        }).join('') : '<p class="muted">Seção Obstétrica não encontrada em kit_data.js.</p>'}
      </div>
    `}`;
}

// ===== HOOKS DO MÓDULO =====
function render(modId, ctx){
  if (modId === 'u3_go_calc') return renderGoCalc(ctx);
  if (modId === 'u3_go_cartao') return renderGoCartao(ctx);
  if (modId === 'u3_go_1metade') return renderGo1Metade(ctx);
  if (modId === 'u3_go_2metade') return renderGo2Metade(ctx);
  return null;
}

function postRender(){}

function handleAction(action, target, ctx){
  const { valN, valS, F, R, esc, normCDF } = ctx;

  // --- 8A. DATAÇÃO GESTACIONAL (DUM vs USG — REGRA FEBRASGO / ACOG) ---
  if (action === 'u3-calc-datacao') {
    const dtRef = parseDateMidday(valS('go_dt_ref')) || new Date();
    const dtDum = parseDateMidday(valS('go_dum'));
    const cicloConfiavel = valS('go_ciclo') === 'sim';
    const dtUsg = parseDateMidday(valS('go_usg_dt'));
    const usgS = valN('go_usg_s'), usgD = valN('go_usg_d');
    const ccn = valN('go_usg_ccn');

    if (!dtDum && !dtUsg) {
      ctx.toast('Informe a DUM e/ou a data do 1º Ultrassom.');
      return true;
    }

    let igDumHoje = null, dppDum = null;
    if (dtDum) {
      igDumHoje = Math.round((dtRef - dtDum) / 86400000);
      dppDum = new Date(dtDum.getTime() + 280 * 86400000);
      ctx.STATE.gest.dum = valS('go_dum');
    }

    let igNoUsgDays = 0, usgMethod = '';
    if (dtUsg) {
      if (ccn >= 5 && ccn <= 84) {
        igNoUsgDays = igDaysFromCCN(ccn);
        usgMethod = `CCN ${ccn} mm (= ${fmtIG(igNoUsgDays)} no dia do exame)`;
      } else {
        igNoUsgDays = Math.round(usgS * 7 + usgD);
        usgMethod = `Laudo ${fmtIG(igNoUsgDays)} no dia do exame`;
      }
    }

    let igUsgHoje = null, dppUsg = null;
    if (dtUsg && igNoUsgDays > 0) {
      const elapsedSinceUsg = Math.round((dtRef - dtUsg) / 86400000);
      igUsgHoje = igNoUsgDays + elapsedSinceUsg;
      const virtualDum = new Date(dtUsg.getTime() - igNoUsgDays * 86400000);
      dppUsg = new Date(virtualDum.getTime() + 280 * 86400000);
    }

    let finalDays = 0, finalDpp = null, ruleExplain = '';
    if (igDumHoje != null && igUsgHoje != null) {
      // Discrepância avaliada na época em que o USG foi feito (ou equivalente em dias)
      const igDumAtUsg = Math.round((dtUsg - dtDum) / 86400000);
      const diffDays = Math.abs(igDumAtUsg - igNoUsgDays);
      let cutDays = 21, faixaRegra = '≥ 28 semanas (> 21 dias)';
      if (igNoUsgDays <= 62) { cutDays = 5; faixaRegra = '≤ 8s6d (redatar se diferença > 5 dias)'; }
      else if (igNoUsgDays <= 111) { cutDays = 7; faixaRegra = '9s0d a 15s6d (redatar se diferença > 7 dias)'; }
      else if (igNoUsgDays <= 153) { cutDays = 10; faixaRegra = '16s0d a 21s6d (redatar se diferença > 10 dias)'; }
      else if (igNoUsgDays <= 195) { cutDays = 14; faixaRegra = '22s0d a 27s6d (redatar se diferença > 14 dias)'; }

      if (!cicloConfiavel || diffDays > cutDays) {
        finalDays = igUsgHoje;
        finalDpp = dppUsg;
        ruleExplain = !cicloConfiavel
          ? `DUM incerta/irregular → PREVALECE O ULTRASSOM (${usgMethod}).`
          : `Discrepância de ${diffDays} dias na época do USG [Regra FEBRASGO p/ USG em ${faixaRegra}: limite ${cutDays}d] → REDATADA PELO ULTRASSOM!`;
      } else {
        finalDays = igDumHoje;
        finalDpp = dppDum;
        ruleExplain = `Discrepância de apenas ${diffDays} dia(s) [Regra FEBRASGO p/ USG em ${faixaRegra}: ≤ ${cutDays}d] → MANTIDA A DATAÇÃO PELA DUM!`;
      }
    } else if (igUsgHoje != null) {
      finalDays = igUsgHoje; finalDpp = dppUsg;
      ruleExplain = `Calculada exclusivamente pelo Ultrassom (${usgMethod}).`;
    } else {
      finalDays = igDumHoje; finalDpp = dppDum;
      ruleExplain = 'Calculada pela DUM (solicitar USG precoce para confirmação da datação).';
    }

    const w = finalDays / 7;
    const trimLbl = w < 14 ? '1º Trimestre (< 14 sem)' : (w < 28 ? '2º Trimestre (14 a 27s6d)' : '3º Trimestre (≥ 28 sem)');
    const classTerm = w < 28 ? 'Pré-termo extremo (<28s)' : (w < 34 ? 'Pré-termo (<34s — faixa de corticoide antenatal!)' : (w < 37 ? 'Pré-termo tardio (34–36s6d)' : (w < 39 ? 'Termo precoce (37–38s6d)' : (w < 41 ? 'Termo completo (39–40s6d)' : (w < 42 ? 'Termo tardio (41s–41s6d — vigilância fetal/indução!)' : 'Pós-termo (≥42s — resolução indicada!)')))));

    const dppStr = finalDpp ? finalDpp.toLocaleDateString('pt-BR') : '-';
    const summary = `Datação Obstétrica: IG Hoje = ${fmtIG(finalDays)} (${trimLbl} • ${classTerm}) | DPP Oficial: ${dppStr}. [${ruleExplain}]`;

    document.getElementById('go_dat_out').innerHTML = `
      <div class="res-box" style="margin-top:12px;">
        <div class="res-big">IG Oficial Hoje: ${fmtIG(finalDays)} • DPP Oficial: ${dppStr}</div>
        <div><strong>Trimestre &amp; Classificação:</strong> ${trimLbl} • <span class="badge blue">${esc(classTerm)}</span></div>
        <div style="margin-top:6px;"><strong>Critério FEBRASGO / ACOG aplicado:</strong> ${esc(ruleExplain)}</div>
        <div class="muted" style="margin-top:4px;">
          ${igDumHoje!=null ? `Pela DUM: ${fmtIG(igDumHoje)} (DPP ${dppDum.toLocaleDateString('pt-BR')})` : ''}
          ${(igDumHoje!=null && igUsgHoje!=null) ? '  |  ' : ''}
          ${igUsgHoje!=null ? `Pelo USG: ${fmtIG(igUsgHoje)} (DPP ${dppUsg.toLocaleDateString('pt-BR')})` : ''}
        </div>
        <div class="btn-row">
          <button class="btn-copy" onclick="doCopy(${ctx.regCopy(summary,'Datação obstétrica copiada!')})">📋 Copiar p/ Evolução</button>
          <button class="btn-outline btn-sm" data-action="save-note" data-title="Datação Obstétrica" data-detail="${esc(summary)}">💾 Salvar na Ficha</button>
        </div>
      </div>`;
    return true;
  }

  // --- 8B. GANHO DE PESO GESTACIONAL (IOM / MS) & ALTURA UTERINA (CLAP) ---
  if (action === 'u3-calc-peso-au') {
    if (!valN('go_p_sem') || !valN('go_p_pre') || !valN('go_p_alt') || !valN('go_p_atu')) { ctx.toast('Informe IG atual, Peso pré-gestacional, Estatura e Peso atual.'); return true; }
    const sem = Math.max(4, Math.min(42, valN('go_p_sem')));
    const pPre = Math.max(30, valN('go_p_pre'));
    const altM = Math.max(1.2, (valN('go_p_alt') || 163) / 100);
    const pAtu = Math.max(30, valN('go_p_atu'));
    const au = valN('go_p_au');

    const imcPre = pPre / (altM * altM);
    const ganhoAtual = pAtu - pPre;

    let cat = '', totMin = 0, totMax = 0, wkMin = 0, wkMax = 0;
    if (imcPre < 18.5) { cat = 'Baixo Peso Pré-Gestacional (<18,5)'; totMin = 12.5; totMax = 18.0; wkMin = 0.44; wkMax = 0.58; }
    else if (imcPre < 25.0) { cat = 'IMC Pré-Gestacional Adequado (18,5–24,9)'; totMin = 11.5; totMax = 16.0; wkMin = 0.35; wkMax = 0.50; }
    else if (imcPre < 30.0) { cat = 'Sobrepeso Pré-Gestacional (25,0–29,9)'; totMin = 7.0; totMax = 11.5; wkMin = 0.23; wkMax = 0.33; }
    else { cat = 'Obesidade Pré-Gestacional (≥30,0)'; totMin = 5.0; totMax = 9.0; wkMin = 0.17; wkMax = 0.27; }

    // Faixa esperada acumulada na IG atual (1º trim: 0,5 a 2,0 kg até 13s; após 13s soma taxa semanal)
    const expMin = sem <= 13 ? (0.5 * (sem / 13)) : (0.5 + (sem - 13) * wkMin);
    const expMax = sem <= 13 ? (2.0 * (sem / 13)) : (2.0 + (sem - 13) * wkMax);

    let stPeso = '🟢 Ganho ponderal ADEQUADO para a IG atual', clsP = 'green';
    if (ganhoAtual < expMin - 0.3) { stPeso = '🟡 Ganho ponderal ABAIXO do esperado p/ a IG (avaliar ingestão, hiperêmese e crescimento fetal)'; clsP = 'amber'; }
    else if (ganhoAtual > expMax + 0.3) { stPeso = '🔴 Ganho ponderal ACIMA da meta p/ a IG (orientar alimentação, atividade física e vigiar DMG/PE/edema)'; clsP = 'red'; }

    let auHtml = '';
    if (au > 0) {
      if (sem < 18) {
        auHtml = `<div style="margin-top:8px;"><strong>Altura Uterina (${au} cm em ${sem}s):</strong> Antes de 18–20s avaliar por marcos anatômicos (12s na sínfise púbica; 16s entre sínfise e cicatriz umbilical; 20s na cicatriz umbilical).</div>`;
      } else {
        const auMin = Math.max(15, sem - 3);
        const auMax = Math.min(39, sem + 3);
        let auSt = `✅ Dentro da faixa esperada CLAP/MS (${auMin} a ${auMax} cm p/ ${sem}s).`;
        if (au < auMin) auSt = `⚠️ ABAIXO do P10 esperado (${au} < ${auMin} cm p/ ${sem}s): investigar RCF/CIUR, oligoâmnio, erro de datação ou situação transversa → solicitar USG obstétrico!`;
        else if (au > auMax) auSt = `⚠️ ACIMA do P90 esperado (${au} > ${auMax} cm p/ ${sem}s): investigar macrossomia/DMG, polidrâmnio, gemelaridade, miomatose ou erro de datação → solicitar USG obstétrico!`;
        auHtml = `<div style="margin-top:8px;padding-top:8px;border-top:1px solid rgba(0,0,0,.1);"><strong>Altura Uterina Medida (${au} cm em ${sem} sem):</strong> ${esc(auSt)}</div>`;
      }
    }

    document.getElementById('go_peso_out').innerHTML = `
      <div class="alert ${clsP}" style="margin-top:12px;">
        <div style="font-size:15.5px;font-weight:800;">${stPeso}</div>
        <div><strong>IMC Pré-Gestacional:</strong> ${F(imcPre,1)} kg/m² (${cat}) • <strong>Meta total até o termo:</strong> <b>${F(totMin,1)} a ${F(totMax,1)} kg</b> (${F(wkMin*1000,0)}–${F(wkMax*1000,0)} g/semana no 2º/3º trim).</div>
        <div><strong>Ganho acumulado até ${sem} semanas:</strong> <b>${ganhoAtual>=0?'+':''}${F(ganhoAtual,1)} kg</b> (Faixa esperada para ${sem}s: <b>+${F(expMin,1)} a +${F(expMax,1)} kg</b>).</div>
        ${auHtml}
      </div>`;
    return true;
  }

  // --- 8C. BIOMETRIA FETAL: CCN & CA ---
  if (action === 'u3-calc-ccn') {
    const ccn = valN('go_b_ccn');
    if (!ccn && !valN('go_b_sg')) { ctx.toast('Informe o CCN (mm) ou o DMSG (mm).'); return true; }
    const sg = valN('go_b_sg');
    const bcf = valS('go_b_bcf');
    const igDays = igDaysFromCCN(ccn);
    const alerts = [];
    let cls = 'green';
    if (bcf === 'aus' && ccn >= 7) {
      cls = 'red';
      alerts.push('🚨 CRITÉRIO DEFINITIVO DE PERDA GESTACIONAL PRECOCE: CCN ≥ 7 mm SEM batimento cardíaco embrionário confirma óbito embrionário / abortamento retido.');
    } else if (bcf === 'aus' && ccn > 0 && ccn < 7) {
      cls = 'amber';
      alerts.push('⚠️ CCN < 7 mm sem BCF ainda NÃO fecha diagnóstico definitivo em exame único: repetir USG transvaginal em 7 a 10 dias para confirmar evolução!');
    }
    if (sg >= 25 && !(ccn > 0)) {
      cls = 'red';
      alerts.push('🚨 DMSG ≥ 25 mm sem embrião visível confirma gestação anembrionada.');
    }
    const tnWindow = (ccn >= 45 && ccn <= 84)
      ? '✅ DENTRO da janela oficial para medida da Translucência Nucal e Morfológico de 1º Trimestre (CCN 45 a 84 mm = 11s a 13s6d)!'
      : (ccn < 45 ? `Ainda antes da janela da TN (faltam ~${Math.max(1, Math.round((79 - igDays)))} dias p/ atingir 11s/45 mm).` : 'Acima de 84 mm (>13s6d — janela da TN encerrada; programar Morfológico de 2º trim entre 20–24s).');

    document.getElementById('go_ccn_out').innerHTML = `
      <div class="alert ${cls}" style="margin-top:10px;">
        <strong>IG Estimada pelo CCN (${ccn} mm): ${fmtIG(igDays)}</strong><br>
        ${esc(tnWindow)}
        ${alerts.length ? `<div style="margin-top:6px;">${alerts.map(a=>`<div><strong>${esc(a)}</strong></div>`).join('')}</div>` : ''}
      </div>`;
    return true;
  }

  if (action === 'u3-calc-ca') {
    if (!valN('go_b_igca') || !valN('go_b_ca')) { ctx.toast('Informe a IG no exame (semanas) e a Circunferência Abdominal (mm).'); return true; }
    const ig = Math.max(16, Math.min(41, valN('go_b_igca')));
    const rawCa = valN('go_b_ca');
    const unit = valS('go_b_ca_u');
    const caMm = unit === 'cm' ? rawCa * 10 : rawCa;
    const [med, sd] = interpAC(ig);
    const z = (caMm - med) / sd;
    const p = normCDF(z) * 100;

    let cls = 'green', interp = 'Circunferência Abdominal eutrófica (entre P10 e P90).';
    if (p < 3) {
      cls = 'red';
      interp = '🚨 CA < Percentil 3: forte critério de Restrição de Crescimento Fetal (RCF precoce/tardia)! Solicitar Peso Fetal Estimado + Doppler Obstétrico completo (Artéria Umbilical, ACM, Relação Cérebro-Placentária e Ducto Venoso se alterado) e intensificar vigilância!';
    } else if (p < 10) {
      cls = 'amber';
      interp = '⚠️ CA < Percentil 10: feto pequeno / suspeita precoce de RCF (a CA é o primeiro parâmetro biométrico a cair na insuficiência placentária!). Avaliar Peso Fetal Estimado e Doppler obstétrico.';
    } else if (p > 90) {
      cls = 'red';
      interp = '🔴 CA > Percentil 90: feto GIG / risco de Macrossomia e distocia de espáduas! Investigar ou otimizar rigorosamente o controle de Diabetes Gestacional (DMG).';
    } else if (p >= 75) {
      cls = 'amber';
      interp = '🟡 CA ≥ Percentil 75 (entre P75 e P90): crescimento abdominal acelerado — em gestantes com DMG, CA ≥ P75 indica metas glicêmicas mais estritas / início ou ajuste de insulinoterapia (FEBRASGO/SBD)!';
    }

    document.getElementById('go_ca_out').innerHTML = `
      <div class="alert ${cls}" style="margin-top:10px;">
        <strong>CA ${F(caMm,0)} mm (${F(caMm/10,1)} cm) em ${ig} sem ➜ Percentil ${F(p,1)} (Z ${z>=0?'+':''}${F(z,2)})</strong><br>
        <span class="muted">Mediana Hadlock p/ ${ig}s: ${F(med,0)} mm (P10 ~${F(med - 1.28*sd,0)} mm | P75 ~${F(med + 0.67*sd,0)} mm | P90 ~${F(med + 1.28*sd,0)} mm)</span><br>
        <div style="margin-top:5px;">${esc(interp)}</div>
      </div>`;
    return true;
  }

  // --- 9B. IMPRESSÃO / CÓPIA PEDIDOS PRÉ-NATAL ---
  if (action === 'u3-go-print-ex') { ctx.printDocument(target.dataset.title || 'SOLICITAÇÃO DE EXAMES — PRÉ-NATAL', valS('go_ex_txt'), target.dataset.mode === 'timbrado'); return true; }
  if (action === 'u3-go-copy-ex') { ctx.copyText(valS('go_ex_txt'), 'Pedido pré-natal copiado!'); return true; }
  if (action === 'u3-go-save-ex') { ctx.addTimeline(target.dataset.title || 'Exames Pré-Natal', valS('go_ex_txt'), 'Pré-Natal'); return true; }

  // --- 10B. METOTREXATO & CURVA D4 / D7 NA GESTAÇÃO ECTÓPICA ---
  if (action === 'u3-calc-mtx') {
    if (!valN('ec_kg') || !valN('ec_alt')) { ctx.toast('Informe Peso (kg) e Altura (cm) da paciente para calcular a dose de Metotrexato.'); return true; }
    const kg = Math.max(30, valN('ec_kg'));
    const alt = Math.max(120, valN('ec_alt'));
    const d1 = valN('ec_d1'), d4 = valN('ec_d4'), d7 = valN('ec_d7');

    // Mosteller SC (m²) = sqrt((peso * altura_cm) / 3600)
    const sc = Math.sqrt((kg * alt) / 3600);
    const mtxMg = R(sc * 50, 1);

    let curveHtml = '';
    if (d4 > 0 && d7 > 0) {
      const dropPct = ((d4 - d7) / d4) * 100;
      const d1ToD4 = d1 > 0 ? (((d4 - d1) / d1) * 100) : 0;
      if (dropPct >= 15) {
        curveHtml = `<div class="alert green" style="margin-top:8px;margin-bottom:0;">
          <strong>✅ RESPOSTA TERAPÊUTICA ADEQUADA: Queda de ${F(dropPct, 1)}% entre o D4 (${d4}) e o D7 (${d7}) [Meta: queda ≥ 15%]!</strong><br>
          ${d1ToD4 > 0 ? `<span class="muted">(Nota: a subida de +${F(d1ToD4,1)}% entre D1 e D4 é esperada por lise trofoblástica inicial).</span><br>` : ''}
          <strong>Próximo passo:</strong> Dosar β-hCG quantitativo <b>semanalmente</b> até negativação completa (&lt; 5 mUI/mL). Se houver estagnação ou nova subida em qualquer semana, reavaliar para 2ª dose de MTX ou cirurgia.
        </div>`;
      } else {
        curveHtml = `<div class="alert red" style="margin-top:8px;margin-bottom:0;">
          <strong>⚠️ QUEDA INSUFICIENTE ENTRE D4 E D7: ${dropPct >= 0 ? 'Queda de apenas ' + F(dropPct,1) + '%' : 'SUBIDA de +' + F(Math.abs(dropPct),1) + '%'} (Meta obrigatória: queda ≥ 15% do D4 para o D7)!</strong><br>
          <strong>Conduta FEBRASGO:</strong> 1) Reavaliar estabilidade hemodinâmica, dor abdominal e USG transvaginal (excluir rotura tubária!). 2) Se paciente estável e mantiver critérios: colher hemograma/TGO/TGP/Cr e aplicar <b>2ª DOSE de Metotrexato ${F(mtxMg,0)} mg IM (novo D7 = D1 da 2ª dose)</b>, repetindo β-hCG 7 dias após. Se instável, dor forte ou falha após 2–3 doses → <b>Tratamento Cirúrgico (Laparoscopia)!</b>
        </div>`;
      }
    }

    document.getElementById('ec_out').innerHTML = `
      <div class="res-box" style="margin-top:12px;">
        <div class="res-big">Superfície Corporal: ${F(sc, 2)} m² ➜ Metotrexato (50 mg/m²): ${F(mtxMg, 0)} mg IM Dose Única (D1)</div>
        ${d1 >= 5000 ? `<div class="alert amber" style="margin-top:6px;"><strong>⚠️ Atenção:</strong> β-hCG basal no D1 ≥ 5.000 mUI/mL (${d1}) associa-se a maior taxa de falha do esquema de dose única — confirmar ausência de BCF embrionário e vigiar rigorosamente sinais de rotura!</div>` : ''}
        ${curveHtml}
      </div>`;
    return true;
  }

  // --- 10C. CURVA PÓS-MOLAR & CRITÉRIOS FIGO DE NTG ---
  if (action === 'u3-calc-mola') {
    if (!valN('ml_v1') || !valN('ml_v2') || !valN('ml_v3')) { ctx.toast('Informe ao menos os valores semanais de β-hCG para avaliar a curva.'); return true; }
    const v1 = valN('ml_v1'), v2 = valN('ml_v2'), v3 = valN('ml_v3'), v4 = valN('ml_v4');
    if (!(v1 > 0 && v2 > 0 && v3 > 0)) {
      ctx.toast('Preencha pelo menos 3 dosagens semanais consecutivas.');
      return true;
    }
    // Critério FIGO 1 (Ascensão): subida > 10% em 3 valores consecutivos ao longo de 2 semanas (D1 -> D7 -> D14)
    const rise12 = ((v2 - v1) / v1) * 100;
    const rise23 = ((v3 - v2) / v2) * 100;
    const isFigoRise = (rise12 >= 10 && rise23 >= 10) || (v3 >= v1 * 1.10 && v2 > v1 && v3 > v2);

    // Critério FIGO 2 (Platô): variação < ±10% ao longo de 4 medidas em 3 semanas (D1, D7, D14, D21)
    let isFigoPlateau = false;
    if (v4 > 0) {
      const d12 = Math.abs((v2 - v1) / v1) * 100;
      const d23 = Math.abs((v3 - v2) / v2) * 100;
      const d34 = Math.abs((v4 - v3) / v3) * 100;
      const overallDrop = ((v1 - v4) / v1) * 100;
      if ((d12 <= 10 && d23 <= 10 && d34 <= 10) || (overallDrop < 10 && v4 > 5)) isFigoPlateau = true;
    }

    let cls = 'green', msg = '✅ Curva em queda regressiva adequada (>10% por semana). Manter dosagem semanal até 3 resultados negativos consecutivos (<5 mUI/mL) e depois controle mensal (6 meses na Mola Completa; 1 confirmação em 30d na Mola Parcial) sob anticoncepção rigorosa.';
    if (isFigoRise) {
      cls = 'red';
      msg = '🚨 CRITÉRIO FIGO POSITIVO PARA NEOPLASIA TROFOBLÁSTICA GESTACIONAL (NTG — ASCENSÃO): elevação ≥ 10% em 3 medidas semanais consecutivas (D1, D7, D14)! Encaminhar IMEDIATAMENTE a Centro de Referência em DTG para estadiamento (RX/TC tórax, USG pélvico Doppler, função hepática/renal), Escore de Risco OMS/FIGO e início de Quimioterapia (Metotrexato/Ác. Folínico ou Actinomicina-D se baixo risco ≤6)!';
    } else if (isFigoPlateau) {
      cls = 'red';
      msg = '🚨 CRITÉRIO FIGO POSITIVO PARA NEOPLASIA TROFOBLÁSTICA GESTACIONAL (NTG — PLATÔ): estabilização do β-hCG (variação < ±10%) em 4 dosagens ao longo de 3 semanas (D1, D7, D14, D21)! Encaminhar IMEDIATAMENTE a Centro de Referência em DTG para estadiamento e início de Quimioterapia!';
    }

    document.getElementById('ml_out').innerHTML = `<div class="alert ${cls}" style="margin-top:12px;">${msg}</div>`;
    return true;
  }

  return false;
}

function searchItems(){
  return [
    { kind:'mod', modId:'u3_go_calc', title:'GO — Calculadora de IG e DPP (DUM vs USG / CCN — Regra FEBRASGO)', snip:'Compara DUM e 1º USG/CCN e define automaticamente qual datação prevalece', kw:'go obstetricia idade gestacional ig dpp dum usg ccn redatação febrasgo', onSelect(c){ c.subTab.u3_go_calc='datacao'; c.openModule('u3','u3_go_calc'); } },
    { kind:'mod', modId:'u3_go_calc', title:'GO — Ganho de Peso na Gestação (IMC IOM/MS) & Altura Uterina', snip:'Meta ponderal total e semanal por IMC pré-gestacional + curva AU CLAP', kw:'ganho de peso gestante imc altura uterina clap pre natal', onSelect(c){ c.subTab.u3_go_calc='peso_au'; c.openModule('u3','u3_go_calc'); } },
    { kind:'mod', modId:'u3_go_calc', title:'GO — Biometria Fetal USG: CCN & Percentil de Circunferência Abdominal (CA)', snip:'Hadlock 16–40s para diagnóstico precoce de RCF (<P10) e Macrossomia/DMG (≥P75/P90)', kw:'ccn circunferencia abdominal fetal hadlock percentil rcf ciur dmg macrossomia', onSelect(c){ c.subTab.u3_go_calc='biom'; c.openModule('u3','u3_go_calc'); } },
    { kind:'mod', modId:'u3_go_cartao', title:'GO — Checklist do Cartão da Gestante (MS) & Exames por Trimestre', snip:'Vacinas (dTpa, VSR, Influenza), Cálcio/AAS, TOTG 75g e Swab GBS 35–37s', kw:'cartao da gestante exames pre natal trimestre totg dmg gbs vacina vsr dtpa', onSelect(c){ c.openModule('u3','u3_go_cartao'); } },
    { kind:'mod', modId:'u3_go_1metade', title:'GO — Gestação Ectópica: Metotrexato (50 mg/m²) & Curva β-hCG D4/D7', snip:'Calcula SC/dose de MTX e verifica queda obrigatória ≥15% entre D4 e D7', kw:'gestacao ectopica metotrexato mtx beta hcg d4 d7 sangramento primeira metade', onSelect(c){ c.subTab.u3_go_1metade='ectopica'; c.openModule('u3','u3_go_1metade'); } },
    { kind:'mod', modId:'u3_go_1metade', title:'GO — Gestação Molar (DTG) & Seguimento Pós-Molar FIGO', snip:'Mola completa vs parcial e verificador de platô/ascensão de β-hCG p/ NTG', kw:'mola hidatiforme gestacao molar doenca trofoblastica ntg figo seguimento pos molar', onSelect(c){ c.subTab.u3_go_1metade='mola'; c.openModule('u3','u3_go_1metade'); } },
    { kind:'mod', modId:'u3_go_2metade', title:'GO — Sangramentos da 2ª Metade (DPP, Placenta Prévia, Rotura, Vasa Prévia)', snip:'Quadro diferencial completo + Pré-Eclâmpsia/Eclâmpsia (Zuspan e Pritchard)', kw:'dpp descolamento prematuro placenta previa rotura uterina vasa previa pre eclampsia zuspan pritchard sulfato magnesio', onSelect(c){ c.openModule('u3','u3_go_2metade'); } }
  ];
}

if (window.MB_REGISTER) {
  window.MB_REGISTER('u3', { blocks: BLOCKS, render, postRender, handleAction, searchItems });
}
})();
