/* =========================================================================
   MALUBOOK UNIFICADO — ETAPA 5A (UNIDADE 4 PARTE 1: SALA VERMELHA • v8.1)
   - 1. SRI / Intubação Orotraqueal (Adulto & Ped/RN — 7 Ps, LEMON, Push-Dose,
        Indutores, Bloqueadores e Sedoanalgesia Pós-IOT calculados em mg e mL)
   - 2. PCR Adulto & Arritmias ACLS (FV/TVsp, AESP/Assistolia, 5H/5T, CVE
        Sincronizada, TSV/REVERT/Adenosina, FA/Flutter, TV/Torsades e BAV/MP)
   - 3. PCR Pediátrica (PALS) & Fita de Broselow Interativa (46–150 cm, com
        Atropina 0,02 mg/kg auditada SEM trava antiga de 0,1 mg mínimo)
   - 4. Reanimação Neonatal — Diretriz PRN-SBP (Junho de 2026: corte oficial
        de 34 sem p/ FiO2 60%, clampeamento >=60s, metas SpO2 e Adrenalina)
   - 5. Trauma (XABCDE / ATLS), Choque Hemorrágico (ABC, SI, TXA, PTM) &
        Grande Queimado (Parkland Adulto 2 mL vs Ped 3 mL + Elétrica 4 mL)
   - 6. Sepse & Choque Séptico — Pacote da 1ª Hora (Adulto & Pediátrico)
   - 7. Drogas Vasoativas, Vasodilatadores & Sedação em BIC (Volumes exatos
        de ampola + diluente SEM "qsp" + Alerta Via Central vs Periférica)
   - 8. Ventilação Mecânica (Adulto PBW, Pediátrica & Neonatal + DOPE e VNI)
   ========================================================================= */
(function(){
'use strict';

const BLOCKS = [
  {
    title: '🚨 VIA AÉREA, REANIMAÇÃO (ACLS / PALS / PRN-SBP 2026), TRAUMA, CHOQUE, DVA & VM',
    mods: [
      { id:'u4_iot_sri', ico:'🫁', t:'1. SRI & Intubação Orotraqueal (Adulto & Ped/RN)', s:'7 Ps, TOT/lâmina, Push-Dose Adrenalina, Etomidato, Cetamina, Rocurônio/Sux em mL', c:'red', kw:'iot sri sequencia rapida intubacao via aerea dificil lemon etomidato cetamina propofol midazolam succinilcolina rocuronio fentanil push dose tot' },
      { id:'u4_acls', ico:'⚡', t:'2. PCR Adulto & Arritmias (ACLS)', s:'FV/TVsp, AESP/Assistolia, 5H/5T, Cardioversão (5 Ds), TSV/Adenosina, FA, TV e MP TC', c:'red', kw:'pcr adulto acls desfibrilacao cardioversao sincronizada taquicardia tsv adenosina valsalva revert fa flutter torsades bradicardia bavt marcapasso' },
      { id:'u4_pals_broselow', ico:'📏', t:'3. PCR Pediátrica (PALS) & Fita de Broselow', s:'Doses PALS ao vivo + Fita por estatura (46–150 cm) c/ Atropina auditada s/ trava 0,1mg', c:'red', kw:'pals pcr pediatrica fita broselow estatura cm desfibrilacao adrenalina 1:10000 amiodarona atropina tot' },
      { id:'u4_reanim_neo', ico:'👶', t:'4. Reanimação Neonatal (PRN-SBP Junho/2026)', s:'Corte <34s FiO₂ 60%, clampeamento ≥60s, Golden Minute, metas SpO₂ e Adrenalina CVU/ET', c:'red', kw:'reanimacao neonatal sbp 2026 sala de parto vpp fio2 60 34 semanas spo2 pre ductal massagem cardiaca adrenalina cateter umbilical' },
      { id:'u4_atls_trauma', ico:'🚑', t:'5. Trauma: xABCDE Interativo (ATLS) & Queimados (Parkland)', s:'Tique alterações em X-A-B-C-D-E p/ abrir condutas e doses Adulto/Ped + Shock Index, PTM e Parkland', c:'red', kw:'trauma politrauma atls xabcde interativo choque hemorragico acido tranexamico ptm pelve pneumotorax hipertensivo tamponamento tce herniacao trm queimadura parkland' },
      { id:'u4_sepse_choque', ico:'🦠', t:'6. Sepse & Choque Séptico (Pacote 1ª Hora)', s:'Adulto (30 mL/kg + ATB por foco + Nora) & Pediátrico (alíquotas 10–20 mL/kg + DVA precoce)', c:'amber', kw:'sepse choque septico pacote primeira hora lactato hemocultura cristaloide noradrenalina hidrocortisona' },
      { id:'u4_dva_bic', ico:'🎛️', t:'7. DVAs, Vasodilatadores & Sedação em BIC', s:'Volumes explícitos (ampola + diluente s/ qsp) + Alerta Via Central vs Periférica + Conversor', c:'purple', kw:'dva drogas vasoativas bic bomba infusao noradrenalina adrenalina dobutamina dopamina vasopressina milrinona nipride tridil prostaglandina fentanil midazolam precedex' },
      { id:'u4_vm', ico:'🌬️', t:'8. Ventilação Mecânica, VNI & Checklist DOPE', s:'Peso Predito (PBW), cenários (SARA, Asma, DPOC, Neuro, Ped/Neo), Driving Pressure e Tobin', c:'blue', kw:'ventilacao mecanica vm peso predito pbw volume corrente peep sara asma dpoc driving pressure tobin vni cpap bipap dope' }
    ]
  }
];

// ===== 1. SRI & INTUBAÇÃO OROTRAQUEAL (ADULTO & PEDIÁTRICO/NEONATAL) =====
function renderIotSri(ctx){
  const mode = ctx.subTab.u4_iot_sri || 'ad';
  const A = ctx.getAd();
  const P = ctx.getPed();
  const { F, R, esc } = ctx;

  if (mode === 'ad') {
    const kg = A.kg;
    const rows = [
      ['Pré-oxigenação & Push-Dose','O₂ 100% (MNR 15 L/min ou VNI/BVM c/ PEEP 5–8 por 3–5 min) + Cateter nasal 15 L/min apneico','Push-dose se PAS <90/Shock Index >0,9','Adrenalina 10 mcg/mL (1 mL Adr 1mg/mL + 99 mL SF 0,9%) → bolus 0,5 a 2 mL (5–20 mcg) EV a cada 2–5 min'],
      ['Fentanil (Pré-trat. opcional)','Amp 50 mcg/mL (2, 5 ou 10 mL)','1 a 2 mcg/kg (EV LENTO 60s — apenas se HIC, dissecção, SCA ou crise HAS; EVITAR no choque!)',`${R(kg*1.5,0)} mcg = ${F(kg*1.5/50,1)} mL (faixa ${F(kg*1/50,1)}–${F(kg*2/50,1)} mL)`],
      ['Etomidato (Indutor — Neutro)','Amp 20 mg / 10 mL (2 mg/mL)','0,3 mg/kg EV bolus (reduzir p/ 0,15–0,2 mg/kg no choque profundo)',`${R(kg*0.3,1)} mg = ${F(kg*0.3/2,1)} mL (choque grave: ${F(kg*0.2/2,1)} mL)`],
      ['Cetamina (Indutor — Choque/Asma)','Amp 500 mg / 10 mL (50 mg/mL)','1,5 a 2 mg/kg EV lento (1ª escolha em choque séptico e broncoespasmo grave)',`${R(kg*1.5,0)}–${R(kg*2,0)} mg = ${F(kg*1.5/50,1)} a ${F(kg*2/50,1)} mL`],
      ['Propofol (Indutor — Status/Asma estável)','Amp 200 mg / 20 mL (10 mg/mL)','1,5 a 2 mg/kg EV (EVITAR se hipotenso; se usar, reduzir p/ 0,5–1 mg/kg)',`${R(kg*1.5,0)} mg = ${F(kg*1.5/10,1)} mL (reduzida: ${F(kg*0.75/10,1)} mL)`],
      ['Midazolam (Última opção na SRI)','Amp 15 mg / 3 mL ou 50 mg / 10 mL (5 mg/mL)','0,1 a 0,2 mg/kg (causa hipotensão importante e início lento — evitar se Etomidato/Cetamina disp.)',`${R(kg*0.15,1)} mg = ${F(kg*0.15/5,1)} mL (da amp 5 mg/mL)`],
      ['Succinilcolina (BNM Despolarizante)','Frasco 100 mg + 10 mL AD (10 mg/mL)','1,0 a 1,5 mg/kg EV bolus (ação 45s, dura 6–10 min). VER CONTRAINDICAÇÕES ABAIXO!',`${R(kg*1.2,0)} mg = ${F(kg*1.2/10,1)} mL (faixa ${F(kg*1/10,1)}–${F(kg*1.5/10,1)} mL)`],
      ['Rocurônio (BNM Não Despolarizante)','Amp 50 mg / 5 mL (10 mg/mL)','1,2 mg/kg EV bolus p/ SRI (ação 60s, dura 45–60 min — seguro na hipercalemia/queimado!)',`${R(kg*1.2,0)} mg = ${F(kg*1.2/10,1)} mL`]
    ];
    const copySriAd = `SRI ADULTO (${F(kg,1)} kg): Etomidato (2mg/mL) ${F(kg*0.3/2,1)} mL OU Cetamina (50mg/mL) ${F(kg*1.5/50,1)} mL + Rocurônio (10mg/mL) ${F(kg*1.2/10,1)} mL OU Succinilcolina (10mg/mL) ${F(kg*1.2/10,1)} mL. TOT ${A.sexo==='Mulher'?'7,0–7,5':'7,5–8,0'} mm a 21–23 cm na rima.`;

    return `
      <div class="pills">
        <button class="pill active" data-subtab="u4_iot_sri:ad">🩺 SRI Adulto${A.hasKg?` (${F(kg,1)} kg)`:""}</button>
        <button class="pill" data-subtab="u4_iot_sri:ped">👶 SRI Pediátrica &amp; Neonatal${P.hasKg?` (${F(P.kg,P.kg<5?2:1)} kg)`:""}</button>
      </div>
      ${ctx.renderAdBar('compact')}
      <div class="card">
        <div class="card-head">
          <h3>🫁 Sequência Rápida de Intubação (SRI) — Adulto</h3>
          <button class="btn-copy" onclick="doCopy(${ctx.regCopy(copySriAd,'SRI Adulto copiada!')})">📋 Copiar Doses</button>
        </div>
        <div class="alert blue" style="margin-top:0;">
          <strong>Dispositivos sugeridos (${A.sexo}):</strong> TOT c/ cuff <strong>${A.sexo==='Mulher'?'7,0 a 7,5 mm':'7,5 a 8,5 mm'}</strong> (fixação ~<strong>${A.sexo==='Mulher'?'20–21 cm':'22–23 cm'}</strong> na rima labial) • Lâmina Macintosh <strong>3 ou 4</strong> • Fio-guia + Bougie + Máscara Laríngea nº ${A.sexo==='Mulher'?'4':'4–5'} à mão • Capnografia / ausculta epigástrio → bases → ápices.
        </div>
        ${!A.hasKg ? `<div class="alert amber"><strong>⚠️ Informe o Peso Real (kg) na barra acima</strong> para exibir os volumes em mg e mL dos indutores e bloqueadores neuromusculares.</div>` : `<div class="tbl-wrap"><table class="med-tbl">
          <thead><tr><th>Etapa / Fármaco</th><th>Apresentação</th><th>Dose Padrão &amp; Pérola Clínica</th><th>Dose p/ ${F(kg,1)} kg</th></tr></thead>
          <tbody>${rows.map(r=>`<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td><td>${esc(r[2])}</td><td class="td-calc">${esc(r[3])}</td></tr>`).join('')}</tbody>
        </table></div>`}
        <div class="alert red">
          <strong>🚫 Contraindicações da Succinilcolina (usar Rocurônio 1,2 mg/kg!):</strong> Hipercalemia conhecida/suspeita (K⁺ &gt; 5,5 ou ECG alterado / DRC dialítica sem K recente), grande queimado (&gt;48–72h), politrauma/esmagamento muscular &gt;48h, rabdomiólise, AVC/TRM/imobilização prolongada (&gt;72h), distrofias musculares/ELA/Guillain-Barré/miastenia e história pessoal/familiar de Hipertermia Maligna.<br>
          <strong>⚠️ Pós-IOT Imediato:</strong> Se usou Rocurônio, iniciar sedoanalgesia contínua (Fentanil + Midazolam/Propofol) logo após confirmar o TOT para evitar despertar paralisado!
        </div>
      </div>`;
  }

  // MODO PEDIÁTRICO & NEONATAL
  const kg = P.kg;
  const suxMgKg = P.idadeAnos < 2 ? 2.0 : 1.2;
  const pedRows = [
    ['Push-Dose Adrenalina (se hipotenso)','1 mL Adr (1 mg/mL) + 99 mL SF 0,9% = 10 mcg/mL','1 mcg/kg (0,1 mL/kg da sol. 10 mcg/mL, máx 20 mcg = 2 mL) EV antes da indução',`${F(Math.min(2, kg*0.1),2)} mL (${R(Math.min(20, kg*1),1)} mcg)`],
    ['Atropina (se bradicardia / <1a c/ Sux)','Amp 0,25 mg/mL','0,02 mg/kg EV (SEM dose mínima de 0,1 mg; máx 0,5 mg/dose)',`${F(Math.min(0.5, kg*0.02),2)} mg = ${F(Math.min(2, kg*0.02/0.25),2)} mL`],
    ['Fentanil (Analgesia / RN eletiva)','Amp 50 mcg/mL (diluir 1 mL + 9 mL SF = 5 mcg/mL em RN/lactente!)','1 a 2 mcg/kg EV LENTO em 1–2 min (bolus rápido causa rigidez torácica!)',`Puro (50mcg/mL): ${F(kg*1.5/50,2)} mL | Diluído (5mcg/mL): ${F(kg*1.5/5,2)} mL (${R(kg*1.5,1)} mcg)`],
    ['Cetamina (1ª escolha Choque/Asma)','Amp 50 mg/mL','1,5 a 2 mg/kg EV lento (preserva PA e broncodilata)',`${F(kg*2,1)} mg = ${F(kg*2/50,2)} mL (faixa ${F(kg*1.5/50,2)}–${F(kg*2/50,2)} mL)`],
    ['Etomidato (>2a estável/TCE)','Amp 2 mg/mL','0,3 mg/kg EV (EVITAR no choque séptico pediátrico por bloqueio da 11β-hidroxilase adrenal!)', P.isNeo ? 'Evitar em RN (preferir Fentanil/Cetamina)' : `${F(kg*0.3,1)} mg = ${F(kg*0.3/2,2)} mL`],
    ['Midazolam (Status convulsivo estável)','Amp 5 mg/mL','0,1 a 0,2 mg/kg EV (evitar como indutor único no choque)',`${F(kg*0.15,2)} mg = ${F(kg*0.15/5,2)} mL`],
    ['Rocurônio (BNM 1ª escolha Ped)','Amp 10 mg/mL','1,0 a 1,2 mg/kg EV bolus (ação ~60s)',`${F(kg*1.2,1)} mg = ${F(kg*1.2/10,2)} mL`],
    ['Succinilcolina (uso restrito em Ped)','100 mg + 10 mL AD = 10 mg/mL',`${suxMgKg} mg/kg EV (<2a: 2 mg/kg + considerar Atropina prévia; CI em miopatia oculta/hiperK!)`,`${F(kg*suxMgKg,1)} mg = ${F(kg*suxMgKg/10,2)} mL`]
  ];
  const lamPed = P.isNeo ? (kg < 1.5 ? 'Miller 00 ou 0 reta' : 'Miller 0 ou 1 reta') : (P.idadeAnos < 2 ? 'Miller 1 reta' : (P.idadeAnos < 8 ? '2 reta ou curva' : '2–3 curva'));

  return `
    <div class="pills">
      <button class="pill" data-subtab="u4_iot_sri:ad">🩺 SRI Adulto${A.hasKg?` (${F(A.kg,1)} kg)`:""}</button>
      <button class="pill active" data-subtab="u4_iot_sri:ped">👶 SRI Pediátrica &amp; Neonatal${P.hasKg?` (${F(kg,kg<5?2:1)} kg)`:""}</button>
    </div>
    ${ctx.renderPedBar(false)}
    <div class="card">
      <h3>👶 Sequência Rápida de Intubação — Pediátrica &amp; Neonatal (${P.faixa})</h3>
      <div class="alert blue" style="margin-top:0;">
        <strong>TOT c/ cuff (preferencial PALS, pressão cuff &le;20–25 cmH₂O):</strong> <strong>${P.totCuff}</strong> • <strong>TOT s/ cuff:</strong> ${P.totSem} • <strong>Fixação no lábio:</strong> <strong>${P.totFix}</strong> • <strong>Lâmina:</strong> <strong>${lamPed}</strong> • <strong>Posicionamento:</strong> ${P.idadeAnos < 2 ? 'Coxim sob os ombros/interescapular (occipital proeminente!)' : 'Coxim occipital leve (posição olfativa)'}.
      </div>
      ${!P.hasKg ? `<div class="alert amber"><strong>⚠️ Informe o Peso (kg ou gramas) e a Idade na barra acima</strong> para exibir os volumes calculados de SRI Pediátrica/Neonatal.</div>` : `<div class="tbl-wrap"><table class="med-tbl">
        <thead><tr><th>Fármaco</th><th>Apresentação / Diluição Segura</th><th>Dose por Peso &amp; Alerta</th><th>Volume p/ ${F(kg,kg<5?2:1)} kg</th></tr></thead>
        <tbody>${pedRows.map(r=>`<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td><td>${esc(r[2])}</td><td class="td-calc">${esc(r[3])}</td></tr>`).join('')}</tbody>
      </table></div>`}
    </div>`;
}

// ===== ESTADO PERSISTENTE DO LÍDER DINÂMICO (ACLS & PALS) + CAUSAS REVERSÍVEIS (5H/6H & 5T) =====
function makeDefaultLeaderState(defaultCause){
  return {
    rhythm: 'none',
    shocks: 0,
    cves: 0,
    epiCount: 0,
    lastEpiSec: null,
    amioCount: 0,
    lidoCount: 0,
    atroCount: 0,
    adenoCount: 0,
    totInstalled: false,
    ivIoReady: false,
    o2HighFlow: false,
    etco2Ready: false,
    selCause: defaultCause || '',
    log: []
  };
}

const RCP_LEADER = {
  acls: makeDefaultLeaderState(''),
  pals: makeDefaultLeaderState(''),
  refCauseAd: '',
  refCausePed: ''
};

function nowHHMMSS(){
  const d = new Date();
  const p = n => String(n).padStart(2, '0');
  return `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
}

function addLeaderLog(scope, msg, ctx){
  const st = RCP_LEADER[scope];
  if (!st) return;
  const tSnap = (ctx && ctx.timer) ? ctx.timer.getState() : { sec: 0 };
  const mmss = (ctx && ctx.timer) ? ctx.timer.fmtMMSS(tSnap.sec) : '00:00';
  st.log.unshift({ clock: nowHHMMSS(), rcp: mmss, msg });
}

// Base de conhecimento clicável dos 5H/5T (Adulto) e 6H/5T (Pediatria — inclui Hipoglicemia!)
function getReversibleCausesDB(isPed, ctx){
  const { F, R } = ctx;
  if (isPed) {
    const P = ctx.getPed();
    const kg = P.kg;
    const sg10Ml = P.isNeo ? F(kg * 2, 1) : R(Math.min(250, kg * 5), 0);
    const bicTxt = P.isNeo
      ? `${F(kg, 1)} mL de NaHCO₃ 8,4% + ${F(kg, 1)} mL de Água Destilada (= ${F(kg * 2, 1)} mL a 4,2%) EV lento`
      : `${R(Math.min(50, kg * 1), 0)} mL de NaHCO₃ 8,4% (1 mEq/kg, máx 50 mEq) EV lento`;
    const caGluMl = F(Math.min(20, kg * 0.6), 1);
    const insRegUi = F(Math.min(10, kg * 0.1), 2);
    const naloxMg = F(Math.min(2, kg * 0.1), 2);
    const naloxMl = F(Math.min(5, (kg * 0.1) / 0.4), 2);
    const drenoFr = kg < 5 ? '10–12 Fr' : (kg < 15 ? '14–16 Fr' : (kg < 30 ? '18–20 Fr' : '22–28 Fr'));

    return [
      {
        id:'hipoxia', grp:'6H', lbl:'Hipóxia',
        susp:'Principal causa de bradicardia e PCR em pediatria! Cianose, obstrução de VA, broncoespasmo, aspiração, deslocamento ou obstrução do TOT.',
        inv:'Checar expansão torácica bilateral, ausculta epigástrica/axilar, oximetria, capnografia e mnemônico DOPE se intubado (Deslocamento, Obstrução, Pneumotórax, Equipamento).',
        cond:[
          `Abrir e alinhar via aérea (coxim suboccipital em maiores / sob ombros no lactente), aspirar secreções e ventilar c/ BVM + reservatório O₂ 15 L/min (FiO₂ 100%).`,
          `Se falha ventilatória ou necessidade de VA definitiva: TOT c/ cuff ${P.totCuff} (fixação ${P.totFix}); após TOT, ventilar 1× a cada 2–3 seg (20–30 irpm — NÃO hiperventilar!).`
        ]
      },
      {
        id:'hipovolemia', grp:'6H', lbl:'Hipovolemia',
        susp:'História de diarreia/vômitos (GECA), trauma/hemorragia, queimadura, poliúria (CAD) ou choque séptico/anafilático/dengue; veias colabadas e VCI fina ao POCUS.',
        inv:'Avaliar perdas externas/ocultas, E-FAST abdominal/pleural, tempo de enchimento capilar, Hb/Ht e lactato.',
        cond:[
          `Cristaloide isotônico aquecido (SF 0,9% ou Ringer Lactato) em bolus rápido EV/IO: 20 mL/kg = ${P.exp20} mL em 5–10 min (repetir até 40–60 mL/kg reavaliando estertores e fígado).`,
          `Se suspeita de disfunção miocárdica / miocardite / RN: alíquota cautelosa de 10 mL/kg = ${P.exp10} mL.`,
          `Se choque hemorrágico / trauma refratário: Concentrado de Hemácias O negativo 10–15 mL/kg = ${R(kg * 10, 0)} a ${R(kg * 15, 0)} mL + controle do sangramento.`
        ]
      },
      {
        id:'hipoglicemia', grp:'6H', lbl:'Hipoglicemia (6º H Ped)',
        susp:'Reserva hepática de glicogênio reduzida em RN e lactentes! Jejum, sepse, hepatopatia, hiperinsulinismo ou intoxicação.',
        inv:'Dosar HGT capilar/venoso IMEDIATAMENTE em toda criança grave ou em PCR! Critério de correção: RN < 45 mg/dL | Lactente/Criança < 60–70 mg/dL.',
        cond:[
          `Usar SORO GLICOSADO 10% (100 mg/mL — NUNCA fazer Glicose 50% pura em veia periférica pediátrica pelo risco de flebite/necrose e rebote!):`,
          P.isNeo
            ? `Dose RN (2 mL/kg de SG 10% = 200 mg/kg): administrar ${sg10Ml} mL de SG 10% EV/IO lento, seguido de manutenção c/ VIG 5–8 mg/kg/min.`
            : `Dose Pediátrica (5 mL/kg de SG 10% = 0,5 g/kg): administrar ${sg10Ml} mL de SG 10% EV/IO em bolus lento (Alternativa diluída: 2 mL/kg de SG 25% = ${R(Math.min(100, kg * 2), 0)} mL).`,
          `Repetir HGT após 15 min e manter aporte contínuo de glicose.`
        ]
      },
      {
        id:'acidose', grp:'6H', lbl:'Hidrogênio (Acidose)',
        susp:'CAD grave, diarreia grave, choque prolongado, erro inato do metabolismo, insuficiência renal ou intoxicação por salicilato/tricíclico.',
        inv:'Gasometria arterial/venosa (pH, pCO₂, HCO₃⁻, Base Excess, Lactato) e ânion gap.',
        cond:[
          `1º Garantir ventilação alveolar efetiva (eliminar CO₂ — o bicarbonato gera CO₂ e agrava acidose intracelular se não houver ventilação!).`,
          `Se acidose metabólica grave refratária (pH < 7,10), hipercalemia ou intoxicação tricíclica: Bicarbonato de Sódio 1 mEq/kg = ${bicTxt} (lavar a via com SF antes e depois — inativa catecolaminas e precipita com cálcio!).`
        ]
      },
      {
        id:'potassio', grp:'6H', lbl:'Hiper / Hipocalemia',
        susp:'DRC/LRA, lise tumoral, rabdomiólise, succinilcolina em miopata/queimado, hemotransfusão maciça (HiperK: QRS alargado/onda T apiculada) ou diarreia/diurético/CAD (HipoK: onda U/Torsades).',
        inv:'Gasometria com eletrólitos rápidos (K⁺, Ca²⁺ iônico) e traçado de ECG.',
        cond:[
          `HIPERCALEMIA GRAVE / PCR: 1) Estabilizar membrana: Gluconato de Cálcio 10% (100 mg/mL) 0,5–1 mL/kg = ${caGluMl} mL (máx 10–20 mL) EV em 3–5 min; 2) Bicarbonato: ${bicTxt}; 3) Shift: Insulina Regular ${insRegUi} UI (0,1 UI/kg) + ${R(Math.min(250, kg * 5), 0)} mL de SG 10% EV em 15–30 min.`,
          `HIPOCALEMIA GRAVE EM PCR / ARRITMIA MALIGNA: Sulfato de Magnésio 50% 25–50 mg/kg = ${R(Math.min(2000, kg * 50), 0)} mg (${F(Math.min(4, (kg * 50) / 500), 2)} mL) diluído EV lento + reposição cautelosa de KCl diluído em BIC sob monitorização contínua.`
        ]
      },
      {
        id:'hipotermia', grp:'6H', lbl:'Hipotermia',
        susp:'Afogamento, exposição ambiental fria, RN/lactente despido na sala de emergência ou infusão rápida de fluidos frios (T central < 35°C; grave < 30°C).',
        inv:'Termômetro central (esofágico/retal). Abaixo de 30°C o miocárdio pode ser refratário a drogas e choques.',
        cond:[
          `Retirar roupas úmidas, manta térmica de ar forçado, foco radiante, aquecer gases do ventilador e infundir apenas cristaloides aquecidos (38–40°C).`,
          `Se T < 30°C: limitar choques iniciais e espaçar/evitar acúmulo de drogas vasoativas até T ≥ 30°C; se refratária, lavagem cavitária aquecida / ECMO. Não declarar óbito antes de reaquecer (≥ 32–35°C)!`
        ]
      },
      {
        id:'tensao', grp:'5T', lbl:'Tensão (Pneumotórax)',
        susp:'Ventilação mecânica/BVM com alta pressão, trauma torácico, asma grave, acesso central: queda súbita da SpO₂/PA, assimetria torácica, MV abolido unilateral, hipertimpanismo e aumento da resistência à bolsa.',
        inv:'Diagnóstico CLÍNICO imediato + POCUS pulmonar em segundos (ausência de lung sliding / sinal da estratosfera). NUNCA aguardar RX!',
        cond:[
          `Toracocentese descompressiva IMEDIATA com jelco calibroso (14G–18G) no 2º espaço intercostal (linha hemiclavicular) OU 4º/5º EIC (linha axilar anterior), sempre na BORDA SUPERIOR da costela inferior.`,
          `Em seguida, realizar Drenagem Pleural em selo d'água no 5º EIC LAA/LAM (dreno estimado p/ ${F(kg, 1)} kg: ${drenoFr}).`
        ]
      },
      {
        id:'tamponamento', grp:'5T', lbl:'Tamponamento Cardíaco',
        susp:'Trauma penetrante/contuso, pós-operatório cardíaco, pericardite/uremia ou cateter central intracardíaco (perfuração em RN/lactente!). Tríade de Beck / AESP de complexos baixos.',
        inv:'POCUS cardíaco (janela subxifoide em <10s): derrame pericárdico circunferencial com colabamento diastólico de VD/AD.',
        cond:[
          `Expansão volêmica rápida (${P.exp20} mL SF/RL) para aumentar pré-carga + Pericardiocentese de emergência guiada por USG (ou via subxifoide direcionada ao ombro esquerdo a 30–45°).`,
          `No trauma penetrante em PCR: toracotomia de reanimação se equipe cirúrgica habilitada presente.`
        ]
      },
      {
        id:'toxinas', grp:'5T', lbl:'Toxinas / Intoxicação',
        susp:'Ingestão acidental doméstica (comprimidos dos avós, produtos, plantas), erro de medicação hospitalar ou tentativa em adolescente.',
        inv:'Checar pupilas, QRS/QTc no ECG, HGT, gasometria e história/embalagens.',
        cond:[
          `Opioides (miose + apneia): Naloxona (0,4 mg/mL) 0,1 mg/kg = ${naloxMg} mg (${naloxMl} mL, máx 2 mg) EV/IO/IM.`,
          `Antidepressivo Tricíclico (QRS > 100 ms): Bicarbonato de Sódio 1–2 mEq/kg (${bicTxt}) até estreitar QRS.`,
          `Beta-bloqueador / Bloq. Canal Cálcio: Gluconato de Cálcio 10% ${caGluMl} mL + Glucagon (0,05 mg/kg) + Insulina alta dose (1 UI/kg/h) c/ glicose.`,
          `Anestésico Local (cardiotoxicidade): Emulsão Lipídica 20% 1,5 mL/kg = ${F(kg * 1.5, 1)} mL EV em bolus + 0,25 mL/kg/min.`
        ]
      },
      {
        id:'tep', grp:'5T', lbl:'Trombose Pulmonar (TEP)',
        susp:'Adolescente (ACO, gestação, trombofilia), cateter venoso central prolongado, neoplasia, síndrome nefrótica ou pós-operatório ortopédico.',
        inv:'POCUS cardíaco: dilatação aguda grave de VD (VD > VE), septo paradoxal em "D" e trombo visível / TVP femoral.',
        cond:[
          `Em PCR por TEP maciço confirmado/altamente provável: Trombólise de resgate com Alteplase (rtPA) 0,5–0,6 mg/kg = ${F(Math.min(50, kg * 0.5), 1)} mg EV em 15 min (máx adulto 50 mg em bolus) + manter RCP por pelo menos 60–90 min após o fibrinolítico!`
        ]
      },
      {
        id:'coronaria', grp:'5T', lbl:'Trombose Coronariana / Cardiopatia',
        susp:'Doença de Kawasaki (aneurismas coronarianos), origem anômala da coronária esquerda (ALCAPA — choro/choque às mamadas), miocardite viral fulminante, cardiopatia congênita obstrutiva ou intoxicação por simpatomiméticos.',
        inv:'ECG 12 derivações pós-RCE, POCUS (contratilidade global muito reduzida na miocardite!), Troponina e BNP.',
        cond:[
          `Em RN com suspeita de cardiopatia crítica canal-dependente (choque no 1º mês): iniciar Prostaglandina E1 (Alprostadil) 0,05–0,1 mcg/kg/min imediatamente!`,
          `Na miocardite fulminante: evitar bolus repetidos grandes de volume (piora congestão!) → suporte inotrópico precoce (Adrenalina / Milrinona) e acionar ECMO/Cardiologia.`
        ]
      }
    ];
  }

  // ADULTO — 5H e 5T
  const A = ctx.getAd();
  const kg = A.kg;
  const bicAdMeq = R(kg * 1, 0);
  return [
    {
      id:'hipovolemia', grp:'5H', lbl:'Hipovolemia',
      susp:'Hemorragia digestiva (HDA/HDB), trauma, rotura de aneurisma de aorta/gravidez ectópica rota, queimadura, sepse ou perdas GI severas. Taquicardia prévia → AESP estreita e rápida; VCI colabada ao POCUS.',
      inv:'POCUS (E-FAST p/ líquido livre + VCI colabada + aorta abdominal), toque retal/SNG se suspeita GI, Hb/Ht/lactato.',
      cond:[
        `2 acessos calibrosos (14G–16G) ou IO → Cristaloide aquecido (RL/SF) 500–1.000 mL aberto sob pressão.`,
        `Se etiologia hemorrágica: acionar Protocolo de Transfusão Maciça (1:1:1 CH : PFC : Plaquetas) + Ácido Tranexâmico 1 g EV em 10 min + controle cirúrgico/endoscópico imediato.`
      ]
    },
    {
      id:'hipoxia', grp:'5H', lbl:'Hipóxia',
      susp:'Asfixia, broncoespasmo grave, DPOC, pneumonia/SDRA, obstrução de via aérea, intubação esofágica ou seletiva.',
      inv:'Checar ventilação bilateral, capnografia em onda (ausência de curva = TOT no esôfago até prova em contrário!) e mnemônico DOPE.',
      cond:[
        `Oxigenação a 100% (15 L/min) + garantir via aérea pérvia (BVM com cânula orofaríngea a 2 mãos → TOT/Máscara Laríngea).`,
        `Após via aérea avançada: 1 ventilação a cada 6 segundos (10/min), evitando hiperventilação e auto-PEEP (na asma grave em PCR: desconectar brevemente o tubo e comprimir o tórax p/ esvaziar aprisionamento aéreo!).`
      ]
    },
    {
      id:'acidose', grp:'5H', lbl:'Hidrogênio (Acidose)',
      susp:'Cetoacidose diabética (CAD), uremia/DRC sem diálise, sepse grave/acidose lática, intoxicação por metanol/etilenoglicol/salicilato.',
      inv:'Gasometria arterial/venosa + eletrólitos + HGT (aproveitar p/ descartar hipoglicemia grave: se HGT < 70 mg/dL, fazer 40 mL de Glicose 50% EV!).',
      cond:[
        `Garantir ventilação adequada; se acidose metabólica grave prévia confirmada (pH < 7,10), hipercalemia ou intoxicação por tricíclico/salicilato: Bicarbonato de Sódio 8,4% (1 mEq/mL) 1 mEq/kg = ${bicAdMeq} mL EV lento (+ flush SF).`
      ]
    },
    {
      id:'potassio', grp:'5H', lbl:'Hiper / Hipocalemia',
      susp:'DRC dialítica (faltou sessão!), IECA/BRA + espironolactona, rabdomiólise, esmagamento (HiperK: QRS muito largo/sinusoidal) ou diuréticos/vômitos/etilismo (HipoK: TV polimórfica/FV).',
      inv:'Gasometria com K⁺ rápido; fístula arteriovenosa no braço é pista imediata de paciente dialítico!',
      cond:[
        `HIPERCALEMIA EM PCR: 1) Cloreto de Cálcio 10% 5–10 mL OU Gluconato de Cálcio 10% 15–30 mL (1,5–3 amp) EV em 2–5 min; 2) Bicarbonato de Sódio 8,4% 50 mEq (50 mL) EV; 3) Insulina Regular 10 UI + 50g Glicose (100 mL Glicose 50%) EV; preparar hemodiálise pós-RCE.`,
        `HIPOCALEMIA GRAVE EM PCR: Sulfato de Magnésio 2 g (4 mL MgSO₄ 50%) EV em 1–2 min + reposição controlada de KCl em acesso central/BIC.`
      ]
    },
    {
      id:'hipotermia', grp:'5H', lbl:'Hipotermia',
      susp:'Afogamento em água fria, pessoa em situação de rua/exposição ao frio, intoxicação sedativa com imobilidade prolongada (T central < 30–35°C).',
      inv:'Termometria central (esofágica/vesical/retal).',
      cond:[
        `Reaquecimento ativo externo (manta térmica) e interno (soro aquecido 40°C, gases aquecidos, lavagem pleural/peritoneal aquecida ou ECMO se T < 28–30°C).`,
        `Se T < 30°C: dar no máx 1–3 choques e aguardar reaquecimento ≥ 30°C para repetir drogas vasoativas; manter RCP até reaquecer ("ninguém está morto até estar quente e morto").`
      ]
    },
    {
      id:'tensao', grp:'5T', lbl:'Tensão (Pneumotórax)',
      susp:'Trauma torácico, pós-punção subclávia/jugular, DPOC/asma bolhosa em VM: AESP súbita, turgência jugular, desvio contralateral da traqueia, enfisema subcutâneo e MV abolido unilateral.',
      inv:'Clínica soberana + POCUS pulmonar rápido (ausência de deslizamento pleural / barcode sign). NÃO esperar RX!',
      cond:[
        `Descompressão imediata com agulha grossa/jelco 14G longo no 5º espaço intercostal (linha axilar anterior/média) ou 2º EIC (linha hemiclavicular), borda superior da costela (ou toracostomia digital se em VM) → seguida de Drenagem Torácica 28–32 Fr em selo d'água.`
      ]
    },
    {
      id:'tamponamento', grp:'5T', lbl:'Tamponamento Cardíaco',
      susp:'Trauma torácico penetrante, dissecção de aorta tipo A, pós-IAM (rotura parede livre), pós-pericardiotomia/CATE, neoplasia ou uremia.',
      inv:'POCUS subxifoide durante a pausa de <10s ou compressão: derrame pericárdico com colapso de câmaras direitas e VCI pletórica.',
      cond:[
        `Pericardiocentese de emergência guiada por POCUS (ou subxifoide mirando ombro esquerdo a 30–45° aspirando continuamente — retirar 20–50 mL já pode restaurar débito!) + volume EV. Se trauma penetrante ou dissecção tipo A: cirurgia/toracotomia imediata.`
      ]
    },
    {
      id:'toxinas', grp:'5T', lbl:'Toxinas / Intoxicação',
      susp:'História de superdosagem, frascos vazios, paciente jovem sem comorbidades, bradicardia refratária, QRS largo ou hipóxia por hipoventilação.',
      inv:'ECG (QRS > 100 ms = bloqueio canal Na⁺/tricíclico; QTc longo), pupilas, HGT e gasometria.',
      cond:[
        `Tricíclicos / Bloq. Na⁺: Bicarbonato de Sódio 8,4% 1–2 mEq/kg (${bicAdMeq}–${bicAdMeq * 2} mL) EV em bolus repetidos até QRS < 100 ms e pH 7,45–7,55.`,
        `Opioides: Naloxona 0,4 a 2 mg EV/IO/IM/IN.`,
        `Beta-bloq / BCC: Gluconato de Cálcio 10% 30 mL (ou CaCl₂ 10% 10 mL) + Glucagon 5 mg EV + Insulina Regular 1 UI/kg bolus (${R(kg, 0)} UI) + 1 UI/kg/h c/ glicose.`,
        `Anestésico Local (LAST): Emulsão Lipídica 20% 1,5 mL/kg (${R(kg * 1.5, 0)} mL) bolus EV + 0,25 mL/kg/min.`
      ]
    },
    {
      id:'tep', grp:'5T', lbl:'Trombose Pulmonar (TEP)',
      susp:'Dispneia súbita/dor pleurítica pré-parada, pós-operatório, imobilização, câncer, TVP conhecida, AESP com hipóxia refratária e turgência jugular.',
      inv:'POCUS cardíaco: VD severamente dilatado (VD/VE > 1), achatamento septal ("D-shape") e/ou trombo em trânsito / TVP em femorais/poplíteas.',
      cond:[
        `Trombólise empírica intra-PCR: Alteplase (rtPA) 50 mg EV em bolus (pode repetir +50 mg após 15 min se sem RCE) OU Tenecteplase bolus ajustado ao peso (${kg < 60 ? '30 mg' : (kg < 70 ? '35 mg' : (kg < 80 ? '40 mg' : (kg < 90 ? '45 mg' : '50 mg')))}).`,
        `CRÍTICO: após administrar o trombolítico na PCR, MANTER RCP DE ALTA QUALIDADE POR PELO MENOS 60 A 90 MINUTOS para o fármaco circular e lisar o êmbolo!`
      ]
    },
    {
      id:'coronaria', grp:'5T', lbl:'Trombose Coronariana (IAM)',
      susp:'Causa mais comum de FV/TVsp no adulto! Dor torácica/epigástrica/dispneia prévia, fatores de risco cardiovascular ou ritmo inicial chocável.',
      inv:'Assim que obtiver RCE: realizar ECG de 12 derivações IMEDIATAMENTE (+ V3R/V4R e V7–V9 se suspeita VD/posterior) e POCUS (acinesia segmentar).',
      cond:[
        `Durante a PCR: desfibrilação precoce + RCP de alta qualidade + Adrenalina/Amiodarona (trombólise rotineira intra-PCR p/ IAM isolado não é recomendada, exceto se suspeita forte de TEP ou impossibilidade absoluta de CATE com supra prévio documentado).`,
        `Pós-RCE imediato: se IAMCSST (ou instabilidade elétrica/hemodinâmica suspeita de oclusão coronariana aguda) → acionar Hemodinâmica p/ Angioplastia Primária imediata mesmo se paciente comatoso!`
      ]
    }
  ];
}

function renderInteractiveCausesSection(isPed, ctx, selectedId, actionName, logScope){
  const list = getReversibleCausesDB(isPed, ctx);
  const hs = list.filter(x => x.grp.endsWith('H'));
  const ts = list.filter(x => x.grp === '5T');
  const sel = list.find(x => x.id === selectedId) || null;
  const { esc } = ctx;

  return `
    <div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--line);">
      <div style="font-weight:800;font-size:13.8px;color:var(--heading);margin-bottom:6px;">
        ${isPed ? 'Causas Reversíveis Pediátricas — 6H (inclui Hipoglicemia!) e 5T' : 'Causas Reversíveis — 5H e 5T'} <span class="muted" style="font-weight:600;">(Toque na hipótese suspeita p/ abrir investigação e conduta calculada)</span>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px;">
        ${hs.map(c => `<button class="pill ${selectedId===c.id?'active':''}" style="min-height:30px;padding:4px 10px;font-size:12.2px;" data-action="${actionName}" data-cid="${c.id}"><b>H:</b> ${esc(c.lbl)}</button>`).join('')}
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        ${ts.map(c => `<button class="pill ${selectedId===c.id?'active':''}" style="min-height:30px;padding:4px 10px;font-size:12.2px;" data-action="${actionName}" data-cid="${c.id}"><b>T:</b> ${esc(c.lbl)}</button>`).join('')}
      </div>
      ${sel ? `
        <div class="res-box" style="margin-top:10px;border-left:4px solid var(--banner-bd);">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
            <strong style="font-size:14.8px;color:var(--heading);">${esc(sel.grp)} — ${esc(sel.lbl)}: Algoritmo de Investigação &amp; Conduta</strong>
            <div style="display:flex;gap:6px;">
              ${logScope ? `<button class="btn-primary btn-sm" data-action="u4-ldr-log-cause" data-scope="${logScope}" data-lbl="${esc(sel.lbl)}">+ Registrar na Folha RCP</button>` : ''}
              <button class="btn-outline btn-sm" data-action="${actionName}" data-cid="">Fechar</button>
            </div>
          </div>
          <div class="kv-row"><b>Quando Suspeitar:</b> ${esc(sel.susp)}</div>
          <div class="kv-row"><b>Investigação Rápida à Beira-Leito:</b> ${esc(sel.inv)}</div>
          <div class="kv-row" style="margin-bottom:0;"><b>Conduta / Tratamento Imediato:</b>
            <ul class="tight" style="margin-top:4px;">${sel.cond.map(ln => `<li><b>${esc(ln)}</b></li>`).join('')}</ul>
          </div>
        </div>
      ` : ''}
    </div>`;
}

// Atualizador DOM em tempo real (1 seg) dos relógios do Líder Dinâmico sem perder foco!
function updateLeaderLiveDom(snap){
  const elTot = document.getElementById('rcpLdrTotal');
  if (!elTot) return;
  const scope = elTot.dataset.scope || 'acls';
  const st = RCP_LEADER[scope];
  const fmt = window.MB_TIMER ? window.MB_TIMER.fmtMMSS : (s => '00:00');

  elTot.textContent = fmt(snap.sec);
  const elCyc = document.getElementById('rcpLdrCycle');
  const dispCyc = snap.cycleDue ? snap.cycleSec : (snap.cycleSec % 120);
  if (elCyc) {
    elCyc.textContent = `Ciclo #${snap.cycleNum} • ${fmt(dispCyc)} / 02:00`;
    elCyc.style.color = (snap.cycleDue || dispCyc >= 105) ? 'var(--red)' : 'var(--heading)';
  }
  const elBar = document.getElementById('rcpLdrBarFill');
  if (elBar) {
    const pct = Math.min(100, Math.round((dispCyc / 120) * 100));
    elBar.style.width = pct + '%';
    elBar.style.background = snap.cycleDue ? '#DC2626' : (dispCyc >= 105 ? '#D97706' : '#047857');
  }
  const elBanner = document.getElementById('rcpLdrAlert');
  if (elBanner) {
    if (snap.cycleDue) {
      elBanner.className = 'alert red';
      elBanner.innerHTML = '<strong>🔔 02:00 DO CICLO COMPLETOS!</strong> PAUSA &lt; 10s: <strong>1. OLHE O MONITOR / PULSO</strong> e clique no ritmo abaixo → <strong>2. CHOQUE SE FV/TV</strong> → <strong>3. RETOMAR COMPRESSÕES</strong> → <strong>4. DROGA!</strong>';
    } else if (dispCyc >= 105 && snap.running) {
      elBanner.className = 'alert amber';
      elBanner.innerHTML = `<strong>⏳ FALTAM ${Math.max(0, 120 - dispCyc)}s PARA FECHAR 2 MINUTOS:</strong> preparar troca do socorrista das compressões e pré-carregar desfibrilador se ritmo anterior chocável!`;
    } else if (snap.running) {
      elBanner.className = 'alert green';
      elBanner.innerHTML = `<strong>RCP EM ANDAMENTO:</strong> Metrônomo 110 bpm <b>${snap.metroOn && snap.soundOn ? 'ATIVO (tic-tic)' : 'SILENCIADO'}</b> • Compressões fortes e rápidas (100–120/min), retorno completo do tórax e pausas &lt; 10s.`;
    } else {
      elBanner.className = 'alert blue';
      elBanner.innerHTML = '<strong>PRONTO PARA LIDERAR:</strong> confira o peso do paciente acima e toque no <strong>Ritmo Inicial do Monitor</strong> abaixo (ou em Iniciar RCP) para ligar o cronômetro + metrônomo 110 bpm.';
    }
  }
  const elEpi = document.getElementById('rcpLdrEpiClock');
  if (elEpi && st) {
    if (st.lastEpiSec == null) {
      elEpi.textContent = 'Adrenalina: nenhuma dose registrada';
      elEpi.className = 'badge gray';
    } else {
      const diff = Math.max(0, snap.sec - st.lastEpiSec);
      if (diff >= 180) {
        elEpi.textContent = `🚨 Última Adrenalina há ${fmt(diff)} (≥3 min: FAZER NOVA DOSE!)`;
        elEpi.className = 'badge red';
      } else if (diff >= 150) {
        elEpi.textContent = `⏳ Última Adrenalina há ${fmt(diff)} (preparar próxima p/ 03:00)`;
        elEpi.className = 'badge amber';
      } else {
        elEpi.textContent = `Última Adrenalina (#${st.epiCount}) há ${fmt(diff)} (próx. 3–5 min)`;
        elEpi.className = 'badge green';
      }
    }
  }
}

if (window.MB_TIMER && window.MB_TIMER.subscribe) {
  window.MB_TIMER.subscribe(updateLeaderLiveDom);
} else {
  window.addEventListener('DOMContentLoaded', () => {
    if (window.MB_TIMER && window.MB_TIMER.subscribe) window.MB_TIMER.subscribe(updateLeaderLiveDom);
  });
}

// Renderizador unificado do Painel Líder Dinâmico (ACLS Adulto & PALS Pediátrico)
function renderDynamicCodeLeader(scope, ctx){
  const isPed = scope === 'pals';
  const st = RCP_LEADER[scope];
  const { F, R, esc } = ctx;
  const tSnap = ctx.timer ? ctx.timer.getState() : { running:false, sec:0, cycleSec:0, cycleNum:1, cycleDue:false, metroOn:true, soundOn:true };
  const fmt = ctx.timer ? ctx.timer.fmtMMSS : (s => '00:00');
  const dispCyc = tSnap.cycleDue ? tSnap.cycleSec : (tSnap.cycleSec % 120);
  const pct = Math.min(100, Math.round((dispCyc / 120) * 100));

  const P = isPed ? ctx.getPed() : null;
  const A = !isPed ? ctx.getAd() : null;
  const hasLdrKg = isPed ? P.hasKg : A.hasKg;
  const kg = isPed ? P.kg : A.kg;
  const wLbl = hasLdrKg ? `${F(kg, isPed && kg < 5 ? 2 : 1)} kg` : (isPed ? 'informe o peso acima!' : 'peso não informado (doses fixas ACLS ativas)');

  // Cálculos de cargas e doses para o peso atual
  const jDefib1 = isPed ? R(Math.min(200, kg * 2), 0) : 200;
  const jDefib2 = isPed ? R(Math.min(200, kg * 4), 0) : 200;
  const jDefib3 = isPed ? R(Math.min(200, kg * 6), 0) : 200;
  const jDefibMax = isPed ? R(Math.min(200, kg * 10), 0) : 200;
  const nextShockNum = st.shocks + 1;
  const nextShockJ = isPed ? (nextShockNum === 1 ? jDefib1 : (nextShockNum === 2 ? jDefib2 : jDefib3)) : 200;

  const adrTxt = isPed
    ? `${F(Math.min(1, kg * 0.01), 2)} mg = ${F(Math.min(10, kg * 0.1), 2)} mL da solução 1:10.000 (1 mL Adr + 9 mL SF) EV/IO (+ flush 5–10 mL SF)`
    : `1 mg (1 mL da ampola 1 mg/mL) EV/IO (+ flush 20 mL SF)`;
  const amio1Txt = isPed
    ? `${R(Math.min(300, kg * 5), 0)} mg = ${F(Math.min(6, (kg * 5) / 50), 2)} mL (amp 50 mg/mL — 5 mg/kg bolus; máx 3 doses)`
    : `300 mg = 6 mL (2 ampolas de 150 mg/3 mL) EV/IO em bolus`;
  const amio2Txt = isPed
    ? `${R(Math.min(300, kg * 5), 0)} mg = ${F(Math.min(6, (kg * 5) / 50), 2)} mL (2ª/3ª dose de 5 mg/kg; teto acumulado 15 mg/kg)`
    : `150 mg = 3 mL (1 ampola de 150 mg/3 mL — 2ª dose) EV/IO em bolus`;
  const lidoTxt = isPed
    ? `${F(Math.min(100, kg * 1), 1)} mg = ${F(Math.min(5, (kg * 1) / 20), 2)} mL de Lidocaína 2% s/ vaso (1 mg/kg)`
    : `${R(kg * 1.2, 0)} mg = ${F((kg * 1.2) / 20, 1)} mL de Lidocaína 2% s/ vaso (1–1,5 mg/kg; 2ª dose 0,5–0,75 mg/kg)`;
  const mgso4Txt = isPed
    ? `${R(Math.min(2000, kg * 50), 0)} mg = ${F(Math.min(4, (kg * 50) / 500), 2)} mL de MgSO₄ 50% diluído EV (25–50 mg/kg, máx 2 g)`
    : `2 g = 4 mL de MgSO₄ 50% (ou 20 mL de MgSO₄ 10%) diluído em 10 mL SG5%/SF EV`;
  const atroTxt = isPed
    ? `${F(Math.min(0.5, kg * 0.02), 2)} mg = ${F(Math.min(2, (kg * 0.02) / 0.25), 2)} mL (amp 0,25 mg/mL — 0,02 mg/kg SEM dose mín. 0,1 mg; máx 0,5 mg)`
    : `1 mg EV bolus (4 amp de 0,25 mg ou 2 amp de 0,5 mg) a cada 3–5 min (máx 3 mg)`;
  const adeno1Txt = isPed
    ? `1ª dose (0,1 mg/kg): ${F(Math.min(6, kg * 0.1), 2)} mg = ${F(Math.min(2, (kg * 0.1) / 3), 2)} mL (amp 3 mg/mL) + flush rápido 5–10 mL SF`
    : `1ª dose: 6 mg (2 mL) EV rápido em veia proximal (torneirinha 3 vias) + flush imediato 20 mL SF`;
  const adeno2Txt = isPed
    ? `2ª dose (0,2 mg/kg): ${F(Math.min(12, kg * 0.2), 2)} mg = ${F(Math.min(4, (kg * 0.2) / 3), 2)} mL (amp 3 mg/mL) + flush rápido 5–10 mL SF`
    : `2ª dose: 12 mg (4 mL) EV rápido em veia proximal + flush imediato 20 mL SF`;

  const ventGuidance = st.totInstalled
    ? (isPed
        ? 'VIA AÉREA AVANÇADA INSTALADA: Compressões CONTÍNUAS (100–120/min) + 1 ventilação a cada 2 a 3 seg (20–30 irpm — evitar hiperventilação!).'
        : 'VIA AÉREA AVANÇADA INSTALADA: Compressões CONTÍNUAS (100–120/min) + 1 ventilação a cada 6 seg (10 irpm) + vigiar PETCO₂ ≥ 10–20 mmHg.')
    : (isPed
        ? 'SEM VIA AÉREA AVANÇADA: Relação 15 compressões : 2 ventilações (2 socorristas) ou 30:2 (1 socorrista), deprimindo 1/3 do tórax a 100–120/min.'
        : 'SEM VIA AÉREA AVANÇADA: Relação 30 compressões : 2 ventilações (100–120/min, profundidade 5–6 cm, retorno total do tórax).');

  const epiElapsed = st.lastEpiSec == null ? null : Math.max(0, tSnap.sec - st.lastEpiSec);
  const epiDueNow = (st.epiCount === 0) || (epiElapsed !== null && epiElapsed >= 180);

  // Construção dinâmica do bloco de conduta pelo ritmo atual
  let actionHtml = '';
  const r = st.rhythm;

  if (r === 'none') {
    actionHtml = `<div class="alert amber" style="margin-bottom:0;">
      <strong>Aguardando seleção do ritmo do monitor:</strong> clique em um dos botões de ritmo acima assim que olhar o monitor/pulso para abrir as condutas exatas deste ciclo em ordem!
    </div>`;
  } else if (r === 'fv_tv') {
    let drugOrderHtml = '';
    if (st.shocks === 0) {
      drugOrderHtml = `<b>Após aplicar o 1º Choque (${nextShockJ} J):</b> iniciar 2 min de compressões imediatas + puncionar acesso EV/IO. <i>(Nenhuma droga antes/após o 1º choque; preparar Adrenalina na seringa para o próximo ciclo!)</i>`;
    } else if (st.shocks === 1) {
      drugOrderHtml = `<b>Prepare na seringa agora:</b> se no fim deste ciclo persistir FV/TVsp → aplicar <b>2º Choque (${jDefib2} J)</b> → retomar compressões + administrar <b>1ª ADRENALINA: ${adrTxt}</b>.`;
    } else if (st.shocks === 2 && st.epiCount === 0) {
      drugOrderHtml = `<span style="color:var(--red);font-weight:800;">🚨 FAZER AGORA (Pós-2º Choque):</span> <b>1ª ADRENALINA — ${adrTxt}</b> (repetir a cada 3–5 min). Já deixar aspirada a Amiodarona para o 3º choque!`;
    } else if (st.shocks >= 3 && st.amioCount === 0 && st.lidoCount === 0) {
      drugOrderHtml = `<span style="color:var(--red);font-weight:800;">🚨 FAZER AGORA (Pós-3º Choque — FV/TVsp Refratária):</span><br>
        • <b>AMIODARONA (1ª dose): ${amio1Txt}</b><br>
        • <i>Alternativa se s/ Amiodarona:</i> <b>Lidocaína ${lidoTxt}</b>.<br>
        ${epiDueNow ? `• <b>Atenção Adrenalina:</b> ${st.epiCount === 0 ? 'fazer 1ª dose' : 'já passaram ≥3 min da última dose'} (${adrTxt})!` : `• Manter Adrenalina a cada 3–5 min.`}`;
    } else if (st.shocks >= 5 && st.amioCount === 1) {
      drugOrderHtml = `<span style="color:var(--red);font-weight:800;">🚨 FAZER AGORA (Pós-5º Choque):</span> <b>AMIODARONA (2ª dose): ${amio2Txt}</b> ${epiDueNow ? ` + <b>ADRENALINA</b> (${adrTxt})` : ''}. Revisar 5H/6H e 5T + trocar posição das pás / dupla desfibrilação se refratária!`;
    } else {
      drugOrderHtml = epiDueNow
        ? `<span style="color:var(--red);font-weight:800;">🚨 HORA DA ADRENALINA (3–5 min):</span> <b>${adrTxt}</b>. Buscar e tratar causas reversíveis abaixo!`
        : `Manter compressões contínuas de alta qualidade • Próxima Adrenalina quando completar 3–5 min da anterior • Se polimórfica/Torsades: <b>Sulfato de Magnésio ${mgso4Txt}</b>.`;
    }

    actionHtml = `
      <div class="res-box" style="border-left:4px solid var(--red-bd);margin-top:8px;">
        <div class="res-big" style="color:var(--red);">RITMO CHOCÁVEL — FV / TV SEM PULSO (Choques aplicados: ${st.shocks})</div>
        <div class="kv-row" style="margin-top:6px;"><b>1. CHOQUE IMEDIATO (ASSÍNCRONO / SYNC OFF):</b> Carregar <b><u>${nextShockJ} J</u></b>${isPed && nextShockNum >= 3 ? ` (faixa 4–10 J/kg: ${jDefib2} a ${jDefibMax} J)` : ''}, afastar equipe/O₂ e chocar!</div>
        <div class="kv-row"><b>2. COMPRESSÕES IMEDIATAS (2 MIN SEM CHECAR PULSO PÓS-CHOQUE!):</b> ${esc(ventGuidance)}</div>
        <div class="kv-row"><b>3. DROGA EM ORDEM DESTE CICLO:</b> ${drugOrderHtml}</div>
        <div class="btn-row">
          <button class="btn-danger btn-sm" data-action="u4-ldr-shock" data-scope="${scope}" data-j="${nextShockJ}">⚡ Registrar Choque #${nextShockNum} (${nextShockJ} J)</button>
          <button class="btn-primary btn-sm" data-action="u4-ldr-drug" data-scope="${scope}" data-drug="epi">💉 Registrar Adrenalina (#${st.epiCount + 1})</button>
          <button class="btn-outline btn-sm" data-action="u4-ldr-drug" data-scope="${scope}" data-drug="amio">💉 Registrar Amiodarona (#${st.amioCount + 1})</button>
          <button class="btn-outline btn-sm" data-action="u4-ldr-drug" data-scope="${scope}" data-drug="lido">💉 Registrar Lidocaína</button>
          <button class="btn-outline btn-sm" data-action="u4-ldr-drug" data-scope="${scope}" data-drug="mg">💉 MgSO₄ (Torsades)</button>
        </div>
      </div>`;
  } else if (r === 'assist' || r === 'aesp') {
    const tit = r === 'assist' ? 'ASSISTOLIA (Confirmar Linha Reta: Cabos → Ganho → Derivação!)' : 'AESP — Atividade Elétrica Sem Pulso';
    actionHtml = `
      <div class="res-box" style="border-left:4px solid var(--banner-bd);margin-top:8px;">
        <div class="res-big">RITMO NÃO CHOCÁVEL — ${tit}</div>
        <div class="kv-row" style="margin-top:6px;"><b>1. NÃO CHOCAR! RETOMAR COMPRESSÕES IMEDIATAMENTE (2 MIN):</b> ${esc(ventGuidance)}</div>
        <div class="kv-row"><b>2. DROGA PRIORITÁRIA (ADRENALINA PRECOCE):</b> ${st.epiCount === 0
          ? `<span style="color:var(--red);font-weight:800;">🚨 FAZER IMEDIATAMENTE ASSIM QUE ACESSO EV/IO PRONTO:</span> <b>${esc(adrTxt)}</b>`
          : (epiDueNow
              ? `<span style="color:var(--red);font-weight:800;">🚨 JÁ PASSARAM ≥ 3 MIN DA ÚLTIMA DOSE — FAZER NOVA ADRENALINA:</span> <b>${esc(adrTxt)}</b>`
              : `Adrenalina #${st.epiCount} já realizada — repetir a cada 3 a 5 min (${esc(adrTxt)}).`)}</div>
        <div class="kv-row"><b>3. REVERTER A CAUSA DA PARADA:</b> AESP/Assistolia exige achar e tratar a causa reversível — clique na sua suspeita nos botões <b>${isPed ? '6H e 5T' : '5H e 5T'}</b> logo abaixo!</div>
        <div class="btn-row">
          <button class="btn-primary btn-sm" data-action="u4-ldr-drug" data-scope="${scope}" data-drug="epi">💉 Registrar Adrenalina (#${st.epiCount + 1})</button>
          <button class="btn-outline btn-sm" data-action="u4-ldr-drug" data-scope="${scope}" data-drug="bic">💉 Registrar Bicarbonato</button>
          <button class="btn-outline btn-sm" data-action="u4-ldr-drug" data-scope="${scope}" data-drug="ca">💉 Registrar Gluconato Ca</button>
          ${isPed ? `<button class="btn-outline btn-sm" data-action="u4-ldr-drug" data-scope="${scope}" data-drug="glic">💉 Registrar SG 10% (${P.isNeo ? F(kg*2,1) : R(Math.min(250,kg*5),0)} mL)</button>` : ''}
        </div>
      </div>`;
  } else if (r === 'bradi_inst') {
    if (isPed) {
      actionHtml = `
        <div class="res-box" style="border-left:4px solid var(--amber-bd);margin-top:8px;">
          <div class="res-big" style="color:var(--amber);">BRADICARDIA INSTÁVEL PEDIÁTRICA (FC &lt; 60 bpm c/ Hipoperfusão / Choque)</div>
          <div class="kv-row" style="margin-top:6px;"><b>1. PRIMEIROS 30–60s (HIPÓXIA É A CAUSA #1!):</b> Abrir via aérea, aspirar se necessário e <b>Ventilar c/ BVM + O₂ 100% (15 L/min)</b> observando expansão torácica.</div>
          <div class="kv-row"><b>2. REAVALIAR FC APÓS VPP EFETIVA:</b>
            <br>• Se <b>FC permanece &lt; 60 bpm com má perfusão</b> apesar de oxigenação/ventilação → <b>INICIAR COMPRESSÕES TORÁCICAS (15:2) IMEDIATAMENTE!</b>
            <br>• <b>Droga de 1ª escolha: ADRENALINA 1:10.000</b> = <b>${esc(adrTxt)}</b> a cada 3–5 min.</div>
          <div class="kv-row"><b>3. SE TÔNUS VAGAL AUMENTADO OU BAV PRIMÁRIO:</b> <b>Atropina ${esc(atroTxt)}</b> (pode repetir 1×) + considerar Marcapasso Transcutâneo.</div>
          <div class="btn-row">
            <button class="btn-danger btn-sm" data-action="u4-ldr-start-cpr" data-scope="pals">🚨 Mantém FC &lt;60 pós-VPP: Iniciar RCP 15:2 + Tic 110 bpm</button>
            <button class="btn-primary btn-sm" data-action="u4-ldr-drug" data-scope="pals" data-drug="epi">💉 Registrar Adrenalina</button>
            <button class="btn-outline btn-sm" data-action="u4-ldr-drug" data-scope="pals" data-drug="atro">💉 Registrar Atropina</button>
          </div>
        </div>`;
    } else {
      actionHtml = `
        <div class="res-box" style="border-left:4px solid var(--amber-bd);margin-top:8px;">
          <div class="res-big" style="color:var(--amber);">BRADICARDIA INSTÁVEL ADULTO (FC &lt; 50 bpm + Hipotensão, Choque, Dor Isquêmica ou IC)</div>
          <div class="kv-row" style="margin-top:6px;"><b>1. SUPORTE IMEDIATO:</b> O₂ se SpO₂ &lt; 94%, monitor, acesso EV e ECG 12 derivações (identificar BAV 2º Mobitz II / BAVT / IAM inferior).</div>
          <div class="kv-row"><b>2. 1ª LINHA FARMACOLÓGICA:</b> <b>${esc(atroTxt)}</b> <i>(aplicadas: ${st.atroCount}/3 doses — não atrasar marcapasso se BAV infranodal de QRS largo!)</i>.</div>
          <div class="kv-row"><b>3. SE ATROPINA INEFICAZ (2ª LINHA IMEDIATA):</b><br>
            • <b>Marcapasso Transcutâneo (MPTC):</b> Analgesia/sedação (Fentanil ${R(kg * 1, 0)} mcg [${F((kg * 1) / 50, 1)} mL] + Midazolam 2–3 mg) → FC 60–70 bpm → subir corrente (mA) até captura elétrica + pulso femoral + 5–10 mA.<br>
            • <b>OU Adrenalina em BIC (padrão 60 mcg/mL):</b> 6 amp (6 mg = 6 mL) + 94 mL SF 0,9% (= 60 mcg/mL) ➜ iniciar 2 a 10 mcg/min = <b>2 a 10 mL/h</b> (1 mL/h = 1 mcg/min).<br>
            • <b>OU Dopamina em BIC:</b> 5 a 20 mcg/kg/min (250 mg [5 amp] + 200 mL SF = 1.000 mcg/mL ➜ correr a <b>${F((kg * 5 * 60) / 1000, 1)} a ${F((kg * 20 * 60) / 1000, 1)} mL/h</b>).</div>
          <div class="btn-row">
            <button class="btn-primary btn-sm" data-action="u4-ldr-drug" data-scope="acls" data-drug="atro">💉 Registrar Atropina 1 mg (#${st.atroCount + 1})</button>
            <button class="btn-outline btn-sm" data-action="u4-ldr-log-free" data-scope="acls" data-msg="Marcapasso Transcutâneo iniciado e com captura confirmada">⚡ Registrar MPTC Instalado</button>
          </div>
        </div>`;
    }
  } else if (r === 'taqui_inst_est' || r === 'taqui_inst_lar') {
    const isNarrow = r === 'taqui_inst_est';
    const nextCveNum = st.cves + 1;
    const cveJ = isPed
      ? (nextCveNum === 1 ? `${Math.max(1, R(kg * 0.5, 0))} a ${Math.max(2, R(kg * 1, 0))} J (0,5–1 J/kg)` : `${R(Math.min(200, kg * 2), 0)} J (2 J/kg)`)
      : (isNarrow
          ? (nextCveNum === 1 ? 'TSV/Flutter: 50–100 J | FA: 120–200 J bifásico' : 'Aumentar carga: 100–200 J bifásico')
          : (nextCveNum === 1 ? 'TV Monomórfica: 100 J bifásico' : 'Aumentar carga: 150–200 J bifásico'));
    const sedTxt = isPed
      ? `Midazolam 0,1 mg/kg = ${F(Math.min(5, kg * 0.1), 2)} mg (${F(Math.min(1, (kg * 0.1) / 5), 2)} mL da 5mg/mL) OU Cetamina 1 mg/kg = ${R(kg * 1, 0)} mg (${F((kg * 1) / 50, 2)} mL da 50mg/mL)`
      : `Etomidato 0,15 mg/kg = ${R(kg * 0.15, 0)} mg (${F((kg * 0.15) / 2, 1)} mL da 2mg/mL) OU Midazolam 2–5 mg (0,4–1 mL) + Fentanil 50–100 mcg (1–2 mL)`;

    actionHtml = `
      <div class="res-box" style="border-left:4px solid var(--red-bd);margin-top:8px;">
        <div class="res-big" style="color:var(--red);">TAQUICARDIA INSTÁVEL (${isNarrow ? 'QRS ESTREITO' : 'QRS LARGO'}) — CARDIOVERSÃO SINCRONIZADA!</div>
        <div class="kv-row" style="margin-top:6px;"><b>1. SEDAÇÃO / ANALGESIA RÁPIDA (se consciente e sem atrasar choque em colapso):</b> ${esc(sedTxt)}.</div>
        <div class="kv-row"><b>2. ATIVAR MODO SINCRONIZADO (<u>BOTÃO SYNC ON</u> — ver seta sobre cada onda R!):</b><br>
          • <b>${nextCveNum}ª Carga Recomendada (${wLbl}): <u>${cveJ}</u></b> <i>(Importante: após cada choque sincronizado, reativar o botão SYNC se precisar chocar novamente!)</i><br>
          ${!isNarrow ? `• <b>EXCEÇÃO CRÍTICA:</b> se QRS largo <b>Polimórfico / Irregular (Torsades)</b> → <b>DESLIGAR SYNC</b> e aplicar <b>Desfibrilação (${isPed ? jDefib1 + ' J' : '200 J'})</b> + MgSO₄ (${esc(mgso4Txt)})!` : (isPed ? `• <i>Nota PALS:</i> se TSV estreita com acesso EV já em mãos enquanto o aparelho liga, Adenosina (${esc(adeno1Txt)}) pode ser feita sem atrasar a CVE.` : '')}</div>
        <div class="btn-row">
          <button class="btn-danger btn-sm" data-action="u4-ldr-cve" data-scope="${scope}" data-j="${esc(cveJ)}">⚡ Registrar ${nextCveNum}ª CVE Sincronizada</button>
          ${isNarrow ? `<button class="btn-outline btn-sm" data-action="u4-ldr-drug" data-scope="${scope}" data-drug="adeno">💉 Registrar Adenosina</button>` : `<button class="btn-outline btn-sm" data-action="u4-ldr-drug" data-scope="${scope}" data-drug="amio_lenta">💉 Amiodarona Lenta (refratária)</button>`}
        </div>
      </div>`;
  } else if (r === 'tsv_est') {
    const curAdeno = st.adenoCount === 0 ? adeno1Txt : adeno2Txt;
    actionHtml = `
      <div class="res-box" style="border-left:4px solid var(--green);margin-top:8px;">
        <div class="res-big" style="color:var(--green);">TSV ESTÁVEL (QRS Estreito Regular • Com Pulso e Boa Perfusão)</div>
        <div class="kv-row" style="margin-top:6px;"><b>1. MANOBRAS VAGAIS (1ª tentativa enquanto prepara Adenosina):</b><br>
          ${isPed
            ? '• <b>Lactente / criança pequena:</b> bolsa com gelo + água sobre a metade superior da face (olhos/ponte nasal, sem cobrir boca/nariz) por 15–20s. <i>(PROIBIDO compressão ocular!)</i><br>• <b>Criança maior colaborativa:</b> soprar êmbolo de seringa de 10 mL por 15s (Valsalva).'
            : '• <b>Manobra de Valsalva Modificada (REVERT — maior taxa de reversão!):</b> paciente semissentado sopra êmbolo de seringa de 10–20 mL por 15 seg → deitar dorsal imediatamente e elevar pernas a 45° por 15 seg.'}</div>
        <div class="kv-row"><b>2. ADENOSINA EV RÁPIDA (Torneirinha 3 vias em veia antecubital + flush rápido + elevar braço):</b><br>
          • <b>Dose Atual (#${st.adenoCount + 1}): <u>${esc(curAdeno)}</u></b><br>
          • <span class="muted">Referência completa: ${esc(adeno1Txt)} ➜ se não reverter em 1–2 min: ${esc(adeno2Txt)}. Registrar tira de ritmo contínuo no ECG durante a injeção!</span></div>
        <div class="btn-row">
          <button class="btn-outline btn-sm" data-action="u4-ldr-log-free" data-scope="${scope}" data-msg="Manobra vagal realizada">Registrar Manobra Vagal</button>
          <button class="btn-primary btn-sm" data-action="u4-ldr-drug" data-scope="${scope}" data-drug="adeno">💉 Registrar Adenosina (#${st.adenoCount + 1})</button>
        </div>
      </div>`;
  } else if (r === 'tv_est') {
    const amioSlow = isPed
      ? `Amiodarona 5 mg/kg = ${R(Math.min(300, kg * 5), 0)} mg (${F(Math.min(6, (kg * 5) / 50), 2)} mL) diluída em SG 5% correr LENTO em 20 a 60 minutos (NUNCA em bolus rápido com pulso!)`
      : `Amiodarona 150 mg (3 mL) diluída em 100 mL de SG 5% EV correr em 10 a 20 minutos (manutenção 1 mg/min por 6h, depois 0,5 mg/min por 18h)`;
    actionHtml = `
      <div class="res-box" style="border-left:4px solid var(--green);margin-top:8px;">
        <div class="res-big" style="color:var(--green);">TAQUICARDIA DE QRS LARGO ESTÁVEL (TV Monomórfica c/ Pulso e Estável)</div>
        <div class="kv-row" style="margin-top:6px;"><b>1. ECG 12 DERIVAÇÕES + MONITORIZAÇÃO C/ PÁS PRONTAS:</b> se deteriorar PA/consciência a qualquer momento → mudar p/ Taquicardia Instável (CVE Sincronizada!).</div>
        <div class="kv-row"><b>2. ANTIARRÍTMICO EM INFUSÃO LENTA:</b> <b>${esc(amioSlow)}</b> <i>[ou Procainamida EV lenta]</i>.</div>
        <div class="kv-row"><b>3. CUIDADO COM TSV C/ ABERRÂNCIA vs WPW:</b> se ritmo estritamente <b>regular e monomórfico</b>, Adenosina pode destravar TSV c/ aberrância; porém é <b>PROIBIDO</b> usar Adenosina, Verapamil, Diltiazem ou Beta-bloqueador em QRS largo <b>IRREGULAR</b> (FA pré-excitada / WPW → precipita FV!).</div>
        <div class="btn-row">
          <button class="btn-primary btn-sm" data-action="u4-ldr-drug" data-scope="${scope}" data-drug="amio_lenta">💉 Registrar Amiodarona em Infusão Lenta</button>
        </div>
      </div>`;
  } else if (r === 'fa_bradi_est') {
    actionHtml = `
      <div class="res-box" style="border-left:4px solid var(--green);margin-top:8px;">
        <div class="res-big" style="color:var(--green);">${isPed ? 'BRADICARDIA / TAQUICARDIA SINUSAL OU ARRITMIA ESTÁVEL' : 'FA / FLUTTER ESTÁVEL OU BRADICARDIA ESTÁVEL'}</div>
        <div class="kv-row" style="margin-top:6px;">${isPed
          ? `• <b>Taquicardia Sinusal vs TSV:</b> na taquicardia sinusal (febre, dor, desidratação, hipóxia, anemia) há onda P normal antes de cada QRS, FC variável e geralmente &lt;220 bpm no lactente / &lt;180 bpm na criança → <b>tratar a causa base (volume, antitérmico, oxigênio) e NÃO cardioverter!</b><br>• <b>Bradicardia com boa perfusão:</b> manter ABC, aquecer, oxigenar, ECG 12 derivações e investigar causas vagais/medicamentosas/hipóxia.`
          : `• <b>FA / Flutter Estável (controle de FC):</b> se FEVE preservada: <b>Metoprolol 5 mg EV lento</b> em 2–5 min (até 3× a cada 5 min) ou Diltiazem EV; se IC descompensada / FEVE reduzida: <b>Amiodarona 150–300 mg EV lenta</b> ou <b>Deslanosídeo 0,4 mg EV</b>. Checar ΔT (&lt;48h vs &ge;48h) e escore CHA₂DS₂-VA.<br>• <b>Bradicardia Estável (assintomática e normotensa):</b> observar com monitor, ECG 12d, suspender bradicardizantes (BB, BCC, digoxina), checar K⁺/função renal; atenção se BAV 2º grau Mobitz II ou BAVT (deixar pás de MPTC posicionadas!).`}</div>
      </div>`;
  } else if (r === 'rce') {
    const noraMlh = isPed
      ? `Adrenalina ou Noradrenalina contínua (0,05–0,3 mcg/kg/min) p/ manter PAS ≥ ${P.pasMin}`
      : `Noradrenalina padrão (16 mg [4 amp] + 234 mL SG5% = 64 mcg/mL): iniciar 0,1 mcg/kg/min = ${F((0.1 * kg * 60) / 64, 1)} mL/h p/ manter PAM ≥ 65 e PAS ≥ 90 mmHg`;
    actionHtml = `
      <div class="res-box" style="border-left:4px solid var(--green);margin-top:8px;background:var(--green-bg);">
        <div class="res-big" style="color:var(--green);">🎯 RCE ALCANÇADO — PACOTE DE CUIDADOS PÓS-PARADA IMEDIATOS</div>
        <ul class="tight" style="margin-top:6px;">
          <li><b>1. Oxigenação &amp; Ventilação Protetora:</b> garantir TOT bem posicionado (RX + capnografia); titular FiO₂ para <b>SpO₂ ${isPed ? '94% a 99%' : '92% a 98%'}</b> (evitar hiperóxia e hipóxia!) e manter normocapnia (<b>PaCO₂ 35–45 mmHg</b>).</li>
          <li><b>2. Hemodinâmica:</b> ${isPed ? `Bolus cauteloso 10–20 mL/kg (${P.exp10}–${P.exp20} mL) + ${esc(noraMlh)}.` : `Cristaloide + ${esc(noraMlh)}.`}</li>
          <li><b>3. Diagnóstico Etiológico Imediato:</b> <b>ECG 12 derivações</b> (${!isPed ? 'se IAMCSST → CATE primário imediato! Se sem causa coronariana clara → TC crânio / AngioTC TEP conforme clínica' : 'POCUS cardíaco/pulmonar, gasometria, eletrólitos, Ca²⁺ e lactato'}) + <b>HGT capilar</b>.</li>
          <li><b>4. Neuroproteção &amp; Temperatura:</b> sedoanalgesia contínua se intubado, cabeceira 30°, evitar hipoglicemia/hiperglicemia e <b>prevenir rigorosamente febre (&lt; 37,5°C)</b> (controle direcionado de temperatura 32–37,5°C se comatoso).</li>
        </ul>
      </div>`;
  }

  // Parâmetros de Equipe / Via Aérea / SRI resumidos
  const sriSummary = isPed
    ? `<b>TOT c/ cuff:</b> ${P.totCuff} (s/ cuff: ${P.totSem}) • <b>Fixação lábio:</b> ${P.totFix} • <b>Lâmina:</b> ${P.isNeo ? 'Reta 00–0' : (P.idadeAnos < 1 ? 'Reta 1' : (P.idadeAnos < 3 ? '1–2' : (P.idadeAnos <= 8 ? 'Curva 2' : 'Curva 2–3')))} • <b>Másc. Laríngea:</b> nº ${kg<5?'1':(kg<10?'1,5':(kg<20?'2':(kg<30?'2,5':'3')))} • <b>Fluxo O₂:</b> 15 L/min<br>
       <b>SRI Ped (${wLbl} — se precisar intubar c/ pulso / pós-RCE):</b> Cetamina (2 mg/kg) = <b>${F(kg * 2, 1)} mg (${F((kg * 2) / 50, 2)} mL</b> da 50mg/mL) <i>[ou Etomidato 0,3 mg/kg = ${F(kg * 0.3, 1)} mg (${F((kg * 0.3) / 2, 2)} mL)]</i> + Rocurônio (1,2 mg/kg) = <b>${F(kg * 1.2, 1)} mg (${F((kg * 1.2) / 10, 2)} mL</b> da 10mg/mL)${P.idadeAnos < 1 ? ` + Atropina pré-IOT: ${F(Math.min(0.5, kg * 0.02), 2)} mg (${F(Math.min(2, (kg * 0.02) / 0.25), 2)} mL)` : ''}.`
    : `<b>TOT Adulto:</b> ${A.sexo === 'Mulher' ? '7,0 a 7,5 mm (fixação 21 cm no lábio)' : '7,5 a 8,0 mm (fixação 22–23 cm no lábio)'} • <b>Lâmina Macintosh:</b> nº 3 ou 4 • <b>Másc. Laríngea:</b> nº ${kg < 70 ? '4' : '5'} • <b>Fluxo O₂:</b> 15 L/min • <b>VC Protetor (6 mL/kg PBW ${F(A.pesoPred,0)}kg):</b> ${R(A.pesoPred * 6, 0)} mL<br>
       <b>SRI Adulto (${wLbl} — se intubar c/ pulso / pós-RCE):</b> Etomidato (0,3 mg/kg) = <b>${R(kg * 0.3, 1)} mg (${F((kg * 0.3) / 2, 1)} mL</b> da 2mg/mL) <i>[ou Cetamina 1,5 mg/kg = ${R(kg * 1.5, 0)} mg (${F((kg * 1.5) / 50, 1)} mL)]</i> + Rocurônio (1,2 mg/kg) = <b>${R(kg * 1.2, 0)} mg (${F((kg * 1.2) / 10, 1)} mL</b> da 10mg/mL) + Push-Dose Adrenalina (10 mcg/mL): 0,5–2 mL se PAS &lt; 90.`;

  const logTextPlain = [
    `FOLHA DE LIDERANÇA DE EMERGÊNCIA / RCP (${isPed ? 'PALS PEDIÁTRICO' : 'ACLS ADULTO'} — ${wLbl})`,
    `Resumo: Choques=${st.shocks} | CVEs=${st.cves} | Adrenalinas=${st.epiCount} | Amiodaronas=${st.amioCount} | VA Avançada=${st.totInstalled ? 'Sim' : 'Não'}`,
    ...st.log.slice().reverse().map(l => `[${l.clock} | T+${l.rcp}] ${l.msg}`)
  ].join('\n');

  return `
    ${isPed ? ctx.renderPedBar(true) : ctx.renderAdBar('compact')}
    ${(isPed && !P.hasKg) ? `<div class="alert red" style="margin-top:0;"><strong>🚨 PALS — INFORME O PESO ACIMA (OU ESTIME PELA FITA DE BROSELOW):</strong> As cargas em Joules e doses em mL na pediatria dependem do peso!</div>` : ""}

    <div class="card" style="border-left:4px solid var(--banner-bd);">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:8px;">
        <div>
          <h3 style="margin:0;">Modo Líder Dinâmico ${isPed ? 'PALS (Pediátrico)' : 'ACLS (Adulto)'} — Guiado por Tempo &amp; Ritmo</h3>
          <div class="muted">Metrônomo sonoro 110 bpm + alerta a cada 2 min + doses e cargas exatas para <strong>${wLbl}</strong></div>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button class="btn-primary btn-sm" data-action="u4-ldr-start-cpr" data-scope="${scope}">▶ Iniciar RCP + Tic 110</button>
          <button class="btn-outline btn-sm" data-action="timer-pause">⏸ Pausar</button>
          <button class="btn-outline btn-sm" data-action="timer-toggle-metro">${tSnap.metroOn ? '🔊 Tic 110: ON' : '🔇 Tic 110: OFF'}</button>
          <button class="btn-danger btn-sm" data-action="u4-ldr-reset" data-scope="${scope}">↺ Zerar Atendimento</button>
        </div>
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:8px 11px;background:var(--zebra);border:1px solid var(--line);border-radius:8px;margin-bottom:8px;">
        <div style="display:flex;align-items:baseline;gap:14px;flex-wrap:wrap;">
          <div><span class="muted" style="font-weight:700;">Tempo Total:</span> <strong id="rcpLdrTotal" data-scope="${scope}" style="font-size:21px;color:var(--primary);font-variant-numeric:tabular-nums;">${fmt(tSnap.sec)}</strong></div>
          <div id="rcpLdrCycle" style="font-size:14.5px;font-weight:800;font-variant-numeric:tabular-nums;color:var(--heading);">Ciclo #${tSnap.cycleNum} • ${fmt(dispCyc)} / 02:00</div>
        </div>
        <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
          <span class="badge gray" id="rcpLdrEpiClock">Adrenalina: ${st.epiCount ? `#${st.epiCount}` : 'nenhuma'}</span>
          <span class="badge blue">Choques: ${st.shocks}</span>
        </div>
      </div>
      <div style="height:7px;background:var(--line);border-radius:999px;overflow:hidden;margin-bottom:10px;">
        <div id="rcpLdrBarFill" style="height:100%;width:${pct}%;background:${tSnap.cycleDue?'#DC2626':(dispCyc>=105?'#D97706':'#047857')};transition:width .3s;"></div>
      </div>

      <div id="rcpLdrAlert" class="alert ${tSnap.cycleDue ? 'red' : (tSnap.running ? 'green' : 'blue')}" style="margin-top:0;">
        ${tSnap.cycleDue
          ? '<strong>🔔 02:00 DO CICLO COMPLETOS!</strong> PAUSA &lt; 10s: <strong>1. OLHE O MONITOR / PULSO</strong> e clique no ritmo abaixo → <strong>2. CHOQUE SE FV/TV</strong> → <strong>3. RETOMAR COMPRESSÕES</strong> → <strong>4. DROGA!</strong>'
          : '<strong>PRONTO PARA LIDERAR:</strong> toque no <strong>Ritmo do Monitor</strong> abaixo a cada ciclo de 2 minutos (ou mudança clínica) para avançar o algoritmo.'}
      </div>

      <!-- SELETOR DE RITMO DO MONITOR -->
      <div style="margin-top:8px;">
        <div style="font-size:12px;font-weight:800;color:var(--muted);text-transform:uppercase;margin-bottom:5px;">1. Sem Pulso / PCR (liga ciclo de 2 min + metrônomo 110 bpm):</div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
          <button class="pill ${r==='fv_tv'?'active':''}" data-action="u4-ldr-rhythm" data-scope="${scope}" data-r="fv_tv">⚡ FV / TV sem Pulso (Chocável)</button>
          <button class="pill ${r==='aesp'?'active':''}" data-action="u4-ldr-rhythm" data-scope="${scope}" data-r="aesp">AESP (Sem Pulso)</button>
          <button class="pill ${r==='assist'?'active':''}" data-action="u4-ldr-rhythm" data-scope="${scope}" data-r="assist">Assistolia (Linha Reta)</button>
          <button class="pill ${r==='rce'?'active':''}" style="${r==='rce'?'':'border-color:var(--green);color:var(--green);'}" data-action="u4-ldr-rhythm" data-scope="${scope}" data-r="rce">🎯 RCE (Voltou Pulso!)</button>
        </div>

        <div style="font-size:12px;font-weight:800;color:var(--muted);text-transform:uppercase;margin-bottom:5px;">2. Com Pulso — Instável vs. Estável (desliga tic de compressão e abre drogas / manobras / CVE):</div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button class="pill ${r==='bradi_inst'?'active':''}" data-action="u4-ldr-rhythm" data-scope="${scope}" data-r="bradi_inst">Bradicardia Instável</button>
          <button class="pill ${r==='taqui_inst_est'?'active':''}" data-action="u4-ldr-rhythm" data-scope="${scope}" data-r="taqui_inst_est">Taqui Instável (QRS Estreito)</button>
          <button class="pill ${r==='taqui_inst_lar'?'active':''}" data-action="u4-ldr-rhythm" data-scope="${scope}" data-r="taqui_inst_lar">Taqui Instável (QRS Largo)</button>
          <button class="pill ${r==='tsv_est'?'active':''}" data-action="u4-ldr-rhythm" data-scope="${scope}" data-r="tsv_est">TSV Estável (Vagal/Adenosina)</button>
          <button class="pill ${r==='tv_est'?'active':''}" data-action="u4-ldr-rhythm" data-scope="${scope}" data-r="tv_est">TV Estável (QRS Largo)</button>
          <button class="pill ${r==='fa_bradi_est'?'active':''}" data-action="u4-ldr-rhythm" data-scope="${scope}" data-r="fa_bradi_est">${isPed ? 'Sinusal / Bradi Estável' : 'FA / Flutter / Bradi Estável'}</button>
        </div>
      </div>

      ${actionHtml}

      <!-- CHECKLIST DO LÍDER NA EQUIPE & PARÂMETROS DE INTUBAÇÃO / SRI -->
      <div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--line);">
        <div style="font-weight:800;font-size:13.8px;color:var(--heading);margin-bottom:6px;">Checagem do Líder na Equipe &amp; Via Aérea (SRI / Tubo / Laringo / Fluxo O₂)</div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
          <button class="pill ${st.ivIoReady?'active':''}" style="min-height:31px;font-size:12.2px;" data-action="u4-ldr-toggle-chk" data-scope="${scope}" data-k="ivIoReady">${st.ivIoReady ? '✓ ' : ''}Acesso EV / IO Garantido</button>
          <button class="pill ${st.o2HighFlow?'active':''}" style="min-height:31px;font-size:12.2px;" data-action="u4-ldr-toggle-chk" data-scope="${scope}" data-k="o2HighFlow">${st.o2HighFlow ? '✓ ' : ''}O₂ 15 L/min + Reservatório</button>
          <button class="pill ${st.totInstalled?'active':''}" style="min-height:31px;font-size:12.2px;" data-action="u4-ldr-toggle-chk" data-scope="${scope}" data-k="totInstalled">${st.totInstalled ? '✓ TOT Instalado (Compressão Contínua!)' : 'Marcar quando TOT / ML Instalado'}</button>
          <button class="pill ${st.etco2Ready?'active':''}" style="min-height:31px;font-size:12.2px;" data-action="u4-ldr-toggle-chk" data-scope="${scope}" data-k="etco2Ready">${st.etco2Ready ? '✓ ' : ''}Capnografia (ETCO₂)</button>
        </div>
        <div class="dil-box live" style="font-size:12.8px;">
          ${sriSummary}
        </div>
      </div>

      ${renderInteractiveCausesSection(isPed, ctx, st.selCause, 'u4-ldr-pick-cause-' + scope, scope)}

      <!-- FOLHA CRONOMETRADA AUTOMÁTICA DA RCP -->
      <div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--line);">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
          <strong style="font-size:13.6px;color:var(--heading);">Registro Cronometrado Automático (${st.log.length} evento(s))</strong>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn-copy" onclick="doCopy(${ctx.regCopy(logTextPlain, 'Folha de RCP copiada!')})">📋 Copiar Folha RCP</button>
            <button class="btn-outline btn-sm" data-action="save-note" data-title="Folha de Atendimento RCP (${isPed ? 'PALS' : 'ACLS'})" data-detail="${esc(logTextPlain)}">💾 Salvar no Prontuário</button>
          </div>
        </div>
        <div style="display:flex;gap:6px;margin-bottom:6px;">
          <input type="text" id="u4_ldr_note_${scope}" placeholder="Anote evento livre c/ hora automática (ex.: Acesso IO tíbia D, HGT 92, POCUS sem derrame)..." style="flex:1;height:34px;padding:0 10px;border:1px solid var(--border);border-radius:7px;background:var(--card);color:var(--text);">
          <button class="btn-outline btn-sm" data-action="u4-ldr-add-custom-note" data-scope="${scope}">+ Anotar</button>
        </div>
        ${st.log.length ? `<div style="max-height:175px;overflow-y:auto;background:var(--zebra);border:1px solid var(--line);border-radius:7px;padding:8px 10px;font-size:12.4px;font-family:ui-monospace,monospace;">
          ${st.log.map(l => `<div style="padding:2px 0;border-bottom:1px dashed var(--line);"><b>[${esc(l.clock)} | T+${esc(l.rcp)}]</b> ${esc(l.msg)}</div>`).join('')}
        </div>` : '<p class="muted">Os choques, ritmos, medicações e checagens clicados acima serão anotados automaticamente com horário aqui.</p>'}
      </div>
    </div>`;
}

// ===== 2. PCR ADULTO & ARRITMIAS ACLS =====
function renderAcls(ctx){
  const tab = ctx.subTab.u4_acls || 'lider';
  const sec2 = (window.KIT && window.KIT.anexo5_sections && window.KIT.anexo5_sections[1]) || null;

  return `
    <div class="pills">
      <button class="pill ${tab==='lider'?'active':''}" data-subtab="u4_acls:lider">Líder Dinâmico ACLS (Timer + Ritmos)</button>
      <button class="pill ${tab==='pcr'?'active':''}" data-subtab="u4_acls:pcr">Referência PCR Adulto &amp; 5H/5T</button>
      <button class="pill ${tab==='arrit'?'active':''}" data-subtab="u4_acls:arrit">Taquiarritmias, Cardioversão (5 Ds) &amp; Bradiarritmias</button>
    </div>

    ${tab === 'lider' ? renderDynamicCodeLeader('acls', ctx) : tab === 'pcr' ? `
      ${ctx.renderAdBar('compact')}
      <div class="card">
        <h3>Algoritmo ACLS — Parada Cardiorrespiratória no Adulto</h3>
        <div class="alert red" style="margin-top:0;">
          <strong>Qualidade da RCP:</strong> 100–120 compressões/min • Profundidade 5–6 cm • Retorno total do tórax • Minimizar pausas (&lt;10s) • 30:2 sem VA avançada ou compressões contínuas + <strong>1 ventilação a cada 6 seg (10/min)</strong> após TOT/ML • Capnografia: PETCO₂ &lt;10 mmHg = melhorar compressão; salto abrupto p/ &ge;35–40 mmHg = provável RCE!
        </div>
        <div class="form-grid">
          <div class="dil-box no">
            <b class="db-t">RITMO CHOCÁVEL (FV / TV sem Pulso)</b>
            1) <b>1º Choque Bifásico 200 J</b> (ou carga máx do aparelho) → RCP imediata 2 min + acesso EV/IO.<br>
            2) Checar ritmo: se chocável → <b>2º Choque 200 J</b> → RCP 2 min + <b>Adrenalina 1 mg EV/IO</b> (+ flush 20 mL SF) a cada 3–5 min.<br>
            3) Checar ritmo: se chocável → <b>3º Choque 200 J</b> → RCP 2 min + <b>Amiodarona 300 mg EV/IO bolus</b> (2ª dose após 5º choque: <b>150 mg</b>) <i>[Alternativa: Lidocaína 1–1,5 mg/kg → 0,5–0,75 mg/kg]</i>.<br>
            4) Torsades de Pointes refratária: <b>Sulfato de Magnésio 2 g (4 mL MgSO₄ 50%)</b> EV diluído.
          </div>
          <div class="dil-box live">
            <b class="db-t">RITMO NÃO CHOCÁVEL (Assistolia / AESP)</b>
            1) Confirmar assistolia (Protocolo da Linha Reta: Cabos → Ganho → Derivação).<br>
            2) <b>Adrenalina 1 mg EV/IO IMEDIATA</b> (assim que obtiver acesso!) + flush 20 mL SF, repetindo a cada 3–5 min.<br>
            3) Ciclos de 2 min de RCP de alta qualidade + considerar VA avançada/capnografia.<br>
            4) Buscar e tratar ativamente causas reversíveis (<b>5H e 5T</b> interativos abaixo!).
          </div>
        </div>

        ${renderInteractiveCausesSection(false, ctx, RCP_LEADER.refCauseAd, 'u4-ref-pick-cause-ad', '')}

        <div class="alert green" style="margin-top:12px;">
          <strong>Pacote Pós-RCE Imediato:</strong> Titular FiO₂ p/ <strong>SpO₂ 92–98%</strong> (evitar hiperóxia!) • Normocapnia (PaCO₂ 35–45 mmHg) • Manter <strong>PAS &ge; 90 e PAM &ge; 65 mmHg</strong> (cristaloide + Noradrenalina) • <strong>ECG 12 derivações</strong> + HGT • Prevenir febre (controle direcionado de temperatura 32–37,5°C se comatoso).
        </div>
      </div>
    ` : `
      <div class="card">
        <h3>Taquiarritmias, Cardioversão Sincronizada (5 Ds) &amp; Bradiarritmias (ACLS)</h3>
        ${sec2 ? (sec2.blocks || []).map(b => {
          if (b.type === 'card_title') return `<h4 style="margin-top:14px;padding-top:8px;border-top:1px solid var(--line);font-size:14.5px;color:var(--heading);">${ctx.esc(b.text)}</h4>`;
          if (b.type === 'field') return `<div class="kv-row ${b.isExam?'kv-exam':''}">${ctx.renderRichRuns(b.runs)}</div>`;
          if (b.type === 'box') return `<div class="alert-box ${b.kind}"><div class="ab-t">${ctx.esc(b.title)}</div><ul>${b.lines.map(ln=>'<li>'+ctx.renderRichRuns(ln)+'</li>').join('')}</ul></div>`;
          if (b.type === 'table') return `<div class="tbl-wrap"><table class="med-tbl"><thead><tr>${b.headers.map(h=>`<th>${ctx.esc(h)}</th>`).join('')}</tr></thead><tbody>${b.rows.map(r=>`<tr>${r.map((c,ci)=>`<td>${ci===0?'<b>'+ctx.esc(c)+'</b>':ctx.esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
          return '';
        }).join('') : '<p class="muted">Seção ACLS não encontrada em kit_data.js.</p>'}
      </div>
    `}`;
}

// ===== 3. PCR PEDIÁTRICA (PALS) & FITA DE BROSELOW AUDITADA =====
function renderPalsBroselow(ctx){
  const tab = ctx.subTab.u4_pals_broselow || 'lider';
  const P = ctx.getPed();
  const { F, R, esc } = ctx;

  const navPills = `
    <div class="pills">
      <button class="pill ${tab==='lider'?'active':''}" data-subtab="u4_pals_broselow:lider">Líder Dinâmico PALS (Timer + Ritmos)</button>
      <button class="pill ${tab==='pals'?'active':''}" data-subtab="u4_pals_broselow:pals">Tabela &amp; Doses PALS${P.hasKg?` (${F(P.kg, P.kg<5?2:1)} kg)`:""}</button>
      <button class="pill ${tab==='bros'?'active':''}" data-subtab="u4_pals_broselow:bros">Fita de Emergência / Broselow (46–150 cm)</button>
    </div>`;

  if (tab === 'lider') {
    return navPills + renderDynamicCodeLeader('pals', ctx);
  }

  if (tab === 'pals') {
    const kg = P.kg;
    const rows = [
      ['Desfibrilação (FV / TV s/ pulso)','Assíncrono (SYNC OFF)','1º choque: 2 J/kg → 2º: 4 J/kg → seguintes ≥4 até 10 J/kg (máx adulto 200J)',`${R(Math.min(200,kg*2),0)} J → ${R(Math.min(200,kg*4),0)} J (máx ${R(Math.min(200,kg*10),0)} J)`],
      ['Cardioversão Sincronizada (TSV / TV c/ pulso instável)','Sincronizado (SYNC ON!)','1º choque: 0,5 a 1 J/kg → 2º choque: 2 J/kg (sedar se consciente!)',`${F(kg*0.5,0)}–${R(kg*1,0)} J → 2º: ${R(kg*2,0)} J`],
      ['Adrenalina EV/IO (PCR ou FC <60 c/ má perfusão)','Diluir 1 mL (1mg/mL) + 9 mL SF = 0,1 mg/mL (1:10.000)','0,01 mg/kg = 0,1 mL/kg da 1:10.000 a cada 3–5 min (máx 1 mg = 10 mL)',`${F(Math.min(1,kg*0.01),2)} mg = ${F(Math.min(10,kg*0.1),2)} mL (da 1:10.000)`],
      ['Amiodarona EV/IO (FV/TVsp refratária ou TV)','Amp 150 mg / 3 mL (50 mg/mL)','5 mg/kg bolus na PCR (repetir até 3x / 15 mg/kg; máx 300 mg). Com pulso: correr em 20–60 min!',`${R(Math.min(300,kg*5),0)} mg = ${F(Math.min(6,kg*5/50),2)} mL`],
      ['Lidocaína EV/IO (alternativa à Amiodarona)','Amp 2% (20 mg/mL)','1 mg/kg em bolus EV/IO (máx 100 mg)',`${R(Math.min(100,kg*1),1)} mg = ${F(Math.min(5,kg*1/20),2)} mL`],
      ['Adenosina EV (TSV estável — flush rápido!)','Amp 6 mg / 2 mL (3 mg/mL)','1ª dose: 0,1 mg/kg (máx 6 mg) → 2ª dose: 0,2 mg/kg (máx 12 mg) via torneirinha 3 vias',`1ª: ${F(Math.min(6,kg*0.1),2)} mg (${F(Math.min(2,kg*0.1/3),2)} mL) | 2ª: ${F(Math.min(12,kg*0.2),2)} mg (${F(Math.min(4,kg*0.2/3),2)} mL)`],
      ['Atropina EV/IO (Bradicardia vagal / BAV — AUDITADA)','Amp 0,25 mg/mL','0,02 mg/kg (SEM dose mínima de 0,1 mg! Máx 0,5 mg/dose)',`${F(Math.min(0.5,kg*0.02),2)} mg = ${F(Math.min(2,kg*0.02/0.25),2)} mL`],
      ['Sulfato de Magnésio 50% (Torsades / Asma quase fatal)','Amp 500 mg/mL (5 g/10 mL)','25 a 50 mg/kg (máx 2 g = 4 mL) diluído em SF/SG5% (bolus lento Torsades; 20 min Asma)',`${R(Math.min(2000,kg*50),0)} mg = ${F(Math.min(4,kg*50/500),2)} mL`],
      ['Gluconato de Cálcio 10% (Hipocalcemia / HiperK)','Amp 100 mg/mL (10 mL = 1 g)','0,5 a 1 mL/kg (50–100 mg/kg, máx 10–20 mL) EV lento em 5–10 min',`${F(Math.min(10,kg*0.6),1)} a ${F(Math.min(10,kg*1),1)} mL`],
      ['Bicarbonato de Sódio 8,4% (HiperK / Tricíclico)','1 mEq/mL (em RN diluir 1:1 c/ AD = 4,2%!)','1 mEq/kg EV lento após ventilação efetiva (máx 50 mEq)', P.isNeo ? `${F(kg,1)} mL NaHCO₃ 8,4% + ${F(kg,1)} mL AD (= ${F(kg*2,1)} mL a 4,2%)` : `${R(Math.min(50,kg),0)} mL (a 8,4%)`],
      ['Glicose EV (Hipoglicemia documentada)','Usar SG 10% (100 mg/mL) em veia periférica!','0,5 g/kg = 5 mL/kg de SG 10% (em RN: 2 mL/kg de SG 10% = 200 mg/kg)', P.isNeo ? `RN (2 mL/kg SG10%): ${F(kg*2,1)} mL` : `Ped (5 mL/kg SG10%): ${R(Math.min(250,kg*5),0)} mL`]
    ];

    return navPills + `
      ${ctx.renderPedBar(false)}
      <div class="card">
        <h3>PALS — Parada Cardiorrespiratória &amp; Emergências Arritmogênicas Pediátricas</h3>
        <div class="alert red" style="margin-top:0;">
          <strong>Regra Crítica PALS:</strong> Criança com <strong>FC &lt; 60 bpm E sinais de hipoperfusão</strong> (palidez/cianose, rebaixamento, pulsos finos) que não melhora rapidamente após oxigenação e VPP efetiva = <strong>INICIAR RCP IMEDIATA (15:2 com 2 socorristas; 30:2 se sozinho) + Adrenalina!</strong> Após via aérea avançada: compressões contínuas 100–120/min + <strong>1 ventilação a cada 2 a 3 segundos (20–30 irpm)!</strong>
        </div>
        ${!P.hasKg ? `<div class="alert amber"><strong>⚠️ Informe o Peso da criança na barra acima</strong> (ou use a aba <b>Fita de Broselow</b> por estatura) para calcular as doses PALS.</div>` : `<div class="tbl-wrap"><table class="med-tbl">
          <thead><tr><th>Intervenção / Droga</th><th>Modo / Diluição</th><th>Regra PALS</th><th>Dose Calculada (${F(kg,kg<5?2:1)} kg)</th></tr></thead>
          <tbody>${rows.map(r=>`<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td><td>${esc(r[2])}</td><td class="td-calc">${esc(r[3])}</td></tr>`).join('')}</tbody>
        </table></div>`}
        ${renderInteractiveCausesSection(true, ctx, RCP_LEADER.refCausePed, 'u4-ref-pick-cause-ped', '')}
      </div>`;
  }

  // FITA DE BROSELOW POR ESTATURA (ABRE EM BRANCO ATÉ DIGITAR OU DESLIZAR A ESTATURA!)
  const zones = window.BROSELOW_ZONES || [];
  const rawBros = parseFloat(ctx.STATE.brosCm);
  const hasBros = !isNaN(rawBros) && rawBros >= 46;
  const cm = hasBros ? Math.max(46, Math.min(150, rawBros)) : 85;
  const z = zones.find(x => cm >= x.minCm && cm < x.maxCm) || zones[zones.length - 1];
  const wk = z.peso;

  if (!hasBros) {
    return navPills + `
      <div class="bros-bar">
        <div class="field-box" style="width:180px;">
          <label>Comprimento / Estatura (cm)</label>
          <input type="number" min="46" max="150" step="1" id="u4_bros_cm" value="" placeholder="46 a 150 cm">
        </div>
        <div style="flex:1;min-width:190px;">
          <label style="font-size:12px;font-weight:700;color:var(--muted);display:block;margin-bottom:4px;">OU deslize a régua para medir pela estatura (46 a 150 cm)</label>
          <input type="range" min="46" max="150" step="1" id="u4_bros_range" value="85" style="width:100%;accent-color:var(--primary);">
        </div>
      </div>
      <div class="alert amber"><strong>📏 Informe ou deslize o Comprimento / Estatura (46 a 150 cm) acima</strong> para identificar a Zona de Broselow, o peso estimado, dispositivos e volumes de emergência.</div>`;
  }

  return navPills + `
    <div class="bros-bar">
      <div class="field-box" style="width:170px;">
        <label>Comprimento / Estatura (cm)</label>
        <input type="number" min="46" max="150" step="1" id="u4_bros_cm" value="${cm}">
      </div>
      <div style="flex:1;min-width:190px;">
        <label style="font-size:12px;font-weight:700;color:var(--muted);display:block;margin-bottom:4px;">Deslize para estimar pela fita (46 a 150 cm)</label>
        <input type="range" min="46" max="150" step="1" id="u4_bros_range" value="${cm}" style="width:100%;accent-color:var(--primary);">
      </div>
      <div class="bros-swatch" style="background:${z.bg};color:${z.fg};">
        ZONA ${z.name}<br><span style="font-size:12.5px;">~${F(wk,1)} kg (${z.kgLbl} • ${z.ageLbl})</span>
      </div>
      <button class="btn-primary btn-sm" data-action="u4-apply-bros-kg" data-kg="${wk}">↳ Usar ${F(wk,1)} kg no Líder PALS</button>
    </div>

    <div class="bros-grid">
      <div class="bros-kpi"><div class="bk-l">Peso Estimado</div><div class="bk-v">${F(wk,1)} kg</div></div>
      <div class="bros-kpi"><div class="bk-l">TOT / Lâmina</div><div class="bk-v">${esc(z.tot)}</div><div class="muted">Lâm: ${esc(z.lam)}</div></div>
      <div class="bros-kpi"><div class="bk-l">Desfibrilação 2→4J</div><div class="bk-v">${R(wk*2,0)} J → ${R(wk*4,0)} J</div></div>
      <div class="bros-kpi"><div class="bk-l">Adrenalina 1:10.000</div><div class="bk-v">${F(Math.min(10,wk*0.1),2)} mL</div><div class="muted">${F(Math.min(1,wk*0.01),2)} mg EV/IO</div></div>
      <div class="bros-kpi"><div class="bk-l">Expansão 20 mL/kg</div><div class="bk-v">${R(Math.min(1000,wk*20),0)} mL</div><div class="muted">Caut: ${R(wk*10,0)} mL</div></div>
      <div class="bros-kpi"><div class="bk-l">Dreno / SNG / BVM</div><div class="bk-v">${esc(z.dreno)}</div><div class="muted">SNG ${esc(z.sng)} • ${esc(z.bvm)}</div></div>
    </div>

    <div class="card">
      <h3>Medicações Prontas para a Zona ${z.name} (~${F(wk,1)} kg)</h3>
      <div class="tbl-wrap"><table class="med-tbl">
        <thead><tr><th>Fármaco</th><th>Regra</th><th>Dose &amp; Volume p/ ~${F(wk,1)} kg</th></tr></thead>
        <tbody>
          <tr><td><b>Adrenalina PCR (1:10.000 = 0,1 mg/mL)</b></td><td>0,01 mg/kg (0,1 mL/kg)</td><td class="td-calc">${F(Math.min(1,wk*0.01),2)} mg = <b>${F(Math.min(10,wk*0.1),2)} mL</b> EV/IO</td></tr>
          <tr><td><b>Adrenalina Anafilaxia (1:1.000 PURA)</b></td><td>0,01 mg/kg IM coxa</td><td class="td-calc">${F(Math.min(0.5,wk*0.01),2)} mg = <b>${F(Math.min(0.5,wk*0.01),2)} mL</b> IM</td></tr>
          <tr><td><b>Amiodarona (50 mg/mL)</b></td><td>5 mg/kg EV/IO</td><td class="td-calc">${R(Math.min(300,wk*5),0)} mg = <b>${F(Math.min(6,wk*5/50),2)} mL</b></td></tr>
          <tr><td><b>Atropina (0,25 mg/mL — Auditada PALS)</b></td><td>0,02 mg/kg (s/ mín 0,1 mg; máx 0,5 mg)</td><td class="td-calc">${F(Math.min(0.5,wk*0.02),2)} mg = <b>${F(Math.min(2,wk*0.02/0.25),2)} mL</b></td></tr>
          <tr><td><b>Adenosina 1ª / 2ª (3 mg/mL)</b></td><td>0,1 → 0,2 mg/kg</td><td class="td-calc">1ª: <b>${F(Math.min(2,wk*0.1/3),2)} mL</b> | 2ª: <b>${F(Math.min(4,wk*0.2/3),2)} mL</b></td></tr>
          <tr><td><b>Midazolam Crise IM/IN (5 mg/mL)</b></td><td>0,2 mg/kg (máx 10 mg)</td><td class="td-calc">${F(Math.min(10,wk*0.2),1)} mg = <b>${F(Math.min(2,wk*0.2/5),2)} mL</b></td></tr>
          <tr><td><b>Cetamina SRI (50 mg/mL) + Rocurônio (10 mg/mL)</b></td><td>Cet 2 mg/kg + Roc 1,2 mg/kg</td><td class="td-calc">Cet: <b>${F(wk*2/50,2)} mL</b> + Roc: <b>${F(wk*1.2/10,2)} mL</b></td></tr>
          <tr><td><b>Glicose Hipoglicemia (SG 10%)</b></td><td>5 mL/kg de SG 10% (0,5 g/kg)</td><td class="td-calc"><b>${R(Math.min(250,wk*5),0)} mL</b> de SG 10% EV</td></tr>
        </tbody>
      </table></div>
    </div>`;
}

// ===== 4. REANIMAÇÃO NEONATAL — DIRETRIZ PRN-SBP (JUNHO DE 2026) =====
function renderReanimNeo(ctx){
  const p = ctx.activePt();
  const P = ctx.getPed();
  const defG = (P.hasKg && P.kg <= 6.5) ? Math.round(P.kg * 1000) : '';
  const defIg = (p && p.igW) ? p.igW : (P.hasIg ? P.igSem : '');
  const neoTimerHtml = (ctx.timer && ctx.timer.renderNeoInlineWidget) ? ctx.timer.renderNeoInlineWidget(defIg || 34, defG || 0) : '';

  return neoTimerHtml + `
    <div class="card">
      <div class="card-head" style="flex-wrap:wrap;">
        <div>
          <h3>Reanimação Neonatal em Sala de Parto — Diretriz Oficial PRN-SBP (Junho/2026)</h3>
          <p class="muted">Atualizada com o corte unificado de <strong>34 semanas</strong> para FiO₂ inicial de 60%, clampeamento &ge; 60s e doses padronizadas.</p>
        </div>
      </div>

      <div class="form-grid">
        <div class="field"><label>Idade Gestacional Estimada (semanas)</label><input type="number" min="22" max="42" id="rn_rev_ig" value="${defIg}" placeholder="Ex: 33"></div>
        <div class="field"><label>Peso Estimado / Nascimento (gramas)</label><input type="number" step="50" min="350" max="6000" id="rn_rev_g" value="${defG}" placeholder="Ex: 1800"></div>
      </div>
      <button class="btn-primary btn-block" data-action="u4-calc-reanim-neo">⚡ Gerar Parâmetros de Sala de Parto, FiO₂, TOT &amp; Doses CVU/ET</button>
      <div id="rn_rev_out"></div>
    </div>

    <div class="card">
      <h3>Metas de SpO₂ Pré-Ductal (Mão/Pulso Direito — MSD) &amp; Fluxograma Golden Minute (PRN-SBP 2026)</h3>
      <div class="tbl-wrap"><table class="med-tbl">
        <thead><tr><th>Tempo de Vida</th><th>Meta SpO₂ Pré-Ductal (MSD)</th><th>Pontos Críticos PRN-SBP Junho/2026</th></tr></thead>
        <tbody>
          <tr><td><b>0 a 60 seg (Golden Minute)</b></td><td>Instalar sensor no MSD + ECG 3 vias</td><td>• <b>Boa vitalidade (respira/chora + tônus em flexão):</b> clampeamento oportuno <b>&ge; 60 seg</b> (termo e pré-termo!).<br>• <b>Sem boa vitalidade:</b> estímulo tátil dorsal suave (~15s); se não respirar → clampeamento imediato → passos iniciais em &le;30s (aquecer [&lt;34s: saco plástico s/ secar + touca dupla], posicionar, aspirar SÓ se obstrução!).<br>• <b>FC &lt; 100 bpm, apneia ou resp. irregular:</b> iniciar <b>VPP dentro dos primeiros 60s!</b></td></tr>
          <tr><td><b>Até 2 minutos</b></td><td class="td-calc">60% – 70% (2º min: 65–70%)</td><td>• <b>FiO₂ Inicial na VPP (NOVO CORTE 2026):</b> RN <b>&lt; 34 semanas = FiO₂ 60%</b> | RN <b>&ge; 34 semanas = FiO₂ 21%</b>.<br>• Ritmo VPP: 40–60/min ("aperte-solte-solte"), PIP 20–25 cmH₂O, PEEP 5 cmH₂O (ventilador em T preferencial em &lt;34s).</td></tr>
          <tr><td><b>3 minutos</b></td><td class="td-calc">70% – 75%</td><td>Se não melhora após 30s de VPP: corrigir técnica (ajuste máscara, permeabilidade VA, aumentar PIP se necessário) e titular FiO₂ ±20% a cada 30s.</td></tr>
          <tr><td><b>4 minutos</b></td><td class="td-calc">75% – 80%</td><td>Falha da VPP com máscara → <b>Intubação Orotraqueal</b> (ou Máscara Laríngea se &ge;34s e &gt;1.500–2.000g).</td></tr>
          <tr><td><b>5 minutos (META-CHAVE)</b></td><td class="td-calc">80% – 85%</td><td>Atingir SpO₂ &ge; 80% aos 5 min associa-se a menor mortalidade e menor HPIV em prematuros! Se FC &lt; 60 bpm após 30s de VPP efetiva por cânula traqueal → <b>MCE 3:1 (90 comp : 30 vent/min, dois polegares) com FiO₂ 100% por 60s!</b></td></tr>
          <tr><td><b>10 minutos</b></td><td class="td-calc">85% – 95%</td><td>Se FC permanece &lt; 60 bpm após 60s de MCE coordenada c/ VPP por TOT a 100% → <b>Cateter Venoso Umbilical (inserir 4–5 cm apenas até refluir sangue!) + Adrenalina EV 0,02 mg/kg (0,2 mL/kg da 1:10.000)</b> a cada 3–5 min + avaliar hipovolemia (SF 0,9% 10 mL/kg em 5–10 min).</td></tr>
        </tbody>
      </table></div>
    </div>`;
}

// ===== 5. TRAUMA: xABCDE INTERATIVO (ATLS) + CHOQUE HEMORRÁGICO & GRANDE QUEIMADO (PARKLAND) =====
const XABCDE_STATE = {
  prof: 'ad',
  running: false,
  startMs: 0,
  accumSec: 0,
  tqTime: '',
  cleanLetters: {},
  ticked: {},
  mecanismo: ''
};

function getTraumaTimerSec(){
  return XABCDE_STATE.accumSec + (XABCDE_STATE.running ? Math.max(0, Math.floor((Date.now() - XABCDE_STATE.startMs) / 1000)) : 0);
}

function fmtTraumaMMSS(sec){
  const s = Math.max(0, Math.floor(sec || 0));
  return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
}

setInterval(() => {
  const el = document.getElementById('xabcdeTimerClock');
  if (el && (XABCDE_STATE.running || XABCDE_STATE.accumSec > 0)) {
    el.textContent = fmtTraumaMMSS(getTraumaTimerSec());
  }
}, 1000);

function buildXabcdeDatabase(isPed, ctx){
  const { F, R } = ctx;
  const A = ctx.getAd();
  const P = ctx.getPed();
  const kg = isPed ? P.kg : A.kg;
  const wLbl = isPed ? `${F(kg, kg < 5 ? 2 : 1)} kg` : `${F(kg, 0)} kg`;

  const drenoFr = isPed ? (kg < 8 ? '10–12 Fr' : (kg < 20 ? '14–18 Fr' : (kg < 35 ? '20–24 Fr' : '24–28 Fr'))) : '28 a 32 Fr';
  const txaDose = isPed
    ? `Ácido Tranexâmico (<3h do trauma): Ataque 15–20 mg/kg = ${Math.min(1000, R(kg * 15, 0))} a ${Math.min(1000, R(kg * 20, 0))} mg (máx 1 g) EV em 10 min + Manutenção 2 mg/kg/h (${F(Math.min(125, kg * 2), 1)} mg/h) por 8h`
    : `Ácido Tranexâmico (<3h do trauma — CRASH-2/3): Ataque 1 g (4 amp de 250 mg) + 100 mL SF 0,9% EV em 10 min + Manutenção 1 g EV em 8 horas (PROIBIDO iniciar se >3h!)`;

  const nacl3Dose = isPed
    ? `Salina Hipertônica NaCl 3% (11 mL NaCl 20% + 89 mL SF 0,9%): Bolus 3 a 5 mL/kg = ${R(Math.min(250, kg * 3), 0)} a ${R(Math.min(250, kg * 5), 0)} mL (máx 250 mL) EV em 10–15 min`
    : `Salina Hipertônica NaCl 3% (11 mL NaCl 20% + 89 mL SF 0,9% = 100 mL; ou 55 mL + 445 mL = 500 mL): Bolus 150 a 250 mL EV em 10–15 min`;

  const manitolDose = `Manitol 20% (0,5 a 1 g/kg = 2,5 a 5 mL/kg — SOMENTE SE NORMOTENSO!): ${R(Math.min(500, kg * 2.5), 0)} a ${R(Math.min(500, kg * 5), 0)} mL EV rápido em 10–15 min (c/ SVD)`;

  return [
    {
      letter: 'X',
      name: 'X — Hemorragia Exsanguinante Externa (Antes da Via Aérea!)',
      cleanTxt: 'Sem sangramento externo exsanguinante ativo.',
      items: [
        {
          id: 'x_ext',
          lbl: 'Sangramento arterial/venoso maciço em extremidade (amputação / lesão vascular)',
          sev: 'red',
          steps: [
            '1. Compressão direta manual imediata com compressas estéreis enquanto prepara o torniquete.',
            `2. TORNIQUETE TÁTICO: aplicar 5 a 7 cm proximal à ferida (NUNCA sobre articulação!), apertar o molinete até CESSAR completamente o sangramento e o pulso distal, e ANOTAR O HORÁRIO EXATO${XABCDE_STATE.tqTime ? ' (Aplicado às ' + XABCDE_STATE.tqTime + ')' : ''} — se persistir sangramento, aplicar 2º torniquete imediatamente proximal ao 1º (não remover na triagem até equipe cirúrgica pronta!).`,
            `3. Hemostasia farmacológica precoce: ${txaDose} + acionar Cirurgia Vascular / PTM.`
          ],
          hasTqBtn: true
        },
        {
          id: 'x_junc',
          lbl: 'Hemorragia juncional (inguinal, axilar, cervical) ou ferida cavitária profunda',
          sev: 'red',
          steps: [
            '1. EMPACOTAMENTO DE FERIDA (Wound Packing): introduzir gaze hemostática (caulim/quitosana — Combat Gauze) ou gaze estéril em rolo preenchendo firmemente até o fundo do vaso sangrante.',
            '2. Aplicar pressão manual direta ininterrupta por ≥ 3 minutos (se gaze hemostática) ou ≥ 10 minutos (se gaze comum) + curativo compressivo firme.',
            '3. Ferimento cervical vascular: compressão digital focal com luva estéril (nunca enfaixamento circular!) + IOT precoce pelo risco de hematoma expansivo.'
          ]
        }
      ]
    },
    {
      letter: 'A',
      name: 'A — Via Aérea + Restrição do Movimento da Coluna Cervical (RMC)',
      cleanTxt: 'Via aérea pérvia e protegida, fonação clara, colar cervical alinhado.',
      items: [
        {
          id: 'a_iot',
          lbl: 'Glasgow ≤ 8, apneia, hipoventilação grave ou perda de proteção da via aérea',
          sev: 'red',
          steps: [
            '1. SRI COM PROTEÇÃO CERVICAL (MILS): um auxiliar estabiliza manualmente cabeça/pescoço em linha neutra (sem tração!) enquanto abre-se apenas a face anterior do colar cervical (melhora abertura bucal/laringoscopia!). Pré-oxigenar c/ O₂ 100% 15 L/min + aspirador rígido Yankauer pronto.',
            isPed
              ? `2. DISPOSITIVOS PED (${wLbl}): TOT c/ cuff ${P.totCuff} (fixação ${P.totFix}) • Lâmina ${P.idadeAnos < 2 ? 'Miller 1 reta + coxim sob os ombros' : '2 reta/curva'} • Fio-guia + Máscara Laríngea de resgate.`
              : `2. DISPOSITIVOS ADULTO (${wLbl}): TOT c/ cuff ${A.sexo === 'Mulher' ? '7,0 a 7,5 mm (21 cm)' : '7,5 a 8,0 mm (22–23 cm)'} • Videolaringoscópio ou Macintosh 3–4 + Bougie.`,
            isPed
              ? `3. DROGAS SRI TRAUMA PED (${wLbl}): Push-dose Adrenalina (10 mcg/mL) ${F(Math.min(2, kg * 0.1), 2)} mL se hipotenso → Cetamina (50 mg/mL) 2 mg/kg = ${F(kg * 2, 1)} mg (${F((kg * 2) / 50, 2)} mL) [ou Etomidato 0,3 mg/kg = ${F((kg * 0.3) / 2, 2)} mL] + Rocurônio (10 mg/mL) 1,2 mg/kg = ${F(kg * 1.2, 1)} mg (${F((kg * 1.2) / 10, 2)} mL).`
              : `3. DROGAS SRI TRAUMA ADULTO (${wLbl}): Se PAS < 90: Push-dose Adrenalina (10 mcg/mL) 0,5–2 mL EV → Cetamina (50 mg/mL) 1,5 mg/kg = ${R(kg * 1.5, 0)} mg (${F((kg * 1.5) / 50, 1)} mL) OU Etomidato (2 mg/mL) 0,3 mg/kg = ${R(kg * 0.3, 1)} mg (${F((kg * 0.3) / 2, 1)} mL; reduzir p/ 50% no choque profundo!) + Rocurônio (10 mg/mL) 1,2 mg/kg = ${R(kg * 1.2, 0)} mg (${F((kg * 1.2) / 10, 1)} mL — seguro em TRM/esmagamento/queimado!).`,
            '4. Confirmar com Capnografia em onda (ETCO₂) + ausculta epigástrio/axilas e iniciar sedoanalgesia contínua.'
          ]
        },
        {
          id: 'a_obst',
          lbl: 'Sangue / vômito / corpo estranho em orofaringe, trauma maxilofacial ou queda de língua',
          sev: 'amber',
          steps: [
            '1. Abrir via aérea exclusivamente com manobra Jaw-Thrust (anteriorização da mandíbula) ou Chin-Lift, proibindo hiperextensão cervical!',
            '2. Aspirar imediatamente com ponta rígida (Yankauer) e retirar corpos estranhos/dentes soltos com Pinça de Magill.',
            '3. Cânula Orofaríngea (Guedel) apenas se paciente inconsciente sem reflexo nauseoso. 🚫 TRAVA DE BASE DE CRÂNIO: se equimose periorbitária (Guaxinim), retroauricular (Battle), rinorreia ou otorreia → PROIBIDO passar sonda/cânula pelo NARIZ (usar sempre via OROGÁSTRICA — SOG!).'
          ]
        },
        {
          id: 'a_crico',
          lbl: 'Hematoma cervical expansivo, trauma laríngeo, estridor/rouquidão ou Queimadura Inalatória / CICO',
          sev: 'red',
          steps: [
            '1. INTUBAÇÃO PRECOCE IMEDIATA antes que o edema oblitere a anatomia: usar tubo 0,5 a 1,0 mm menor, melhor operador c/ videolaringoscópio/broncoscópio e material cirúrgico aberto ao lado.',
            isPed && P.idadeAnos < 12
              ? '2. SE FALHA ("NÃO INTUBO, NÃO VENTILO") EM < 10–12 ANOS: Cricotireoidostomia cirúrgica é CONTRAINDICADA! Realizar CRICOTIREOIDOSTOMIA POR PUNÇÃO (jelco 14G–16G na membrana cricotireoidea conectado em Y a O₂ 15 L/min → insuflar 1 seg fechado : exalar 4 seg aberto; ponte de 30–45 min p/ traqueostomia cirúrgica).'
              : '2. SE FALHA ("NÃO INTUBO, NÃO VENTILO" — CICO ≥ 12 ANOS): CRICOTIREOIDOSTOMIA CIRÚRGICA IMEDIATA (palpar membrana cricotireoidea → incisão vertical pele 3 cm → incisão horizontal na membrana c/ bisturi 11 → manter aberta c/ dedo/pinça Kelly/bougie → inserir cânula de traqueo ou TOT 6,0 mm c/ cuff e insuflar!).'
          ]
        },
        {
          id: 'a_cerv',
          lbl: 'Suspeita de lesão cervical (NEXUS / Canadian C-Spine+: dor midline, déficit, intoxicação, alta energia)',
          sev: 'amber',
          steps: [
            '1. Manter colar cervical rígido de tamanho adequado + coxins laterais até exclusão radiológica/clínica.',
            '2. Retirar a prancha rígida longa o mais breve possível (rolamento em bloco alinhado) para evitar úlcera sacral e dor/agitação.',
            '3. Exame padrão-ouro p/ liberação: TC helicoidal de coluna cervical completa (occipício a T1).'
          ]
        }
      ]
    },
    {
      letter: 'B',
      name: 'B — Ventilação, Oxigenação & Lesões Torácicas Fatais',
      cleanTxt: 'Expansibilidade simétrica, MV presente bilateralmente s/ ruídos, percussão clara, SpO₂ ≥ 94%.',
      items: [
        {
          id: 'b_pneumo_hip',
          lbl: 'Pneumotórax Hipertensivo (MV abolido, hipertimpanismo, queda SpO₂/PA, desvio traqueia/turgência jugular)',
          sev: 'red',
          steps: [
            '1. DIAGNÓSTICO CLÍNICO / POCUS (<30s — ausência de lung sliding): PROIBIDO AGUARDAR RX DE TÓRAX!',
            isPed
              ? '2. DESCOMPRESSÃO IMEDIATA PED: Toracocentese com jelco 14G–18G no 2º espaço intercostal (linha hemiclavicular) OU 5º EIC (linha axilar anterior), sempre na BORDA SUPERIOR da costela inferior.'
              : '2. DESCOMPRESSÃO IMEDIATA ADULTO (ATLS 10ª Ed): Toracocentese com jelco longo 14G no 5º espaço intercostal (linha axilar anterior ou média), borda superior da costela (ou Toracostomia Digital se paciente já intubado em VM!).',
            `3. DRENAGEM TORÁCICA DEFINITIVA EM SELO D'ÁGUA: 5º EIC (linha axilar anterior/média, acima do mamilo) com dreno tubular ${drenoFr}, direcionado póstero-superiormente + RX de controle.`
          ]
        },
        {
          id: 'b_pneumo_ab',
          lbl: 'Pneumotórax Aberto (ferida torácica soprante / aspirativa na parede)',
          sev: 'red',
          steps: [
            '1. CURATIVO DE 3 PONTAS IMEDIATO: cobrir o ferimento com plástico estéril ou gaze vaselinada quadrada fixada com esparadrapo em APENAS 3 LADOS (funciona como válvula unidirecional: fecha na inspiração e deixa o ar sair na expiração; fechar os 4 lados converte em pneumotórax hipertensivo!).',
            `2. Realizar Drenagem Pleural em selo d'água (${drenoFr}) no 5º EIC LAA/LAM por incisão SEPARADA da ferida traumática + síntese cirúrgica definitiva da parede.`
          ]
        },
        {
          id: 'b_hemotorax',
          lbl: 'Hemotórax Maciço (MV abolido + MACICEZ à percussão + choque hipovolêmico)',
          sev: 'red',
          steps: [
            '1. Garantir 2 acessos calibrosos e INICIAR REPOSIÇÃO DE SANGUE (PTM 1:1:1 / CH O−; considerar coletor de autotransfusão) simultaneamente à drenagem (descomprimir o hemitórax sem repor volemia pode destamponar sangramento!).',
            `2. Drenagem Torácica no 5º EIC LAA/LAM com dreno ${drenoFr} (ATLS: 28–32 Fr no adulto drena sangue tão bem quanto 36–40 Fr com menor trauma!).`,
            isPed
              ? `3. CRITÉRIOS DE TORACOTOMIA DE URGÊNCIA PED (${wLbl}): saída imediata ≥ 15–20 mL/kg (${R(kg * 15, 0)}–${R(kg * 20, 0)} mL) na drenagem OU sangramento contínuo ≥ 2–3 mL/kg/h (${R(kg * 2, 0)}–${R(kg * 3, 0)} mL/h) por >3h ou choque refratário!`
              : '3. CRITÉRIOS DE TORACOTOMIA DE URGÊNCIA ADULTO: saída imediata ≥ 1.500 mL de sangue pelo dreno OU débito contínuo ≥ 200 mL/hora por 2 a 4 horas consecutivas ou necessidade persistente de transfusão / instabilidade!'
          ]
        },
        {
          id: 'b_instavel',
          lbl: 'Tórax Instável / Contusão Pulmonar (fratura ≥2 arcos em ≥2 pontos, movimento paradoxal, hipoxemia)',
          sev: 'amber',
          steps: [
            '1. Oxigenação suplementar titulada p/ SpO₂ 94–98% (a hipóxia decorre principalmente da CONTUSÃO PULMONAR subjacente!).',
            `2. ANALGESIA MULTIMODAL EFETIVA p/ permitir tosse e expansão: Fentanil EV titulado (${isPed ? F(kg * 1, 0) + ' mcg = ' + F((kg * 1) / 50, 2) + ' mL' : '50–100 mcg = 1–2 mL'}) + Dipirona + considerar Bloqueio Regional (plano eretor da espinha / intercostal / peridural).`,
            '3. RESTRIÇÃO DE CRISTALOIDES (evitar hiper-hidratação se normotenso, pois encharca o parênquima contundido!) + IOT/VM com PEEP protetora se fadiga ou PaO₂/FiO₂ < 200.'
          ]
        }
      ]
    },
    {
      letter: 'C',
      name: 'C — Circulação, Controle de Hemorragia Oculta (Abdome / Pelve / Ossos Longos) & Choque',
      cleanTxt: 'Pulsos centrais e periféricos cheios e simétricos, TEC < 2s, PA estável, pelve estável, abdome flácido.',
      items: [
        {
          id: 'c_choque',
          lbl: 'Choque Hemorrágico / Hipoperfusão (taquicardia, pulso fino, TEC >2s, PAS baixa ou Shock Index ≥0,9)',
          sev: 'red',
          steps: [
            `1. ACESSO + COLETA IMEDIATA: 2 jelcos curtos e grossos (${isPed ? '18G–22G' : '14G–16G em fossas antecubitais'}) ou Acesso Intraósseo (IO) se difícil. Colher Tipagem/Prova Cruzada, Lactato/Gaso (Base Excess!), Hb/Ht, Coagulograma e β-hCG.`,
            isPed
              ? `2. VOLUME & SANGUE PED (${wLbl}): 1º bolus aquecido de Ringer Lactato 20 mL/kg = ${P.exp20} mL. Se mantiver instável após 20–40 mL/kg → TRANSFUNDIR Concentrado de Hemácias O Rh− 10–15 mL/kg = ${R(kg * 10, 0)} a ${R(kg * 15, 0)} mL (+ PFC e Plaquetas 1:1:1 se sangramento maciço)!`
              : `2. RESSUSCITAÇÃO HEMOSTATICAMENTE BALANCEADA (DCR): limitar cristaloide aquecido (39°C) a 500–1.000 mL RL; se Shock Index ≥ 1,0–1,3 ou Escore ABC ≥ 2 → ATIVAR PTM 1:1:1 (Concentrado de Hemácias : Plasma Fresco : Plaquetas)!`,
            `3. HEMOSTASIA FARMACOLÓGICA (<3h): ${txaDose}.`,
            `4. REPOSIÇÃO DE CÁLCIO (evita coagulopatia/choque pelo citrato do sangue!): Gluconato de Cálcio 10% ${isPed ? F(Math.min(20, kg * 0.6), 1) + ' mL (0,6 mL/kg)' : '10 a 20 mL (1–2 amp)'} EV lento se Ca²⁺ iônico < 1,1 mmol/L ou a cada 4 hemocomponentes.`,
            '5. META PRESSÓRICA: Hipotensão permissiva (PAS 80–90 / PAM 50–65 mmHg) até hemostasia cirúrgica — EXCETO se TCE grave associado (manter PAS ≥ 100–110 mmHg!) ou Gestante!'
          ]
        },
        {
          id: 'c_fast_abd',
          lbl: 'Trauma Abdominal / E-FAST Positivo (líquido livre intraperitoneal)',
          sev: 'red',
          steps: [
            '1. PACIENTE INSTÁVEL HEMODINAMICAMENTE + E-FAST POSITIVO (ou evisceração / peritonite / PAF peritoneal): INDICAÇÃO DIRETA DE LAPAROTOMIA EXPLORADORA IMEDIATA (PROIBIDO deslocar para a Tomografia!).',
            '2. PACIENTE ESTÁVEL HEMODINAMICAMENTE: realizar TC de Abdome e Pelve com contraste EV trifásico (tratamento não operatório com vigilância em UTI/angioembolização na maioria das lesões esplênicas/hepáticas estáveis).'
          ]
        },
        {
          id: 'c_pelve',
          lbl: 'Fratura / Instabilidade de Anel Pélvico ("livro aberto" — sangramento venoso/arterial retroperitoneal)',
          sev: 'red',
          steps: [
            '1. NUNCA testar a pelve repetidamente (manobra única e suave; "abrir e fechar" desloca o coágulo retroperitoneal!).',
            '2. FECHAR A PELVE IMEDIATAMENTE: aplicar Cinta Pélvica ou LENÇOL DOBRADO firme centrado exatamente sobre os TROCÂNTERES MAIORES DO FÊMUR (NUNCA na cintura/cristas ilíacas!) + unir joelhos e tornozelos em rotação interna.',
            '3. ATENÇÃO À URETRA: se sangue no meato uretral, equimose perineal ou hematoma escrotal → NÃO passar sonda vesical de demora às cegas (solicitar uretrografia retrógrada / avaliação urológica p/ cistostomia!).',
            '4. Se instável com E-FAST abdominal negativo: Tamponamento Pélvico Pré-Peritoneal / Fixação Externa / Angioembolização de urgência!'
          ]
        },
        {
          id: 'c_tampon',
          lbl: 'Tamponamento Cardíaco Traumático (ferimento penetrante precordial, Tríade de Beck, derrame no POCUS)',
          sev: 'red',
          steps: [
            '1. Expansão rápida EV para elevar pré-carga de VD + ACIONAR CIRURGIA IMEDIATA (Toracotomia / Esternotomia / Janela Pericárdica é o tratamento definitivo!).',
            '2. Ponte salvadora se deterioração grave enquanto aguarda centro cirúrgico: Pericardiocentese subxifoide guiada por POCUS (agulha calibrosa a 30–45° rumo à ponta da escápula esquerda).'
          ]
        },
        {
          id: 'c_neurog',
          lbl: 'Choque Neurogênico (TRM cervical ou torácico ≥ T6: HIPOTENSÃO + BRADICARDIA + pele quente/seca)',
          sev: 'amber',
          steps: [
            '1. REGRA DE OURO: no politraumatizado, SEMPRE descartar hemorragia oculta primeiro (E-FAST, tórax, pelve, fêmur) antes de atribuir hipotensão apenas à medula!',
            `2. Alíquota moderada de cristaloide (${isPed ? P.exp20 + ' mL' : '500–1.000 mL'} RL) → se persistir hipotensão: iniciar NORADRENALINA precoce (${isPed ? '0,05–0,2 mcg/kg/min' : `64 mcg/mL: iniciar ${F((0.1 * kg * 60) / 64, 1)} mL/h`}) visando manter PAM ≥ 85 a 90 mmHg (evita isquemia secundária da medula!) + Atropina se bradicardia grave.`
          ]
        },
        {
          id: 'c_femur_gest',
          lbl: 'Fratura de Fêmur (±1,5 L perda/coxa) OU Gestante Traumatizada (≥ 20 semanas)',
          sev: 'amber',
          steps: [
            `• FRATURA DE FÊMUR: analgesia EV (${isPed ? `Fentanil ${F(kg * 1, 0)} mcg ou Cetamina ${F(kg * 0.25, 1)} mg` : 'Fentanil 50–100 mcg ou Cetamina 15–20 mg EV lento'}) + alinhamento e Tala de Tração femoral (exceto se fratura pélvica associada!) + documentar pulsos distais antes e depois.`,
            '• GESTANTE ≥ 20 SEMANAS: deslocar manualmente o útero para a ESQUERDA (ou inclinar 15–30° DLE) p/ liberar retorno da veia cava! Monitorização cardiotocográfica por ≥ 6h (risco de DPP oculto!) + Imunoglobulina Anti-D 300 mcg IM em até 72h se mãe Rh negativo.'
          ]
        }
      ]
    },
    {
      letter: 'D',
      name: 'D — Disfunção Neurológica (Glasgow, Pupilas, TCE Grave / Herniação & TRM)',
      cleanTxt: 'Glasgow 15, pupilas isocóricas e fotorreagentes, mobilidade e sensibilidade preservadas nos 4 membros.',
      items: [
        {
          id: 'd_tce',
          lbl: 'TCE Moderado a Grave (Glasgow ≤ 12 ou ≤ 8) / Queda ≥ 2 pts no Glasgow',
          sev: 'red',
          steps: [
            `1. HGT CAPILAR IMEDIATO (descartar hipoglicemia; se < 70 mg/dL: ${isPed ? `SG 10% ${R(Math.min(250, kg * 5), 0)} mL EV` : '40 mL Glicose 50% EV'}) + IOT em SRI se Glasgow ≤ 8.`,
            `2. METAS ESTRITAS ANTI-LESÃO SECUNDÁRIA: SpO₂ ≥ 94–98% (nunca deixar hipoxêmico!) • ${isPed ? `Manter PAS robusta acima do P50 (mín absoluto ${P.pasMin})` : `PAS ≥ 100 mmHg (50–69a) ou ≥ 110 mmHg (15–49a e ≥70a)`} • PaCO₂ 35–40 mmHg • Cabeceira 30° centrada (afrouxar levemente velcro do colar se garroteando jugulares, mantendo blocos!) • Normotermia.`,
            `3. TC DE CRÂNIO SEM CONTRASTE URGENTE + Neurocirurgia + ${txaDose.split(':')[0]} se <3h e TCE moderado/grave c/ pupilas reagentes (CRASH-3). (🚫 PROIBIDO Corticoide no TCE!).`
          ]
        },
        {
          id: 'd_hernia',
          lbl: 'Herniação Cerebral Iminente (Anisocoria / Midríase unilateral, Tríade de Cushing ou Descerebração)',
          sev: 'red',
          steps: [
            `1. OSMOTERAPIA DE RESGATE IMEDIATA — 1ª ESCOLHA (segura mesmo se hipotenso!): ${nacl3Dose}.`,
            `2. ALTERNATIVA (SOMENTE SE NORMOTENSO / SEM CHOQUE HEMORRÁGICO): ${manitolDose}.`,
            '3. Cabeceira 30° neutra + Hiperventilação leve transitória (PaCO₂ 30–35 mmHg) APENAS como ponte de minutos para TC de Crânio e descompressão neurocirúrgica imediata!'
          ]
        },
        {
          id: 'd_trm',
          lbl: 'Déficit Focal / Paraplegia / Tetraplegia / Nível Sensitivo / Priapismo (Trauma Raquimedular)',
          sev: 'red',
          steps: [
            '1. Proteção estrita de toda a coluna vertebral (rolamento em bloco coordenado, retirar prancha rígida mantendo alinhamento no colchão).',
            '2. Manter PAM ≥ 85–90 mmHg (Noradrenalina se necessário) para garantir perfusão da penumbra medular + passar SVD (bexiga neurogênica arreflexa no choque medular).',
            '3. TC de coluna total + RM urgente + avaliação Neurocirurgia / Cirurgia de Coluna (descompressão precoce < 24h melhora prognóstico neurológico; NÃO fazer megadose de metilprednisolona).'
          ]
        }
      ]
    },
    {
      letter: 'E',
      name: 'E — Exposição Completa, Prevenção da Hipotermia, Síndrome Compartimental & Fratura Exposta',
      cleanTxt: 'Exposto totalmente (incluindo dorso e períneo em bloco), sem lesões ocultas, aquecido com manta térmica.',
      items: [
        {
          id: 'e_hipoterm',
          lbl: 'Hipotermia (< 36°C) / Risco de Tríade Letal (Hipotermia + Acidose + Coagulopatia)',
          sev: 'amber',
          steps: [
            '1. Cortar e remover todas as vestes molhadas/frias, secar a pele e cobrir imediatamente após a inspeção.',
            '2. REAQUECIMENTO ATIVO: manta térmica de ar forçado, elevar temperatura da sala de trauma, aquecer TODOS os cristaloides (39°C) e hemoderivados (em aquecedor próprio) — abaixo de 35°C a coagulação falha!'
          ]
        },
        {
          id: 'e_compart',
          lbl: 'Dor Intensa à Extensão Passiva de Dedos / Tensão Muscular / Esmagamento (Síndrome Compartimental / Rabdomiólise)',
          sev: 'red',
          steps: [
            '1. SÍNDROME COMPARTIMENTAL AGUDA: Dor desproporcional (especialmente ao estiramento passivo dos dedos) e compartimento tenso são sinais PRECOCES — NUNCA esperar desaparecer o pulso distal (sinal tardio de necrose)!',
            '2. Abrir e remover IMEDIATAMENTE qualquer gesso, tala apertada ou curativo circular até a pele, manter o membro no nível do coração (não elevar demais!) e acionar Ortopedia/Cirurgia Vascular p/ FASCIOTOMIA DE EMERGÊNCIA.',
            '3. Se esmagamento / rabdomiólise (CPK elevada, urina escura): hidratação vigorosa precoce c/ SF 0,9% ou RL visando diurese > 1–2 mL/kg/h e monitorar K⁺ sérico / ECG de perto!'
          ]
        },
        {
          id: 'e_frat_exp',
          lbl: 'Fratura Exposta / Ferimento Contaminado (ATB EV na 1ª hora + Profilaxia de Tétano)',
          sev: 'amber',
          steps: [
            '1. Limpeza grosseira + irrigação abundante com SF 0,9% estéril, curativo estéril úmido, imobilização provisória alinhada e fotografar (evitar reabrir curativo repetidamente no PS).',
            isPed
              ? `2. ANTIBIÓTICO EV PRECOCE (<1–3h da lesão — ${wLbl}): Gustilo I–II = Cefazolina 30–50 mg/kg/dose (${Math.min(2000, R(kg * 40, 0))} mg EV 8/8h) | Gustilo III (alta energia/extensa) = Ceftriaxona 50–75 mg/kg (${Math.min(2000, R(kg * 60, 0))} mg EV) [+ Metronidazol ${Math.min(500, R(kg * 10, 0))} mg EV se contaminação rural/solo].`
              : '2. ANTIBIÓTICO EV PRECOCE (<1–3h da lesão): Gustilo I e II = Cefazolina 2 g EV de 8/8h (3 g se ≥120 kg) | Gustilo III (alta energia/vascular) = Ceftriaxona 2 g EV 24/24h (ou Cefazolina 2 g + Gentamicina 5 mg/kg) [+ Metronidazol 500 mg EV 8/8h ou Penicilina Cristalina se área rural/terra/esgoto!].',
            '3. PROFILAXIA DO TÉTANO: Vacina dT / dTpa 0,5 mL IM (se <3 doses, incerta ou última dose há ≥ 5 anos) + Imunoglobulina Antitetânica (IGHAT 250 UI IM) ou Soro Antitetânico (SAT 5.000 UI IM) em membro contralateral se vacinação incompleta (<3 doses ou desconhecida).'
          ]
        }
      ]
    }
  ];
}

function buildXabcdeSummaryText(db, isPed, ctx){
  const { F } = ctx;
  const kg = isPed ? ctx.getPed().kg : ctx.getAd().kg;
  const tSec = getTraumaTimerSec();
  const hdr = [
    `AVALIAÇÃO PRIMÁRIA DO TRAUMA (xABCDE — ATLS) — ${isPed ? 'PEDIÁTRICO' : 'ADULTO'} (${F(kg, isPed && kg < 5 ? 2 : 1)} kg)`,
    `Data/Hora: ${ctx.fmtDateTime()}${tSec > 0 ? ' | Tempo de Sala: ' + fmtTraumaMMSS(tSec) : ''}${XABCDE_STATE.tqTime ? ' | Torniquete aplicado às: ' + XABCDE_STATE.tqTime : ''}`,
    XABCDE_STATE.mecanismo ? `Mecanismo / MIST: ${XABCDE_STATE.mecanismo}` : ''
  ].filter(Boolean);

  const lines = [];
  db.forEach(sec => {
    const activeItems = sec.items.filter(it => XABCDE_STATE.ticked[it.id]);
    if (activeItems.length) {
      lines.push(`• [${sec.letter}] ALTERADO: ${activeItems.map(it => it.lbl).join(' | ')}`);
      activeItems.forEach(it => {
        it.steps.forEach(st => lines.push(`   ↳ ${st}`));
      });
    } else if (XABCDE_STATE.cleanLetters[sec.letter]) {
      lines.push(`• [${sec.letter}] Normal / Estável: ${sec.cleanTxt}`);
    } else {
      lines.push(`• [${sec.letter}] Em avaliação / sem achado crítico assinalado.`);
    }
  });

  return hdr.concat([''], lines).join('\n');
}

function renderXabcdeInteractive(ctx){
  const { F, esc } = ctx;
  const isPed = XABCDE_STATE.prof === 'ped';
  const A = ctx.getAd();
  const P = ctx.getPed();
  const db = buildXabcdeDatabase(isPed, ctx);
  const tSec = getTraumaTimerSec();
  const totalTicked = Object.values(XABCDE_STATE.ticked).filter(Boolean).length;
  const summaryPlain = buildXabcdeSummaryText(db, isPed, ctx);

  return `
    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        <button class="pill ${!isPed?'active':''}" data-action="u4-xabcde-prof" data-prof="ad">🩺 Trauma Adulto (${F(A.kg,0)} kg)</button>
        <button class="pill ${isPed?'active':''}" data-action="u4-xabcde-prof" data-prof="ped">🧸 Trauma Pediátrico (${F(P.kg, P.kg<5?2:1)} kg)</button>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        <button class="btn-outline btn-sm" data-action="u4-xabcde-all-clean">✓ Marcar X-A-B-C-D-E Sem Alterações</button>
        <button class="btn-danger btn-sm" data-action="u4-xabcde-reset">↺ Limpar</button>
      </div>
    </div>

    ${isPed ? ctx.renderPedBar(true) : ctx.renderAdBar('compact')}

    <div class="card" style="border-left:4px solid var(--banner-bd);">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:8px;">
        <div>
          <h3 style="margin:0;">xABCDE Interativo do Trauma — Avaliação Primária &amp; Conduta Imediata</h3>
          <div class="muted">Tique qualquer achado alterado em X, A, B, C, D ou E para abrir na hora o algoritmo de manejo, materiais e doses calculadas</div>
        </div>
        <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
          <span class="muted" style="font-weight:700;">Sala:</span>
          <strong id="xabcdeTimerClock" style="font-size:18px;color:var(--primary);font-variant-numeric:tabular-nums;">${fmtTraumaMMSS(tSec)}</strong>
          <button class="btn-primary btn-sm" data-action="u4-xabcde-timer-start">▶ T0</button>
          <button class="btn-outline btn-sm" data-action="u4-xabcde-timer-pause">⏸</button>
        </div>
      </div>

      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
        ${db.map(sec => {
          const cnt = sec.items.filter(it => XABCDE_STATE.ticked[it.id]).length;
          const isClean = !cnt && XABCDE_STATE.cleanLetters[sec.letter];
          const badgeCls = cnt > 0 ? 'red' : (isClean ? 'green' : 'gray');
          return `<a href="#xsec-${sec.letter}" style="text-decoration:none;"><span class="badge ${badgeCls}" style="font-size:13px;padding:5px 11px;">
            <b>${sec.letter}</b>: ${cnt > 0 ? `${cnt} alteração(ões)` : (isClean ? '✓ Limpo' : 'Pendente')}
          </span></a>`;
        }).join('')}
      </div>

      <div class="field" style="margin-bottom:0;">
        <label>Mecanismo do Trauma / Passagem Pré-Hospitalar (MIST / SAMPLA — opcional)</label>
        <input type="text" id="xabcde_mec_inp" value="${esc(XABCDE_STATE.mecanismo)}" placeholder="Ex.: Colisão moto × auto alta energia, sem capacete, trazido pelo SAMU em prancha + colar...">
      </div>
    </div>

    ${db.map(sec => {
      const activeItems = sec.items.filter(it => XABCDE_STATE.ticked[it.id]);
      const isClean = !activeItems.length && XABCDE_STATE.cleanLetters[sec.letter];
      return `
        <div class="card" id="xsec-${sec.letter}" style="border-left:4px solid ${activeItems.length ? 'var(--red-bd)' : (isClean ? 'var(--green)' : 'var(--banner-bd)')};">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
            <h3 style="margin:0;">${esc(sec.name)}</h3>
            <button class="pill ${isClean?'active':''}" style="min-height:28px;padding:3px 10px;font-size:12px;${isClean?'background:var(--green);border-color:var(--green);color:#fff;':''}" data-action="u4-xabcde-letter-ok" data-let="${sec.letter}">
              ${isClean ? '✓ Sem Alterações' : 'Marcar ' + sec.letter + ' Normal'}
            </button>
          </div>

          ${sec.items.map(it => {
            const chk = !!XABCDE_STATE.ticked[it.id];
            return `
              <label class="chk-item" style="${chk ? 'background:var(--red-bg);border-radius:7px;padding:8px 9px;font-weight:700;' : ''}">
                <input type="checkbox" data-xabcde-item="${it.id}" data-let="${sec.letter}" ${chk ? 'checked' : ''}>
                <span style="${chk ? 'text-decoration:none;color:var(--red);' : ''}">${esc(it.lbl)}</span>
              </label>
              ${chk ? `
                <div class="res-box" style="margin:4px 0 10px 0;border-left:4px solid ${it.sev==='red'?'var(--red-bd)':'var(--amber-bd)'};">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:5px;">
                    <strong style="color:${it.sev==='red'?'var(--red)':'var(--heading)'};font-size:13.8px;">
                      ${it.sev==='red'?'🚨 CONDUTA SALVADORA IMEDIATA:':'⚡ ALGORITMO DE MANEJO:'} ${esc(it.lbl.split('(')[0].trim())}
                    </strong>
                    ${it.hasTqBtn ? `<button class="btn-danger btn-sm" data-action="u4-xabcde-stamp-tq">${XABCDE_STATE.tqTime ? '⏱️ Torniquete: ' + esc(XABCDE_STATE.tqTime) : '⏱️ Carimbar Hora do Torniquete'}</button>` : ''}
                  </div>
                  <ul class="tight" style="margin-top:4px;">
                    ${it.steps.map(st => `<li>${esc(st)}</li>`).join('')}
                  </ul>
                </div>
              ` : ''}`;
          }).join('')}
        </div>`;
    }).join('')}

    <div class="card" style="border-left:4px solid var(--banner-bd);">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
        <h3 style="margin:0;">Evolução Estruturada Automática — Atendimento Inicial ao Politrauma (${totalTicked} achado(s))</h3>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button class="btn-copy" onclick="doCopy(${ctx.regCopy(summaryPlain, 'Evolução xABCDE copiada!')})">📋 Copiar Evolução xABCDE</button>
          <button class="btn-outline btn-sm" data-action="save-note" data-title="Avaliação Primária Trauma (xABCDE)" data-detail="${esc(summaryPlain)}">💾 Salvar no Prontuário</button>
          <button class="btn-outline btn-sm" onclick="doPrintRx(${ctx.regPrint('ATENDIMENTO AO POLITRAUMATIZADO — xABCDE (ATLS)', summaryPlain)})">🖨️ Imprimir A4</button>
        </div>
      </div>
      <div class="tpl-pre" style="background:var(--zebra);padding:10px 12px;border-radius:8px;border:1px solid var(--line);font-size:12.6px;">${esc(summaryPlain)}</div>
    </div>`;
}

function renderAtlsTrauma(ctx){
  const tab = ctx.subTab.u4_atls_trauma || 'xabcde';
  const A = ctx.getAd();

  return `
    <div class="pills">
      <button class="pill ${tab==='xabcde'?'active':''}" data-subtab="u4_atls_trauma:xabcde">xABCDE Interativo do Trauma (ATLS)</button>
      <button class="pill ${tab==='trauma'?'active':''}" data-subtab="u4_atls_trauma:trauma">Shock Index, Escore ABC (PTM) &amp; Tranexâmico</button>
      <button class="pill ${tab==='queim'?'active':''}" data-subtab="u4_atls_trauma:queim">Grande Queimado — Parkland (Adulto &amp; Ped)</button>
    </div>

    ${tab === 'xabcde' ? renderXabcdeInteractive(ctx) : tab === 'trauma' ? `
      <div class="card">
        <h3>Calculadora de Choque Hemorrágico, Escore ABC (PTM) &amp; Ácido Tranexâmico</h3>
        <div class="form-grid-3">
          <div class="field"><label>Perfil</label><select id="tr_perf"><option value="ad">Adulto</option><option value="ped">Pediátrico</option></select></div>
          <div class="field"><label>Peso (kg)</label><input type="number" step="0.5" id="tr_kg" value="${A.hasKg ? A.kg : ''}" placeholder="Ex: 70"></div>
          <div class="field"><label>Frequência Cardíaca (bpm)</label><input type="number" id="tr_fc" value="" placeholder="Ex: 124"></div>
          <div class="field"><label>PA Sistólica (mmHg)</label><input type="number" id="tr_pas" value="" placeholder="Ex: 86"></div>
          <div class="field"><label>Mecanismo Penetrante?</label><select id="tr_pen"><option value="0">Não (Contuso)</option><option value="1">Sim (+1 ABC)</option></select></div>
          <div class="field"><label>FAST Positivo?</label><select id="tr_fast"><option value="0">Não / Não realizado</option><option value="1">Sim (+1 ABC)</option></select></div>
        </div>
        <button class="btn-primary btn-block" data-action="u4-calc-trauma">🩸 Calcular Shock Index, Escore ABC, Tranexâmico &amp; Conduta</button>
        <div id="tr_out"></div>
      </div>

      <div class="card">
        <h3>Resumo Rápido das Intervenções Salvadoras no xABCDE</h3>
        <ul class="tight">
          <li><strong>X (Exsanguinante):</strong> compressão direta / empacotamento com gaze hemostática / torniquete proximal (anotar horário!).</li>
          <li><strong>A + Coluna:</strong> abertura com <i>Jaw-Thrust</i> + colar cervical; IOT em sequência rápida com estabilização manual em linha (MILS) se ECG &le; 8, hematoma cervical expansivo, estridor/queimadura inalatória ou choque refratário.</li>
          <li><strong>B (Tórax Letal):</strong> Pneumotórax hipertensivo → descompressão imediata (adulto: 5º EIC linha axilar anterior/média; criança: 2º EIC LHC ou 5º EIC) seguida de drenagem em selo d'água (5º EIC LAA/LAM). Pneumotórax aberto → curativo de 3 pontas.</li>
          <li><strong>C (Pelve &amp; Tríade Letal):</strong> fechar anel pélvico com lençol no nível dos <strong>trocânteres maiores</strong> (testar estabilidade apenas 1 vez!); aquecer fluidos/ambiente; repor Cálcio se transfusão maciça (citrato quela Ca²⁺!). Hipotensão permissiva (PAS 80–90) até hemostasia <strong>EXCETO em TCE grave (manter PAS &ge; 100–110) e gestantes!</strong></li>
          <li><strong>D (TCE com Herniação Iminente / Anisocoria):</strong> cabeceira 30° neutra, PaCO₂ 35–40 (hiperventilação leve 30–35 apenas transitória na herniação aguda!), <strong>Salina Hipertônica NaCl 3%</strong> (Adulto: 150–250 mL EV em 10–15 min; Ped: 3–5 mL/kg máx 250 mL) OU Manitol 20% 0,5–1 g/kg (2,5–5 mL/kg — evitar se hipotenso!).</li>
        </ul>
      </div>
    ` : `
      <div class="card">
        <h3>Ressuscitação Volêmica do Grande Queimado — Diretriz ATLS 10ª Ed / ABA</h3>
        <p class="muted" style="margin-bottom:10px;">Contabilizar apenas áreas de <strong>2º e 3º graus</strong> (eritema simples de 1º grau não entra na %SCQ!). Metade do volume corre nas primeiras <strong>8 horas contadas a partir do momento da queimadura</strong> (descontar horas já decorridas e volume pré-hospitalar) e metade nas 16 horas seguintes, titulando pela diurese horária!</p>
        <div class="form-grid-3">
          <div class="field"><label>Tipo de Paciente &amp; Queimadura</label>
            <select id="qm_tipo">
              <option value="ad2">Adulto / ≥14a Térmica ou Química (2 mL × kg × %SCQ RL)</option>
              <option value="ped3">Criança &lt;14a / &lt;30 kg Térmica (3 mL × kg × %SCQ RL + Basal SG)</option>
              <option value="elet4">Elétrica de Alta Voltagem — Qualquer Idade (4 mL × kg × %SCQ RL)</option>
            </select>
          </div>
          <div class="field"><label>Peso (kg)</label><input type="number" step="0.5" id="qm_kg" value="${A.hasKg ? A.kg : ''}" placeholder="Ex: 70"></div>
          <div class="field"><label>% Superfície Corporal Queimada (2º/3º grau)</label><input type="number" step="1" min="1" max="100" id="qm_scq" value="" placeholder="Ex: 25"></div>
          <div class="field"><label>Horas já decorridas desde o acidente</label><input type="number" step="0.5" min="0" max="7.5" id="qm_horas" value="" placeholder="Ex: 1"></div>
          <div class="field"><label>Cristaloide já infundido no transporte (mL)</label><input type="number" step="50" min="0" id="qm_prev" value="" placeholder="0"></div>
        </div>
        <button class="btn-primary btn-block" data-action="u4-calc-queim">🔥 Calcular Vazão em mL/h (1ª Fase e 2ª Fase) + Meta de Diurese</button>
        <div id="qm_out"></div>
      </div>
    `}`;
}

// ===== 6. SEPSE & CHOQUE SÉPTICO — PACOTE DA 1ª HORA =====
function renderSepseChoque(ctx){
  const mode = ctx.subTab.u4_sepse_choque || 'ad';
  const A = ctx.getAd();
  const P = ctx.getPed();
  const { F, R } = ctx;

  return `
    <div class="pills">
      <button class="pill ${mode==='ad'?'active':''}" data-subtab="u4_sepse_choque:ad">🩺 Sepse Adulto${A.hasKg?` (${F(A.kg,1)} kg)`:""}</button>
      <button class="pill ${mode==='ped'?'active':''}" data-subtab="u4_sepse_choque:ped">👶 Sepse Pediátrica / Neonatal${P.hasKg?` (${F(P.kg,P.kg<5?2:1)} kg)`:""}</button>
    </div>

    ${mode === 'ad' ? `
      ${ctx.renderAdBar('compact')}
      <div class="card">
        <h3>🦠 Pacote da 1ª Hora — Sepse &amp; Choque Séptico no Adulto (${F(A.kg,1)} kg)</h3>
        <div class="tbl-wrap"><table class="med-tbl">
          <thead><tr><th>Passo da 1ª Hora</th><th>Meta / Dose Calculada para ${F(A.kg,1)} kg</th></tr></thead>
          <tbody>
            <tr><td><b>1. Medir Lactato Arterial/Venoso</b></td><td>Colher imediato; se Lactato inicial &gt; 2 mmol/L, repetir em 2–4h para guiar clareamento.</td></tr>
            <tr><td><b>2. Hemoculturas (2 pares) + Culturas</b></td><td>Colher 2 pares periféricos (e de cateter se CVC &gt;48h) <b>ANTES</b> do ATB, sem atrasar o início (&le;45 min).</td></tr>
            <tr><td><b>3. Antibiótico EV de Amplo Espectro</b></td><td>• <b>Pulmonar comunitário:</b> Ceftriaxona 2 g EV + Azitromicina 500 mg EV/VO<br>• <b>Urinário comunitário:</b> Ceftriaxona 2 g EV (Nosocomial/SVD: Cefepime 2 g 8/8h ou Pip-Tazo 4,5 g 6/6h)<br>• <b>Abdominal:</b> Ceftriaxona 2 g EV + Metronidazol 500 mg EV 8/8h (ou Pip-Tazo 4,5 g 6/6h)<br>• <b>Pele necrosante / Choque grave:</b> Pip-Tazo 4,5 g (ou Meropenem 1–2 g) + Vancomicina ataque 20–25 mg/kg (${A.hasKg ? `<b>${Math.min(2000,R(A.kg*20,0))} mg</b>` : "informe peso acima"} EV lento) + Clindamicina 600–900 mg EV 8/8h (efeito antitoxina!)</td></tr>
            <tr><td><b>4. Expansão Cristaloide (30 mL/kg)</b></td><td class="td-calc">Se hipotensão (PAS &lt;90 / PAM &lt;65) ou Lactato &ge; 4 mmol/L: ${A.hasKg ? `<b>${R(A.kg*30,0)} mL</b>` : "<b>30 mL/kg (informe peso acima)</b>"} de Ringer Lactato (preferencial) ou SF 0,9% nas primeiras 3 horas, reavaliando fluido-responsividade (elevação passiva MMII / POCUS / variação PP).</td></tr>
            <tr><td><b>5. Vasopressor Precoce (PAM &ge; 65)</b></td><td class="td-calc"><b>Noradrenalina</b> (4 amp = 16 mg + 234 mL SG5% = 64 mcg/mL): iniciar 0,05–0,1 mcg/kg/min (${A.hasKg ? `<b>${F(0.05*A.kg*60/64,1)} a ${F(0.1*A.kg*60/64,1)} mL/h</b>` : "informe peso acima p/ mL/h"}) — pode iniciar em veia periférica calibrosa proximal até passar CVC! Se Nora &ge; 0,25–0,5 mcg/kg/min: associar <b>Vasopressina 0,03 U/min</b> + <b>Hidrocortisona 50 mg EV 6/6h</b> (200 mg/d).</td></tr>
          </tbody>
        </table></div>
      </div>
    ` : `
      ${ctx.renderPedBar(false)}
      <div class="card">
        <h3>🧸 Pacote da 1ª Hora — Choque Séptico Pediátrico &amp; Neonatal (${F(P.kg,P.kg<5?2:1)} kg)</h3>
        <div class="alert amber" style="margin-top:0;"><strong>Atenção Pediátrica:</strong> Hipotensão é sinal <strong>TARDIO</strong> e pré-PCR na criança! Reconhecer choque compensado pela tríade: taquicardia/bradicardia + alteração de perfusão (TEC &gt;2s ou pulso amplo/TEC em flash) + alteração do estado mental (irritabilidade/letargia).</div>
        ${!P.hasKg ? `<div class="alert amber"><strong>⚠️ Informe o Peso da criança/RN na barra acima</strong> para calcular os volumes de expansão e doses de antibióticos da 1ª hora.</div>` : `<div class="tbl-wrap"><table class="med-tbl">
          <thead><tr><th>Intervenção</th><th>Conduta &amp; Dose Calculada para ${F(P.kg,P.kg<5?2:1)} kg (${P.faixa})</th></tr></thead>
          <tbody>
            <tr><td><b>1. Acesso EV/IO em &le;5 min + HGT/Ca²⁺</b></td><td>Colher Hemocultura, Lactato, Gaso, HGT e Ca iônico. Corrigir hipoglicemia (SG10% ${P.isNeo?F(P.kg*2,1):R(P.kg*5,0)} mL) e hipocalcemia (Gluconato Ca 10% ${F(Math.min(10,P.kg*0.6),1)} mL EV lento).</td></tr>
            <tr><td><b>2. Antibiótico na 1ª Hora (Choque)</b></td><td class="td-calc">${P.isNeo
              ? `<b>RN (&le;28d):</b> Ampicilina 50–100 mg/kg/dose (<b>${R(P.kg*50,0)}–${R(P.kg*100,0)} mg</b>) + Gentamicina 4–5 mg/kg (<b>${F(P.kg*4.5,1)} mg</b>) [+ Cefotaxima ${R(P.kg*50,0)} mg se suspeita meningite; Aciclovir ${R(P.kg*20,0)} mg se risco HSV]. PROIBIDO Ceftriaxona no RN!`
              : `<b>Criança (&gt;28d comunitário):</b> Ceftriaxona 50–100 mg/kg/dia (<b>${Math.min(2000,R(P.kg*75,0))} mg</b> EV; meningite 100 mg/kg/d 12/12h) [+ Vancomicina 15 mg/kg (<b>${Math.min(1000,R(P.kg*15,0))} mg</b>) se choque grave/MRSA/meningite].`}</td></tr>
            <tr><td><b>3. Expansão em Alíquotas Revisadas</b></td><td class="td-calc">${P.isNeo
              ? `<b>RN:</b> Bolus cauteloso de <b>10 mL/kg = ${R(P.kg*10,0)} mL</b> de SF 0,9% em 10–20 min (máx 20 mL/kg antes de iniciar inotrópico/vasopressor — risco de HPIV e sobrecarga!).`
              : `<b>Pediatria (Surviving Sepsis):</b> Alíquotas de <b>10 a 20 mL/kg (${R(P.kg*10,0)} a ${Math.min(1000,R(P.kg*20,0))} mL)</b> de RL/SF em 10–15 min (até 40–60 mL/kg na 1ªh se UTI disponível; máximo 40 mL/kg se sem UTI). <b>OBRIGATÓRIO</b> palpar borda hepática e auscultar bases pulmonares após cada alíquota!`}</td></tr>
            <tr><td><b>4. Droga Vasoativa Precoce (Periférica/IO permitida!)</b></td><td>Se refratário a 40 mL/kg (ou 20 mL/kg em RN): iniciar <b>Adrenalina</b> (preferida na disfunção miocárdica/choque frio: 0,05–0,3 mcg/kg/min) ou <b>Noradrenalina</b> (preferida na vasodilatação/choque quente: 0,05–0,5 mcg/kg/min) — abrir módulo <b>7. DVAs em BIC</b> para diluição exata em seringa de 50 mL!</td></tr>
          </tbody>
        </table></div>`}
      </div>
    `}`;
}

// ===== 7. DROGAS VASOATIVAS, VASODILATADORES & SEDAÇÃO EM BIC (AUDITADO!) =====
function renderDvaBic(ctx){
  const mode = ctx.subTab.u4_dva_bic || 'ad';
  const A = ctx.getAd();
  const P = ctx.getPed();
  const { F, R, esc } = ctx;

  if (mode === 'ad') {
    const kg = A.kg;
    const adDvas = [
      { nome:'Noradrenalina Padrão (64 mcg/mL)', prep:'4 ampolas (16 mg = 16 mL) + 234 mL de SG 5% (Volume Final = 250 mL)', conc:64, unit:'mcg/kg/min', min:0.05, hab:0.2, max:1.5, via:'Periférico calibroso proximal permitido temporariamente (ideal migrar p/ CVC)' },
      { nome:'Noradrenalina Concentrada (128 mcg/mL)', prep:'8 ampolas (32 mg = 32 mL) + 218 mL de SG 5% (Volume Final = 250 mL)', conc:128, unit:'mcg/kg/min', min:0.05, hab:0.3, max:2.0, via:'🚨 OBRIGATÓRIO ACESSO VENOSO CENTRAL (CVC)!' },
      { nome:'Adrenalina Contínua (60 mcg/mL)', prep:'6 ampolas (6 mg = 6 mL) + 94 mL de SF 0,9% ou SG 5% (Volume Final = 100 mL)', conc:60, unit:'mcg/kg/min', min:0.05, hab:0.15, max:1.0, via:'Periférico proximal temporário permitido (preferir CVC)' },
      { nome:'Vasopressina (0,2 U/mL — dose fixa s/ peso)', prep:'1 ampola (20 U = 1 mL) + 99 mL de SF 0,9% ou SG 5% (Volume Final = 100 mL)', conc:0.2, unit:'U/min_fix', min:0.01, hab:0.03, max:0.04, via:'🚨 Preferir Acesso Venoso Central (alto risco de necrose cutânea se extravasar!)' },
      { nome:'Dobutamina (1.000 mcg/mL)', prep:'1 ampola (250 mg = 20 mL) + 230 mL de SF 0,9% ou SG 5% (Volume Final = 250 mL)', conc:1000, unit:'mcg/kg/min', min:2.5, hab:5.0, max:20.0, via:'Periférico calibroso ou CVC' },
      { nome:'Dopamina (1.000 mcg/mL)', prep:'5 ampolas (250 mg = 50 mL) + 200 mL de SF 0,9% ou SG 5% (Volume Final = 250 mL)', conc:1000, unit:'mcg/kg/min', min:2.0, hab:7.5, max:20.0, via:'Periférico temporário (≤1.600 mcg/mL) ou CVC' },
      { nome:'Nitroprussiato — Nipride (200 mcg/mL • Fotossensível!)', prep:'1 ampola (50 mg = 2 mL) + 248 mL de SG 5% (Volume Final = 250 mL)', conc:200, unit:'mcg/kg/min', min:0.25, hab:1.0, max:8.0, via:'Equipo fotossensível obrigatório + monitorização rigorosa de PA' },
      { nome:'Nitroglicerina — Tridil (200 mcg/mL • mcg/min fixo)', prep:'1 ampola (50 mg = 10 mL) + 240 mL de SG 5% em frasco Ecoflac/vidro (Volume Final = 250 mL)', conc:200, unit:'mcg/min_fix', min:5, hab:30, max:200, via:'Periférico ou CVC (CI absoluta se sildenafila <24h/tadalafila <48h ou IAM de VD!)' },
      { nome:'Fentanil Contínuo Adulto (10 mcg/mL)', prep:'2 ampolas de 10 mL (1.000 mcg = 20 mL) + 80 mL de SF 0,9% (Volume Final = 100 mL)', conc:10, unit:'mcg/kg/h', min:0.5, hab:1.5, max:3.0, via:'Periférico ou CVC' },
      { nome:'Midazolam Contínuo Adulto (1 mg/mL)', prep:'2 ampolas de 50mg/10mL (100 mg = 20 mL) + 80 mL de SF 0,9% (Volume Final = 100 mL)', conc:1, unit:'mg/kg/h', min:0.02, hab:0.08, max:0.2, via:'Periférico ou CVC' },
      { nome:'Propofol 1% Puro (10 mg/mL)', prep:'Frasco puro 1% (1.000 mg = 100 mL — trocar equipo a cada 12h)', conc:10, unit:'mg/kg/h', min:0.5, hab:2.0, max:4.0, via:'Veia calibrosa ou CVC (monitorar TG e PRIS se >48h)' },
      { nome:'Dexmedetomidina — Precedex (4 mcg/mL)', prep:'2 ampolas (400 mcg = 4 mL) + 96 mL de SF 0,9% (Volume Final = 100 mL)', conc:4, unit:'mcg/kg/h', min:0.2, hab:0.6, max:1.4, via:'Periférico ou CVC (SEM bolus! Vigiar bradicardia)' }
    ];

    const calcRate = (d, dose) => {
      if (d.unit === 'mcg/kg/min') return (dose * kg * 60) / d.conc;
      if (d.unit === 'U/min_fix') return (dose * 60) / d.conc;
      if (d.unit === 'mcg/min_fix') return (dose * 60) / d.conc;
      return (dose * kg) / d.conc; // mcg/kg/h ou mg/kg/h
    };

    return `
      <div class="pills">
        <button class="pill active" data-subtab="u4_dva_bic:ad">🩺 Bombas Adulto${A.hasKg?` (${F(kg,1)} kg)`:""}</button>
        <button class="pill" data-subtab="u4_dva_bic:ped">👶 Bombas Pediátricas &amp; Neonatais${P.hasKg?` (${F(P.kg,P.kg<5?2:1)} kg)`:""} (Seringa 50 mL)</button>
      </div>
      ${ctx.renderAdBar('compact')}
      <div class="card">
        <h3>🎛️ Drogas Vasoativas, Vasodilatadores &amp; Sedação em BIC — Adulto (${F(kg,1)} kg)</h3>
        <div class="alert green" style="margin-top:0;"><strong>Segurança de Preparo:</strong> Todos os preparos abaixo especificam <strong>volume exato da ampola + volume exato de diluente</strong> (sem a sigla ambígua "qsp") e alertam sobre necessidade de Acesso Venoso Central.</div>
        <div class="tbl-wrap"><table class="med-tbl">
          <thead><tr><th>Droga &amp; Concentração</th><th>Preparo Exato (Ampola + Diluente)</th><th>Vazão Inicial → Habitual → Máx (mL/h)</th><th>Via Segura</th></tr></thead>
          <tbody>
            ${adDvas.map(d => {
              const uLbl = d.unit.replace('_fix','');
              const isCvc = d.via.includes('OBRIGATÓRIO') || d.via.includes('Preferir Acesso');
              return `<tr>
                <td><b>${esc(d.nome)}</b><br><span class="muted">Faixa: ${d.min}–${d.max} ${uLbl}</span></td>
                <td>${esc(d.prep)}</td>
                <td class="td-calc">${(A.hasKg || d.unit.endsWith("_fix")) ? `Inic (${d.min}): <b>${F(calcRate(d,d.min),1)} mL/h</b><br>Hab (${d.hab}): <b>${F(calcRate(d,d.hab),1)} mL/h</b><br>Máx (${d.max}): <b>${F(calcRate(d,d.max),1)} mL/h</b>` : `<span class="muted">⚠️ Informe o Peso (kg) na barra acima</span>`}</td>
                <td class="${isCvc?'td-red':''}">${esc(d.via)}</td>
              </tr>`;
            }).join('')}
          </tbody>
        </table></div>
      </div>`;
  }

  // MODO PEDIÁTRICO & NEONATAL — SERINGA DE 50 mL COM VOLUMES EXPLÍCITOS + TRAVA DE CONCENTRAÇÃO/VIA CENTRAL!
  const kg = P.kg;
  // Monta diluições padronizadas seguras em seringa de 50 mL adaptadas à faixa de peso (evitando concentrações absurdas da "Regra dos 6" em >15 kg!)
  const makePedSyringe = (nome, ampConcMgMl, targetConcMcgMl, maxPeriphMcgMl, diluente, unit, dMin, dHab, dMax, obs) => {
    const totalMg = (targetConcMcgMl * 50) / 1000;
    const mlAmp = totalMg / ampConcMgMl;
    const mlDil = Math.max(0, 50 - mlAmp);
    const needCvc = maxPeriphMcgMl && targetConcMcgMl > maxPeriphMcgMl;
    const rate = (dose) => unit === 'mcg/kg/min' ? (dose * kg * 60) / targetConcMcgMl : (dose * kg * 1000) / targetConcMcgMl;
    return {
      nome,
      concLbl: `${F(targetConcMcgMl, targetConcMcgMl<10?1:0)} mcg/mL`,
      prep: `Aspirar ${F(mlAmp,2)} mL da ampola (${ampConcMgMl} mg/mL) + ${F(mlDil,2)} mL de ${diluente} (Volume Final = 50 mL)`,
      rates: `Inic (${dMin} ${unit}): ${F(rate(dMin),2)} mL/h | Hab (${dHab}): ${F(rate(dHab),2)} mL/h | Máx (${dMax}): ${F(rate(dMax),1)} mL/h`,
      via: needCvc ? `🚨 CVC OBRIGATÓRIO (${targetConcMcgMl} > ${maxPeriphMcgMl} mcg/mL)` : `✅ Periférico temporário permitido (≤${maxPeriphMcgMl||'padrão'} mcg/mL; ideal migrar p/ CVC/PICC)`,
      needCvc,
      obs
    };
  };

  const noraConc = kg < 5 ? 16 : (kg < 15 ? 32 : 64); // Sempre <= 64 mcg/mL p/ permitir início periférico seguro; opção concentrada 128 p/ CVC!
  const adrConc = kg < 5 ? 16 : (kg < 15 ? 30 : 60);
  const dobConc = kg < 5 ? 500 : (kg < 20 ? 1000 : 2000);
  const midConc = kg < 5 ? 200 : (kg < 20 ? 500 : 1000); // mcg/mL (0.2, 0.5, 1 mg/mL)
  const fenConc = kg < 5 ? 2 : (kg < 20 ? 5 : 10);       // mcg/mL

  const pedList = [
    makePedSyringe('Noradrenalina Padrão (Periférico/CVC)', 1.0, noraConc, 64, 'SG 5%', 'mcg/kg/min', 0.05, 0.2, 1.0, 'Amp 4 mg/4 mL = 1 mg/mL. Preferir SG 5% (evita oxidação).'),
    makePedSyringe('Noradrenalina Concentrada (Restrição Hídrica)', 1.0, 128, 64, 'SG 5%', 'mcg/kg/min', 0.05, 0.2, 1.5, 'Exclusiva para Cateter Venoso Central!'),
    makePedSyringe('Adrenalina Contínua', 1.0, adrConc, 60, 'SF 0,9% ou SG 5%', 'mcg/kg/min', 0.05, 0.15, 1.0, 'Amp 1 mg/1 mL. <0,3 mcg/kg/min efeito inotrópico predominante.'),
    makePedSyringe('Dobutamina', 12.5, dobConc, 5000, 'SF 0,9% ou SG 5%', 'mcg/kg/min', 2.5, 7.5, 20.0, 'Amp 250 mg/20 mL = 12,5 mg/mL.'),
    makePedSyringe('Milrinona', 1.0, 200, 200, 'SF 0,9% ou SG 5%', 'mcg/kg/min', 0.25, 0.5, 0.75, 'Amp 10 mg/10 mL = 1 mg/mL. Reduzir na LRA; vigiar hipotensão.'),
    makePedSyringe('Midazolam Contínuo', 5.0, midConc, 2000, 'SF 0,9%', 'mg/kg/h', 0.05, 0.15, 0.3, 'Amp 15 mg/3 mL ou 50 mg/10 mL = 5 mg/mL.'),
    makePedSyringe('Fentanil Contínuo', 0.05, fenConc, 50, 'SF 0,9%', 'mcg/kg/h', 0.001, 0.002, 0.004, 'Nota: doses ao lado expressas em mg/kg/h (0,001 mg/kg/h = 1 mcg/kg/h; 0,002 = 2 mcg/kg/h).')
  ];
  // Corrige exibição amigável de Fentanil em mcg/kg/h e adiciona PGE1 se RN
  const fentaRate = d => (d * kg) / fenConc;
  pedList[pedList.length - 1] = {
    nome: 'Fentanil Contínuo',
    concLbl: `${fenConc} mcg/mL`,
    prep: `Aspirar ${F((fenConc*50)/50, 2)} mL da ampola (50 mcg/mL) + ${F(50 - (fenConc*50)/50, 2)} mL de SF 0,9% (Volume Final = 50 mL)`,
    rates: `Inic (1 mcg/kg/h): ${F(fentaRate(1),2)} mL/h | Hab (2 mcg/kg/h): ${F(fentaRate(2),2)} mL/h | Máx (4 mcg/kg/h): ${F(fentaRate(4),1)} mL/h`,
    via: '✅ Periférico ou CVC',
    needCvc: false,
    obs: 'Em RN iniciar com 0,5 a 1 mcg/kg/h (' + F(fentaRate(0.5),2) + ' a ' + F(fentaRate(1),2) + ' mL/h).'
  };
  if (P.isNeo || kg <= 6) {
    // Prostaglandina E1 (Alprostadil 500 mcg/1 mL): 1 amp (500 mcg = 1 mL) + 49 mL SG 5% = 10 mcg/mL
    const pgeRate = d => (d * kg * 60) / 10;
    pedList.push({
      nome: 'Prostaglandina E1 — Alprostadil (Cardiopatia Canal-Dependente)',
      concLbl: '10 mcg/mL',
      prep: 'Aspirar 1,0 mL da ampola (500 mcg/1 mL) + 49,0 mL de SG 5% ou SF 0,9% (Volume Final = 50 mL)',
      rates: `Ataque/Abertura (0,05 mcg/kg/min): ${F(pgeRate(0.05),2)} mL/h | Manutenção (0,01–0,03): ${F(pgeRate(0.01),2)} a ${F(pgeRate(0.03),2)} mL/h`,
      via: '✅ CVU / PICC ou Periférico exclusivo dedicado',
      needCvc: false,
      obs: '⚠️ Risco alto de APNEIA, febre e hipotensão — material de IOT pronto antes de ligar a bomba!'
    });
  }

  return `
    <div class="pills">
      <button class="pill" data-subtab="u4_dva_bic:ad">🩺 Bombas Adulto${A.hasKg?` (${F(A.kg,1)} kg)`:""}</button>
      <button class="pill active" data-subtab="u4_dva_bic:ped">👶 Bombas Pediátricas &amp; Neonatais${P.hasKg?` (${F(kg,kg<5?2:1)} kg)`:""} (Seringa 50 mL)</button>
    </div>
    ${ctx.renderPedBar(false)}
    <div class="card">
      <div class="card-head" style="flex-wrap:wrap;">
        <h3>👶 Bombas de Infusão em Seringa de 50 mL — Pediatria &amp; Neonatologia (${F(kg,kg<5?2:1)} kg)</h3>
        <button class="btn-outline btn-sm" data-action="u4-goto-auditor-bic">🔍 Abrir Auditor Reverso de BIC</button>
      </div>
      <div class="alert blue" style="margin-top:0;">
        <strong>Auditoria Anti-Erro Aplicada:</strong> Substitui a antiga "Regra dos 6 com qsp" (que gerava concentrações &gt;200 mcg/mL em crianças maiores e risco de erro de diluição) por <strong>concentrações fixas seguras por faixa de peso</strong>, exibindo <strong>X mL da ampola + Y mL de diluente (Volume Final = 50 mL)</strong> e selo automático de <strong>Via Central vs. Periférica</strong>.
      </div>
      ${!P.hasKg ? `<div class="alert amber"><strong>⚠️ Informe o Peso da criança/RN na barra acima</strong> para selecionar a concentração segura da seringa de 50 mL e calcular as vazões em mL/h.</div>` : `<div class="tbl-wrap"><table class="med-tbl">
        <thead><tr><th>Droga &amp; Concentração Final</th><th>Preparo Exato p/ Seringa de 50 mL</th><th>Vazões p/ ${F(kg,kg<5?2:1)} kg (mL/h)</th><th>Via &amp; Segurança</th></tr></thead>
        <tbody>
          ${pedList.map(d => `<tr>
            <td><b>${esc(d.nome)}</b><br><span class="badge blue">${esc(d.concLbl)}</span></td>
            <td><b>${esc(d.prep)}</b><br><span class="muted">${esc(d.obs)}</span></td>
            <td class="td-calc">${esc(d.rates)}</td>
            <td class="${d.needCvc?'td-red':''}">${esc(d.via)}</td>
          </tr>`).join('')}
        </tbody>
      </table></div>`}
    </div>`;
}

// ===== 8. VENTILAÇÃO MECÂNICA, VNI & CHECKLIST DOPE =====
function renderVM(ctx){
  const cenarios = window.VM_CENARIOS || {};
  const st = ctx.STATE.vm;
  const A = ctx.getAd();
  const P = ctx.getPed();
  const { F, R, esc } = ctx;

  const cenKey = st.cenario || 'sara';
  const cen = cenarios[cenKey] || cenarios.protetora || { label:'Protetora', vcMin:6, vcMax:6, fr:'14–18', peep:'5–8', ie:'1:2', sat:'92–96%', obs:'' };
  const isPedCen = cenKey === 'ped';
  const refKg = isPedCen ? P.kg : A.pesoPred;
  const vc4 = R(refKg * 4, 0), vc6 = R(refKg * 6, 0), vc8 = R(refKg * 8, 0);

  return `
    ${isPedCen ? ctx.renderPedBar(true) : ctx.renderAdBar('compact')}
    <div class="card">
      <h3>🌬️ Regulagem Inicial da Ventilação Mecânica Protetora</h3>
      <div class="vm-preset-grid">
        ${Object.keys(cenarios).map(k => `<button class="pill ${cenKey===k?'active':''}" data-action="u4-vm-cen" data-cen="${k}">${esc(cenarios[k].label)}</button>`).join('')}
      </div>

      ${refKg <= 0 ? `<div class="alert amber"><strong>⚠️ Informe ${isPedCen ? 'o Peso (kg) da criança' : 'a Altura (cm) do adulto'} na barra acima</strong> para calcular o ${isPedCen ? 'Volume Corrente pediátrico' : 'Peso Predito (PBW) e o Volume Corrente protetor'}.</div>` : ''}
      <div class="vm-out-grid">
        <div class="vm-kpi">
          <div class="vk-l">${isPedCen ? 'Peso Real Ped/Neo' : `Peso Predito (${A.sexo}${A.hasAlt?', '+A.altCm+'cm':''})`}</div>
          <div class="vk-v">${refKg > 0 ? F(refKg, 1)+' kg' : '—'}</div>
          <div class="vk-s">${isPedCen ? 'RN/Lactente: preferir PCV' : 'Calculado pela altura (nunca peso real!)'}</div>
        </div>
        <div class="vm-kpi">
          <div class="vk-l">Volume Corrente Alvo (${cen.vcMin}–${cen.vcMax} mL/kg)</div>
          <div class="vk-v">${refKg > 0 ? `${R(refKg*cen.vcMin,0)}${cen.vcMin!==cen.vcMax?'–'+R(refKg*cen.vcMax,0):''} mL` : '—'}</div>
          <div class="vk-s">${refKg > 0 ? `4 mL/kg: ${vc4} | 6 mL/kg: ${vc6} | 8 mL/kg: ${vc8} mL` : 'Aguardando altura/peso'}</div>
        </div>
        <div class="vm-kpi">
          <div class="vk-l">FR Inicial &amp; Relação I:E</div>
          <div class="vk-v">${esc(cen.fr)} irpm</div>
          <div class="vk-s">I:E ${esc(cen.ie)}</div>
        </div>
        <div class="vm-kpi">
          <div class="vk-l">PEEP Inicial &amp; Meta SpO₂</div>
          <div class="vk-v">PEEP ${esc(cen.peep)}</div>
          <div class="vk-s">Alvo SpO₂: ${esc(cen.sat)}</div>
        </div>
      </div>

      <div class="alert blue">${esc(cen.obs)}</div>

      <h4>Mecânica Respiratória à Beira do Leito (Driving Pressure, Complacência &amp; Índice de Tobin)</h4>
      <div class="form-grid-3">
        <div class="field"><label>Pressão de Platô — Pplat (cmH₂O)</label><input type="number" step="1" id="vm_plat" value="" placeholder="Ex: 24"></div>
        <div class="field"><label>PEEP Total (cmH₂O)</label><input type="number" step="1" id="vm_peep" value="" placeholder="Ex: 10"></div>
        <div class="field"><label>Pressão de Pico — Ppico (cmH₂O)</label><input type="number" step="1" id="vm_pico" value="" placeholder="Ex: 29"></div>
        <div class="field"><label>Volume Corrente Exalado (mL)</label><input type="number" step="10" id="vm_vce" value="${refKg > 0 ? vc6 : ''}" placeholder="Ex: 420"></div>
        <div class="field"><label>FR Espontânea no TRE (irpm — Tobin)</label><input type="number" step="1" id="vm_fr_tre" value="" placeholder="Ex: 22"></div>
      </div>
      <button class="btn-primary btn-block" data-action="u4-calc-mecanica">📊 Calcular Driving Pressure (ΔP), Complacência, Resistência &amp; Tobin (IRRS)</button>
      <div id="vm_mec_out"></div>
    </div>

    <div class="card">
      <h3>🚨 Dessaturação Súbita ou Alarme de Pressão Alta no Ventilador — Mnemonico DOPE</h3>
      <ul class="tight">
        <li><strong>D — Deslocamento:</strong> extubação acidental ou intubação seletiva (brônquio fonte direito)? Checar capnografia, simetria torácica e marcação em cm na rima labial!</li>
        <li><strong>O — Obstrução:</strong> rolha de secreção espessa, sangue, dobra do tubo ou paciente mordendo o TOT? Desconectar, passar sonda de aspiração e sedar/bloquear se necessário.</li>
        <li><strong>P — Pneumotórax (ou PEEP/Broncoespasmo/Auto-PEEP):</strong> hipertimpânico + murmúrio abolido unilateral + hipotensão = descompressão imediata! Se auto-PEEP grave na asma/DPOC: desconectar brevemente do ventilador por 10–15s para esvaziar aprisionamento aéreo!</li>
        <li><strong>E — Equipamento:</strong> falha na fonte de O₂, desconexão do circuito, vazamento do cuff ou válvula expiratória travada? Na dúvida: <strong>desconectar do ventilador e ventilar manualmente com BVM + O₂ 100%!</strong></li>
      </ul>
    </div>`;
}

// ===== HOOKS DO MÓDULO =====
function render(modId, ctx){
  if (modId === 'u4_iot_sri') return renderIotSri(ctx);
  if (modId === 'u4_acls') return renderAcls(ctx);
  if (modId === 'u4_pals_broselow') return renderPalsBroselow(ctx);
  if (modId === 'u4_reanim_neo') return renderReanimNeo(ctx);
  if (modId === 'u4_atls_trauma') return renderAtlsTrauma(ctx);
  if (modId === 'u4_sepse_choque') return renderSepseChoque(ctx);
  if (modId === 'u4_dva_bic') return renderDvaBic(ctx);
  if (modId === 'u4_vm') return renderVM(ctx);
  return null;
}

function postRender(modId, ctx){
  if (modId === 'u4_atls_trauma') {
    document.querySelectorAll('[data-xabcde-item]').forEach(ch => {
      ch.onchange = () => {
        const id = ch.dataset.xabcdeItem;
        const letKey = ch.dataset.let;
        XABCDE_STATE.ticked[id] = ch.checked;
        if (ch.checked && letKey) XABCDE_STATE.cleanLetters[letKey] = false;
        ctx.refreshDynamic();
      };
    });
    const mec = document.getElementById('xabcde_mec_inp');
    if (mec) {
      mec.onchange = () => { XABCDE_STATE.mecanismo = mec.value; ctx.refreshDynamic(); };
    }
  }
  if (modId === 'u4_pals_broselow') {
    const inp = document.getElementById('u4_bros_cm');
    const rng = document.getElementById('u4_bros_range');
    if (inp) inp.oninput = () => { ctx.STATE.brosCm = inp.value; ctx.refreshDynamic(); };
    if (rng) rng.oninput = () => { ctx.STATE.brosCm = rng.value; ctx.refreshDynamic(); };
  }
}

function handleAction(action, target, ctx){
  const { valN, valS, F, R, esc } = ctx;

  if (action === 'u4-apply-bros-kg') {
    ctx.STATE.ped.kg = Number(target.dataset.kg) || 15;
    ctx.STATE.ped.g = '';
    ctx.subTab.u4_pals_broselow = 'lider';
    ctx.rerender();
    ctx.toast(`Peso estimado (${target.dataset.kg} kg) aplicado ao Líder Dinâmico PALS!`);
    return true;
  }

  // --- AÇÕES DO LÍDER DINÂMICO (ACLS & PALS) E CAUSAS REVERSÍVEIS 5H/6H & 5T ---
  if (action === 'u4-ref-pick-cause-ad') {
    RCP_LEADER.refCauseAd = (RCP_LEADER.refCauseAd === target.dataset.cid) ? '' : (target.dataset.cid || '');
    ctx.refreshDynamic();
    return true;
  }
  if (action === 'u4-ref-pick-cause-ped') {
    RCP_LEADER.refCausePed = (RCP_LEADER.refCausePed === target.dataset.cid) ? '' : (target.dataset.cid || '');
    ctx.refreshDynamic();
    return true;
  }
  if (action === 'u4-ldr-pick-cause-acls' || action === 'u4-ldr-pick-cause-pals') {
    const sc = action.endsWith('pals') ? 'pals' : 'acls';
    RCP_LEADER[sc].selCause = (RCP_LEADER[sc].selCause === target.dataset.cid) ? '' : (target.dataset.cid || '');
    ctx.refreshDynamic();
    return true;
  }
  if (action === 'u4-ldr-log-cause') {
    const sc = target.dataset.scope || 'acls';
    addLeaderLog(sc, `Investigada/tratada causa reversível: ${target.dataset.lbl}`, ctx);
    ctx.refreshDynamic();
    ctx.toast(`Registrado na folha de RCP: ${target.dataset.lbl}`);
    return true;
  }
  if (action === 'u4-ldr-start-cpr') {
    const sc = target.dataset.scope || 'acls';
    if (ctx.timer) {
      ctx.timer.setMetro(true);
      ctx.timer.start('rcp');
    }
    if (!RCP_LEADER[sc].log.length) {
      addLeaderLog(sc, `Início da RCP (${sc === 'pals' ? 'PALS' : 'ACLS'}) + Metrônomo 110 bpm`, ctx);
    } else {
      addLeaderLog(sc, 'RCP retomada + Metrônomo 110 bpm', ctx);
    }
    ctx.refreshDynamic();
    return true;
  }
  if (action === 'u4-ldr-reset') {
    const sc = target.dataset.scope || 'acls';
    if (target.dataset.confirmed !== '1') {
      target.dataset.confirmed = '1';
      target.textContent = '⚠️ Confirmar Zerar?';
      return true;
    }
    RCP_LEADER[sc] = makeDefaultLeaderState('');
    if (ctx.timer) ctx.timer.reset();
    ctx.refreshDynamic();
    ctx.toast('Painel do Líder e cronômetro zerados.');
    return true;
  }
  if (action === 'u4-ldr-rhythm') {
    const sc = target.dataset.scope || 'acls';
    const r = target.dataset.r || 'none';
    const st = RCP_LEADER[sc];
    st.rhythm = r;
    const rNames = {
      fv_tv: 'FV / TV sem Pulso (Chocável)',
      aesp: 'AESP (Sem pulso)',
      assist: 'Assistolia',
      bradi_inst: 'Bradicardia Instável (c/ pulso)',
      taqui_inst_est: 'Taquicardia Instável — QRS Estreito',
      taqui_inst_lar: 'Taquicardia Instável — QRS Largo',
      tsv_est: 'TSV Estável',
      tv_est: 'TV Monomórfica Estável',
      fa_bradi_est: sc === 'pals' ? 'Ritmo Sinusal / Bradi Estável' : 'FA / Flutter / Bradi Estável',
      rce: '🎯 RCE — Retorno da Circulação Espontânea!'
    };
    const isArrest = (r === 'fv_tv' || r === 'aesp' || r === 'assist');
    if (ctx.timer) {
      const snap = ctx.timer.getState();
      if (isArrest) {
        ctx.timer.setMetro(true);
        if (!snap.running && snap.sec === 0) {
          ctx.timer.start('rcp');
        } else if (snap.cycleSec >= 15 || snap.cycleDue) {
          ctx.timer.nextRcpCycle(true);
        } else {
          ctx.timer.start('rcp');
        }
      } else if (r === 'rce') {
        ctx.timer.setMetro(false);
        ctx.timer.pause();
      } else {
        // Ritmos com pulso: desliga o tic-tic de compressão torácica
        ctx.timer.setMetro(false);
      }
    }
    const cNum = ctx.timer ? ctx.timer.getState().cycleNum : 1;
    addLeaderLog(sc, `Ritmo no monitor${isArrest ? ' (Ciclo #' + cNum + ')' : ''}: ${rNames[r] || r}`, ctx);
    ctx.refreshDynamic();
    return true;
  }
  if (action === 'u4-ldr-shock') {
    const sc = target.dataset.scope || 'acls';
    const st = RCP_LEADER[sc];
    st.shocks++;
    addLeaderLog(sc, `⚡ CHOQUE #${st.shocks} APLICADO (${target.dataset.j} J — Assíncrono) → Compressões retomadas`, ctx);
    ctx.refreshDynamic();
    ctx.toast(`Choque #${st.shocks} (${target.dataset.j} J) registrado!`);
    return true;
  }
  if (action === 'u4-ldr-cve') {
    const sc = target.dataset.scope || 'acls';
    const st = RCP_LEADER[sc];
    st.cves++;
    addLeaderLog(sc, `⚡ CARDIOVERSÃO SINCRONIZADA #${st.cves} (${target.dataset.j})`, ctx);
    ctx.refreshDynamic();
    ctx.toast(`CVE Sincronizada #${st.cves} registrada!`);
    return true;
  }
  if (action === 'u4-ldr-drug') {
    const sc = target.dataset.scope || 'acls';
    const isPed = sc === 'pals';
    const st = RCP_LEADER[sc];
    const kg = isPed ? ctx.getPed().kg : ctx.getAd().kg;
    const d = target.dataset.drug;
    const curSec = ctx.timer ? ctx.timer.getState().sec : 0;

    if (d === 'epi') {
      st.epiCount++;
      st.lastEpiSec = curSec;
      const doseLbl = isPed ? `${F(Math.min(1, kg * 0.01), 2)} mg (${F(Math.min(10, kg * 0.1), 2)} mL 1:10.000)` : '1 mg';
      addLeaderLog(sc, `💉 Adrenalina #${st.epiCount} administrada (${doseLbl} EV/IO)`, ctx);
      ctx.toast(`Adrenalina #${st.epiCount} registrada (cronômetro 3–5 min iniciado)!`);
    } else if (d === 'amio') {
      st.amioCount++;
      const doseLbl = isPed ? `${R(Math.min(300, kg * 5), 0)} mg (${F(Math.min(6, (kg * 5) / 50), 2)} mL)` : (st.amioCount === 1 ? '300 mg (6 mL)' : '150 mg (3 mL)');
      addLeaderLog(sc, `💉 Amiodarona bolus #${st.amioCount} administrada (${doseLbl} EV/IO)`, ctx);
      ctx.toast(`Amiodarona #${st.amioCount} registrada!`);
    } else if (d === 'amio_lenta') {
      const doseLbl = isPed ? `${R(Math.min(300, kg * 5), 0)} mg em 20–60 min` : '150 mg em 100 mL SG5% em 10–20 min';
      addLeaderLog(sc, `💉 Amiodarona em infusão lenta iniciada (${doseLbl})`, ctx);
      ctx.toast('Amiodarona lenta registrada!');
    } else if (d === 'lido') {
      st.lidoCount++;
      const doseLbl = isPed ? `${F(Math.min(100, kg * 1), 1)} mg` : `${R(kg * (st.lidoCount === 1 ? 1.2 : 0.6), 0)} mg`;
      addLeaderLog(sc, `💉 Lidocaína #${st.lidoCount} administrada (${doseLbl} EV/IO)`, ctx);
      ctx.toast('Lidocaína registrada!');
    } else if (d === 'atro') {
      st.atroCount++;
      const doseLbl = isPed ? `${F(Math.min(0.5, kg * 0.02), 2)} mg (${F(Math.min(2, (kg * 0.02) / 0.25), 2)} mL)` : '1 mg';
      addLeaderLog(sc, `💉 Atropina #${st.atroCount} administrada (${doseLbl} EV/IO)`, ctx);
      ctx.toast(`Atropina #${st.atroCount} registrada!`);
    } else if (d === 'adeno') {
      st.adenoCount++;
      const doseLbl = isPed
        ? (st.adenoCount === 1 ? `${F(Math.min(6, kg * 0.1), 2)} mg` : `${F(Math.min(12, kg * 0.2), 2)} mg`)
        : (st.adenoCount === 1 ? '6 mg (2 mL)' : '12 mg (4 mL)');
      addLeaderLog(sc, `💉 Adenosina #${st.adenoCount} administrada (${doseLbl} EV rápido + flush)`, ctx);
      ctx.toast(`Adenosina #${st.adenoCount} registrada!`);
    } else if (d === 'mg') {
      const doseLbl = isPed ? `${R(Math.min(2000, kg * 50), 0)} mg` : '2 g';
      addLeaderLog(sc, `💉 Sulfato de Magnésio administrado (${doseLbl} EV)`, ctx);
      ctx.toast('MgSO₄ registrado!');
    } else if (d === 'bic') {
      const doseLbl = isPed ? `${R(Math.min(50, kg * 1), 0)} mEq` : `${R(kg * 1, 0)} mEq`;
      addLeaderLog(sc, `💉 Bicarbonato de Sódio administrado (${doseLbl} EV)`, ctx);
      ctx.toast('Bicarbonato registrado!');
    } else if (d === 'ca') {
      const doseLbl = isPed ? `${F(Math.min(20, kg * 0.6), 1)} mL Gluconato Ca 10%` : 'Gluconato de Cálcio 10% 20 mL EV';
      addLeaderLog(sc, `💉 Cálcio EV administrado (${doseLbl})`, ctx);
      ctx.toast('Cálcio registrado!');
    } else if (d === 'glic') {
      const P = ctx.getPed();
      const ml = P.isNeo ? F(kg * 2, 1) : R(Math.min(250, kg * 5), 0);
      addLeaderLog(sc, `💉 Glicose SG 10% administrada (${ml} mL EV/IO)`, ctx);
      ctx.toast('SG 10% registrado!');
    }
    ctx.refreshDynamic();
    return true;
  }
  if (action === 'u4-ldr-toggle-chk') {
    const sc = target.dataset.scope || 'acls';
    const k = target.dataset.k;
    const st = RCP_LEADER[sc];
    if (st && k) {
      st[k] = !st[k];
      const lbls = {
        ivIoReady: 'Acesso EV/IO garantido',
        o2HighFlow: 'Oxigênio alto fluxo 15 L/min conectado',
        totInstalled: sc === 'pals' ? 'Via Aérea Avançada instalada (compressões contínuas + 1 vent/2–3s)' : 'Via Aérea Avançada instalada (compressões contínuas + 1 vent/6s)',
        etco2Ready: 'Capnografia em onda conectada'
      };
      if (st[k] && lbls[k]) addLeaderLog(sc, `✓ Equipe: ${lbls[k]}`, ctx);
      ctx.refreshDynamic();
    }
    return true;
  }
  if (action === 'u4-ldr-log-free') {
    const sc = target.dataset.scope || 'acls';
    addLeaderLog(sc, target.dataset.msg || 'Intervenção registrada', ctx);
    ctx.refreshDynamic();
    ctx.toast('Registrado na folha de RCP!');
    return true;
  }
  if (action === 'u4-ldr-add-custom-note') {
    const sc = target.dataset.scope || 'acls';
    const inp = document.getElementById('u4_ldr_note_' + sc);
    const txt = inp ? inp.value.trim() : '';
    if (!txt) { ctx.toast('Digite a anotação primeiro.'); return true; }
    addLeaderLog(sc, txt, ctx);
    ctx.refreshDynamic();
    return true;
  }

  // --- 4. REANIMAÇÃO NEONATAL PRN-SBP JUNHO/2026 ---
  if (action === 'u4-calc-reanim-neo') {
    if (!valN('rn_rev_ig') || !valN('rn_rev_g')) { ctx.toast('Informe a IG estimada (semanas) e o Peso (gramas).'); return true; }
    const ig = Math.max(22, Math.min(42, valN('rn_rev_ig')));
    const g = Math.max(350, valN('rn_rev_g'));
    const kg = g / 1000;

    // Corte oficial PRN-SBP Junho/2026: < 34 semanas = FiO2 60% | >= 34 semanas = FiO2 21%
    const fio2Inic = ig < 34 ? '60% (PRN-SBP Junho/2026: todo RN < 34 semanas inicia VPP a 60%!)' : '21% — Ar ambiente (PRN-SBP Junho/2026: ≥ 34 semanas inicia VPP a 21%)';
    const aquec = ig < 34
      ? 'Sala 23–25°C + berço aquecido + colocar corpo (exceto face) em SACO PLÁSTICO de polietileno SEM SECAR + touca dupla' + (g < 1000 ? ' + COLCHÃO TÉRMICO QUÍMICO!' : '!')
      : 'Sala 23–25°C + recepcionar em campos aquecidos, secar corpo e segmento cefálico e desprezar campos úmidos.';
    const tot = g < 1000 ? '2,5 mm (s/ cuff)' : (g <= 2000 ? '3,0 mm (s/ cuff)' : '3,5 mm (s/ cuff)');
    const lam = g < 1500 ? 'Lâmina reta nº 00 ou 0' : 'Lâmina reta nº 0 ou 1';
    const fixCm = F(kg + 6, 1); // Regra prática peso(kg) + 6 cm no lábio superior (conferir tabela por IG)
    const aspir = g < 1000 ? 'Sonda traqueal 6 Fr' : (g <= 2000 ? '6 ou 8 Fr' : '8 ou 10 Fr');

    // Adrenalina PRN-SBP 2026: 1:10.000 (0,1 mg/mL)
    const adrEvMg = kg * 0.02, adrEvMl = kg * 0.2;
    const adrEtMg = kg * 0.10, adrEtMl = kg * 1.0;
    const sfMl = R(kg * 10, 1);

    const summary = `Reanimação Neonatal PRN-SBP 2026 (IG ${ig}s • ${g}g): FiO2 inicial VPP ${ig<34?'60%':'21%'} | TOT ${tot} (~${fixCm} cm lábio) | Adrenalina 1:10.000 EV/CVU (0,02mg/kg): ${F(adrEvMl,2)} mL (+ flush 3 mL SF) | ET única (0,1mg/kg): ${F(adrEtMl,2)} mL | Expansão SF 0,9% (10mL/kg): ${sfMl} mL em 5–10 min.`;

    document.getElementById('rn_rev_out').innerHTML = `
      <div class="res-box" style="margin-top:12px;">
        <div class="res-big">IG ${ig} sem • ${g} g (${F(kg,2)} kg) ➜ VPP Inicial com FiO₂ ${ig<34?'60%':'21%'}</div>
        <div class="kv-row"><b>Termorregulação:</b> ${esc(aquec)}</div>
        <div class="kv-row"><b>Clampeamento do Cordão:</b> Boa vitalidade = <b>&ge; 60 segundos</b> (termo e pré-termo). Sem respiração/tônus = estímulo tátil dorsal por ~15s → se mantiver apneia, clampear imediato e levar à mesa.</div>
        <div class="kv-row"><b>Via Aérea Avançada:</b> TOT <b>${tot}</b> • Fixação labial ~<b>${fixCm} cm</b> • ${lam} • Aspiração ${aspir}${ig>=34&&g>=1500?' • Máscara Laríngea nº 1 elegível se falha VPP/IOT':''}.</div>
        <div class="kv-row"><b>Adrenalina 1:10.000 (1 mL Adr 1mg/mL + 9 mL SF 0,9% = 0,1 mg/mL):</b><br>
          • <b>EV (Cateter Venoso Umbilical 4–5 cm) ou IO:</b> 0,02 mg/kg = <b>${F(adrEvMl,2)} mL</b> (${F(adrEvMg,3)} mg) rápido + flush de <b>3 mL de SF 0,9%</b> (faixa 0,01–0,03 mg/kg = ${F(kg*0.1,2)}–${F(kg*0.3,2)} mL a cada 3–5 min).<br>
          • <b>Endotraqueal (dose única enquanto cateteriza CVU):</b> 0,1 mg/kg = <b>${F(adrEtMl,2)} mL</b> (${F(adrEtMg,2)} mg).</div>
        <div class="kv-row"><b>Expansão Volêmica (suspeita perda sanguínea / palidez / choque):</b> SF 0,9% 10 mL/kg = <b>${sfMl} mL</b> EV/CVU lento em 5 a 10 minutos (prematuros: infundir em 10–15 min pelo risco de HPIV).</div>
        <div class="btn-row">
          <button class="btn-copy" onclick="doCopy(${ctx.regCopy(summary,'Parâmetros PRN-SBP 2026 copiados!')})">📋 Copiar Parâmetros</button>
          <button class="btn-outline btn-sm" data-action="save-note" data-title="Reanimação Neonatal PRN-SBP 2026" data-detail="${esc(summary)}">💾 Salvar na Ficha</button>
        </div>
      </div>`;
    return true;
  }

  // --- 5.0 xABCDE INTERATIVO DO TRAUMA ---
  if (action === 'u4-xabcde-prof') {
    XABCDE_STATE.prof = target.dataset.prof || 'ad';
    ctx.refreshDynamic();
    return true;
  }
  if (action === 'u4-xabcde-letter-ok') {
    const lt = target.dataset.let;
    if (lt) {
      const db = buildXabcdeDatabase(XABCDE_STATE.prof === 'ped', ctx);
      const sec = db.find(s => s.letter === lt);
      if (sec) sec.items.forEach(it => { XABCDE_STATE.ticked[it.id] = false; });
      XABCDE_STATE.cleanLetters[lt] = !XABCDE_STATE.cleanLetters[lt];
      ctx.refreshDynamic();
    }
    return true;
  }
  if (action === 'u4-xabcde-all-clean') {
    XABCDE_STATE.ticked = {};
    ['X','A','B','C','D','E'].forEach(l => { XABCDE_STATE.cleanLetters[l] = true; });
    ctx.refreshDynamic();
    ctx.toast('Exame primário X-A-B-C-D-E marcado sem alterações!');
    return true;
  }
  if (action === 'u4-xabcde-reset') {
    if (target.dataset.confirmed !== '1') { target.dataset.confirmed = '1'; target.textContent = '⚠️ Confirmar?'; return true; }
    XABCDE_STATE.ticked = {};
    XABCDE_STATE.cleanLetters = {};
    XABCDE_STATE.tqTime = '';
    XABCDE_STATE.mecanismo = '';
    XABCDE_STATE.running = false;
    XABCDE_STATE.startMs = 0;
    XABCDE_STATE.accumSec = 0;
    ctx.refreshDynamic();
    ctx.toast('Painel xABCDE zerado.');
    return true;
  }
  if (action === 'u4-xabcde-timer-start') {
    if (!XABCDE_STATE.running) {
      XABCDE_STATE.startMs = Date.now();
      XABCDE_STATE.running = true;
    }
    ctx.refreshDynamic();
    return true;
  }
  if (action === 'u4-xabcde-timer-pause') {
    if (XABCDE_STATE.running) {
      XABCDE_STATE.accumSec += Math.max(0, Math.floor((Date.now() - XABCDE_STATE.startMs) / 1000));
      XABCDE_STATE.running = false;
    }
    ctx.refreshDynamic();
    return true;
  }
  if (action === 'u4-xabcde-stamp-tq') {
    const d = new Date();
    XABCDE_STATE.tqTime = String(d.getHours()).padStart(2,'0') + ':' + String(d.getMinutes()).padStart(2,'0');
    ctx.refreshDynamic();
    ctx.toast('Horário do torniquete registrado: ' + XABCDE_STATE.tqTime);
    return true;
  }

  // --- 5A. TRAUMA / SHOCK INDEX / ABC ---
  if (action === 'u4-calc-trauma') {
    if (!valN('tr_kg') || !valN('tr_fc') || !valN('tr_pas')) { ctx.toast('Informe Peso (kg), FC (bpm) e PA Sistólica (mmHg).'); return true; }
    const isPed = valS('tr_perf') === 'ped';
    const kg = Math.max(2, valN('tr_kg'));
    const fc = valN('tr_fc'), pas = Math.max(1, valN('tr_pas'));
    const pen = Number(valS('tr_pen')), fast = Number(valS('tr_fast'));
    const si = fc / pas;
    const abc = pen + fast + (pas <= 90 ? 1 : 0) + (fc >= 120 ? 1 : 0);

    const ptmInd = !isPed && (abc >= 2 || si >= 1.3);
    const txaTxt = isPed
      ? `Ácido Tranexâmico Ped (<3h do trauma): Ataque 15–20 mg/kg (máx 1.000 mg) = ${Math.min(1000,R(kg*15,0))} a ${Math.min(1000,R(kg*20,0))} mg EV em 10 min + Manutenção 2 mg/kg/h (${F(Math.min(125,kg*2),1)} mg/h) por 8h.`
      : `Ácido Tranexâmico Adulto (<3h do trauma — CRASH-2/3): Ataque 1 g (4 amp de 250mg) + 100 mL SF EV em 10 min + Manutenção 1 g em 8 horas.`;
    const volTxt = isPed
      ? `Cristaloide aquecido (RL): 20 mL/kg = ${Math.min(1000,R(kg*20,0))} mL (máx 1–2x; se mantiver instável → Concentrado de Hemácias O− 10–15 mL/kg = ${R(kg*10,0)}–${R(kg*15,0)} mL!).`
      : `Cristaloide aquecido (RL): máx 1.000 mL inicial; priorizar hemocomponentes balanceados 1:1:1 (CH : PFC : Plaquetas) + repor Gluconato de Cálcio 10% 10–20 mL se Ca iônico < 1,1 mmol/L!`;

    document.getElementById('tr_out').innerHTML = `
      <div class="alert ${(ptmInd || si >= 1.0) ? 'red' : 'green'}" style="margin-top:12px;">
        <div style="font-size:16px;font-weight:800;">Shock Index (FC/PAS): ${F(si,2)} ${si>=0.9?'(⚠️ Elevado ≥0,9 — choque oculto/ativo!)':'(Normal <0,9)'} ${!isPed?`• Escore ABC: ${abc}/4 ${abc>=2?'(🚨 ATIVAR PTM 1:1:1!)':''}`:''}</div>
        <div style="margin-top:6px;"><strong>1. Hemostasia Farmacológica:</strong> ${esc(txaTxt)}</div>
        <div style="margin-top:4px;"><strong>2. Ressuscitação Volêmica / Hemostática:</strong> ${esc(volTxt)}</div>
      </div>`;
    return true;
  }

  // --- 5B. GRANDE QUEIMADO (PARKLAND ATLS) ---
  if (action === 'u4-calc-queim') {
    if (!valN('qm_kg') || !valN('qm_scq')) { ctx.toast('Informe o Peso (kg) e a %SCQ queimada (2º/3º grau).'); return true; }
    const tipo = valS('qm_tipo');
    const kg = Math.max(2, valN('qm_kg'));
    const scq = Math.max(1, Math.min(100, valN('qm_scq')));
    const hPass = Math.max(0, Math.min(7.8, valN('qm_horas')));
    const prevMl = Math.max(0, valN('qm_prev'));

    const factor = tipo === 'ad2' ? 2 : (tipo === 'ped3' ? 3 : 4);
    const total24 = kg * scq * factor;
    const first8Raw = total24 / 2;
    const remFirst = Math.max(0, first8Raw - prevMl);
    const remHours1 = Math.max(0.5, 8 - hPass);
    const mlh1 = remFirst / remHours1;
    const second16 = total24 / 2;
    const mlh2 = second16 / 16;

    // Criança < 30 kg: adicionar manutenção basal Holliday-Segar com glicose além do RL da queimadura!
    let basalPedTxt = '';
    if (tipo === 'ped3' && kg < 30) {
      const holl = kg <= 10 ? kg*100 : (kg <= 20 ? 1000 + (kg-10)*50 : 1500 + (kg-20)*20);
      basalPedTxt = `<div class="alert amber" style="margin-top:8px;"><strong>🧸 Criança &lt; 30 kg (Reserva de glicogênio limitada):</strong> Além do Ringer Lactato da queimadura acima, correr em paralelo <strong>Soro Basal de Manutenção com Glicose 5% (isotônico)</strong> = <strong>${R(holl,0)} mL/24h (${F(holl/24,1)} mL/h)</strong>!</div>`;
    }
    const metaDiurese = tipo === 'elet4'
      ? `1,0 a 1,5 mL/kg/h (${R(kg*1,0)}–${R(kg*1.5,0)} mL/h — até clarear mioglobinúria!)`
      : (tipo === 'ped3' && kg < 30 ? `1,0 mL/kg/h (${R(kg*1,0)} mL/h)` : `0,5 mL/kg/h (${R(kg*0.5,0)} mL/h; ~30–50 mL/h)`);

    document.getElementById('qm_out').innerHTML = `
      <div class="res-box" style="margin-top:12px;">
        <div class="res-big">Total Ringer Lactato 24h (${factor} mL × ${F(kg,1)} kg × ${scq}%): ${R(total24,0)} mL</div>
        <div><strong>1ª Fase (restam ${F(remHours1,1)}h das primeiras 8h, descontados ${prevMl} mL):</strong> ${R(remFirst,0)} mL ➜ correr a <strong>${F(mlh1,0)} mL/h</strong> de RL aquecido.</div>
        <div><strong>2ª Fase (16 horas seguintes):</strong> ${R(second16,0)} mL ➜ correr a <strong>${F(mlh2,0)} mL/h</strong> de RL.</div>
        <div style="margin-top:6px;"><strong>🎯 Titular vazão a cada hora pela Diurese em SVD:</strong> Meta = <strong>${metaDiurese}</strong> (fórmula é apenas ponto de partida — evitar fluido-creep/síndrome compartimental!).</div>
        ${basalPedTxt}
      </div>`;
    return true;
  }

  // --- 7. ATALHO AUDITOR BIC ---
  if (action === 'u4-goto-auditor-bic') {
    ctx.openModule('u6', 'u6_auditor', 'bic');
    return true;
  }

  // --- 8. VENTILAÇÃO MECÂNICA ---
  if (action === 'u4-vm-cen') {
    ctx.STATE.vm.cenario = target.dataset.cen || 'sara';
    ctx.rerender();
    return true;
  }
  if (action === 'u4-calc-mecanica') {
    if (!valN('vm_plat') && !valN('vm_vce')) { ctx.toast('Informe Pressão de Platô, PEEP e Volume Corrente Exalado.'); return true; }
    const plat = valN('vm_plat'), peep = valN('vm_peep'), pico = valN('vm_pico');
    const vce = Math.max(10, valN('vm_vce')), frTre = valN('vm_fr_tre');
    const dp = plat - peep;
    const cest = dp > 0 ? vce / dp : 0;
    const resDelta = Math.max(0, pico - plat);
    const tobin = frTre > 0 ? frTre / (vce / 1000) : 0;

    document.getElementById('vm_mec_out').innerHTML = `
      <div class="res-box" style="margin-top:10px;">
        <div class="res-big">Driving Pressure (ΔP = Platô − PEEP): ${F(dp,1)} cmH₂O ${dp<15?'<span class="badge green">Protetora (<15)</span>':'<span class="badge red">⚠️ Elevada (≥15 — reduzir VC/ajustar PEEP!)</span>'}</div>
        <div><strong>Pressão de Platô:</strong> ${plat} cmH₂O (${plat<=30?'✅ ≤30':'🚨 >30 cmH₂O — risco de barotrauma/VILI!'}) • <strong>Pico − Platô (componente resistivo):</strong> ${F(resDelta,1)} cmH₂O (${resDelta>5?'⚠️ Aumentado — checar broncoespasmo, secreção ou TOT fino':'Normal ≤5 cmH₂O'})</div>
        <div><strong>Complacência Estática (VC / ΔP):</strong> <strong>${F(cest,1)} mL/cmH₂O</strong> (Normal adulto intubado ~50–80; reduzida na SDRA/edema/fibrose)</div>
        ${tobin > 0 ? `<div><strong>Índice de Tobin no TRE (IRRS = FR / VC em L):</strong> <strong>${R(tobin,0)} irpm/L</strong> (${tobin < 105 ? '✅ < 105: favorável ao sucesso de extubação (avaliar nível de consciência, tosse e cuff-leak)' : '⚠️ ≥ 105: alto risco de falha na extubação'})</div>` : ''}
      </div>`;
    return true;
  }

  return false;
}

function searchItems(){
  return [
    { kind:'mod', modId:'u4_atls_trauma', title:'xABCDE Interativo do Trauma — Avaliação Primária ATLS (Adulto & Ped)', snip:'Tique alterações em X-A-B-C-D-E p/ conduta imediata: Torniquete, IOT/Crico, Pneumo/Hemotórax, Pelve, PTM, TCE/NaCl 3% e Fratura Exposta', kw:'xabcde trauma politrauma atls torniquete cricotireoidostomia pneumotorax hipertensivo hemotorax pelve fast tce herniacao trm fratura exposta sindrome compartimental', onSelect(c){ c.subTab.u4_atls_trauma='xabcde'; c.openModule('u4','u4_atls_trauma'); } },
    { kind:'mod', modId:'u4_acls', title:'Líder Dinâmico ACLS — RCP Adulto c/ Metrônomo 110 bpm & 5H/5T', snip:'Ciclos de 2 min, choques, drogas em ordem, cardioversão, manobras e folha de parada', kw:'lider dinamico rcp pcr acls metronomo 110 bpm 5h 5t bradicardia taquicardia cardioversao adenosina', onSelect(c){ c.subTab.u4_acls='lider'; c.openModule('u4','u4_acls'); } },
    { kind:'mod', modId:'u4_pals_broselow', title:'Líder Dinâmico PALS — RCP Pediátrica c/ Metrônomo 110 bpm & 6H/5T', snip:'Doses pediátricas por peso, cargas progressivas 2→4J/kg, 6H (Hipoglicemia) e folha de parada', kw:'lider dinamico rcp pcr pals pediatria metronomo 110 bpm 6h 5t hipoglicemia bradicardia tsv cardioversao', onSelect(c){ c.subTab.u4_pals_broselow='lider'; c.openModule('u4','u4_pals_broselow'); } },
    { kind:'mod', modId:'u4_iot_sri', title:'SRI — Sequência Rápida de Intubação (Adulto & Ped/RN)', snip:'Etomidato, Cetamina, Propofol, Rocurônio, Succinilcolina e Push-Dose em mL', kw:'iot sri intubacao etomidato cetamina rocuronio succinilcolina push dose', onSelect(c){ c.openModule('u4','u4_iot_sri'); } },
    { kind:'mod', modId:'u4_pals_broselow', title:'Fita de Emergência Pediátrica / Broselow (46–150 cm)', snip:'TOT, lâmina, desfibrilação e doses prontas por estatura', kw:'broselow fita emergencia pediatrica estatura cm pals', onSelect(c){ c.subTab.u4_pals_broselow='bros'; c.openModule('u4','u4_pals_broselow'); } },
    { kind:'mod', modId:'u4_reanim_neo', title:'Reanimação Neonatal PRN-SBP Junho/2026 (Sala de Parto)', snip:'Corte <34s FiO₂ 60%, clampeamento ≥60s, metas SpO₂ e Adrenalina CVU/ET', kw:'reanimacao neonatal sbp 2026 vpp fio2 34 semanas adrenalina umbilical', onSelect(c){ c.openModule('u4','u4_reanim_neo'); } },
    { kind:'mod', modId:'u4_dva_bic', title:'Drogas Vasoativas & Sedação em BIC (Adulto, Ped & Neo)', snip:'Noradrenalina, Adrenalina, Dobuta, Milrinona, Vasopressina, PGE1 s/ qsp + via central', kw:'dva bic noradrenalina adrenalina dobutamina milrinona vasopressina nipride tridil prostaglandina', onSelect(c){ c.openModule('u4','u4_dva_bic'); } },
    { kind:'mod', modId:'u4_atls_trauma', title:'Fórmula de Parkland — Grande Queimado (Adulto 2mL / Ped 3mL)', snip:'Cálculo das primeiras 8h e 16h seguintes + basal glicosado <30kg', kw:'queimadura grande queimado parkland ringer lactato scq', onSelect(c){ c.subTab.u4_atls_trauma='queim'; c.openModule('u4','u4_atls_trauma'); } },
    { kind:'mod', modId:'u4_vm', title:'Ventilação Mecânica Protetora, Driving Pressure & DOPE', snip:'Peso predito (PBW), SARA, Asma, DPOC, Neuro, Tobin e dessaturação súbita', kw:'ventilacao mecanica vm sara driving pressure peso predito dope tobin', onSelect(c){ c.openModule('u4','u4_vm'); } }
  ];
}

if (window.MB_REGISTER) {
  window.MB_REGISTER('u4', { blocks: BLOCKS, render, postRender, handleAction, searchItems });
}
})();
