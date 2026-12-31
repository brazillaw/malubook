/* =========================================================================
   MALUBOOK UNIFICADO — ETAPA 5A (UNIDADE 4 PARTE 1: SALA VERMELHA)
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
      { id:'u4_atls_trauma', ico:'🚑', t:'5. Trauma (XABCDE / ATLS) & Queimados (Parkland)', s:'Choque hemorrágico, Escore ABC/Shock Index, Tranexâmico, PTM 1:1:1 e Parkland Adulto/Ped', c:'amber', kw:'trauma politrauma atls xabcde choque hemorragico acido tranexamico ptm pelve pneumotorax hipertensivo tce queimadura parkland' },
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
        <button class="pill active" data-subtab="u4_iot_sri:ad">🩺 SRI Adulto (${F(kg,1)} kg)</button>
        <button class="pill" data-subtab="u4_iot_sri:ped">👶 SRI Pediátrica &amp; Neonatal (${F(P.kg,P.kg<5?2:1)} kg)</button>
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
        <div class="tbl-wrap"><table class="med-tbl">
          <thead><tr><th>Etapa / Fármaco</th><th>Apresentação</th><th>Dose Padrão &amp; Pérola Clínica</th><th>Dose p/ ${F(kg,1)} kg</th></tr></thead>
          <tbody>${rows.map(r=>`<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td><td>${esc(r[2])}</td><td class="td-calc">${esc(r[3])}</td></tr>`).join('')}</tbody>
        </table></div>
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
      <button class="pill" data-subtab="u4_iot_sri:ad">🩺 SRI Adulto (${F(A.kg,1)} kg)</button>
      <button class="pill active" data-subtab="u4_iot_sri:ped">👶 SRI Pediátrica &amp; Neonatal (${F(kg,kg<5?2:1)} kg)</button>
    </div>
    ${ctx.renderPedBar(false)}
    <div class="card">
      <h3>👶 Sequência Rápida de Intubação — Pediátrica &amp; Neonatal (${P.faixa})</h3>
      <div class="alert blue" style="margin-top:0;">
        <strong>TOT c/ cuff (preferencial PALS, pressão cuff &le;20–25 cmH₂O):</strong> <strong>${P.totCuff}</strong> • <strong>TOT s/ cuff:</strong> ${P.totSem} • <strong>Fixação no lábio:</strong> <strong>${P.totFix}</strong> • <strong>Lâmina:</strong> <strong>${lamPed}</strong> • <strong>Posicionamento:</strong> ${P.idadeAnos < 2 ? 'Coxim sob os ombros/interescapular (occipital proeminente!)' : 'Coxim occipital leve (posição olfativa)'}.
      </div>
      <div class="tbl-wrap"><table class="med-tbl">
        <thead><tr><th>Fármaco</th><th>Apresentação / Diluição Segura</th><th>Dose por Peso &amp; Alerta</th><th>Volume p/ ${F(kg,kg<5?2:1)} kg</th></tr></thead>
        <tbody>${pedRows.map(r=>`<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td><td>${esc(r[2])}</td><td class="td-calc">${esc(r[3])}</td></tr>`).join('')}</tbody>
      </table></div>
    </div>`;
}

// ===== 2. PCR ADULTO & ARRITMIAS ACLS =====
function renderAcls(ctx){
  const tab = ctx.subTab.u4_acls || 'pcr';
  const sec2 = (window.KIT && window.KIT.anexo5_sections && window.KIT.anexo5_sections[1]) || null;

  return `
    <div class="pills">
      <button class="pill ${tab==='pcr'?'active':''}" data-subtab="u4_acls:pcr">⚡ PCR Adulto (FV/TVsp &amp; AESP/Assistolia + 5H/5T)</button>
      <button class="pill ${tab==='arrit'?'active':''}" data-subtab="u4_acls:arrit">💓 Taquiarritmias, Cardioversão (5 Ds) &amp; Bradiarritmias</button>
    </div>

    ${tab === 'pcr' ? `
      <div class="card">
        <h3>⚡ Algoritmo ACLS — Parada Cardiorrespiratória no Adulto</h3>
        <div class="alert red" style="margin-top:0;">
          <strong>Qualidade da RCP:</strong> 100–120 compressões/min • Profundidade 5–6 cm • Retorno total do tórax • Minimizar pausas (&lt;10s) • 30:2 sem VA avançada ou compressões contínuas + <strong>1 ventilação a cada 6 seg (10/min)</strong> após TOT/ML • Capnografia: PETCO₂ &lt;10 mmHg = melhorar compressão; salto abrupto p/ &ge;35–40 mmHg = provável RCE!
        </div>
        <div class="form-grid">
          <div class="dil-box no">
            <b class="db-t">⚡ RITMO CHOCÁVEL (FV / TV sem Pulso)</b>
            1) <b>1º Choque Bifásico 200 J</b> (ou carga máx do aparelho) → RCP imediata 2 min + acesso EV/IO.<br>
            2) Checar ritmo: se chocável → <b>2º Choque 200 J</b> → RCP 2 min + <b>Adrenalina 1 mg EV/IO</b> (+ flush 20 mL SF) a cada 3–5 min.<br>
            3) Checar ritmo: se chocável → <b>3º Choque 200 J</b> → RCP 2 min + <b>Amiodarona 300 mg EV/IO bolus</b> (2ª dose após 5º choque: <b>150 mg</b>) <i>[Alternativa: Lidocaína 1–1,5 mg/kg → 0,5–0,75 mg/kg]</i>.<br>
            4) Torsades de Pointes refratária: <b>Sulfato de Magnésio 2 g (4 mL MgSO₄ 50%)</b> EV diluído.
          </div>
          <div class="dil-box live">
            <b class="db-t">📉 RITMO NÃO CHOCÁVEL (Assistolia / AESP)</b>
            1) Confirmar assistolia (Protocolo da Linha Reta: Cabos → Ganho → Derivação).<br>
            2) <b>Adrenalina 1 mg EV/IO IMEDIATA</b> (assim que obtiver acesso!) + flush 20 mL SF, repetindo a cada 3–5 min.<br>
            3) Ciclos de 2 min de RCP de alta qualidade + considerar VA avançada/capnografia.<br>
            4) Buscar e tratar ativamente causas reversíveis (<b>5H e 5T</b> abaixo!).
          </div>
        </div>

        <h4 style="margin-top:14px;">Causas Reversíveis — 5H e 5T + Conduta Específica</h4>
        <div class="tbl-wrap"><table class="med-tbl">
          <thead><tr><th>5 H</th><th>Tratamento Imediato</th><th>5 T</th><th>Tratamento Imediato</th></tr></thead>
          <tbody>
            <tr><td><b>Hipovolemia</b></td><td>Cristaloide aquecido rápido / Sangue (PTM) + controle de hemorragia</td><td><b>Tensão (Pneumotórax)</b></td><td>Descompressão imediata com agulha calibrosa (5º EIC LAA/LAM ou 2º EIC LHC) → Dreno</td></tr>
            <tr><td><b>Hipóxia</b></td><td>Ventilação efetiva com O₂ 100% + checar posição do TOT (DOPE)</td><td><b>Tamponamento Cardíaco</b></td><td>Pericardiocentese guiada por POCUS / subxifoide + volume</td></tr>
            <tr><td><b>Hidrogênio (Acidose)</b></td><td>Ventilar adequadamente; NaHCO₃ 8,4% 1 mEq/kg se acidose metabólica grave prévia/tricíclico</td><td><b>Toxinas</b></td><td>Antídoto específico (Tricíclico: NaHCO₃; Opioide: Naloxona; BB/BCC: Cálcio/Glucagon/Insulina; AL: Intralipid)</td></tr>
            <tr><td><b>Hiper / Hipocalemia</b></td><td>HiperK: Gluconato Ca 10% 10–20 mL + NaHCO₃ 50 mEq + Glicose/Insulina</td><td><b>Trombose Pulmonar (TEP)</b></td><td>Alteplase 50 mg EV bolus (repetir 50 mg em 15 min se necessário) e manter RCP por ≥60–90 min!</td></tr>
            <tr><td><b>Hipotermia</b></td><td>Reaquecimento ativo interno/externo (não declarar óbito enquanto hipotérmico grave!)</td><td><b>Trombose Coronariana</b></td><td> Estabilização pós-RCE + ECG 12 derivações → Angioplastia primária imediata</td></tr>
          </tbody>
        </table></div>
        <div class="alert green">
          <strong>🎯 Pacote Pós-RCE Imediato:</strong> Titular FiO₂ p/ <strong>SpO₂ 92–98%</strong> (evitar hiperóxia!) • Normocapnia (PaCO₂ 35–45 mmHg) • Manter <strong>PAS &ge; 90 e PAM &ge; 65 mmHg</strong> (cristaloide + Noradrenalina) • <strong>ECG 12 derivações</strong> + HGT • Prevenir febre (controle direcionado de temperatura 32–37,5°C se comatoso).
        </div>
      </div>
    ` : `
      <div class="card">
        <h3>💓 Taquiarritmias, Cardioversão Sincronizada (5 Ds) &amp; Bradiarritmias (ACLS)</h3>
        ${sec2 ? (sec2.blocks || []).map(b => {
          if (b.type === 'card_title') return `<h4 style="margin-top:14px;padding-top:8px;border-top:1px solid var(--line);font-size:14.5px;color:var(--navy);">${ctx.esc(b.text)}</h4>`;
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
  const tab = ctx.subTab.u4_pals_broselow || 'pals';
  const P = ctx.getPed();
  const { F, R, esc } = ctx;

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

    return `
      <div class="pills">
        <button class="pill active" data-subtab="u4_pals_broselow:pals">🧸 Algoritmo &amp; Doses PALS (${F(kg,kg<5?2:1)} kg)</button>
        <button class="pill" data-subtab="u4_pals_broselow:bros">📏 Fita de Emergência / Broselow (46–150 cm)</button>
      </div>
      ${ctx.renderPedBar(false)}
      <div class="card">
        <h3>🧸 PALS — Parada Cardiorrespiratória &amp; Emergências Arritmogênicas Pediátricas</h3>
        <div class="alert red" style="margin-top:0;">
          <strong>Regra Crítica PALS:</strong> Criança com <strong>FC &lt; 60 bpm E sinais de hipoperfusão</strong> (palidez/cianose, rebaixamento, pulsos finos) que não melhora rapidamente após oxigenação e VPP efetiva = <strong>INICIAR RCP IMEDIATA (15:2 com 2 socorristas; 30:2 se sozinho) + Adrenalina!</strong> Após via aérea avançada: compressões contínuas 100–120/min + <strong>1 ventilação a cada 2 a 3 segundos (20–30 irpm)!</strong>
        </div>
        <div class="tbl-wrap"><table class="med-tbl">
          <thead><tr><th>Intervenção / Droga</th><th>Modo / Diluição</th><th>Regra PALS</th><th>Dose Calculada (${F(kg,kg<5?2:1)} kg)</th></tr></thead>
          <tbody>${rows.map(r=>`<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td><td>${esc(r[2])}</td><td class="td-calc">${esc(r[3])}</td></tr>`).join('')}</tbody>
        </table></div>
      </div>`;
  }

  // FITA DE BROSELOW POR ESTATURA (AUDITADA — SEM ERRO DE ATROPINA MÍNIMA 0,1 MG!)
  const zones = window.BROSELOW_ZONES || [];
  const cm = Math.max(46, Math.min(150, parseFloat(ctx.STATE.brosCm) || 85));
  const z = zones.find(x => cm >= x.minCm && cm < x.maxCm) || zones[zones.length - 1];
  const wk = z.peso;

  return `
    <div class="pills">
      <button class="pill" data-subtab="u4_pals_broselow:pals">🧸 Algoritmo &amp; Doses PALS (${F(P.kg,P.kg<5?2:1)} kg)</button>
      <button class="pill active" data-subtab="u4_pals_broselow:bros">📏 Fita de Emergência / Broselow (46–150 cm)</button>
    </div>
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
      <button class="btn-primary btn-sm" data-action="u4-apply-bros-kg" data-kg="${wk}">↳ Usar ${F(wk,1)} kg nas Calculadoras</button>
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
      <h3>💉 Medicações Prontas para a Zona ${z.name} (~${F(wk,1)} kg)</h3>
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
  const defG = Math.round((P.kg <= 6 ? P.kg : 2.8) * 1000);
  const defIg = (p && p.igW) ? p.igW : (P.igSem || 33);

  return `
    <div class="card">
      <div class="card-head" style="flex-wrap:wrap;">
        <div>
          <h3>👶 Reanimação Neonatal em Sala de Parto — Diretriz Oficial PRN-SBP (Junho/2026)</h3>
          <p class="muted">Atualizada com o corte unificado de <strong>34 semanas</strong> para FiO₂ inicial de 60%, clampeamento &ge; 60s e doses padronizadas.</p>
        </div>
        <button class="btn-primary btn-sm" data-action="toggle-timer">⏱️ Abrir Cronômetro SpO₂ (Topo)</button>
      </div>

      <div class="form-grid">
        <div class="field"><label>Idade Gestacional Estimada (semanas)</label><input type="number" min="22" max="42" id="rn_rev_ig" value="${defIg}"></div>
        <div class="field"><label>Peso Estimado / Nascimento (gramas)</label><input type="number" step="50" min="350" max="6000" id="rn_rev_g" value="${defG}"></div>
      </div>
      <button class="btn-primary btn-block" data-action="u4-calc-reanim-neo">⚡ Gerar Parâmetros de Sala de Parto, FiO₂, TOT &amp; Doses CVU/ET</button>
      <div id="rn_rev_out"></div>
    </div>

    <div class="card">
      <h3>🎯 Metas de SpO₂ Pré-Ductal (Mão/Pulso Direito — MSD) &amp; Fluxograma Golden Minute (PRN-SBP 2026)</h3>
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

// ===== 5. TRAUMA (ATLS / XABCDE) & GRANDE QUEIMADO (PARKLAND) =====
function renderAtlsTrauma(ctx){
  const tab = ctx.subTab.u4_atls_trauma || 'trauma';
  const A = ctx.getAd();
  const P = ctx.getPed();

  return `
    <div class="pills">
      <button class="pill ${tab==='trauma'?'active':''}" data-subtab="u4_atls_trauma:trauma">🚑 Politrauma, Shock Index, Escore ABC &amp; Tranexâmico</button>
      <button class="pill ${tab==='queim'?'active':''}" data-subtab="u4_atls_trauma:queim">🔥 Grande Queimado — Parkland ATLS (Adulto &amp; Ped)</button>
    </div>

    ${tab === 'trauma' ? `
      <div class="card">
        <h3>🚑 Calculadora de Choque Hemorrágico, Escore ABC (PTM) &amp; Ácido Tranexâmico</h3>
        <div class="form-grid-3">
          <div class="field"><label>Perfil</label><select id="tr_perf"><option value="ad">Adulto</option><option value="ped">Pediátrico</option></select></div>
          <div class="field"><label>Peso (kg)</label><input type="number" step="0.5" id="tr_kg" value="${A.kg}"></div>
          <div class="field"><label>Frequência Cardíaca (bpm)</label><input type="number" id="tr_fc" value="124"></div>
          <div class="field"><label>PA Sistólica (mmHg)</label><input type="number" id="tr_pas" value="86"></div>
          <div class="field"><label>Mecanismo Penetrante?</label><select id="tr_pen"><option value="0">Não (Contuso)</option><option value="1">Sim (+1 ABC)</option></select></div>
          <div class="field"><label>FAST Positivo?</label><select id="tr_fast"><option value="0">Não / Não realizado</option><option value="1">Sim (+1 ABC)</option></select></div>
        </div>
        <button class="btn-primary btn-block" data-action="u4-calc-trauma">🩸 Calcular Shock Index, Escore ABC, Tranexâmico &amp; Conduta</button>
        <div id="tr_out"></div>
      </div>

      <div class="card">
        <h3>🛡️ Intervenções Salvadoras Imediatas no XABCDE</h3>
        <ul class="tight">
          <li><strong>X (Exsanguinante):</strong> compressão direta / empacotamento com gaze hemostática / torniquete proximal (anotar horário!).</li>
          <li><strong>A + Coluna:</strong> abertura com <i>Jaw-Thrust</i> + colar cervical; IOT em sequência rápida com estabilização manual em linha (MILS) se ECG &le; 8, hematoma cervical expansivo, estridor/queimadura inalatória ou choque refratário.</li>
          <li><strong>B (Tórax Letal):</strong> Pneumotórax hipertensivo → descompressão imediata (adulto: 5º EIC linha axilar anterior/média; criança: 2º EIC LHC ou 5º EIC) seguida de drenagem em selo d'água (5º EIC LAA/LAM). Pneumotórax aberto → curativo de 3 pontas.</li>
          <li><strong>C (Pelve &amp; Tríade Letal):</strong> fechar anel pélvico com lençol no nível dos <strong>trocânteres maiores</strong> (testar estabilidade apenas 1 vez!); aquecer fluidos/ambiente; repor Cálcio se transfusão maciça (citrato quela Ca²⁺!). Hipotensão permissiva (PAS 80–90) até hemostasia <strong>EXCETO em TCE grave (manter PAS &ge; 100–110) e gestantes!</strong></li>
          <li><strong>D (TCE com Herniação Iminente / Anisocoria):</strong> cabeceira 30° neutra, PaCO₂ 35–40 (hiperventilação leve 30–35 apenas transitória na herniação aguda!), <strong>Salina Hipertônica NaCl 3%</strong> (Adulto: 150–250 mL EV em 10–15 min; Ped: 2–5 mL/kg máx 250 mL) OU Manitol 20% 0,5–1 g/kg (2,5–5 mL/kg — evitar se hipotenso!).</li>
        </ul>
      </div>
    ` : `
      <div class="card">
        <h3>🔥 Ressuscitação Volêmica do Grande Queimado — Diretriz ATLS 10ª Ed / ABA</h3>
        <p class="muted" style="margin-bottom:10px;">Contabilizar apenas áreas de <strong>2º e 3º graus</strong> (eritema simples de 1º grau não entra na %SCQ!). Metade do volume corre nas primeiras <strong>8 horas contadas a partir do momento da queimadura</strong> (descontar horas já decorridas e volume pré-hospitalar) e metade nas 16 horas seguintes, titulando pela diurese horária!</p>
        <div class="form-grid-3">
          <div class="field"><label>Tipo de Paciente &amp; Queimadura</label>
            <select id="qm_tipo">
              <option value="ad2">Adulto / ≥14a Térmica ou Química (2 mL × kg × %SCQ RL)</option>
              <option value="ped3">Criança &lt;14a / &lt;30 kg Térmica (3 mL × kg × %SCQ RL + Basal SG)</option>
              <option value="elet4">Elétrica de Alta Voltagem — Qualquer Idade (4 mL × kg × %SCQ RL)</option>
            </select>
          </div>
          <div class="field"><label>Peso (kg)</label><input type="number" step="0.5" id="qm_kg" value="${A.kg}"></div>
          <div class="field"><label>% Superfície Corporal Queimada (2º/3º grau)</label><input type="number" step="1" min="1" max="100" id="qm_scq" value="25"></div>
          <div class="field"><label>Horas já decorridas desde o acidente</label><input type="number" step="0.5" min="0" max="7.5" id="qm_horas" value="1"></div>
          <div class="field"><label>Cristaloide já infundido no transporte (mL)</label><input type="number" step="50" min="0" id="qm_prev" value="0"></div>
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
      <button class="pill ${mode==='ad'?'active':''}" data-subtab="u4_sepse_choque:ad">🩺 Sepse Adulto (${F(A.kg,1)} kg)</button>
      <button class="pill ${mode==='ped'?'active':''}" data-subtab="u4_sepse_choque:ped">👶 Sepse Pediátrica / Neonatal (${F(P.kg,P.kg<5?2:1)} kg)</button>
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
            <tr><td><b>3. Antibiótico EV de Amplo Espectro</b></td><td>• <b>Pulmonar comunitário:</b> Ceftriaxona 2 g EV + Azitromicina 500 mg EV/VO<br>• <b>Urinário comunitário:</b> Ceftriaxona 2 g EV (Nosocomial/SVD: Cefepime 2 g 8/8h ou Pip-Tazo 4,5 g 6/6h)<br>• <b>Abdominal:</b> Ceftriaxona 2 g EV + Metronidazol 500 mg EV 8/8h (ou Pip-Tazo 4,5 g 6/6h)<br>• <b>Pele necrosante / Choque grave:</b> Pip-Tazo 4,5 g (ou Meropenem 1–2 g) + Vancomicina ataque 20–25 mg/kg (<b>${Math.min(2000,R(A.kg*20,0))} mg</b> EV lento) + Clindamicina 600–900 mg EV 8/8h (efeito antitoxina!)</td></tr>
            <tr><td><b>4. Expansão Cristaloide (30 mL/kg)</b></td><td class="td-calc">Se hipotensão (PAS &lt;90 / PAM &lt;65) ou Lactato &ge; 4 mmol/L: <b>${R(A.kg*30,0)} mL</b> de Ringer Lactato (preferencial) ou SF 0,9% nas primeiras 3 horas, reavaliando fluido-responsividade (elevação passiva MMII / POCUS / variação PP).</td></tr>
            <tr><td><b>5. Vasopressor Precoce (PAM &ge; 65)</b></td><td class="td-calc"><b>Noradrenalina</b> (4 amp = 16 mg + 234 mL SG5% = 64 mcg/mL): iniciar 0,05–0,1 mcg/kg/min (<b>${F(0.05*A.kg*60/64,1)} a ${F(0.1*A.kg*60/64,1)} mL/h</b>) — pode iniciar em veia periférica calibrosa proximal até passar CVC! Se Nora &ge; 0,25–0,5 mcg/kg/min: associar <b>Vasopressina 0,03 U/min</b> + <b>Hidrocortisona 50 mg EV 6/6h</b> (200 mg/d).</td></tr>
          </tbody>
        </table></div>
      </div>
    ` : `
      ${ctx.renderPedBar(false)}
      <div class="card">
        <h3>🧸 Pacote da 1ª Hora — Choque Séptico Pediátrico &amp; Neonatal (${F(P.kg,P.kg<5?2:1)} kg)</h3>
        <div class="alert amber" style="margin-top:0;"><strong>Atenção Pediátrica:</strong> Hipotensão é sinal <strong>TARDIO</strong> e pré-PCR na criança! Reconhecer choque compensado pela tríade: taquicardia/bradicardia + alteração de perfusão (TEC &gt;2s ou pulso amplo/TEC em flash) + alteração do estado mental (irritabilidade/letargia).</div>
        <div class="tbl-wrap"><table class="med-tbl">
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
        </table></div>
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
        <button class="pill active" data-subtab="u4_dva_bic:ad">🩺 Bombas Adulto (${F(kg,1)} kg)</button>
        <button class="pill" data-subtab="u4_dva_bic:ped">👶 Bombas Pediátricas &amp; Neonatais (${F(P.kg,P.kg<5?2:1)} kg — Seringa 50 mL)</button>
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
                <td class="td-calc">Inic (${d.min}): <b>${F(calcRate(d,d.min),1)} mL/h</b><br>Hab (${d.hab}): <b>${F(calcRate(d,d.hab),1)} mL/h</b><br>Máx (${d.max}): <b>${F(calcRate(d,d.max),1)} mL/h</b></td>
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
      <button class="pill" data-subtab="u4_dva_bic:ad">🩺 Bombas Adulto (${F(A.kg,1)} kg)</button>
      <button class="pill active" data-subtab="u4_dva_bic:ped">👶 Bombas Pediátricas &amp; Neonatais (${F(kg,kg<5?2:1)} kg — Seringa 50 mL)</button>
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
      <div class="tbl-wrap"><table class="med-tbl">
        <thead><tr><th>Droga &amp; Concentração Final</th><th>Preparo Exato p/ Seringa de 50 mL</th><th>Vazões p/ ${F(kg,kg<5?2:1)} kg (mL/h)</th><th>Via &amp; Segurança</th></tr></thead>
        <tbody>
          ${pedList.map(d => `<tr>
            <td><b>${esc(d.nome)}</b><br><span class="badge blue">${esc(d.concLbl)}</span></td>
            <td><b>${esc(d.prep)}</b><br><span class="muted">${esc(d.obs)}</span></td>
            <td class="td-calc">${esc(d.rates)}</td>
            <td class="${d.needCvc?'td-red':''}">${esc(d.via)}</td>
          </tr>`).join('')}
        </tbody>
      </table></div>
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

      <div class="vm-out-grid">
        <div class="vm-kpi">
          <div class="vk-l">${isPedCen ? 'Peso Real Ped/Neo' : `Peso Predito (${A.sexo}, ${A.altCm}cm)`}</div>
          <div class="vk-v">${F(refKg, 1)} kg</div>
          <div class="vk-s">${isPedCen ? 'RN/Lactente: preferir PCV' : 'Calculado pela altura (nunca peso real!)'}</div>
        </div>
        <div class="vm-kpi">
          <div class="vk-l">Volume Corrente Alvo (${cen.vcMin}–${cen.vcMax} mL/kg)</div>
          <div class="vk-v">${R(refKg*cen.vcMin,0)}${cen.vcMin!==cen.vcMax?'–'+R(refKg*cen.vcMax,0):''} mL</div>
          <div class="vk-s">4 mL/kg: ${vc4} | 6 mL/kg: ${vc6} | 8 mL/kg: ${vc8} mL</div>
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
        <div class="field"><label>Pressão de Platô — Pplat (cmH₂O)</label><input type="number" step="1" id="vm_plat" value="24"></div>
        <div class="field"><label>PEEP Total (cmH₂O)</label><input type="number" step="1" id="vm_peep" value="10"></div>
        <div class="field"><label>Pressão de Pico — Ppico (cmH₂O)</label><input type="number" step="1" id="vm_pico" value="29"></div>
        <div class="field"><label>Volume Corrente Exalado (mL)</label><input type="number" step="10" id="vm_vce" value="${vc6}"></div>
        <div class="field"><label>FR Espontânea no TRE (irpm — Tobin)</label><input type="number" step="1" id="vm_fr_tre" value="22"></div>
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
    ctx.subTab.u4_pals_broselow = 'pals';
    ctx.rerender();
    ctx.toast(`Peso estimado (${target.dataset.kg} kg) aplicado às calculadoras pediátricas!`);
    return true;
  }

  // --- 4. REANIMAÇÃO NEONATAL PRN-SBP JUNHO/2026 ---
  if (action === 'u4-calc-reanim-neo') {
    const ig = Math.max(22, Math.min(42, valN('rn_rev_ig') || 33));
    const g = Math.max(350, valN('rn_rev_g') || 1800);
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

  // --- 5A. TRAUMA / SHOCK INDEX / ABC ---
  if (action === 'u4-calc-trauma') {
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
