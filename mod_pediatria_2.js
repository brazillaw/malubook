/* =========================================================================
   MALUBOOK UNIFICADO — ETAPA 3B (UNIDADE 2 PARTE 2: ENFERMARIA & UTI PED)
   - 6. Fluidoterapia Venosa Pediátrica vs. Neonatal + VIG/TIG (Trava
        automática em <=28 dias: SG 10% s/ Na+ no D1 e Na 2-3 / K 1-2 mEq/kg
        após diurese; Holliday-Segar isotônico em >28 dias + etapas/bomba)
   - 7. Enfermaria & UTI Pediátrica: 12 Protocolos (KIT.g3_ped c/ doses ao
        vivo) + Calculadora de 24 Fármacos Hospitalares EV/VO
   - 8. CAD Pediátrica 48h (ISPAD — Prevenção e Manejo de Edema Cerebral,
        Sistema 2 Bolsas) & NOVO MÓDULO: Insulinoterapia Hospitalar Pediátrica
        (Dieta Oral Basal-Bolus, Transição Pós-CAD e Jejum/Pré-Operatório)
   - 9. Hemoderivados Pediátricos (CH, Plaquetas, PFC, Crio, Reações) &
        Hipodermóclise / Cuidados Paliativos Pediátricos
   - 10. Sinais Vitais por Idade, Escore PEWS (Brighton), CNAF (2 L/kg/min) /
         VM Pediátrica & Reposições Eletrolíticas na UTIP
   ========================================================================= */
(function(){
'use strict';

const BLOCKS = [
  {
    title: '🛏️ ENFERMARIA PEDIÁTRICA, FLUIDOTERAPIA, CAD / INSULINA & UTI PEDIÁTRICA',
    mods: [
      { id:'u2_fluido', ico:'💧', t:'6. Fluidoterapia (Holliday Isotônico vs Trava RN) & VIG', s:'Trava automática ≤28d (SG10% + VIG + Ca, s/ Holliday!) e Holliday isotônico >28d por etapas/BIC', c:'blue', kw:'fluidoterapia hidratacao venosa pediatrica holliday segar soro isotonico trava neonatal vig tig sg 10 nacl 20 kcl 19,1 etapas' },
      { id:'u2_enf_prot', ico:'🛏️', t:'7. Enfermaria & UTIP (12 Prot. + Calc 24 Meds EV)', s:'PAC/Derrame (Light), BVA, Meningite, ITU, Celulite Orbitária, Falciforme/STA e 24 ATBs/meds EV', c:'purple', kw:'enfermaria pediatrica pac derrame pleural empiema light meningite rifampicina celulite orbitaria falciforme sindrome toracica aguda sta antibioticos ev oxacilina vancomicina cefepime meropenem' },
      { id:'u2_cad_insulina', ico:'🩸', t:'8. CAD Pediátrica 48h & Insulina Hospitalar Ped', s:'CAD ISPAD (48h, 2 bolsas, edema cerebral) + Insulina Enfermaria (Oral, Pós-CAD e Jejum/Pré-Op)', c:'red', kw:'cetoacidose diabetica cad pediatrica ispad edema cerebral manitol nacl 3 insulina hospitalar pediatrica basal bolus transicao pos cad jejum pre operatorio' },
      { id:'u2_hemo_hipo', ico:'🩸', t:'9. Hemoderivados Ped & Hipodermóclise / Paliativos', s:'Concentrado de hemácias, plaquetas, PFC, crioprecipitado, irradiação e via subcutânea (SC)', c:'amber', kw:'hemoderivados transfusao pediatrica concentrado hemacias plaquetas plasma crioprecipitado hipodermoclise cuidados paliativos subcutaneo' },
      { id:'u2_utip_ssvv', ico:'📟', t:'10. SSVV por Idade, Escore PEWS, CNAF & Eletrólitos', s:'Tabela SSVV (RN a 18a), PEWS interativo, Alto Fluxo (CNAF 2 L/kg/min), VM Ped e K⁺/Ca²⁺/Mg²⁺', c:'green', kw:'sinais vitais pediatricos idade fc fr pa pews alerta precoce cnaf cateter nasal alto fluxo vm pediatrica eletrolitos utip' }
    ]
  }
];

// ===== 6. FLUIDOTERAPIA VENOSA PEDIÁTRICA vs TRAVA NEONATAL + VIG =====
function renderFluidoPed(ctx){
  const P = ctx.getPed();
  const { F, R, esc } = ctx;
  const st = ctx.STATE.ped;
  const forceTab = ctx.subTab.u2_fluido || 'auto';
  const isNeoMode = forceTab === 'neo' || (forceTab === 'auto' && P.isNeo);

  // Cálculos do modo Pediátrico (>28 dias — Holliday-Segar Isotônico SBP/AAP)
  const hollPct = Number(st.hollPct) || 100;
  const etapas = Math.max(1, Number(st.etapas) || 4);
  const naAlvo = Number(st.naAlvo) || 140; // mEq/L
  const kAlvo = Number(st.kAlvo) || 20;    // mEq/L

  const vol24Ped = R(P.holl100 * (hollPct / 100), 0);
  const mlhPed = vol24Ped / 24;
  const volEtapa = vol24Ped / etapas;
  const hPorEtapa = 24 / etapas;
  // Em SG 5% puro, acrescentar NaCl 20% (3,4 mEq/mL) e KCl 19,1% (2,56 mEq/mL):
  const nacl20Etapa = (volEtapa / 1000) * naAlvo / 3.4;
  const kcl19Etapa = (volEtapa / 1000) * kAlvo / 2.56;
  const sg5Etapa = Math.max(0, volEtapa - nacl20Etapa - kcl19Etapa);
  // VIG resultante em SG 5%: (mL/h * 5) / (6 * kg)
  const vigPedSg5 = P.kg > 0 ? (mlhPed * 5) / (6 * P.kg) : 0;

  const copyPedIso = `HIDRATAÇÃO VENOSA ISOTÔNICA (${F(P.kg,1)} kg • ${hollPct}% Holliday = ${vol24Ped} mL/24h):\n• Correr em ${etapas} etapa(s) de ${hPorEtapa}/${hPorEtapa}h em Bomba de Infusão a ${F(mlhPed,1)} mL/h:\n  - Soro Glicosado 5%: ${R(sg5Etapa,0)} mL\n  - NaCl 20% (3,4 mEq/mL): ${F(nacl20Etapa,1)} mL (Na⁺ ~${naAlvo} mEq/L)\n  - KCl 19,1% (2,56 mEq/mL): ${F(kcl19Etapa,1)} mL (K⁺ ~${kAlvo} mEq/L — iniciar SOMENTE após diurese confirmada!)`;

  return `
    ${ctx.renderPedBar(false)}
    <div class="pills">
      <button class="pill ${isNeoMode?'':'active'}" data-subtab="u2_fluido:ped">🧸 1. Holliday-Segar Isotônico (&gt; 28 dias)</button>
      <button class="pill ${isNeoMode?'active':''}" data-subtab="u2_fluido:neo">👶 2. Oferta Hídrica Neonatal + VIG/TIG (≤ 28 dias)</button>
    </div>

    ${P.isNeo && !isNeoMode ? `
      <div class="alert red" style="margin-top:0;">
        <strong>🛑 TRAVA DE SEGURANÇA NEONATAL ATIVA (${P.faixa}):</strong><br>
        O paciente atual tem <strong>≤ 28 dias de vida</strong>! Em recém-nascidos, aplicar Holliday-Segar com soro isotônico (Na⁺ 140 mEq/L) fornece &gt;12 mEq/kg/dia de sódio e provoca <strong>hipernatremia grave e sobrecarga volêmica</strong>. Clique abaixo para usar a calculadora neonatal por dia de vida e VIG!
        <div class="btn-row"><button class="btn-danger btn-sm" data-subtab="u2_fluido:neo">👶 Mudar p/ Calculadora Neonatal (SG 10% + VIG)</button></div>
      </div>
    ` : ''}

    ${!isNeoMode ? `
      <div class="card">
        <h3>💧 Hidratação Venosa de Manutenção Pediátrica — Soro Isotônico (AAP / SBP)</h3>
        <p class="muted" style="margin-bottom:10px;">Para crianças <strong>&gt; 28 dias a 18 anos</strong>: o soro hipotônico antigo (Na 30–40 mEq/L) está proscrito na manutenção hospitalar aguda pelo risco de hiponatremia hospitalar por SIADH. Usar solução <strong>isotônica (Na⁺ 135–140 mEq/L) com Glicose 5%</strong>.</p>
        <div class="form-grid-3">
          <div class="field"><label>% da Taxa de Holliday-Segar</label>
            <select id="fl_pct">
              <option value="100" ${hollPct===100?'selected':''}>100% — Manutenção basal padrão (${P.holl100} mL/d)</option>
              <option value="80" ${hollPct===80?'selected':''}>80% — Pneumonia / BVA / Risco SIADH (${R(P.holl100*0.8,0)} mL/d)</option>
              <option value="70" ${hollPct===70?'selected':''}>70% — Meningite / Edema cerebral / IC (${R(P.holl100*0.7,0)} mL/d)</option>
              <option value="120" ${hollPct===120?'selected':''}>120% — Perdas leves / Falciforme (${R(P.holl100*1.2,0)} mL/d)</option>
              <option value="150" ${hollPct===150?'selected':''}>150% — Hiper-hidratação (${R(P.holl100*1.5,0)} mL/d)</option>
            </select>
          </div>
          <div class="field"><label>Divisão das Etapas em 24h</label>
            <select id="fl_etp">
              <option value="4" ${etapas===4?'selected':''}>4 etapas de 6/6 horas</option>
              <option value="3" ${etapas===3?'selected':''}>3 etapas de 8/8 horas</option>
              <option value="2" ${etapas===2?'selected':''}>2 etapas de 12/12 horas</option>
              <option value="1" ${etapas===1?'selected':''}>Volume total de 24 horas</option>
            </select>
          </div>
          <div class="field"><label>Concentração de K⁺ (após diurese!)</label>
            <select id="fl_k">
              <option value="20" ${kAlvo===20?'selected':''}>20 mEq/L (Padrão manutenção)</option>
              <option value="30" ${kAlvo===30?'selected':''}>30 mEq/L (K⁺ limítrofe baixo)</option>
              <option value="0" ${kAlvo===0?'selected':''}>0 mEq/L (Sem diurese / HiperK / LRA)</option>
            </select>
          </div>
        </div>
        <button class="btn-primary btn-block" data-action="u2-apply-holl">💧 Atualizar Prescrição por Etapas</button>

        ${!P.hasKg ? `<div class="alert amber" style="margin-top:12px;"><strong>⚠️ Informe o Peso (kg) e a Idade na barra acima</strong> para montar o soro isotônico de Holliday-Segar por etapas.</div>` : `<div class="res-box" style="margin-top:12px;">
          <div class="res-big">Volume Total 24h: ${vol24Ped} mL/dia ➜ Bomba de Infusão: ${F(mlhPed, 1)} mL/h</div>
          <div class="muted">Holliday 100% basal: ${P.holl100} mL/d (teto 2.400 mL/d) • VIG entregue pelo SG 5%: ~${F(vigPedSg5, 2)} mg/kg/min</div>
          <div class="tpl-pre" style="margin-top:8px;background:var(--card);padding:10px;border-radius:8px;border:1px solid var(--border);">${esc(copyPedIso)}</div>
          <div class="muted" style="margin-top:6px;"><b>Opção Pronta Equivalente (Frasco 500 mL):</b> 450 mL de SF 0,9% + 50 mL de Glicose 50% (= SG 5% isotônico c/ Na⁺ 138 mEq/L) ${kAlvo>0?`+ ${F((0.5*kAlvo)/2.56,1)} mL de KCl 19,1%`:'(sem KCl)'} → correr a <b>${F(mlhPed,1)} mL/h</b>.</div>
          <div class="btn-row">
            <button class="btn-copy" onclick="doCopy(${ctx.regCopy(copyPedIso,'Soro isotônico copiado!')})">📋 Copiar Prescrição</button>
            <button class="btn-outline btn-sm" data-action="send-rx-json" data-src="Hidratação Isotônica" data-items="${esc(JSON.stringify([copyPedIso]))}">+ Prescrição</button>
          </div>
        </div>`}
      </div>
    ` : `
      <div class="card">
        <h3>👶 Oferta Hídrica Neonatal + Calculadora de VIG / TIG (RN ≤ 28 dias • ${F(P.kg,2)} kg)</h3>
        <div class="alert amber" style="margin-top:0;">
          <strong>Fisiologia Neonatal (SBP):</strong> No <strong>1º e 2º dias de vida (D1/D2 precoce antes de diurese franca e perda ponderal fisiológica)</strong>, prescrever <strong>APENAS Glicose + Cálcio (SEM Sódio e SEM Potássio!)</strong>. A partir de 24–48h (com diurese &gt;1 mL/kg/h e Na⁺ sérico em queda/&lt;140): acrescentar <strong>Na⁺ 2–3 mEq/kg/dia</strong> e <strong>K⁺ 1–2 mEq/kg/dia</strong>.
        </div>
        <div class="form-grid-3">
          <div class="field"><label>Peso do RN (kg)</label><input type="number" step="0.02" id="rn_fl_kg" value="${P.hasKg ? F(P.kg,2).replace(',','.') : ''}" placeholder="Ex: 2.4"></div>
          <div class="field"><label>Dia de Vida</label>
            <select id="rn_fl_dia">
              <option value="1" ${P.idadeDias<=1?'selected':''}>D1 (0–24h: 60–80 mL/kg • SEM Na⁺/K⁺!)</option>
              <option value="2" ${P.idadeDias===2?'selected':''}>D2 (24–48h: 80–90 mL/kg • iniciar Na/K se diurese+)</option>
              <option value="3" ${P.idadeDias===3?'selected':''}>D3 (90–110 mL/kg + Na/K/Ca)</option>
              <option value="4" ${P.idadeDias===4?'selected':''}>D4 (110–130 mL/kg + Na/K/Ca)</option>
              <option value="5" ${P.idadeDias>=5?'selected':''}>D5+ (130–150 mL/kg + Na/K/Ca)</option>
            </select>
          </div>
          <div class="field"><label>Oferta Hídrica Total Desejada (mL/kg/dia)</label><input type="number" step="5" id="rn_fl_qt" value="${(P.hasKg && P.rnFator) ? P.rnFator : ''}" placeholder="Ex: 80"></div>
          <div class="field"><label>VIG / TIG Alvo (mg/kg/min — Basal: 4 a 6)</label><input type="number" step="0.5" id="rn_fl_vig" value="5.0"></div>
          <div class="field"><label>Sódio — NaCl 20% (mEq/kg/dia)</label><input type="number" step="0.5" id="rn_fl_na" value="${P.idadeDias<=1?0:3}"></div>
          <div class="field"><label>Potássio — KCl 19,1% (mEq/kg/dia)</label><input type="number" step="0.5" id="rn_fl_k" value="${P.idadeDias<=1?0:2}"></div>
          <div class="field"><label>Gluconato Ca 10% (mL/kg/dia — hab: 2)</label><input type="number" step="0.5" id="rn_fl_ca" value="2"></div>
          <div class="field"><label>Descontar Dieta Enteral? (mL/kg/dia)</label><input type="number" step="5" id="rn_fl_ent" value="0"></div>
          <div class="field"><label>Dividir em Etapas</label><select id="rn_fl_etp"><option value="1">Bolsa Única 24h (BIC)</option><option value="4" selected>4 etapas de 6/6h</option><option value="2">2 etapas de 12/12h</option></select></div>
        </div>
        <button class="btn-primary btn-block" data-action="u2-calc-rn-vig">⚡ Montar Soro Neonatal Exato (SG 5% + Glicose 50% / SG 10% + Eletrólitos)</button>
        <div id="rn_fl_out"></div>
      </div>
    `}`;
}

// ===== 7. ENFERMARIA & UTI PEDIÁTRICA (12 PROTOCOLOS + 24 FÁRMACOS EV) =====
function getG3PedLiveDose(cond, P, ctx){
  if (!P.hasKg) return '';
  const { F, R } = ctx;
  const kg = P.kg;
  if (cond.includes('PAC Grave')) return `Ampicilina 200 mg/kg/d (6/6h): ${R(Math.min(2000,kg*50),0)} mg/dose | Pen. Cristalina 200.000 UI/kg/d (4/4–6/6h): ${R(Math.min(4000000,kg*50000),0)} UI 6/6h | Se derrame/necrosante: + Oxacilina ${R(Math.min(2000,kg*50),0)} mg 6/6h (ou Clindamicina ${R(Math.min(600,kg*10),0)} mg 8/8h)`;
  if (cond.includes('Bronquiolite')) return `Hidratação SNG ou EV isotônica restrita (80% Holliday): ${P.isNeo ? P.rnVol : R(P.holl100*0.8,0)} mL/24h (${F((P.isNeo?P.rnVol:P.holl100*0.8)/24,1)} mL/h) | CNAF 2 L/kg/min: ${R(Math.min(30,kg*2),0)} L/min`;
  if (cond.includes('Asmática Internada')) return `Salbutamol 100mcg: ${Math.max(2,Math.min(10,R(kg/3,0)))} jatos c/ espaçador | Prednisolona 3mg/mL: ${F(Math.min(20,kg*1.5/3),1)} mL/d (ou Metilpred EV ${R(Math.min(60,kg*1),0)} mg 6/6h)`;
  if (cond.includes('Meningite')) return P.isNeo
    ? `RN: Ampicilina 100 mg/kg/dose (${R(kg*100,0)} mg) + Cefotaxima 50 mg/kg/dose (${R(kg*50,0)} mg) EV (SEM Dexametasona e SEM Ceftriaxona no RN!)`
    : `Dexametasona 0,15 mg/kg (${F(Math.min(10,kg*0.15),1)} mg EV 6/6h ×2–4d — 1ª dose 15 min ANTES do ATB!) + Ceftriaxona 100 mg/kg/d (${R(Math.min(2000,kg*50),0)} mg EV 12/12h; máx 4 g/d)`;
  if (cond.includes('ITU Febril')) return P.isNeo
    ? `RN/<2m: Ampicilina ${R(kg*50,0)} mg + Gentamicina ${F(kg*4.5,1)} mg EV`
    : `Ceftriaxona 50–75 mg/kg/d: ${R(Math.min(2000,kg*50),0)} mg EV 24/24h (ou Gentamicina ${F(Math.min(300,kg*6),0)} mg 24/24h)`;
  if (cond.includes('Celulite')) return `Oxacilina 200 mg/kg/d: ${R(Math.min(2000,kg*50),0)} mg EV 6/6h | Orbitária: Ceftriaxona ${R(Math.min(2000,kg*50),0)} mg 12/12h + Clindamicina ${R(Math.min(600,kg*10),0)} mg 8/8h (ou Vanco ${R(Math.min(1000,kg*15),0)} mg 6/6h)`;
  if (cond.includes('GECA')) return `Soro isotônico basal (${P.holl100} mL/d) + SRO perdas 10 mL/kg/evac (${R(kg*10,0)} mL) + Ondansetrona ${F(Math.min(8,kg*0.15),1)} mg 8/8h + Zinco ${P.idadeAnos<0.5?'10':'20'} mg/d`;
  if (cond.includes('Dengue')) return `Fase manutenção MS: 25 mL/kg em 6h (${R(kg*25,0)} mL) → titular conforme Ht e diurese (alvo ≥1 mL/kg/h = ${F(kg,1)} mL/h)`;
  if (cond.includes('Falciforme')) return `Morfina EV (1 mg/mL): ${F(Math.min(5,kg*0.1),2)} mL 4/4h + Dipirona fixa | Hidratação 100% Holliday (${P.holl100} mL/d — não hiper-hidratar!) | Se Febre/STA: Ceftriaxona ${R(Math.min(2000,kg*75),0)} mg/d + Azitro ${R(Math.min(500,kg*10),0)} mg/d`;
  if (cond.includes('Sepse Neonatal')) return `Precoce: Ampicilina ${R(kg*50,0)} mg + Gentamicina ${F(kg*4.5,1)} mg | Tardia: Oxacilina ${R(kg*25,0)} mg (ou Vanco ${R(kg*15,0)} mg) + Amicacina ${R(kg*15,0)} mg`;
  return '';
}

function renderEnfProt(ctx){
  const tab = ctx.subTab.u2_enf_prot || 'prot';
  const P = ctx.getPed();
  const { F, R, esc } = ctx;
  const kg = P.kg, neo = P.isNeo, d7 = P.idadeDias <= 7;
  const list = (window.KIT && window.KIT.g3_ped) || [];
  const q = (ctx.STATE.filterText || '').toLowerCase();

  const enfMeds = [
    ['Penicilina G Cristalina EV', 'PAC grave (>2m): 200.000 UI/kg/dia (4/4h ou 6/6h; máx 24M/d)', `${R(Math.min(4000000, kg*50000),0)} UI EV de 6/6h`],
    ['Ampicilina EV (100 mg/mL)', neo ? 'RN Sepse: 50 mg/kg/dose (Meningite 100 mg/kg/dose)' : 'PAC/ITU: 200 mg/kg/d (Meningite 300–400 mg/kg/d) 6/6h', neo ? `${R(kg*50,0)} mg ${d7?'12/12h':'8/8h'} (Meningite: ${R(kg*100,0)} mg)` : `${R(Math.min(2000,kg*50),0)} mg EV de 6/6h`],
    ['Ampicilina + Sulbactam EV (base Ampi)', '150–200 mg/kg/dia de Ampicilina dividido de 6/6h (máx 2 g Ampi/dose)', `${R(Math.min(2000,kg*50),0)} mg (base Ampi) EV 6/6h`],
    ['Oxacilina EV (50 mg/mL)', neo ? 'RN Sepse tardia: 25 mg/kg/dose (Meningite: 50 mg/kg/dose)' : 'Pele/Osteo/PAC estafilo: 200 mg/kg/dia dividido de 6/6h (máx 2 g/dose)', neo ? `${R(kg*25,0)} mg ${d7?'12/12h':'8/8h'}` : `${R(Math.min(2000,kg*50),0)} mg EV de 6/6h`],
    ['Ceftriaxona EV (100 mg/mL)', 'PAC/ITU/Sepse: 50–75 mg/kg/d 24/24h | Meningite: 100 mg/kg/d (12/12h)', neo ? '🚫 CONTRAINDICADA EM RN ≤28d (usar Cefotaxima!)' : `Padrão: ${R(Math.min(2000,kg*50),0)} mg 24/24h | Meningite: ${R(Math.min(2000,kg*50),0)} mg 12/12h`],
    ['Cefotaxima EV (100 mg/mL — Segura no RN!)', 'RN: 50 mg/kg/dose (≤7d 12/12h; >7d 8/8h) | Ped: 150–200 mg/kg/d (6/6–8/8h)', neo ? `${R(kg*50,0)} mg EV ${d7?'12/12h':'8/8h'}` : `${R(Math.min(2000,kg*50),0)} mg EV de 6/6h`],
    ['Cefepime EV (100 mg/mL)', neo ? 'RN: 30–50 mg/kg/dose de 12/12h' : 'Nosocomial / Neutropenia febril: 50 mg/kg/dose de 8/8h (máx 2 g/dose)', `${R(Math.min(2000,kg*50),0)} mg EV ${neo?'12/12h':'8/8h'}`],
    ['Piperacilina + Tazobactam EV (base Pip)', neo ? 'RN: 80–100 mg/kg/dose de 12/12h (<7d) ou 8/8h' : '240–300 mg/kg/dia de Pip dividido de 6/6h ou 8/8h (máx 4 g Pip/dose)', `${R(Math.min(4000,kg*80),0)} mg (base Pip) EV ${neo?(d7?'12/12h':'8/8h'):'6/6h–8/8h'}`],
    ['Meropenem EV (50 mg/mL)', 'Sepse ESBL: 20 mg/kg/dose 8/8h | Meningite: 40 mg/kg/dose 8/8h (máx 2 g/dose)', `Sepse: ${R(Math.min(1000,kg*20),0)} mg | Meningite: ${R(Math.min(2000,kg*40),0)} mg EV ${neo&&d7?'12/12h':'8/8h'}`],
    ['Vancomicina EV (Diluir ≤ 5 mg/mL • ≥60 min!)', neo ? 'RN: 10–15 mg/kg/dose (≤7d 12/12–18/18h; >7d 8/8h)' : 'MRSA/Meningite: 15 mg/kg/dose de 6/6h (máx inicial 1.000 mg/dose; dosar vale!)', `${R(Math.min(1000,kg*15),0)} mg em ${R(Math.min(1000,kg*15)/5,0)} mL SF EV 60m (${neo?(d7?'12/12h':'8/8h'):'6/6h'})`],
    ['Clindamicina EV (150 mg/mL)', '30 a 40 mg/kg/dia dividido de 8/8h ou 6/6h (máx 600–900 mg/dose) EV em 30m', `${R(Math.min(600,kg*10),0)} mg EV de 8/8h`],
    ['Metronidazol EV (5 mg/mL bolsa pronta)', '30 mg/kg/dia dividido de 8/8h (RN: 7,5 mg/kg 12/12h–24/24h; máx 500 mg/dose)', neo ? `${F(kg*7.5,1)} mg (${F(kg*1.5,1)} mL) 12/12h` : `${R(Math.min(500,kg*10),0)} mg (${R(Math.min(100,kg*2),0)} mL) EV 8/8h`],
    ['Gentamicina EV', 'RN: 4–5 mg/kg 24/24h (RNPT <34s: 36–48h) | Ped: 5–7,5 mg/kg 24/24h', `${F(Math.min(300,kg*(neo?4.5:6)),1)} mg EV em 30 min 24/24h`],
    ['Amicacina EV', '15 mg/kg/dia em dose única diária (RNPT <34s: 15 mg/kg a cada 36–48h)', `${R(Math.min(1000,kg*15),0)} mg EV em 30–60 min 24/24h`],
    ['Azitromicina EV / VO', '10 mg/kg/dia 1x/dia no D1–D5 (atípicos / STA falciforme; máx 500 mg/dia)', `${R(Math.min(500,kg*10),0)} mg 24/24h`],
    ['Aciclovir EV (Diluir ≤ 7 mg/mL • 60 min)', neo ? 'RN Herpes neonatal: 20 mg/kg/dose de 8/8h (21 dias se SNC/disseminado!)' : 'Encefalite HSV / Varicela grave: 10–15 mg/kg/dose de 8/8h (<12a: 20 mg/kg se HSV SNC)', `${R(Math.min(800,kg*(neo||P.idadeAnos<12?20:10)),0)} mg EV 8/8h em 60 min`],
    ['Fluconazol EV / VO (2 mg/mL)', 'Candidíase invasiva: ataque 12 mg/kg → manut 6–12 mg/kg/dia (máx 400–800 mg)', `Manut (6 mg/kg): ${R(Math.min(400,kg*6),0)} mg 24/24h`],
    ['Rifampicina Profilaxia Contactantes Meningite', 'Meningococo (2 dias 12/12h): <1m 5 mg/kg/dose; ≥1m 10 mg/kg/dose (máx 600 mg)', `${R(Math.min(600,kg*(P.idadeDias<30?5:10)),0)} mg VO de 12/12h por 2 dias (Hib: 20 mg/kg 1x/d ×4d)`],
    ['Dexametasona Meningite (>6 semanas)', '0,15 mg/kg/dose EV de 6/6h por 2–4 dias (iniciar antes/junto da 1ª dose ATB!)', neo ? 'Não indicada no RN' : `${F(Math.min(10,kg*0.15),2)} mg (${F(Math.min(2.5,kg*0.15/4),2)} mL) EV 6/6h`],
    ['Omeprazol EV (40 mg + 10 mL = 4 mg/mL)', '1 mg/kg/dia 1x/dia (HDA: 1–2 mg/kg 12/12h; máx 40 mg/dose)', `${F(Math.min(40,kg*1),1)} mg (${F(Math.min(10,kg*1/4),2)} mL) EV 24/24h`],
    ['Furosemida EV (10 mg/mL)', '1 a 2 mg/kg/dose EV lento 12/12h–6/6h (máx inicial 40 mg)', `1 mg/kg: ${F(Math.min(40,kg*1),1)} mg (${F(Math.min(4,kg*0.1),2)} mL) EV`],
    ['Espironolactona VO', '1 a 3 mg/kg/dia dividido 1–2x/dia (IC / cardiopatia / DBP; máx 100 mg/d)', `2 mg/kg/d: ${F(Math.min(100,kg*2),1)} mg/dia`],
    ['Fenitoína Manutenção EV/VO', '5 mg/kg/dia (4–8 mg/kg/d) dividido de 12/12h ou 8/8h (iniciar 12h pós-ataque)', `${F(Math.min(150,kg*2.5),1)} mg EV (em SF!) de 12/12h`],
    ['Fenobarbital Manutenção EV/VO', '3 a 5 mg/kg/dia 1x/dia ou 12/12h (iniciar 12–24h pós-ataque)', `${F(Math.min(200,kg*4),1)} mg/dia`]
  ];

  return `
    ${ctx.renderPedBar(true)}
    <div class="pills">
      <button class="pill ${tab==='prot'?'active':''}" data-subtab="u2_enf_prot:prot">🛏️ 1. Protocolos de Enfermaria Pediátrica (${list.length})</button>
      <button class="pill ${tab==='calc'?'active':''}" data-subtab="u2_enf_prot:calc">💉 2. Calculadora de 24 Fármacos Hospitalares EV/VO</button>
    </div>

    ${tab === 'prot' ? `
      <div class="filter-bar">
        <input type="search" id="u2_g3_q" value="${esc(ctx.STATE.filterText)}" placeholder="Filtrar protocolo de enfermaria (ex.: derrame pleural, meningite, itu, celulite orbitária, falciforme, sta)...">
      </div>
      ${list.filter(x => !q || JSON.stringify(x).toLowerCase().includes(q)).map((it, idx) => {
        const live = getG3PedLiveDose(it.condicao, P, ctx);
        const copyStr = `${it.condicao} (${F(kg,1)} kg)\n${live?'• Doses: '+live+'\n':''}• Critérios: ${it.criterios}\n• Conduta: ${it.conduta}\n• Alta/Evolução: ${it.alta}\n• Exames: ${it.exames}`;
        return `<div class="card" id="u2-g3-${idx}">
          <div class="card-head">
            <div class="card-title">${esc(it.condicao)}</div>
            <button class="btn-copy" onclick="doCopy(${ctx.regCopy(copyStr, it.condicao+' copiado!')})">📋 Copiar</button>
          </div>
          ${live ? `<div class="kv-dose-live"><span class="kv-val">⚡ ${ctx.doseList(live)}</span></div>` : ''}
          <div class="kv-row kv-grid"><span class="kv-lbl">Critérios / Admissão:</span><span class="kv-val">${esc(it.criterios)}</span></div>
          <div class="kv-row kv-grid"><span class="kv-lbl">Conduta Hospitalar:</span><span class="kv-val">${esc(it.conduta)}</span></div>
          <div class="kv-row kv-grid"><span class="kv-lbl">Seguimento &amp; Alta:</span><span class="kv-val">${esc(it.alta)}</span></div>
          <div class="kv-row kv-grid kv-exam"><span class="kv-lbl">Exames:</span><span class="kv-val">${esc(it.exames)}</span></div>
        </div>`;
      }).join('')}
    ` : (!P.hasKg ? `<div class="alert amber"><strong>⚠️ Informe o Peso e a Idade na barra acima</strong> para liberar a calculadora de 24 fármacos hospitalares EV/VO.</div>` : `
      <div class="card">
        <h3>💉 Calculadora Hospitalar — Enfermaria &amp; UTI Pediátrica (${F(kg,kg<5?2:1)} kg • ${P.faixa})</h3>
        <div class="tbl-wrap"><table class="med-tbl">
          <thead><tr><th>Fármaco</th><th>Esquema &amp; Regras de Segurança</th><th>Dose Calculada (${F(kg,kg<5?2:1)} kg)</th></tr></thead>
          <tbody>
            ${enfMeds.map(r => `<tr>
              <td><b>${esc(r[0])}</b></td>
              <td>${esc(r[1])}</td>
              <td class="${r[2].includes('🚫')?'td-warn':'td-calc'}">${esc(r[2])}</td>
            </tr>`).join('')}
          </tbody>
        </table></div>
      </div>`)};
}

// ===== 8. CAD PEDIÁTRICA 48H (ISPAD) & INSULINOTERAPIA HOSPITALAR PEDIÁTRICA =====
function renderCadInsulinaPed(ctx){
  const tab = ctx.subTab.u2_cad_insulina || 'cad';
  const P = ctx.getPed();
  const { F, R } = ctx;
  const kg = P.kg;

  return `
    ${ctx.renderPedBar(true)}
    <div class="pills">
      <button class="pill ${tab==='cad'?'active':''}" data-subtab="u2_cad_insulina:cad">🚨 1. CAD Pediátrica 48h (ISPAD + Edema Cerebral)</button>
      <button class="pill ${tab==='ins'?'active':''}" data-subtab="u2_cad_insulina:ins">🩸 2. Insulinoterapia Hospitalar Pediátrica (Oral, Pós-CAD &amp; Jejum)</button>
    </div>

    ${tab === 'cad' ? `
      <div class="card">
        <h3>🚨 Calculadora de Cetoacidose Diabética Pediátrica em 48 Horas — Diretriz ISPAD / SBD</h3>
        <div class="alert red" style="margin-top:0;">
          <strong>🛑 4 REGRAS ANTI-EDEMA CEREBRAL NA CAD PEDIÁTRICA:</strong><br>
          1) <strong>NUNCA fazer bolus EV de Insulina Regular!</strong><br>
          2) <strong>NUNCA iniciar a BIC de Insulina na 1ª hora</strong> (iniciar somente na 2ª hora, após a fase inicial de SF 0,9% e após confirmar K⁺ &ge; 3,5 mEq/L)!<br>
          3) <strong>Expansão inicial cautelosa (10–20 mL/kg em 60 min)</strong> — só repetir bolus rápido de 20 mL/kg se choque hipotensivo descompensado franco!<br>
          4) <strong>NÃO fazer Bicarbonato de Sódio</strong> (associado a maior risco de edema cerebral e hipocalemia; exceção raríssima apenas se pH &lt; 6,9 com contratilidade cardíaca deprimida grave!).
        </div>

        <div class="form-grid-3">
          <div class="field"><label>Peso da Criança (kg)</label><input type="number" step="0.5" id="cad_kg" value="${P.hasKg ? kg : ''}" placeholder="Ex: 24"></div>
          <div class="field"><label>Gravidade / Déficit Estimado</label>
            <select id="cad_grau">
              <option value="5">CAD Leve (pH 7,20–7,29 / BIC 10–14) → Déficit 5% (50 mL/kg)</option>
              <option value="7" selected>CAD Moderada (pH 7,10–7,19 / BIC 5–9) → Déficit 7% (70 mL/kg)</option>
              <option value="10">CAD Grave (pH &lt; 7,10 / BIC &lt; 5) → Déficit 10% (100 mL/kg)</option>
            </select>
          </div>
          <div class="field"><label>Taxa da BIC de Insulina Regular</label>
            <select id="cad_ins_tx">
              <option value="0.1" selected>0,1 UI/kg/h (Padrão ISPAD)</option>
              <option value="0.05">0,05 UI/kg/h (&lt;5 anos, CAD leve ou queda rápida de HGT)</option>
            </select>
          </div>
          <div class="field"><label>Glicemia Atual (mg/dL)</label><input type="number" step="1" id="cad_glic" value="" placeholder="Ex: 420"></div>
          <div class="field"><label>Sódio Medido (mEq/L)</label><input type="number" step="1" id="cad_na" value="" placeholder="Ex: 132"></div>
          <div class="field"><label>Potássio Atual (mEq/L)</label><input type="number" step="0.1" id="cad_k" value="" placeholder="Ex: 4.2"></div>
        </div>
        <button class="btn-primary btn-block" data-action="u2-calc-cad">⚡ Gerar Prescrição Completa da CAD (1ªh, 2ª–48ªh, K⁺, BIC Insulina &amp; Resgate Edema Cerebral)</button>
        <div id="cad_out"></div>
      </div>
    ` : `
      <div class="card">
        <h3>🩸 Insulinoterapia Hospitalar Pediátrica — Enfermaria, Transição Pós-CAD &amp; Jejum/Pré-Op</h3>
        <div class="form-grid-3">
          <div class="field"><label>Peso da Criança (kg)</label><input type="number" step="0.5" id="ihp_kg" value="${P.hasKg ? kg : ''}" placeholder="Ex: 24"></div>
          <div class="field"><label>Perfil / Fase Puberal (ou DTD prévia)</label>
            <select id="ihp_fator">
              <option value="0.4" ${P.idadeAnos<4?'selected':''}>Lactente / Pré-escolar &lt;4a ou Lua de Mel (0,4 UI/kg/d)</option>
              <option value="0.7" ${P.idadeAnos>=4&&P.idadeAnos<11?'selected':''}>Escolar Pré-Púbere 4–10a (0,7 UI/kg/d)</option>
              <option value="1.0" ${P.idadeAnos>=11?'selected':''}>Adolescente / Púbere ≥11a (1,0 UI/kg/d)</option>
              <option value="1.2">Puberdade + Infecção/Corticoide (1,2 UI/kg/d)</option>
            </select>
          </div>
          <div class="field"><label>Cenário Hospitalar</label>
            <select id="ihp_cen">
              <option value="oral">1. Dieta Oral Regular (Basal-Bolus SC + Escala Suave)</option>
              <option value="poscad">2. Transição Pós-CAD (Desmame da BIC EV → SC s/ Rebote!)</option>
              <option value="jejum">3. Jejum / Pré-Operatório / NPO ou Dieta Enteral</option>
            </select>
          </div>
          <div class="field"><label>Esquema Disponível no Hospital</label>
            <select id="ihp_tipo">
              <option value="analog">Análogos (Glargina 1x/d + Lispro/Asparte — ideal em Pediatria)</option>
              <option value="sus">Humanas SUS (NPH 2–3x/d + Regular 30m antes)</option>
            </select>
          </div>
          <div class="field"><label>DTD Domiciliar Prévia (UI/d — se já usa)</label><input type="number" step="0.5" id="ihp_dtd" placeholder="Vazio = calcular pelo peso"></div>
        </div>
        <button class="btn-primary btn-block" data-action="u2-calc-ins-hosp">💉 Gerar Prescrição Hospitalar Pediátrica Pronta (Copia e Cola)</button>
        <div id="ihp_out"></div>
      </div>
    `}`;
}

// ===== 9. HEMODERIVADOS PEDIÁTRICOS & HIPODERMÓCLISE / PALIATIVOS =====
function renderHemoHipo(ctx){
  const tab = ctx.subTab.u2_hemo_hipo || 'hemo';
  const P = ctx.getPed();
  const { F, R } = ctx;
  const kg = P.kg;

  return `
    ${ctx.renderPedBar(true)}
    <div class="pills">
      <button class="pill ${tab==='hemo'?'active':''}" data-subtab="u2_hemo_hipo:hemo">🩸 1. Hemoderivados Pediátricos &amp; Reações Transfusionais</button>
      <button class="pill ${tab==='hipo'?'active':''}" data-subtab="u2_hemo_hipo:hipo">🌿 2. Hipodermóclise (Via SC) &amp; Paliativos Pediátricos</button>
    </div>

    ${tab === 'hemo' ? `
      <div class="card">
        <h3>🩸 Calculadora de Transfusão de Hemocomponentes em Pediatria (${F(kg,kg<5?2:1)} kg)</h3>
        <div class="form-grid-3">
          <div class="field"><label>Hemoglobina Atual (g/dL)</label><input type="number" step="0.1" id="hm_hba" value="" placeholder="Ex: 5.8"></div>
          <div class="field"><label>Hemoglobina Alvo Desejada (g/dL — Falciforme ≤10!)</label><input type="number" step="0.1" id="hm_hbd" value="" placeholder="Ex: 9.0"></div>
          <div class="field" style="justify-content:flex-end;"><button class="btn-primary" data-action="u2-calc-hemo">🩸 Calcular Volume Exato CH</button></div>
        </div>
        <div id="hm_out"></div>

        <div class="tbl-wrap" style="margin-top:12px;"><table class="med-tbl">
          <thead><tr><th>Hemocomponente</th><th>Regra Padrão &amp; Velocidade Segura</th><th>Volume p/ ${F(kg,kg<5?2:1)} kg</th></tr></thead>
          <tbody>
            <tr><td><b>Concentrado de Hemácias (CH)</b><br><span class="muted">Eleva Hb em ~2–3 g/dL (10–15 mL/kg)</span></td><td>Correr em <b>2 a 4 horas</b> (máx 5 mL/kg/h; iniciar lento 1–2 mL/kg/h nos primeiros 15 min!). <b>Se Hb &lt; 4 g/dL s/ choque (anemia crônica grave/IC):</b> correr apenas <b>2 mL/kg/h</b> (alíquotas 5 mL/kg) p/ evitar EAP/TACO!</td><td class="td-calc">10 mL/kg: <b>${R(Math.min(300,kg*10),0)} mL</b><br>15 mL/kg: <b>${R(Math.min(450,kg*15),0)} mL</b></td></tr>
            <tr><td><b>Concentrado de Plaquetas (CP)</b></td><td>• <b>&lt; 10–15 kg:</b> <b>10 a 15 mL/kg</b> EV em 20–30 min<br>• <b>&ge; 15 kg:</b> 1 unidade randômica a cada 10 kg (máx 4–6 U ou 1 aférese).<br>• Indicações: &lt;10.000 estável; &lt;20.000 sepse/febre/RNPT doente; &lt;50.000 sangramento ativo/PL/cirurgia (&lt;100.000 neurocirurgia).</td><td class="td-calc">${kg < 15 ? `<b>${R(kg*10,0)} a ${R(kg*15,0)} mL</b>` : `<b>${Math.max(1,Math.min(6,Math.round(kg/10)))} unidade(s)</b> randômica(s)`}</td></tr>
            <tr><td><b>Plasma Fresco Congelado (PFC)</b></td><td><b>10 a 15 mL/kg</b> EV em 1–2h (apenas se sangramento ativo + INR/TTPa &gt; 1,5× ou CIVD — NUNCA usar como expansor volêmico!).</td><td class="td-calc"><b>${R(Math.min(600,kg*10),0)} a ${R(Math.min(800,kg*15),0)} mL</b></td></tr>
            <tr><td><b>Crioprecipitado</b><br><span class="muted">Fibrinogênio &lt; 100 mg/dL c/ sangramento</span></td><td><b>1 unidade a cada 5 a 10 kg</b> (ou 5–10 mL/kg em RN/lactentes) EV em 15–30 min.</td><td class="td-calc">${kg < 10 ? `<b>${R(kg*5,0)}–${R(kg*10,0)} mL</b> (1–2 U)` : `<b>${Math.max(1,Math.min(10,Math.round(kg/7)))} unidade(s)</b>`}</td></tr>
          </tbody>
        </table></div>

        <div class="alert amber">
          <strong>🛡️ Quando solicitar Hemocomponentes Filtrados (Desleucocitados) e Irradiados?</strong><br>
          • <strong>Desleucocitado (Filtrado):</strong> reduz reação febril não hemolítica, aloimunização HLA e transmissão de CMV (indicado em RN, onco-hemato, falciformes/transfusão crônica).<br>
          • <strong>Irradiado (previne DECH-AT fatal):</strong> obrigatório em RN pré-termo (&lt;1.200–1.500 g), imunodeficiências congênitas T (SCID/DiGeorge), onco-hematologia/TMO, exsanguineotransfusão e doação de parentes consanguíneos!<br>
          • <strong>Reação Transfusional Aguda:</strong> <strong>1) PARAR A TRANSFUSÃO IMEDIATAMENTE</strong> mantendo o acesso venoso aberto com equipo novo de SF 0,9%; 2) Checar SSVV, identificação da bolsa/paciente à beira do leito e notificar Banco de Sangue; 3) Se anafilaxia/broncoespasmo: Adrenalina IM ${F(Math.min(0.5,kg*0.01),2)} mL!
        </div>
      </div>
    ` : `
      <div class="card">
        <h3>🌿 Hipodermóclise (Via Subcutânea) &amp; Controle de Sintomas em Paliativos Pediátricos (${F(kg,1)} kg)</h3>
        <ul class="tight">
          <li><strong>Indicação:</strong> Cuidados paliativos, rede venosa esgotada sem indicação/desejo de CVC ou desidratação leve/moderada sem choque, quando a via oral/enteral está inviável.</li>
          <li><strong>Sítios Preferenciais (cateter agulhado/teflon 22–24G a 45° no subcutâneo, trocar a cada 3–7 dias):</strong> região infraclavicular/deltoidea, parede abdominal lateral (a &gt;3–5 cm da cicatriz umbilical), face anterolateral da coxa e região subescapular/interescapular (excelente em crianças pequenas/agitadas por não alcançarem!).</li>
          <li><strong>Volume Máximo Seguro por Sítio SC (${F(kg,1)} kg):</strong> até <strong>1 a 1,5 mL/kg/h = ${F(Math.min(60,kg*1),1)} a ${F(Math.min(80,kg*1.5),1)} mL/h por sítio</strong> (teto habitual 60–80 mL/h ou ~1.000–1.500 mL/24h por sítio; pode abrir 2 sítios simultâneos se necessário). Bolus de medicação: máx 2–3 mL seguidos de flush 0,5–1 mL de SF 0,9%.</li>
          <li><strong>✅ Fluidos e Fármacos Compatíveis via Subcutânea:</strong> <strong>SF 0,9%</strong>, <strong>SG 5%</strong>, Soro glicofisiológico ao meio, <strong>Morfina</strong> (dose SC = dose EV = ~1/3 a 1/2 da dose VO: ${F(Math.min(5,kg*0.05),2)}–${F(Math.min(5,kg*0.1),2)} mg SC 4/4h), <strong>Fentanil</strong>, <strong>Midazolam</strong>, <strong>Ondansetrona</strong>, <strong>Dexametasona</strong>, <strong>Haloperidol</strong>, <strong>Escopolamina</strong> (hipersecreção/"sororoca": 0,3 mg/kg/dose, máx 20 mg), <strong>Furosemida</strong> e <strong>Cefepime/Ceftriaxona</strong> (diluídos em sítio exclusivo).</li>
          <li><strong>🚫 ESTRITAMENTE PROIBIDOS NO SUBCUTÂNEO (Necrose grave!):</strong> Diazepam, Fenitoína, Clorpromazina/Prometazina, Glicose &gt; 5% (SG 10%/50%), NaCl 20%, KCl puro ou &gt;20–30 mEq/L, Bicarbonato de Sódio e Eletrólitos hipertônicos!</li>
        </ul>
      </div>
    `}`;
}

// ===== 10. SSVV POR IDADE, PEWS (BRIGHTON), CNAF & ELETRÓLITOS UTIP =====
function renderUtipSsvv(ctx){
  const tab = ctx.subTab.u2_utip_ssvv || 'ssvv';
  const P = ctx.getPed();
  const { F, R } = ctx;
  const kg = P.kg;

  const ssvvRows = [
    ['RN Termo (0–28 dias)','100–160 (sono 90)','30–60 (Taquipneia ≥ 60)','65–85 / 45–55','PAS < 60 (PAM < IG)','≥ 1–2 mL/kg/h'],
    ['Lactente (1–11 meses)','100–150 (sono 80)','30–50 (Taquipneia ≥ 50)','80–100 / 50–65','PAS < 70 mmHg','≥ 1–2 mL/kg/h'],
    ['1 a 2 anos (Toddler)','90–140','24–40 (Taquipneia ≥ 40)','85–105 / 55–70','PAS < 70 + (2 × idade)','≥ 1 mL/kg/h'],
    ['3 a 5 anos (Pré-escolar)','80–120','20–34 (Taquipneia ≥ 40 até 5a)','90–110 / 55–75','PAS < 70 + (2 × idade)','≥ 1 mL/kg/h'],
    ['6 a 11 anos (Escolar)','70–110','18–26','95–115 / 60–76','PAS < 70 + (2 × idade)','≥ 0,5–1 mL/kg/h'],
    ['Adolescente (≥ 12 anos)','60–100','12–20','105–120 / 65–80','PAS < 90 mmHg','≥ 0,5 mL/kg/h']
  ];

  return `
    ${ctx.renderPedBar(true)}
    <div class="pills">
      <button class="pill ${tab==='ssvv'?'active':''}" data-subtab="u2_utip_ssvv:ssvv">📟 1. SSVV Normais por Idade &amp; Escore PEWS</button>
      <button class="pill ${tab==='cnaf'?'active':''}" data-subtab="u2_utip_ssvv:cnaf">🌬️ 2. CNAF (Alto Fluxo), VM Ped &amp; Reposições UTIP</button>
    </div>

    ${tab === 'ssvv' ? `
      <div class="card">
        <h3>📟 Referência Rápida de Sinais Vitais Pediátricos (PALS / OMS)</h3>
        <div class="tbl-wrap"><table class="med-tbl">
          <thead><tr><th>Faixa Etária</th><th>FC Vigília (bpm)</th><th>FR Normal &amp; Corte OMS (irpm)</th><th>PA Habitual (mmHg)</th><th>Hipotensão PALS (P5)</th><th>Diurese Alvo</th></tr></thead>
          <tbody>${ssvvRows.map(r => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td class="td-red">${r[4]}</td><td class="td-calc">${r[5]}</td></tr>`).join('')}</tbody>
        </table></div>
      </div>

      <div class="card">
        <h3>🚨 PEWS — Pediatric Early Warning Score (Brighton — Deterioração na Enfermaria)</h3>
        <div class="form-grid-3">
          <div class="field"><label>1. Comportamento / Neurológico</label>
            <select class="u2-pews">
              <option value="0">0 — Brincando / Apropriado / Dormindo tranquilo</option>
              <option value="1">1 — Sonolento ou Irritado, mas consolável</option>
              <option value="2">2 — Irritado inconsolável / Ansioso / Confuso</option>
              <option value="3">3 — Letárgico / Obnubilado / Resposta reduzida à dor</option>
            </select>
          </div>
          <div class="field"><label>2. Cardiovascular (Cor, TEC &amp; FC)</label>
            <select class="u2-pews">
              <option value="0">0 — Rosado, TEC 1–2s, FC normal p/ idade</option>
              <option value="1">1 — Pálido OU TEC 3s</option>
              <option value="2">2 — Acinzentado/ Cianótico OU TEC 4s OU FC +20 acima do limite</option>
              <option value="3">3 — Acinzentado/Moteado E TEC ≥5s OU FC +30 acima OU Bradicardia</option>
            </select>
          </div>
          <div class="field"><label>3. Respiratório (FR, Tiragem &amp; O₂)</label>
            <select class="u2-pews">
              <option value="0">0 — FR normal em ar ambiente, sem retração</option>
              <option value="1">1 — FR +10 acima, uso musculatura acessória leve OU FiO₂ &gt;30% / ≥3 L/min</option>
              <option value="2">2 — FR +20 acima, tiragens subcostal/intercostal OU FiO₂ &gt;40% / ≥6 L/min</option>
              <option value="3">3 — Bradipneia/pausas, gemência/tiragem grave/fúrcula OU FiO₂ ≥50% / MNR</option>
            </select>
          </div>
        </div>
        <label class="chk-item" style="margin-top:4px;"><input type="checkbox" id="u2_pews_extra"><span><strong>+2 pontos adicionais:</strong> Necessidade de nebulização contínua / resgate a cada 15–20 min OU vômitos pós-operatórios persistentes</span></label>
        <div id="u2_pews_out" style="margin-top:10px;"></div>
      </div>
    ` : (!P.hasKg ? `<div class="alert amber"><strong>⚠️ Informe o Peso na barra acima</strong> para calcular fluxo de CNAF, Volume Corrente de VM e reposições eletrolíticas da UTIP.</div>` : `
      <div class="card">
        <h3>🌬️ Cateter Nasal de Alto Fluxo (CNAF) &amp; Parâmetros Iniciais de VM Pediátrica (${F(kg,1)} kg)</h3>
        <div class="form-grid">
          <div class="dil-box live">
            <b class="db-t">💨 CNAF — Alto Fluxo Aquecido e Umidificado (34–37°C)</b>
            • <b>Fluxo Inicial p/ ${F(kg,1)} kg:</b><br>
              - Até 10–12 kg (2 L/kg/min): <b>${R(Math.min(25, kg*2), 0)} L/min</b><br>
              - &gt; 12 kg (2 L/kg até 10 kg + 0,5 L/kg acima): <b>${R(Math.min(50, kg<=10 ? kg*2 : 20 + (kg-10)*0.5), 0)} L/min</b><br>
            • <b>FiO₂ Inicial:</b> iniciar 40–60% e titular para manter <b>SpO₂ 92–97%</b> (BVA: 90–94%).<br>
            • <b>Critério de Falha em 60–90 min (NÃO atrasar IOT/VNI!):</b> persistência de taquipneia/esforço intenso, necessidade de FiO₂ &gt; 60% (relação SpO₂/FiO₂ &lt; 180–200), apneia recorrente ou acidose/rebaixamento.
          </div>
          <div class="dil-box ok">
            <b class="db-t">🫁 VM Invasiva Pediátrica Inicial (Preferir PCV em RN/Lactente)</b>
            • <b>Volume Corrente Alvo:</b> 6 a 8 mL/kg = <b>${R(kg*6,0)} a ${R(kg*8,0)} mL</b> (ajustar ΔPressão em PCV ~12–16 cmH₂O p/ atingir esse VC!).<br>
            • <b>PEEP Inicial:</b> 5 a 8 cmH₂O • <b>Pplatô:</b> &le; 28–30 cmH₂O (ΔP &lt; 15).<br>
            • <b>FR e Tempo Inspiratório (Ti) por idade:</b><br>
              - RN: FR 30–45 | Ti 0,35–0,45 s<br>
              - Lactente: FR 24–32 | Ti 0,5–0,6 s<br>
              - 1–5 anos: FR 20–26 | Ti 0,6–0,8 s<br>
              - Escolar/Adol: FR 14–20 | Ti 0,8–1,0 s
          </div>
        </div>
      </div>

      <div class="card">
        <h3>🧪 Correções Eletrolíticas Parenterais Rápidas na UTIP (${F(kg,1)} kg)</h3>
        <div class="tbl-wrap"><table class="med-tbl">
          <thead><tr><th>Distúrbio</th><th>Prescrição Segura Calculada (${F(kg,1)} kg)</th></tr></thead>
          <tbody>
            <tr><td><b>Hipocalemia Sintomática / &lt;2,5–3,0</b><br><span class="muted">KCl 19,1% = 2,56 mEq/mL</span></td><td class="td-calc">0,5 a 1 mEq/kg (máx 20 mEq/dose) = <b>${F(Math.min(20,kg*0.5),1)} mEq (${F(Math.min(20,kg*0.5)/2.56,2)} mL de KCl 19,1%)</b> diluído em <b>${R(Math.max(50,(Math.min(20,kg*0.5)/40)*1000),0)} mL SF 0,9%</b> (≤40 mEq/L periférico; ≤80 mEq/L CVC) correr em <b>1 a 2 horas</b> em BI com ECG contínuo!</td></tr>
            <tr><td><b>Hipocalcemia Sintomática</b><br><span class="muted">Gluconato Ca 10% = 100 mg/mL</span></td><td class="td-calc">100 mg/kg (1 mL/kg, máx 10–20 mL) = <b>${F(Math.min(15,kg*1),1)} mL</b> diluído 1:1 em SF 0,9% ou SG 5%, EV em 10–15 min com monitor cardíaco (parar se bradicardia!).</td></tr>
            <tr><td><b>Hipomagnesemia (&lt;1,5 mg/dL)</b><br><span class="muted">MgSO₄ 50% = 500 mg/mL (4 mEq/mL)</span></td><td class="td-calc">25 a 50 mg/kg (máx 2.000 mg = 4 mL) = <b>${R(Math.min(2000,kg*40),0)} mg (${F(Math.min(4,kg*40/500),2)} mL)</b> em 50–100 mL SF 0,9% correr em 30–60 min.</td></tr>
            <tr><td><b>Hiponatremia Convulsiva / Grave</b><br><span class="muted">NaCl 3% = 11 mL NaCl 20% + 89 mL SF</span></td><td class="td-calc">Bolus 3 a 5 mL/kg (máx 150 mL) = <b>${R(Math.min(150,kg*3),0)} a ${R(Math.min(150,kg*5),0)} mL de NaCl 3%</b> EV em 15–20 min (teto variação 24h: ≤ 6–8 mEq/L!).</td></tr>
          </tbody>
        </table></div>
      </div>`)};
}

function recalcPEWS(){
  const out = document.getElementById('u2_pews_out');
  if (!out) return;
  let pts = 0, maxSingle = 0;
  document.querySelectorAll('.u2-pews').forEach(s => {
    const v = parseInt(s.value,10)||0;
    pts += v;
    if (v > maxSingle) maxSingle = v;
  });
  if (document.getElementById('u2_pews_extra')?.checked) pts += 2;

  let cls = 'green', act = 'Baixo Risco (0–2 pts): manter monitorização padrão de enfermaria (SSVV 4/4h–6/6h).';
  if (pts >= 5 || maxSingle === 3) {
    cls = 'red';
    act = '🚨 RISCO CRÍTICO (≥ 5 pts ou pontuação 3 em qualquer domínio): avaliação médica presencial IMEDIATA à beira do leito, acionar Time de Resposta Rápida / UTI Pediátrica, instalar monitorização contínua e rastrear sepse/choque!';
  } else if (pts >= 3) {
    cls = 'amber';
    act = '⚠️ RISCO MODERADO (3–4 pts): reavaliação médica em até 30 min, SSVV de 1/1h a 2/2h e otimizar suporte.';
  }
  out.innerHTML = `<div class="alert ${cls}"><strong>PEWS Total: ${pts} ponto(s)</strong><br>${act}</div>`;
}

// ===== HOOKS DO MÓDULO =====
function render(modId, ctx){
  if (modId === 'u2_fluido') return renderFluidoPed(ctx);
  if (modId === 'u2_enf_prot') return renderEnfProt(ctx);
  if (modId === 'u2_cad_insulina') return renderCadInsulinaPed(ctx);
  if (modId === 'u2_hemo_hipo') return renderHemoHipo(ctx);
  if (modId === 'u2_utip_ssvv') return renderUtipSsvv(ctx);
  return null;
}

function postRender(modId, ctx){
  const g3q = document.getElementById('u2_g3_q');
  if (g3q) g3q.oninput = () => { ctx.STATE.filterText = g3q.value; ctx.refreshDynamic(); };
  if (modId === 'u2_utip_ssvv') {
    document.querySelectorAll('.u2-pews').forEach(el => el.onchange = recalcPEWS);
    const ex = document.getElementById('u2_pews_extra');
    if (ex) ex.onchange = recalcPEWS;
    recalcPEWS();
  }
}

function handleAction(action, target, ctx){
  const { valN, valS, F, R, esc } = ctx;

  if (action === 'u2-apply-holl') {
    ctx.STATE.ped.hollPct = Number(valS('fl_pct')) || 100;
    ctx.STATE.ped.etapas = Number(valS('fl_etp')) || 4;
    ctx.STATE.ped.kAlvo = Number(valS('fl_k'));
    ctx.rerender();
    return true;
  }

  // --- 6B. SORO NEONATAL + VIG/TIG EXATO (SG 5% + GLICOSE 50% OU SG 10% + GLICOSE 50%) ---
  if (action === 'u2-calc-rn-vig') {
    if (!valN('rn_fl_kg') || !valN('rn_fl_qt')) { ctx.toast('Informe o Peso do RN (kg) e a Oferta Hídrica (mL/kg/dia).'); return true; }
    const kg = Math.max(0.35, valN('rn_fl_kg'));
    const dia = Number(valS('rn_fl_dia')) || 1;
    const qt = Math.max(40, valN('rn_fl_qt'));
    const vig = Math.max(2, valN('rn_fl_vig'));
    let naMeqKg = valN('rn_fl_na');
    let kMeqKg = valN('rn_fl_k');
    const caMlKg = valN('rn_fl_ca');
    const entMlKg = valN('rn_fl_ent');
    const etp = Number(valS('rn_fl_etp')) || 1;

    let d1Warn = '';
    if (dia === 1 && (naMeqKg > 0 || kMeqKg > 0)) {
      d1Warn = `<div class="alert red"><strong>⚠️ Alerta D1 Neonatal:</strong> No 1º dia de vida não se recomenda adicionar Na⁺ ou K⁺ de rotina ao soro basal (risco de hipernatremia/hipercalemia antes da diurese estabelecida!). Confirme se há perda/indicação específica.</div>`;
    }

    const qtVenosa = Math.max(20, qt - entMlKg);
    const volTot24 = qtVenosa * kg;
    const mlh = volTot24 / 24;

    // Eletrólitos em 24h: NaCl 20% = 3,4 mEq/mL | KCl 19,1% = 2,56 mEq/mL | Gluc Ca 10% = 1 mL/mL
    const mlNa24 = (naMeqKg * kg) / 3.4;
    const mlK24 = (kMeqKg * kg) / 2.56;
    const mlCa24 = caMlKg * kg;
    const mlEletro24 = mlNa24 + mlK24 + mlCa24;
    const volGlicDisp24 = Math.max(5, volTot24 - mlEletro24);

    // Total de gramas de glicose exigido em 24h para a VIG desejada: VIG * kg * 1,44 (pois mg/min * 1440 / 1000 = * 1,44 g/dia)
    const gGlic24 = vig * kg * 1.44;
    const concGlicFinalPct = (gGlic24 / volTot24) * 100;

    // Mistura exata usando SG 5% (0,05 g/mL) + Glicose 50% (0,50 g/mL) para atingir volGlicDisp24 e gGlic24:
    // 0,05*(V - x) + 0,50*x = G  =>  0,45*x = G - 0,05*V  =>  x = (G - 0,05*V) / 0,45
    let mlSg5 = 0, mlSg10 = 0, mlG50 = 0, mlAd = 0, baseNote = '';
    if (gGlic24 < 0.05 * volGlicDisp24) {
      // Precisa concentração < 5%: mistura SG 5% + Água Destilada
      mlSg5 = gGlic24 / 0.05;
      mlAd = Math.max(0, volGlicDisp24 - mlSg5);
      baseNote = 'Concentração baixa (<5%): montado com SG 5% + Água Destilada.';
    } else if (gGlic24 <= 0.10 * volGlicDisp24) {
      // Entre 5% e 10%: mistura SG 5% + SG 10% (ou SG 5% + G50%) -> mostramos SG 5% + G50% (universal em qualquer hospital!)
      mlG50 = (gGlic24 - 0.05 * volGlicDisp24) / 0.45;
      mlSg5 = Math.max(0, volGlicDisp24 - mlG50);
    } else {
      // Acima de 10%: mistura SG 10% (0,10 g/mL) + Glicose 50% (0,50 g/mL): 0,40*x = G - 0,10*V
      mlG50 = Math.min(volGlicDisp24, (gGlic24 - 0.10 * volGlicDisp24) / 0.40);
      mlSg10 = Math.max(0, volGlicDisp24 - mlG50);
    }

    const div = etp;
    const hEtp = 24 / div;
    const lines = [
      `SORO NEONATAL (${F(kg,2)} kg • D${dia} • Oferta Venosa ${qtVenosa} mL/kg/d = ${F(volTot24,1)} mL/24h • VIG ${F(vig,1)} mg/kg/min):`,
      `• Correr ${div>1?`em ${div} etapas de ${hEtp}/${hEtp}h`:'em bolsa de 24h'} em Bomba de Infusão a ${F(mlh,2)} mL/h (cada etapa = ${F(volTot24/div,1)} mL):`,
      mlSg10 > 0 ? `  - Soro Glicosado 10%: ${F(mlSg10/div,1)} mL` : `  - Soro Glicosado 5%: ${F(mlSg5/div,1)} mL`,
      mlG50 > 0.05 ? `  - Glicose 50%: ${F(mlG50/div,2)} mL` : '',
      mlAd > 0.05 ? `  - Água Destilada: ${F(mlAd/div,1)} mL` : '',
      mlNa24 > 0 ? `  - NaCl 20% (${naMeqKg} mEq/kg/d): ${F(mlNa24/div,2)} mL` : '  - NaCl 20%: ISENTO (D1 / sem sódio)',
      mlK24 > 0 ? `  - KCl 19,1% (${kMeqKg} mEq/kg/d — após diurese!): ${F(mlK24/div,2)} mL` : '  - KCl 19,1%: ISENTO',
      mlCa24 > 0 ? `  - Gluconato de Cálcio 10% (${caMlKg} mL/kg/d): ${F(mlCa24/div,2)} mL` : ''
    ].filter(Boolean).join('\n');

    document.getElementById('rn_fl_out').innerHTML = `
      ${d1Warn}
      <div class="res-box" style="margin-top:12px;">
        <div class="res-big">Vazão BIC: ${F(mlh, 2)} mL/h (${F(volTot24, 1)} mL/24h) • Concentração Final de Glicose: ${F(concGlicFinalPct, 1)}%</div>
        ${concGlicFinalPct > 12.5 ? `<div class="alert red" style="margin-top:6px;"><strong>🚨 CONCENTRAÇÃO DE GLICOSE &gt; 12,5% (${F(concGlicFinalPct,1)}%):</strong> ESTRITAMENTE OBRIGATÓRIO ACESSO VENOSO CENTRAL (CVU / PICC)! Proibido infundir em veia periférica (risco de flebite química/necrose)!</div>` : `<div class="muted">✅ Concentração ≤ 12,5% (${F(concGlicFinalPct,1)}%) — permitida em acesso venoso periférico ou central. ${baseNote}</div>`}
        <div class="tpl-pre" style="margin-top:8px;background:var(--card);padding:10px;border-radius:8px;border:1px solid var(--border);">${esc(lines)}</div>
        <div class="btn-row">
          <button class="btn-copy" onclick="doCopy(${ctx.regCopy(lines,'Soro neonatal copiado!')})">📋 Copiar Prescrição RN</button>
          <button class="btn-outline btn-sm" data-action="send-rx-json" data-src="Hidratação Neonatal" data-items="${esc(JSON.stringify([lines]))}">+ Prescrição</button>
        </div>
      </div>`;
    return true;
  }

  // --- 8A. CAD PEDIÁTRICA 48H (ISPAD) ---
  if (action === 'u2-calc-cad') {
    if (!valN('cad_kg') || !valN('cad_glic') || !valN('cad_na') || !valN('cad_k')) { ctx.toast('Informe Peso, Glicemia, Sódio e Potássio atuais da criança.'); return true; }
    const kg = Math.max(2, valN('cad_kg'));
    const defPct = Number(valS('cad_grau')) || 7;
    const insTx = parseFloat(valS('cad_ins_tx')) || 0.1;
    const glic = valN('cad_glic');
    const naMed = valN('cad_na');
    const k = valN('cad_k');

    const naCorr = naMed + 1.6 * ((glic - 100) / 100);
    const osmEf = 2 * naMed + (glic / 18);

    const bolus1h = Math.min(1000, R(kg * 10, 0)); // 10 mL/kg na 1ª hora
    const defTotalMl = kg * defPct * 10;           // 5% = 50 mL/kg; 7% = 70 mL/kg; 10% = 100 mL/kg
    const defRemMl = Math.max(0, defTotalMl - bolus1h);
    const holl24 = Math.min(2400, kg<=10 ? kg*100 : (kg<=20 ? 1000+(kg-10)*50 : 1500+(kg-20)*20));
    // Em 48h (restantes 47h): 2 × Holliday24 + Déficit Remanescente
    const mlhRep = (holl24 / 24) + (defRemMl / 47);

    const insUih = kg * insTx; // Na sol 1 UI/mL -> mL/h = UI/h!
    let kCond = '';
    if (k < 3.5) kCond = '🚨 K⁺ < 3,5 mEq/L: NÃO INICIAR INSULINA AGORA! Adicionar KCl 40 mEq/L (7,8 mL KCl 19,1% por 500 mL SF) e corrigir K⁺ até ≥ 3,5 antes de ligar a BIC de insulina!';
    else if (k <= 5.2) kCond = '✅ K⁺ entre 3,5 e 5,2 mEq/L: se diurese presente, adicionar 40 mEq/L de K⁺ (7,8 mL de KCl 19,1% a cada 500 mL de soro) simultaneamente ao início da insulina na 2ª hora.';
    else kCond = '⚠️ K⁺ > 5,2 mEq/L: iniciar soro SEM potássio; acrescentar KCl 40 mEq/L assim que K⁺ cair para ≤ 5,0 e diurese estiver confirmada.';

    const manitolMl = F(Math.min(250, kg * 2.5), 0) + ' a ' + F(Math.min(250, kg * 5), 0); // 0,5 a 1 g/kg de Manitol 20%
    const nacl3Ml = R(Math.min(250, kg * 3), 0) + ' a ' + R(Math.min(250, kg * 5), 0);

    const rxCad = `PROTOCOLO CAD PEDIÁTRICA ISPAD (${F(kg,1)} kg • Déficit ${defPct}% = ${R(defTotalMl,0)} mL • Na⁺ corrigido ${F(naCorr,1)} mEq/L • Osm ef. ${F(osmEf,0)} mOsm/kg):\n1) 1ª HORA (0–60 min): SF 0,9% 10 mL/kg = ${bolus1h} mL EV em 60 min (SEM insulina na 1ª hora!).\n2) 2ª À 48ª HORA (Manutenção + Déficit restante em 47h): Vazão Total = ${F(mlhRep,1)} mL/h de SF 0,9% (ou NaCl 0,45–0,9% guiado pelo ascenso do Na⁺ medido a cada 2–4h).\n3) POTÁSSIO (${k} mEq/L): ${kCond}\n4) BIC DE INSULINA REGULAR (iniciar na 2ª hora, SEM BOLUS!): Diluir 50 UI (0,5 mL) + 49,5 mL SF 0,9% (= 1 UI/mL; saturar/desprezar 20 mL no equipo) → correr a ${F(insUih,2)} mL/h (${F(insUih,2)} UI/h = ${insTx} UI/kg/h). Meta de queda da glicemia: 50 a 90 mg/dL/h.\n5) QUANDO HGT < 250–300 mg/dL (Sistema de 2 Bolsas): manter insulina a ${insTx} UI/kg/h e associar Glicose 5% a 10% no soro para manter HGT 150–250 até fechar acidose (pH >7,30 e BIC ≥15–18)!\n6) RESGATE À BEIRA DO LEITO P/ EDEMA CEREBRAL (cefaleia, bradicardia, HAS, vômito, sonolência): elevar cabeceira 30°, reduzir hidratação em 1/3 e infundir IMEDIATO Manitol 20% ${manitolMl} mL EV em 15 min OU NaCl 3% ${nacl3Ml} mL EV em 10–15 min!`;

    document.getElementById('cad_out').innerHTML = `
      <div class="res-box" style="margin-top:12px;">
        <div class="res-big">1ªh: ${bolus1h} mL SF 0,9% ➜ 2ª–48ªh: ${F(mlhRep,1)} mL/h • BIC Insulina (1 UI/mL): ${F(insUih,2)} mL/h</div>
        <div><strong>Sódio Corrigido:</strong> <b>${F(naCorr,1)} mEq/L</b> (deve subir gradualmente à medida que a glicemia cai; queda do Na⁺ medido durante o tratamento é sinal de alerta para risco de edema cerebral!) • <strong>Osmolaridade Efetiva:</strong> ${F(osmEf,0)} mOsm/kg.</div>
        <div class="tpl-pre" style="margin-top:8px;background:var(--card);padding:10px;border-radius:8px;border:1px solid var(--border);">${esc(rxCad)}</div>
        <div class="btn-row">
          <button class="btn-copy" onclick="doCopy(${ctx.regCopy(rxCad,'Protocolo CAD Pediátrica copiado!')})">📋 Copiar Prescrição CAD</button>
          <button class="btn-outline btn-sm" data-action="save-note" data-title="Protocolo CAD Pediátrica" data-detail="${esc(rxCad)}">+ Salvar na Ficha</button>
        </div>
      </div>`;
    return true;
  }

  // --- 8B. NOVO MÓDULO: INSULINOTERAPIA HOSPITALAR PEDIÁTRICA ---
  if (action === 'u2-calc-ins-hosp') {
    if (!valN('ihp_kg')) { ctx.toast('Informe o Peso da criança (kg).'); return true; }
    const kg = Math.max(2, valN('ihp_kg'));
    const fat = parseFloat(valS('ihp_fator')) || 0.7;
    const cen = valS('ihp_cen');
    const isAnalog = valS('ihp_tipo') === 'analog';
    const dtdIn = valN('ihp_dtd');
    const dtd = dtdIn > 0 ? dtdIn : Math.max(2, R(kg * fat, 1));

    const basalTot = R(dtd * 0.45, 1);
    const nphManha = R(basalTot * (2/3), 1);
    const nphNoite = R(basalTot - nphManha, 1);
    const prandFixa = R((dtd - basalTot) / 3, 1);
    const ric = R((isAnalog ? 500 : 450) / Math.max(1, dtd), 0);
    const fs = R((isAnalog ? 1800 : 1500) / Math.max(1, dtd), 0);

    // Escala de correção pediátrica suave (passos de 0,5 UI se <20 kg / DTD <15 UI!)
    const stepUi = dtd < 16 ? 0.5 : 1.0;
    const alvo = 120;
    const fStep = Math.max(25, R(fs * stepUi, 0));
    const escalaTxt = [0, 1, 2, 3].map(i => {
      const low = alvo + 30 + i * fStep;
      const high = low + fStep - 1;
      const ui = F(stepUi * (i + 1), 1);
      return `   • HGT ${low} a ${high} mg/dL: +${ui} UI`;
    }).join('\n') + `\n   • HGT ≥ ${alvo + 30 + 4*fStep} mg/dL: +${F(stepUi*5,1)} UI e comunicar pediatra (checar cetonas!)`;

    let rx = '';
    if (cen === 'oral') {
      rx = `INSULINOTERAPIA HOSPITALAR PEDIÁTRICA — DIETA ORAL (${F(kg,1)} kg • DTD ${F(dtd,1)} UI/dia • RIC 1:${ric}g • FS 1:${fs} mg/dL):\n1) Glicemia capilar (HGT) antes do café, almoço, jantar, às 22h e às 03h.\n2) INSULINA BASAL (${F(basalTot,1)} UI/dia):\n   ${isAnalog ? `• Insulina Glargina: ${F(basalTot,1)} UI SC 1x/dia no mesmo horário (usar caneta/seringa graduada de 0,5 UI se disponível).` : `• Insulina NPH (SUS): ${F(nphManha,1)} UI SC às 07h (antes do café) e ${F(nphNoite,1)} UI SC às 22h.`}\n3) INSULINA PRANDIAL (${isAnalog?'Lispro/Asparte 10–15 min antes':'Regular 30 min antes'} das 3 refeições principais):\n   • Por Contagem de CHO: 1 UI para cada ${ric} g de carboidrato ingerido (OU dose fixa aproximada de ${F(prandFixa,1)} UI antes de café, almoço e jantar caso aceite refeição completa; em <4 anos inapetentes, pode aplicar Ultrarrápida logo após a refeição proporcional ao ingerido!).\n4) ESCALA DE CORREÇÃO PRÉ-REFEIÇÃO (somar ao bolus prandial; à noite/madrugada só corrigir se HGT >200–220):\n${escalaTxt}\n5) SE HIPOGLICEMIA (HGT < 70 mg/dL): oferecer 0,3 g/kg de carboidrato rápido VO (= ${R(Math.min(15,kg*0.3),0)} g açúcar/suco) ou SG 10% 2–5 mL/kg (${R(Math.min(150,kg*3),0)} mL) EV se sem VO, e repetir HGT em 15 min.`;
    } else if (cen === 'poscad') {
      rx = `TRANSIÇÃO SEGURA PÓS-CAD PEDIÁTRICA (BIC EV → SUBCUTÂNEA • ${F(kg,1)} kg • DTD estimada ${F(dtd,1)} UI/dia):\n1) CONFIRMAR CRITÉRIOS DE RESOLUÇÃO DA CAD ANTES DE TRANSICIONAR:\n   ✓ pH venoso > 7,30 E Bicarbonato ≥ 15–18 mEq/L (e cetonemia < 0,6–1,0 mmol/L)\n   ✓ Criança alerta, sem náuseas/vômitos e apta a iniciar aceitação oral.\n2) REGRA OBRIGATÓRIA DE SOBREPOSIÇÃO (EVITA REBOTE IMEDIATO DE CETOACIDOSE!):\n   • ${isAnalog ? `Aplicar INSULINA GLARGINA ${F(basalTot,1)} UI SC pelo menos 2 a 4 HORAS ANTES de desligar a bomba EV (dica: pode aplicar a Glargina à noite ainda em BIC e fazer a transição na manhã seguinte!) + aplicar Ultrarrápida (${F(prandFixa,1)} UI) 15–30 min antes da 1ª refeição e SÓ ENTÃO desligar a BIC de insulina!` : `Aplicar INSULINA NPH (${F(nphManha,1)} UI SC) + REGULAR (${F(prandFixa,1)} UI SC) 30 a 60 MINUTOS (ideal 1–2h p/ NPH) ANTES da refeição e ANTES de desligar a BIC EV!`}\n3) Após desligar a BIC: seguir esquema Basal-Bolus SC (Glargina ${F(basalTot,1)} UI/d ou NPH ${F(nphManha,1)}/${F(nphNoite,1)} UI + Prandial ~${F(prandFixa,1)} UI + Escala FS 1:${fs}).`;
    } else {
      rx = `INSULINOTERAPIA PEDIÁTRICA EM JEJUM / PRÉ-OPERATÓRIO / NPO (${F(kg,1)} kg • DTD basal prévia ${F(dtd,1)} UI/dia):\n1) REGRA DE OURO EM DM1: JAMAIS SUSPENDER TOTALMENTE A INSULINA BASAL (a ausência de basal desencadeia CAD em poucas horas mesmo em jejum!).\n2) AJUSTE DA BASAL DURANTE O JEJUM:\n   ${isAnalog ? `• Manter 80% a 100% da dose habitual de Insulina Glargina = ${F(basalTot*0.8,1)} a ${F(basalTot,1)} UI SC.` : `• Reduzir a Insulina NPH da manhã para 50% a 75% da dose habitual = ${F(nphManha*0.6,1)} UI SC.`}\n3) SUSPENDER todas as doses fixas prandiais (nutricionais) enquanto estiver em jejum.\n4) SORO DE MANUTENÇÃO VENOSO: prescrever Soro Isotônico COM Glicose 5% (Na⁺ 140 mEq/L + SG 5% a ${R(P.holl100,0)} mL/24h = ${F(P.holl100/24,1)} mL/h) assim que iniciar o jejum para prevenir hipoglicemia e cetose de jejum!\n5) MONITORIZAÇÃO & CORREÇÃO: HGT a cada 2h (perioperatório) ou 4/4h (enfermaria). Alvo perioperatório: 100 a 180 mg/dL. Corrigir com ${isAnalog?'Ultrarrápida SC a cada 3–4h':'Regular SC a cada 4–6h'} apenas se HGT > 180–200 mg/dL:\n${escalaTxt}`;
    }

    document.getElementById('ihp_out').innerHTML = `
      <div class="res-box" style="margin-top:12px;">
        <div class="tpl-pre" style="background:var(--card);padding:10px;border-radius:8px;border:1px solid var(--border);">${esc(rx)}</div>
        <div class="btn-row">
          <button class="btn-copy" onclick="doCopy(${ctx.regCopy(rx,'Prescrição de insulina pediátrica copiada!')})">📋 Copiar Esquema</button>
          <button class="btn-outline btn-sm" data-action="send-rx-json" data-src="Insulina Hospitalar Ped" data-items="${esc(JSON.stringify([rx]))}">+ Prescrição</button>
          <button class="btn-outline btn-sm" data-action="save-note" data-title="Insulina Hospitalar Pediátrica" data-detail="${esc(rx)}">💾 Ficha</button>
        </div>
      </div>`;
    return true;
  }

  // --- 9A. CÁLCULO FINO DE CONCENTRADO DE HEMÁCIAS ---
  if (action === 'u2-calc-hemo') {
    const P = ctx.getPed();
    if (!P.hasKg) { ctx.toast('Informe o Peso da criança na barra acima.'); return true; }
    const hba = valN('hm_hba'), hbd = valN('hm_hbd');
    if (!hba || !hbd) { ctx.toast('Informe a Hemoglobina Atual e a Hemoglobina Alvo.'); return true; }
    const delta = Math.max(0, hbd - hba);
    // Fórmula prática: Volume CH (mL) = Peso (kg) × ΔHb × 3 a 4 (Ht da bolsa ~60-70%)
    const volMin = R(P.kg * delta * 3, 0);
    const volMax = R(P.kg * delta * 4, 0);
    const warnChronic = hba < 4.5 ? '<br><strong style="color:var(--red);">⚠️ Hb &lt; 4,5 g/dL (Anemia Crônica Severa?):</strong> Se sem choque hemorrágico agudo, infundir lentamente a <b>2 mL/kg/h</b> (máx 5 mL/kg por alíquota) vigiando hepatomegalia/estertores para evitar insuficiência cardíaca congestiva (TACO)!' : '';
    document.getElementById('hm_out').innerHTML = `
      <div class="res-box" style="margin-top:10px;">
        <div class="res-big">Volume Estimado p/ elevar Hb de ${hba} → ${hbd} g/dL: ${Math.min(450,volMin)} a ${Math.min(600,volMax)} mL de CH</div>
        <div class="muted">(Fórmula: Peso × ΔHb [${F(delta,1)}] × 3 a 4 • Dose padrão habitual por bolsa: 10–15 mL/kg = ${R(Math.min(300,P.kg*10),0)}–${R(Math.min(450,P.kg*15),0)} mL em 2–4 horas).${warnChronic}</div>
      </div>`;
    return true;
  }

  return false;
}

function searchItems(){
  const items = [];
  const K = window.KIT || {};
  (K.g3_ped || []).forEach((it, i) => {
    items.push({
      kind:'mod', modId:'u2_enf_prot', anchor:'u2-g3-'+i,
      title:`Enfermaria Pediátrica — ${it.condicao}`,
      snip:it.criterios.slice(0, 110),
      kw:`enfermaria utip pediatria ${it.condicao} ${it.conduta}`.toLowerCase(),
      onSelect(c){ c.subTab.u2_enf_prot = 'prot'; c.STATE.filterText = ''; c.openModule('u2','u2_enf_prot'); }
    });
  });
  items.push(
    { kind:'mod', modId:'u2_fluido', title:'Fluidoterapia Pediátrica (Holliday Isotônico) vs. Trava Neonatal + VIG', snip:'Soro isotônico >28d por etapas e montagem exata de SG10% + VIG em RN ≤28d', kw:'fluidoterapia hidratacao venosa holliday segar isotonico trava neonatal vig tig', onSelect(c){ c.openModule('u2','u2_fluido'); } },
    { kind:'mod', modId:'u2_cad_insulina', title:'CAD Pediátrica 48h (ISPAD) & Resgate de Edema Cerebral', snip:'Expansão cautelosa, reposição em 48h, BIC s/ bolus e Manitol/NaCl 3%', kw:'cetoacidose diabetica cad pediatrica ispad edema cerebral manitol', onSelect(c){ c.subTab.u2_cad_insulina='cad'; c.openModule('u2','u2_cad_insulina'); } },
    { kind:'mod', modId:'u2_cad_insulina', title:'Insulinoterapia Hospitalar Pediátrica (Dieta Oral, Pós-CAD & Jejum/Pré-Op)', snip:'Basal-bolus SC, regra de sobreposição pós-CAD e protocolo de jejum cirúrgico', kw:'insulina hospitalar pediatrica enfermaria basal bolus transicao pos cad jejum pre operatorio', onSelect(c){ c.subTab.u2_cad_insulina='ins'; c.openModule('u2','u2_cad_insulina'); } },
    { kind:'mod', modId:'u2_hemo_hipo', title:'Hemoderivados Pediátricos & Hipodermóclise (Cuidados Paliativos)', snip:'Concentrado de hemácias, plaquetas, PFC, crio, irradiação e via subcutânea', kw:'hemoderivados transfusao concentrado hemacias plaquetas hipodermoclise paliativos', onSelect(c){ c.openModule('u2','u2_hemo_hipo'); } },
    { kind:'mod', modId:'u2_utip_ssvv', title:'Sinais Vitais por Idade, Escore PEWS & CNAF (Alto Fluxo 2 L/kg/min)', snip:'Tabela de SSVV normais/hipotensão PALS, PEWS Brighton e suporte ventilatório', kw:'sinais vitais ssvv pews cnaf alto fluxo vm pediatrica', onSelect(c){ c.openModule('u2','u2_utip_ssvv'); } }
  );
  return items;
}

if (window.MB_REGISTER) {
  window.MB_REGISTER('u2', { blocks: BLOCKS, render, postRender, handleAction, searchItems });
}
})();
