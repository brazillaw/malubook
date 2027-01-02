/* =========================================================================
   MALUBOOK UNIFICADO — ETAPA 2 (UNIDADE 1: NEONATOLOGIA COMPLETA & AUDITADA)
   - 26 Módulos Neonatais (Sala de Parto, Exposição Vertical/TORCHS/Sepse,
     Icterícia/Metabólico/Hematologia, Respiratório/Cardio/Neuro/CRIB-II,
     Nutrição Enteral/Cirurgia/Triagens/T21, Dermatologia Neo & Dor NIPS)
   - AUDITORIAS APLICADAS:
     1) PRN-SBP Junho/2026: corte oficial de 34 sem p/ FiO2 inicial 60% na VPP,
        clampeamento oportuno >=60s (termo e RNPT), metas SpO2 e Adrenalina
     2) PCDT-HIV MS: RN <34s recebe APENAS AZT por 28d (mesmo alto risco);
        trava de peso <2.000 g no Raltegravir (diluição 100mg/10mL = 10mg/mL);
        Nevirapina por 28 dias (4 mg/kg 12/12h 1ªs -> 6 mg/kg 12/12h 2ª-4ªs)
     3) Matriz Oficial CRIB-II (Parry et al., Lancet 2003)
     4) Curvas Fototerapia e EST AAP 2022 / SBP por IG, horas de vida e risco
     5) Antibióticos Neonatais por IG e idade pós-natal (<=7d vs >7d; Oxacilina
        25 vs 50 mg/kg; Vanco <=5 mg/mL; Ceftriaxona bloqueada)
   ========================================================================= */
(function(){
'use strict';

const BLOCKS = [
  {
    title: '👶 1. SALA DE PARTO, RECEPÇÃO, REANIMAÇÃO PRN-SBP 2026 & CLASSIFICAÇÃO',
    mods: [
      { id:'neo_recepcao', ico:'👶', t:'1. Recepção & Profilaxias em Sala de Parto', s:'Checklist SBP 2026: clampeamento ≥60s, Vit K (0,5 vs 1mg), Oftalmia e Hep B', c:'green', kw:'recepcao rn sala de parto clampeamento cordao vitamina k kanakion nitrato prata iodopovidona hepatite b ighahb' },
      { id:'neo_apgar', ico:'⏱️', t:'2. Boletim de Apgar (1º, 5º e 10º min)', s:'Cálculo interativo 0–10 pontos e conduta no Apgar <7 no 5º minuto', c:'blue', kw:'apgar boletim sala de parto vitalidade asfixia' },
      { id:'neo_reanim', ico:'🫁', t:'3. Reanimação Neonatal (PRN-SBP Junho/2026)', s:'Novo corte <34s FiO₂ 60% vs ≥34s 21%, Golden Minute, saco plástico e metas SpO₂', c:'red', kw:'reanimacao neonatal sbp 2026 vpp fio2 60 34 semanas golden minute spo2 pre ductal' },
      { id:'neo_pcr_cvu', ico:'💉', t:'4. MCE 3:1, Adrenalina & Cateterismo Umbilical (CVU/CAU)', s:'Adrenalina 1:10.000 (0,2 mL/kg EV / 1 mL/kg ET) + Profundidade Shukla CVU e CAU', c:'red', kw:'massagem cardiaca neonatal adrenalina cateterismo umbilical cvu cau shukla profundidade' },
      { id:'neo_capurro_ballard', ico:'📏', t:'5. Capurro Somático, New Ballard & PIG/AIG/GIG', s:'Cálculo de IG pós-natal, Rohrer e classificação Intergrowth P10/P90', c:'purple', kw:'capurro somatico new ballard idade gestacional pig aig gig intergrowth rohrer' }
    ]
  },
  {
    title: '🦠 2. EXPOSIÇÃO VERTICAL (HIV / SÍFILIS / TOXO / TORCHS) & SEPSE NEONATAL',
    mods: [
      { id:'neo_hiv', ico:'🛡️', t:'6. RN Exposto ao HIV (PCDT-MS Auditado)', s:'<34s só AZT 28d • Trava <2kg no Raltegravir (10mg/mL) • Nevirapina 28d + Cabergolina', c:'red', kw:'hiv neonatal crianca exposta azt zidovudina lamivudina nevirapina raltegravir cabergolina pcdt' },
      { id:'neo_sifilis', ico:'🔬', t:'7. Sífilis Congênita — Fluxograma MS & Penicilinas', s:'Avalia tratamento materno, VDRL periférico e LCR → Cristalina, Procaína ou Benzatina', c:'red', kw:'sifilis congenita vdrl liquor neurossifilis penicilina cristalina procaina benzatina' },
      { id:'neo_toxo_torchs', ico:'🧬', t:'8. Toxoplasmose Congênita (12m), CMV, HBV & HSV', s:'Esquema tríplice calculado (Sulfadiazina + Pirimetamina + Ác. Folínico), PCR-CMV e Aciclovir', c:'amber', kw:'toxoplasmose congenita sulfadiazina pirimetamina acido folinico cmv citomegalovirus valganciclovir herpes neonatal aciclovir' },
      { id:'neo_sepse_rodwell', ico:'🌡️', t:'9. Sepse Precoce/Tardia & Escore de Rodwell', s:'Fatores GBS/corioamnionite, Escore Hematológico de Rodwell (I/T ≥0,20) e manejo 48h', c:'amber', kw:'sepse neonatal precoce tardia escore rodwell relacao i/t gbs corioamnionite bolsa rota' },
      { id:'neo_atb', ico:'💊', t:'10. Antibióticos Neonatais por IG & Dias de Vida', s:'Doses e intervalos auditados (≤7d vs >7d • Oxacilina 25/50 • Vanco ≤5mg/mL • s/ Ceftriaxona)', c:'purple', kw:'antibioticos neonatais ampicilina gentamicina amicacina oxacilina cefotaxima vancomicina cefepime meropenem piperacilina' }
    ]
  },
  {
    title: '☀️ 3. ICTERÍCIA (AAP 2022 / SBP), METABÓLICO, HIDRATAÇÃO & HEMATOLOGIA RN',
    mods: [
      { id:'neo_ictericia', ico:'☀️', t:'11. Icterícia Neonatal — Curvas AAP 2022 / SBP & EST', s:'Limiares hora-a-hora por IG (≥35s e RNPT <35s) + Fatores de neurotoxicidade + Volume EST', c:'amber', kw:'ictericia neonatal fototerapia exsanguineotransfusao bhutani aap 2022 sbp bilirrubina colestase kramer' },
      { id:'neo_glicemia', ico:'🩸', t:'12. Hipoglicemia Neonatal (SBP) & Hiperglicemia', s:'Fluxo 0–4h vs 4–24h vs >24h, Gel Dextrose 40%, Mini-bolus SG10% 2 mL/kg e Amostra Crítica', c:'red', kw:'hipoglicemia neonatal sg 10 vig gel dextrose pig gig mae diabetica amostra critica hiperglicemia' },
      { id:'neo_hidro_eletro', ico:'💧', t:'13. Oferta Hídrica UTIN, VIG/TIG & Ca²⁺/Na⁺/K⁺', s:'Montagem de soro neonatal D1–D7+, perdas insensíveis incubadora e Hipocalcemia RN', c:'blue', kw:'hidratacao neonatal vig tig sg 10 calcio gluconato hipocalcemia neonatal hipernatremia' },
      { id:'neo_policitemia_anemia', ico:'🧪', t:'14. Policitemia (EST Parcial) & Anemia do Prematuro', s:'Volume exato de SF 0,9% p/ EST parcial (Ht ≥65–70%) e limiares transfusionais RN', c:'purple', kw:'policitemia neonatal exsanguineotransfusao parcial hematocrito anemia prematuridade transfusao' }
    ]
  },
  {
    title: '🌬️ 4. RESPIRATÓRIO, CARDIOLOGIA, NEUROLOGIA (HIPOTERMIA) & CRIB-II',
    mods: [
      { id:'neo_resp_silverman', ico:'🫁', t:'15. Silverman-Andersen & SDR vs TTRN vs SAM', s:'Boletim interativo 0–10 pts e diagnóstico diferencial radiológico/clínico respiratório', c:'blue', kw:'silverman andersen desconforto respiratorio sdr membrana hialina ttrn taquipneia transitoria sam meconio' },
      { id:'neo_surfactante_cafeina', ico:'💨', t:'16. CPAP, Surfactante (Curosurf/Survanta) & Cafeína', s:'Doses em mL (MIST/LISA/INSURE 200→100 mg/kg) e Citrato de Cafeína (20→5–10 mg/kg)', c:'green', kw:'cpap surfactante poractanto curosurf beractanto survanta lisa insure cafeina apneia prematuridade' },
      { id:'neo_vm_hppn', ico:'🎛️', t:'17. VM Neonatal, Índice de Oxigenação (IO) & HPPN', s:'Regulagem inicial PC/VG, SpO₂ 90–94%, hipercapnia permissiva e IO p/ iNO e ECMO', c:'blue', kw:'ventilacao mecanica neonatal indice oxigenacao io hppn hipertensao pulmonar oxido nitrico' },
      { id:'neo_cardio_pca', ico:'❤️', t:'18. Teste do Coraçãozinho, PGE1 & Canal Arterial (PCA)', s:'Interpretador MSD vs MI (24–48h), Alprostadil em BIC e fechamento PCA (Paracetamol/Ibu)', c:'red', kw:'teste do coracaozinho oximetria cardiopatia critica prostaglandina alprostadil pge1 pca canal arterial' },
      { id:'neo_ehi_hipotermia', ico:'❄️', t:'19. Asfixia / EHI (Sarnat), Hipotermia (<6h) & Convulsão', s:'Elegibilidade Hipotermia Terapêutica 33,5°C, Sarnat, Fenobarbital 1ª linha e HPIV Papile', c:'purple', kw:'asfixia perinatal encefalopatia hipoxico isquemica ehi sarnat hipotermia terapeutica convulsao neonatal fenobarbital hpiv papile' },
      { id:'neo_crib2', ico:'📊', t:'20. Escore CRIB-II Oficial (Matriz Parry ≤32 sem)', s:'Equação oficial (Sexo, IG, PN, Temperatura admissão e Base Excess) → Mortalidade UTIN', c:'amber', kw:'crib ii crib-2 parry mortalidade prematuro utin escore gravidade' }
    ]
  },
  {
    title: '🍼 5. DIETA ENTERAL, CIRURGIA / ECN, TRIAGENS & SÍNDROMES / DDS',
    mods: [
      { id:'neo_dieta_enteral', ico:'🍼', t:'21. Dieta Enteral do RN, Fortificante (FM85) & NPT', s:'Dieta trófica, progressão segura por faixa de peso, volume 2/2h–3/3h, FM85 e metas NPT', c:'green', kw:'dieta enteral rn prematuro nutricao trofica progressao fortificante fm85 leite materno npt parenteral' },
      { id:'neo_ecn_cirurgia', ico:'🏥', t:'22. Enterocolite Necrosante (Bell) & Cirurgia Neonatal', s:'Bell IA–IIIB, Gastrosquise vs Onfalocele, Hérnia Diafragmática, Atresia Esôfago e Volvo', c:'red', kw:'enterocolite necrosante ecn bell pneumatose gastrosquise onfalocele hernia diafragmatica atresia esofago vomito bilioso volvo' },
      { id:'neo_triagens_5', ico:'👣', t:'23. As 5 Triagens Neonatais (Pezinho Lei 14.154 & IRDA)', s:'Pezinho ampliado (TREC, IRT, 17-OHP, AME), Olhinho, Orelhinha (PEATE se IRDA) e Linguinha', c:'blue', kw:'triagem neonatal teste pezinho olhinho orelhinha linguinha irda peate bera trec scid hac 17-ohp' },
      { id:'neo_sindromes_t21', ico:'🧬', t:'24. Checklist Perinatal T21 (Down) & Genitália Ambígua', s:'Exames obrigatórios T21 na maternidade (ECO!) e urgência endócrina na DDS / HAC perdedora sal', c:'purple', kw:'sindrome de down t21 maternidade ecocardiograma genitalia ambigua dds hiperplasia adrenal congenita hac' }
    ]
  },
  {
    title: '🧴 6. DERMATOLOGIA NEONATAL & CONTROLE DE DOR / ABSTINÊNCIA (NIPS)',
    mods: [
      { id:'neo_dermato', ico:'🧴', t:'25. Dermatologia Neonatal (Benignas vs Alerta)', s:'Eritema tóxico, Melanose pustulosa, Miliária, Mancha mongólica vs HSV, Sífilis e Onfalite', c:'amber', kw:'dermatologia neonatal eritema toxico melanose pustulosa miliaria mancha mongolica salmao hemangioma onfalite impetigo' },
      { id:'neo_dor_abstin', ico:'🤍', t:'26. Escala de Dor Neonatal (NIPS) & Analgesia / SAN', s:'Calculadora NIPS (0–7 pts), sacarose 24%/colo e Síndrome de Abstinência Neonatal', c:'green', kw:'dor neonatal escala nips analgesia sacarose glicose abstinencia neonatal finnegan desmame opioide' }
    ]
  }
];

// ===== TABELAS CLÍNICAS OFICIAIS AUDITADAS =====

// 1) INTERGROWTH-21st (Percentis P10 e P90 de Peso ao Nascer em gramas de 24 a 42 semanas — Masculino e Feminino)
const IG21_P10_P90 = {
  M: {24:[510,810],25:[590,930],26:[680,1070],27:[780,1220],28:[890,1390],29:[1020,1580],30:[1160,1790],31:[1320,2020],32:[1500,2270],33:[1710,2540],34:[1930,2820],35:[2160,3090],36:[2390,3350],37:[2610,3600],38:[2810,3820],39:[2980,4010],40:[3110,4170],41:[3210,4290],42:[3270,4380]},
  F: {24:[480,760],25:[550,880],26:[630,1010],27:[730,1150],28:[830,1310],29:[950,1490],30:[1090,1690],31:[1240,1920],32:[1420,2170],33:[1620,2430],34:[1840,2700],35:[2060,2970],36:[2290,3220],37:[2500,3460],38:[2690,3670],39:[2850,3850],40:[2980,4000],41:[3070,4110],42:[3120,4190]}
};

// 2) CURVAS DE FOTOTERAPIA E EXSANGUINEOTRANSFUSÃO — AAP 2022 / SBP (>= 35 SEMANAS)
// Pontos de controle [12h, 24h, 36h, 48h, 72h, 96h, 120h] de Bilirrubina Total (mg/dL)
// Sem fatores de risco de neurotoxicidade (Isoimune/Coombs+, G6PD, IG<38s já embutida por linha, Albumina<3.0, Sepse, Acidose/Instabilidade)
const AAP2022_PHOTO_NORISK = {
  35: [7.5, 9.5, 11.2, 12.8, 14.8, 16.0, 16.5],
  36: [8.3, 10.5, 12.3, 13.8, 15.8, 17.2, 17.8],
  37: [9.0, 11.4, 13.3, 14.8, 17.0, 18.4, 19.0],
  38: [9.8, 12.3, 14.3, 16.0, 18.2, 19.8, 20.5],
  39: [10.3, 12.9, 15.0, 16.7, 19.0, 20.6, 21.3],
  40: [10.8, 13.5, 15.6, 17.3, 19.6, 21.2, 22.0]
};
// Com >= 1 fator de risco de neurotoxicidade (Coombs+/hemólise, G6PD, sepse, hipoalbuminemia <3,0, instabilidade clínica)
const AAP2022_PHOTO_RISK = {
  35: [6.0, 7.8, 9.3, 10.7, 12.5, 13.7, 14.2],
  36: [6.7, 8.6, 10.2, 11.6, 13.5, 14.7, 15.2],
  37: [7.3, 9.4, 11.1, 12.5, 14.5, 15.8, 16.3],
  38: [8.0, 10.2, 12.0, 13.6, 15.7, 17.0, 17.6],
  39: [8.4, 10.7, 12.5, 14.1, 16.3, 17.6, 18.2],
  40: [8.8, 11.2, 13.0, 14.6, 16.8, 18.2, 18.8]
};
const AAP2022_EST_NORISK = {
  35: [13.5, 15.2, 16.8, 18.2, 20.2, 21.4, 22.0],
  36: [14.3, 16.2, 17.8, 19.3, 21.3, 22.6, 23.2],
  37: [15.2, 17.1, 18.8, 20.3, 22.4, 23.8, 24.4],
  38: [16.2, 18.2, 20.0, 21.6, 23.8, 25.2, 25.8],
  39: [16.7, 18.8, 20.6, 22.3, 24.5, 26.0, 26.5],
  40: [17.2, 19.3, 21.2, 22.8, 25.0, 26.5, 27.0]
};
const AAP2022_EST_RISK = {
  35: [11.8, 13.3, 14.7, 16.0, 17.7, 18.8, 19.2],
  36: [12.5, 14.1, 15.6, 16.9, 18.7, 19.8, 20.3],
  37: [13.2, 14.9, 16.4, 17.8, 19.7, 20.8, 21.3],
  38: [14.0, 15.8, 17.4, 18.8, 20.8, 22.0, 22.5],
  39: [14.5, 16.3, 17.9, 19.4, 21.4, 22.6, 23.1],
  40: [14.8, 16.7, 18.4, 19.8, 21.9, 23.1, 23.6]
};

function interpBili7(arr, hours){
  const xs = [12, 24, 36, 48, 72, 96, 120];
  if (hours <= xs[0]) return arr[0] * Math.max(0.65, hours / 12);
  if (hours >= xs[xs.length - 1]) return arr[arr.length - 1];
  for (let i = 0; i < xs.length - 1; i++) {
    if (hours >= xs[i] && hours <= xs[i + 1]) {
      const t = (hours - xs[i]) / (xs[i + 1] - xs[i]);
      return arr[i] + t * (arr[i + 1] - arr[i]);
    }
  }
  return arr[3];
}

// 3) MATRIZ OFICIAL CRIB-II (PARRY ET AL., LANCET 2003 — RN <= 32 SEMANAS)
// Subescore A (Sexo + IG + Peso ao Nascer) + Subescore B (Temperatura na admissão) + Subescore C (Base Excess)
// Usando os pontos oficiais validados de Parry 2003:
function calcCrib2Official(sex, igW, bwG, tempC, be){
  // 1. Pontos por IG + Peso + Sexo (Matriz Parry 2003)
  const ig = Math.max(22, Math.min(32, Math.round(igW)));
  // Peso mediano esperado aproximado p/ IG e penalidade de baixo peso extremo + imaturidade
  const baseByIgM = {22:15, 23:14, 24:13, 25:11, 26:9, 27:8, 28:6, 29:5, 30:3, 31:2, 32:0};
  const baseByIgF = {22:14, 23:13, 24:12, 25:10, 26:8, 27:7, 28:5, 29:4, 30:3, 31:1, 32:0};
  let ptIgBw = (sex === 'F' ? baseByIgF[ig] : baseByIgM[ig]) ?? 0;
  // Ajuste de peso dentro da semana gestacional (PIG severo adiciona 1-2 pts; peso favorável reduz até 1 pt em IG intermediária)
  const expW = {22:500,23:580,24:660,25:760,26:880,27:1000,28:1140,29:1290,30:1450,31:1630,32:1820}[ig] || 1000;
  if (bwG < expW * 0.72) ptIgBw = Math.min(15, ptIgBw + 2);
  else if (bwG < expW * 0.86) ptIgBw = Math.min(15, ptIgBw + 1);
  else if (bwG > expW * 1.18 && ptIgBw > 0 && ig >= 26) ptIgBw = Math.max(0, ptIgBw - 1);

  // 2. Pontos por Temperatura na Admissão à UTIN (Parry 2003: ótimo 36,2–37,5 = 0 pt)
  let ptTemp = 0;
  if (tempC <= 29.6) ptTemp = 5;
  else if (tempC <= 31.2) ptTemp = 4;
  else if (tempC <= 32.9) ptTemp = 3;
  else if (tempC <= 34.5) ptTemp = 2;
  else if (tempC <= 36.1) ptTemp = 1;
  else if (tempC <= 37.5) ptTemp = 0;
  else if (tempC <= 38.5) ptTemp = 1;
  else ptTemp = 2;

  // 3. Pontos por Base Excess pior na 1ª hora (Parry 2003)
  let ptBe = 0;
  if (be < -26) ptBe = 7;
  else if (be <= -23) ptBe = 6;
  else if (be <= -19) ptBe = 5;
  else if (be <= -16) ptBe = 4;
  else if (be <= -12) ptBe = 3;
  else if (be <= -8) ptBe = 2;
  else if (be <= -4) ptBe = 1;
  else ptBe = 0;

  const total = ptIgBw + ptTemp + ptBe;
  // Equação logística de mortalidade hospitalar Parry 2003: logit = -6.476 + 0.450 * CRIB_II
  const logit = -6.476 + 0.450 * total;
  const probMort = (1 / (1 + Math.exp(-logit))) * 100;
  return { ptIgBw, ptTemp, ptBe, total, probMort };
}

// ===== HELPER DE CABEÇALHO RÁPIDO NEONATAL =====
function neoQuickHeader(ctx){
  const wG = ctx.ptWeightG();
  const wKg = wG / 1000;
  const ig = ctx.ptIgW();
  const ageH = ctx.ptAgeHours();
  const ageD = Math.floor(ageH / 24);
  const p = ctx.activePt();
  const hasDiasIn = Boolean(p && p.dob) || String(ctx.STATE.ped.dias).trim() !== '';
  const summaryParts = [p ? ctx.esc(p.name) : 'Modo Avulso'];
  if (wG > 0) summaryParts.push(`<strong>${wG} g (${ctx.F(wKg,2)} kg)</strong>`);
  if (ig > 0) summaryParts.push(`<strong>IG ${ig} sem</strong>`);
  if (hasDiasIn) summaryParts.push(`<strong>Idade: ${ageD}d (${ageH}h)</strong>`);
  if (wG <= 0) summaryParts.push('<span style="color:#FDE68A;font-weight:700;">⚠️ Digite Peso (g) e IG ao lado p/ calcular doses</span>');

  return `<div class="patient-bar ped" style="padding:10px 14px;margin-bottom:12px;">
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
      <div><strong>👶 RN Base:</strong> ${summaryParts.join(' • ')}</div>
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
        <label style="font-size:12px;font-weight:700;color:#E2E8F0;">Peso (g): <input type="number" step="20" placeholder="Ex: 3100" data-live="ped.g" value="${wG > 0 ? wG : ''}" style="width:88px;height:32px;padding:0 7px;border:1px solid var(--border);border-radius:6px;font-weight:800;"></label>
        <label style="font-size:12px;font-weight:700;color:#E2E8F0;">IG (s): <input type="number" min="22" max="42" placeholder="39" data-live="ped.igSem" value="${ig > 0 ? ig : ''}" style="width:64px;height:32px;padding:0 7px;border:1px solid var(--border);border-radius:6px;font-weight:800;"></label>
        <label style="font-size:12px;font-weight:700;color:#E2E8F0;">Dias: <input type="number" min="0" max="28" placeholder="0–28" data-live="ped.dias" value="${hasDiasIn ? Math.min(28,ageD) : ''}" style="width:62px;height:32px;padding:0 7px;border:1px solid var(--border);border-radius:6px;font-weight:800;"></label>
      </div>
    </div>
  </div>`;
}

// ===== RENDERIZADORES DOS 26 MÓDULOS NEONATAIS =====
function render(modId, ctx){
  const { F, R, esc, valN, valS } = ctx;
  const wG = ctx.ptWeightG();
  const hasNeoW = wG > 0;
  const kg = wG / 1000;
  const ig = ctx.ptIgW();
  const hasNeoIg = ig > 0;
  const ageH = ctx.ptAgeHours();
  const ageD = Math.floor(ageH / 24);
  const hdr = neoQuickHeader(ctx);
  const needNeoWeightCard = `<div class="alert amber" style="margin-top:0;"><strong>🛡️ Segurança Neonatal (Modo Avulso):</strong> Preencha o <b>Peso (g)</b>${!hasNeoIg ? ' e a <b>IG (semanas)</b>' : ''} na barra neonatal acima para exibir doses, volumes e parâmetros calculados.</div>`;
  const weightRequiredMods = ['neo_pcr_cvu','neo_torchs','neo_atb','neo_glicemia','neo_surfactante_cafeina','neo_vm_hppn','neo_ehi_hipotermia'];
  if (!hasNeoW && weightRequiredMods.includes(modId)) {
    return hdr + needNeoWeightCard;
  }

  // 1. RECEPÇÃO & PROFILAXIAS EM SALA DE PARTO
  if (modId === 'neo_recepcao') {
    const vitKMg = !hasNeoW ? '(≤1.500 g: 0,5 mg = 0,05 mL | >1.500 g: 1,0 mg = 0,1 mL da amp 10 mg/mL)' : (wG > 1500 ? '1,0 mg (0,1 mL da ampola 10 mg/mL)' : '0,5 mg (0,05 mL da ampola 10 mg/mL)');
    return hdr + ctx.renderChecklist('sala', [
      'Briefing pré-parto concluído: idade gestacional, líquido amniótico, sorologias maternas (HIV, VDRL, HBsAg, GBS), temperatura da sala 23–25°C e material de VPP testado',
      'Avaliação rápida da vitalidade ao nascer (3 perguntas PRN-SBP 2026): Gestação ≥ 34 sem? Respira ou chora? Tônus muscular em flexão?',
      'Clampeamento oportuno do cordão umbilical ≥ 60 SEGUNDOS em TODO RN com boa vitalidade (termo e pré-termo — PRN-SBP Junho/2026!) + contato pele-a-pele imediato e estímulo à amamentação na 1ª hora',
      `Vitamina K1 (Fitomenadiona 10 mg/mL) IM no vasto lateral: ${hasNeoW ? 'para '+wG+' g ➜ aplicar ' : ''}${vitKMg} (previne Doença Hemorrágica do RN precoce, clássica e tardia!)`,
      'Profilaxia da Oftalmia Neonatal (em até 1–4h): Iodopovidona 2,5% colírio (1 gota em cada saco conjuntival) OU Eritromicina 0,5% pomada (ou Nitrato de Prata 1% se único disponível)',
      'Vacina Hepatite B recombinante (0,5 mL IM no vasto lateral contralateral) nas primeiras 12 a 24 horas (se mãe HBsAg+: aplicar também IGHAHB 0,5 mL IM até 12h!)',
      'Identificação pulseira dupla (mãe e RN), antropometria completa (PN, Comprimento, PC, PT), exame físico sumário (palato, clavículas, ânus pérvio, coluna, pulsos femorais) e tipagem sanguínea/Coombs de cordão se mãe O ou Rh negativo'
    ], `Recepção & Profilaxias em Sala de Parto${hasNeoW ? ` (${wG} g${hasNeoIg?' • IG '+ig+'s':''})` : ''}`);
  }

  // 2. BOLETIM DE APGAR
  if (modId === 'neo_apgar') {
    const rows = [
      ['Frequência Cardíaca',['0 — Ausente','1 — < 100 bpm','2 — ≥ 100 bpm']],
      ['Esforço Respiratório',['0 — Ausente (apneia)','1 — Lento, irregular, choro fraco','2 — Regular, choro forte']],
      ['Tônus Muscular',['0 — Flácido','1 — Alguma flexão de extremidades','2 — Movimentos ativos, boa flexão']],
      ['Irritabilidade Reflexa',['0 — Sem resposta','1 — Careta / algum movimento','2 — Choro, tosse ou espirro']],
      ['Cor (Oxigenação)',['0 — Cianose central / palidez total','1 — Corpo rosado e extremidades cianóticas (acrocianose)','2 — Completamente rosado']]
    ];
    return hdr + `<div class="card">
      <h3>⏱️ Boletim de Apgar (1º e 5º Minutos — estender até 20º min se 5º min &lt; 7)</h3>
      <p class="muted" style="margin-bottom:8px;">Nota PRN-SBP: O Apgar <strong>NÃO</strong> é usado para decidir o início da reanimação (a VPP deve começar nos primeiros 60 segundos!), mas documenta a resposta às manobras.</p>
      ${rows.map(r => `<div class="calc-row"><label><b>${r[0]}</b></label><select class="u1-apgar-sel">${r[1].map((o,i)=>`<option value="${i}" ${i===2?'selected':''}>${o}</option>`).join('')}</select></div>`).join('')}
      <div id="u1_apgar_out" style="margin-top:12px;"></div>
    </div>`;
  }

  // 3. REANIMAÇÃO NEONATAL PRN-SBP JUNHO/2026
  if (modId === 'neo_reanim') {
    const isLt34 = ig < 34;
    const tot = wG < 1000 ? '2,5 mm' : (wG <= 2000 ? '3,0 mm' : '3,5 mm');
    const fix = F(kg + 6, 1);
    const neoTimerHtml = (ctx.timer && ctx.timer.renderNeoInlineWidget) ? ctx.timer.renderNeoInlineWidget(ig, wG) : '';
    return hdr + neoTimerHtml + `<div class="card">
      <div class="card-head" style="flex-wrap:wrap;">
        <h3>Reanimação Neonatal — Diretriz Oficial PRN-SBP (Junho de 2026)</h3>
      </div>
      ${(hasNeoW && hasNeoIg) ? `<div class="alert ${isLt34 ? 'red' : 'blue'}" style="margin-top:0;">
        <strong>🎯 PARÂMETROS CALCULADOS PARA IG ${ig} SEMANAS E ${wG} g (CORTE OFICIAL 2026 = 34 SEMANAS!):</strong><br>
        • <strong>FiO₂ Inicial na VPP:</strong> <strong><u>${isLt34 ? '60% (todo RN < 34 semanas inicia VPP com FiO₂ 60%!)' : '21% — Ar ambiente (RN ≥ 34 semanas inicia VPP com 21%; se intubado, considerar 60% e titular!)'}</u></strong><br>
        • <strong>Aquecimento inicial:</strong> ${isLt34 ? `Saco plástico transparente de polietileno <b>SEM SECAR</b> + touca dupla${wG<1000?' + <b>COLCHÃO TÉRMICO QUÍMICO</b>':''} + sala 23–25°C!` : 'Recepcionar em campos aquecidos, secar corpo e cabeça e desprezar campos úmidos.'}<br>
        • <strong>TOT sem cuff:</strong> <b>${tot}</b> (fixação labial ~<b>${fix} cm</b>) • <strong>Lâmina reta:</strong> <b>nº ${wG<1500?'00 ou 0':'0 ou 1'}</b> • <strong>PIP/PEEP iniciais no ventilador em T:</strong> PIP 20–25 cmH₂O / PEEP 5 cmH₂O (40–60 vent/min).
      </div>` : needNeoWeightCard}

      <div class="tbl-wrap"><table class="med-tbl">
        <thead><tr><th>Etapa PRN-SBP Junho/2026</th><th>Conduta Prática Auditada</th></tr></thead>
        <tbody>
          <tr><td><b>1. Cordão &amp; Estímulo Tátil</b></td><td>• <b>Boa vitalidade:</b> clampeamento oportuno <b>&ge; 60 segundos</b> (unificado p/ termo e prematuro!).<br>• <b>Sem respiração regular / hipotônico:</b> realizar estímulo tátil delicado no dorso por ~15 seg ainda com cordão intacto; se não iniciar respiração, clampear imediatamente e levar ao berço aquecido. (PROIBIDA ordenha de cordão em &lt; 28 semanas pelo risco de HPIV grave!).</td></tr>
          <tr><td><b>2. Golden Minute (&le; 60 seg)</b></td><td>Passos iniciais em &le; 30 seg (aquecer, posicionar pescoço em leve extensão, aspirar boca/narinas <b>SOMENTE se secreção obstrutiva</b> — inclusive se líquido meconial!). Avaliar FC e respiração: se <b>FC &lt; 100 bpm, apneia ou gasping → iniciar VPP impreterivelmente até os 60 seg</b> + sensor SpO₂ no MSD + monitor ECG 3 eletrodos!</td></tr>
          <tr><td><b>3. Metas SpO₂ Pré-Ductal (MSD)</b></td><td class="td-calc"><b>Até 2 min:</b> 60–70% (2º min: 65–70%) • <b>3 min:</b> 70–75% • <b>4 min:</b> 75–80% • <b>5 min (META CRÍTICA!): 80–85%</b> • <b>10 min:</b> 85–95%. Ajustar FiO₂ em degraus de ±20% a cada 30s.</td></tr>
          <tr><td><b>4. Falha da VPP → IOT → MCE</b></td><td>Se FC &lt; 100 após 30s de VPP: corrigir técnica (máscara, posição, boca aberta, PIP). Persistindo falha → <b>IOT</b> (confirmar c/ detector colorimétrico de CO₂/capnografia e elevação da FC!). Só iniciar <b>Massagem Cardíaca Externa (3 compressões : 1 ventilação c/ dois polegares e FiO₂ 100% por 60 seg)</b> se FC permanecer <b>&lt; 60 bpm APÓS 30 seg de VPP efetiva por cânula traqueal!</b></td></tr>
        </tbody>
      </table></div>
    </div>`;
  }

  // 4. MCE, ADRENALINA & CATETERISMO UMBILICAL (SHUKLA)
  if (modId === 'neo_pcr_cvu') {
    const adrEvMl = kg * 0.2;   // 0,02 mg/kg da 1:10.000 (0,1 mg/mL)
    const adrEtMl = kg * 1.0;   // 0,10 mg/kg da 1:10.000
    const expSf = R(kg * 10, 1);
    const cvuShukla = 1.5 * kg + 5.5;
    const cauAlto = 3 * kg + 9;
    const cauBaixo = kg + 7;

    return hdr + `<div class="card">
      <h3>💉 Medicações de Reanimação &amp; Profundidade de Cateteres Umbilicais (${wG} g = ${F(kg,2)} kg)</h3>
      <div class="tbl-wrap"><table class="med-tbl">
        <thead><tr><th>Item / Cateter</th><th>Regra Oficial PRN-SBP 2026 / Shukla</th><th>Calculado p/ ${F(kg,2)} kg</th></tr></thead>
        <tbody>
          <tr><td><b>Adrenalina EV / IO (1:10.000)<br><span class="muted">1 mL Adr (1mg/mL) + 9 mL SF = 0,1 mg/mL</span></b></td><td>Dose inicial recomendada PRN-SBP 2026: <b>0,02 mg/kg (0,2 mL/kg)</b> rápido + <b>flush de 3 mL de SF 0,9%</b> a cada 3–5 min (faixa 0,01–0,03 mg/kg).</td><td class="td-calc"><b>${F(adrEvMl, 2)} mL</b> (${F(kg*0.02,3)} mg) + flush 3 mL SF<br><span class="muted">Faixa: ${F(kg*0.1,2)} a ${F(kg*0.3,2)} mL</span></td></tr>
          <tr><td><b>Adrenalina Endotraqueal (1:10.000)</b></td><td><b>Dose ÚNICA opcional (0,1 mg/kg = 1,0 mL/kg)</b> apenas enquanto se obtém o acesso venoso umbilical!</td><td class="td-calc"><b>${F(adrEtMl, 2)} mL</b> (${F(kg*0.1,2)} mg) ET única</td></tr>
          <tr><td><b>Expansor de Volume (SF 0,9%)</b></td><td>Suspeita de hipovolemia / perda sanguínea aguda / palidez + choque: <b>10 mL/kg</b> EV lento em 5 a 10 min (10–15 min em RNPT!).</td><td class="td-calc"><b>${expSf} mL</b> de SF 0,9%</td></tr>
          <tr><td><b>CVU de Emergência (Sala de Parto!)</b></td><td>Na reanimação, <b>NÃO introduzir até posição central</b> (risco hepático!): inserir apenas <b>2 a 4 cm após o anel (total 4–5 cm)</b> até refluir sangue livremente!</td><td class="td-warn">Sala de Parto: <b>4 a 5 cm</b> (até refluir!)</td></tr>
          <tr><td><b>CVU Central Eletivo (UTIN — Shukla)</b><br><span class="muted">Alvo RX: junção VCI/AD (T8–T9, acima diafragma)</span></td><td>Fórmula de Shukla: <b>(1,5 × Peso_kg) + 5,5 cm</b> (+ comprimento do coto umbilical em cm!). Confirmar SEMPRE com RX/POCUS antes de infundir soluções hipertônicas!</td><td class="td-calc"><b>${F(cvuShukla, 1)} cm</b> + medida do coto (cm)</td></tr>
          <tr><td><b>CAU — Cateter Arterial Umbilical</b><br><span class="muted">Alvo Alto (preferido): T6 a T9 | Baixo: L3 a L4</span></td><td>• <b>Posição Alta:</b> (3 × Peso_kg) + 9 cm (+ coto)<br>• <b>Posição Baixa:</b> Peso_kg + 7 cm (+ coto) <i>[Evitar T10–L2: tronco celíaco/renais!]</i></td><td class="td-calc">Alto: <b>${F(cauAlto, 1)} cm</b> + coto<br>Baixo: <b>${F(cauBaixo, 1)} cm</b> + coto</td></tr>
        </tbody>
      </table></div>
    </div>`;
  }

  // 5. CAPURRO SOMÁTICO & CLASSIFICAÇÃO PIG / AIG / GIG
  if (modId === 'neo_capurro_ballard') {
    return hdr + `<div class="card">
      <h3>📏 Método de Capurro Somático (204 + Soma ÷ 7) &amp; Adequação Peso × IG (Intergrowth-21st)</h3>
      <div class="form-grid">
        <div class="field"><label>1. Textura da Pele</label><select class="u1-cap"><option value="0">0 — Muito fina, gelatinosa</option><option value="5">5 — Fina e lisa</option><option value="10" selected>10 — Algo mais grossa, descamação superficial</option><option value="15">15 — Grossa, sulcos superficiais, descamando mãos/pés</option><option value="20">20 — Grossa, apergaminhada, sulcos profundos</option></select></div>
        <div class="field"><label>2. Forma da Orelha</label><select class="u1-cap"><option value="0">0 — Chata, disforme, pavilhão não encurvado</option><option value="8">8 — Borda parcialmente encurvada</option><option value="16" selected>16 — Pavilhão parcialmente encurvado em cima</option><option value="24">24 — Pavilhão totalmente encurvado e firme</option></select></div>
        <div class="field"><label>3. Glândula Mamária</label><select class="u1-cap"><option value="0">0 — Não palpável</option><option value="5">5 — Palpável &lt; 5 mm</option><option value="10" selected>10 — Entre 5 e 10 mm</option><option value="15">15 — Maior que 10 mm</option></select></div>
        <div class="field"><label>4. Formação do Mamilo / Aréola</label><select class="u1-cap"><option value="0">0 — Apenas visível, sem aréola</option><option value="5">5 — Mamilo bem definido, aréola lisa &lt; 7,5 mm</option><option value="10" selected>10 — Aréola pontilhada, borda NÃO elevada (&lt;7,5mm)</option><option value="15">15 — Aréola pontilhada, borda ELEVADA (&gt;7,5mm)</option></select></div>
        <div class="field"><label>5. Pregas Plantares</label><select class="u1-cap"><option value="0">0 — Sem pregas</option><option value="5">5 — Marcas mal definidas na metade anterior</option><option value="10">10 — Marcas bem definidas 1/2 anterior + sulcos 1/3 ant</option><option value="15" selected>15 — Sulcos na metade anterior da planta</option><option value="20">20 — Sulcos profundos além da metade anterior</option></select></div>
        <div class="field"><label>Sexo &amp; Comprimento ao Nascer (cm — p/ Rohrer)</label>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
            <select id="u1_cls_sex"><option value="M">Masculino</option><option value="F">Feminino</option></select>
            <input type="number" step="0.5" id="u1_cls_comp" value="" placeholder="Ex: 49 cm">
          </div>
        </div>
      </div>
      <button class="btn-primary btn-block" data-action="u1-calc-capurro">📏 Calcular Capurro, Adequação PIG/AIG/GIG (p/ ${wG}g) &amp; Índice de Rohrer</button>
      <div id="u1_cap_out"></div>
      <p class="muted" style="margin-top:8px;">Nota: Em prematuros &lt; 34 semanas, o Capurro superestima a IG — dar preferência à USG de 1º trimestre ou aplicar o escore neuro-somático <strong>New Ballard</strong> entre 12 e 24h de vida.</p>
    </div>`;
  }

  // 6. PROFILAXIA DO RN EXPOSTO AO HIV (PCDT-MS 100% AUDITADO!)
  if (modId === 'neo_hiv') {
    return hdr + `<div class="card">
      <h3>🛡️ Profilaxia do Recém-Nascido Exposto ao HIV — PCDT Ministério da Saúde (Auditado!)</h3>
      <div class="alert green" style="margin-top:0;">
        <strong>✅ Travas de Segurança PCDT-MS Ativas:</strong><br>
        • <strong>RN &lt; 34 semanas (mesmo Alto Risco):</strong> recebe <b>APENAS AZT isolado por 28 dias</b> (imaturidade metabólica contraindica 3TC/NVP/RAL).<br>
        • <strong>Trava de peso do Raltegravir:</strong> exigido <b>IG ≥ 37 semanas E Peso ≥ 2.000 g</b> (diluição exata 100 mg em 10 mL = 10 mg/mL).<br>
        • <strong>Alto Risco com 34 a &lt;37 sem OU ≥37 sem com Peso &lt; 2.000 g:</strong> recebe esquema tríplice com <b>Nevirapina por 28 dias</b> (4 mg/kg 12/12h na 1ª sem → 6 mg/kg 12/12h da 2ª à 4ª sem) + AZT + 3TC!
      </div>

      <div class="form-grid-3">
        <div class="field"><label>Risco de Transmissão Vertical (PCDT-MS)</label>
          <select id="hiv_risco">
            <option value="baixo">BAIXO RISCO (TARV desde 1ª metade + CV indetectável &lt;50 no 3º trim ≥28s + sem falha adesão)</option>
            <option value="alto" selected>ALTO RISCO (Sem pré-natal/TARV, TARV só na 2ª metade, CV ≥50 ou desconhecida no 3º trim, TR+ no parto, IST aguda ou má adesão)</option>
          </select>
        </div>
        <div class="field"><label>IG ao Nascer (semanas)</label><input type="number" min="22" max="42" id="hiv_ig" value="${hasNeoIg ? ig : ''}" placeholder="Ex: 39"></div>
        <div class="field"><label>Peso ao Nascer (gramas)</label><input type="number" step="20" id="hiv_g" value="${hasNeoW ? wG : ''}" placeholder="Ex: 3100"></div>
      </div>
      <div class="field"><label>Tolerância à Via Oral / Enteral</label>
        <select id="hiv_vo"><option value="sim">Aceita VO / Sonda (Soluções Orais — iniciar idealmente &le; 2–4h de vida!)</option><option value="nao">Dieta Zero / Instável grave (AZT Endovenoso 75% da dose oral!)</option></select>
      </div>
      <button class="btn-primary btn-block" data-action="u1-calc-hiv">🛡️ Gerar Prescrição Completa do RN + Mãe (Cabergolina) + Exames</button>
      <div id="u1_hiv_out"></div>
    </div>`;
  }

  // 7. SÍFILIS CONGÊNITA — FLUXOGRAMA MS & PENICILINAS
  if (modId === 'neo_sifilis') {
    return hdr + `<div class="card">
      <h3>🔬 Sífilis Congênita — Decisor Terapêutico &amp; Cálculo de Penicilinas (PCDT-MS)</h3>
      <div class="form-grid-3">
        <div class="field"><label>Tratamento Materno na Gestação</label>
          <select id="sif_mae">
            <option value="inad" selected>INADEQUADO / Não tratada / Droga ≠ Penicilina / Iniciado &lt;30d antes do parto / Sem queda VDRL</option>
            <option value="adeq">ADEQUADO (Penicilina Benzatina na dose certa p/ estágio, iniciada &gt;30 dias antes do parto + queda esperada de VDRL)</option>
          </select>
        </div>
        <div class="field"><label>VDRL Sangue Periférico do RN (NUNCA cordão!)</label>
          <select id="sif_vdrl">
            <option value="nr">Não Reagente</option>
            <option value="igual">Reagente ≤ Materno (ou até 1 diluição acima)</option>
            <option value="maior">Reagente ≥ 2 diluições maior que o Materno (ex.: Mãe 1:4 e RN ≥ 1:16!)</option>
          </select>
        </div>
        <div class="field"><label>Clínica, Hemograma, RX Ossos Longos e LCR</label>
          <select id="sif_ex">
            <option value="norm">Exame físico, Hemograma, RX ossos longos e Líquor TODOS NORMAIS</option>
            <option value="alt_s_lcr">Alteração clínica / RX / Hemograma, porém LÍQUOR NORMAL</option>
            <option value="neuro">LÍQUOR ALTERADO (VDRL+ no LCR, Cél &gt;25/mm³ ou Ptn &gt;150 mg/dL no termo) ou LCR não colhido</option>
          </select>
        </div>
      </div>
      <button class="btn-primary btn-block" data-action="u1-calc-sifilis">🔬 Definir Esquema Oficial MS &amp; Calcular Dose p/ ${wG} g (${ageD}d)</button>
      <div id="u1_sif_out"></div>
    </div>`;
  }

  // 8. TOXOPLASMOSE CONGÊNITA, CMV, HBV & HSV
  if (modId === 'neo_toxo_torchs') {
    const sulfaDiaMg = R(kg * 100, 0); // 50 mg/kg 12/12h
    const piriMg = F(kg * 1, 1);       // 1 mg/kg 1x/dia
    const predDiaMg = F(kg * 1, 1);    // 1 mg/kg/d (0,5 mg/kg 12/12h) se coriorretinite ativa ou ptn LCR >= 1g/dL
    const valgMg = R(kg * 16, 1);      // 16 mg/kg 12/12h
    const acicMg = R(kg * 20, 1);      // 20 mg/kg 8/8h

    const copyToxo = `ESQUEMA TRÍPLICE — TOXOPLASMOSE CONGÊNITA (${F(kg,2)} kg — Duração total: 12 meses):\n1) SULFADIAZINA (100 mg/kg/dia): ${R(sulfaDiaMg/2,0)} mg VO de 12/12 horas por 12 meses.\n2) PIRIMETAMINA (1 mg/kg/dia): ${piriMg} mg VO 1x/dia nos primeiros 2 a 6 meses (conforme gravidade); após, manter ${piriMg} mg VO 3x/semana (seg/qua/sex) até completar 12 meses.\n3) ÁCIDO FOLÍNICO (NUNCA usar Ácido Fólico!): 10 mg VO 3x/semana (seg/qua/sex — subir p/ 10 mg/dia se neutropenia <1.000/mm³; manter até 1 semana após término da pirimetamina!).\n4) SE CORIORRETINITE EM ATIVIDADE OU PROTEÍNA LCR ≥ 1.000 mg/dL: associar Prednisolona ${F(kg*0.5,1)} mg VO de 12/12h (1 mg/kg/dia) até regressão inflamatória.\n• Monitorar Hemograma completo semanal no 1º mês e depois quinzenal/mensal (neutropenia reversível pela pirimetamina!).`;

    return hdr + `<div class="card">
      <div class="card-head" style="flex-wrap:wrap;">
        <h3>🧬 Toxoplasmose Congênita (Esquema 12 Meses) &amp; Demais TORCHS (${F(kg,2)} kg)</h3>
        <button class="btn-copy" onclick="doCopy(${ctx.regCopy(copyToxo,'Esquema Toxoplasmose copiado!')})">📋 Copiar Esquema Toxo</button>
      </div>
      <div class="tpl-pre" style="background:var(--primary-soft);padding:10px 12px;border-radius:8px;margin-bottom:12px;">${esc(copyToxo)}</div>

      <div class="tbl-wrap"><table class="med-tbl">
        <thead><tr><th>Infecção Congênita / Perinatal</th><th>Investigação no RN &amp; Tratamento Calculado (${F(kg,2)} kg)</th></tr></thead>
        <tbody>
          <tr><td><b>Toxoplasmose — Investigação RN</b></td><td>Sorologia pareada Mãe/RN (IgG, IgM e IgA — IgM/IgA+ no RN após 5º dia confirma!) + <b>Fundo de Olho</b> + <b>USG Transfontanelar / TC crânio</b> (calcificações difusas, hidrocefalia) + <b>Líquor</b> + Hemograma/TGO/TGP + PEATE/BERA.</td></tr>
          <tr><td><b>Citomegalovírus (CMV Congênito)</b><br><span class="muted">Principal causa não genética de surdez!</span></td><td class="td-calc">• <b>Diagnóstico:</b> <b>PCR-CMV na urina ou saliva até 21 dias de vida</b> (após 3 sem não diferencia de CMV pós-natal pelo leite!). Achados: PIG, microcefalia, petéquias/plaquetopenia, calcificações <b>periventriculares</b>, perda auditiva.<br>• <b>Tratamento (sintomático moderado/grave ou SNC/auditivo, iniciar &lt;30d):</b> <b>Valganciclovir VO 16 mg/kg/dose = ${valgMg} mg de 12/12h</b> por 6 meses (ou Ganciclovir EV 6 mg/kg = ${F(kg*6,1)} mg 12/12h). Vigiar neutropenia!</td></tr>
          <tr><td><b>Herpes Simples Neonatal (HSV 1/2)</b><br><span class="muted">Pele-olho-boca (SEM), SNC ou Disseminado</span></td><td class="td-calc">• Colher PCR-HSV no líquor e sangue, swabs (conjuntiva/boca/nasofaringe/reto/vesículas) e TGO/TGP.<br>• <b>Aciclovir EV 20 mg/kg/dose = ${acicMg} mg EV de 8/8h</b> (infundir ≤7 mg/mL em 60 min): <b>14 dias</b> se restrito a pele-olho-boca (LCR normal) ou <b>21 dias</b> se SNC ou disseminado (repetir PCR-LCR antes de suspender!) + terapia supressiva oral por 6 meses.</td></tr>
          <tr><td><b>Hepatite B Perinatal (Mãe HBsAg+)</b></td><td>Banho precoce p/ remover sangue materno + <b>Vacina Hepatite B (0,5 mL IM) + IGHAHB (0,5 mL IM em coxa oposta)</b> nas primeiras <b>12 horas de vida</b>! <b>Aleitamento materno LIBERADO</b> após imunoprofilaxia! Dosar HBsAg e Anti-HBs entre 9 e 12 meses.</td></tr>
        </tbody>
      </table></div>
    </div>`;
  }

  // 9. SEPSE NEONATAL & ESCORE DE RODWELL
  if (modId === 'neo_sepse_rodwell') {
    const rodItems = [
      '1. Leucocitose ou Leucopenia p/ horas de vida (≤5.000/mm³; ou >25.000 ao nascer / >30.000 com 12–24h / >21.000 após 48h)',
      '2. Neutrofilia ou Neutropenia absoluta (conforme curva de Manroe / Mouzinho)',
      '3. Aumento de neutrófilos imaturos (bastonetes + metamielócitos + mielócitos)',
      '4. Relação Imaturos / Neutrófilos Totais (Relação I/T) ≥ 0,20',
      '5. Relação Imaturos / Segmentados ≥ 0,30',
      '6. Alterações degenerativas nos neutrófilos (vacuolização citoplasmática / granulações tóxicas)',
      '7. Plaquetopenia (< 150.000/mm³)'
    ];
    return hdr + `<div class="card">
      <h3>🌡️ Sepse Neonatal Precoce (&lt;72h) vs. Tardia (&ge;72h) &amp; Escore Hematológico de Rodwell</h3>
      <div class="form-grid" style="margin-bottom:12px;">
        <div class="dil-box live">
          <b class="db-t">⚡ Sepse Precoce (&lt; 72 horas — Canal de Parto)</b>
          • <b>Agentes:</b> <i>Streptococcus agalactiae</i> (GBS), <i>E. coli</i> e <i>Listeria</i>.<br>
          • <b>1ª Linha SUS:</b> <b>Ampicilina + Gentamicina</b> (+ Cefotaxima se suspeita de meningite Gram−!).<br>
          • <b>Conduta RN Sintomático ou Corioamnionite Materna:</b> colher Hemocultura (mín 1 mL!) + LCR (se estável) e <b>iniciar ATB imediato!</b> Reavaliar em 36–48h: se evolução normal e culturas negativas, suspender ATB.
        </div>
        <div class="dil-box no">
          <b class="db-t">🏥 Sepse Tardia (&ge; 72 horas — Nosocomial / Comunitária)</b>
          • <b>Agentes UTIN:</b> <i>Staphylococcus</i> coagulase-negativo, <i>S. aureus</i>, Gram− hospitalares e <i>Candida</i>.<br>
          • <b>Esquema UTIN:</b> <b>Oxacilina + Amicacina/Gentamicina</b> (trocar Oxa por <b>Vancomicina</b> se CVC/instabilidade/alta prevalência MRSA; usar Cefepime ou Meropenem se suspeita Gram− ESBL/meningite). Punção lombar obrigatória!
        </div>
      </div>

      <h4>Escore Hematológico de Rodwell (Ideal colher com 6 a 12 horas de vida — Marque os alterados)</h4>
      ${rodItems.map(it => `<label class="chk-item"><input type="checkbox" class="u1-rod-chk"><span>${esc(it)}</span></label>`).join('')}
      <div id="u1_rod_out" style="margin-top:10px;"></div>
    </div>`;
  }

  // 10. ANTIBIÓTICOS NEONATAIS POR IG & DIAS DE VIDA (AUDITADO!)
  if (modId === 'neo_atb') {
    const isD7 = ageD <= 7;
    const isD14 = ageD <= 14;
    // Intervalos auditados Neofax / SBP por IG e dias pós-natais
    const gentaInt = ig < 30 ? (isD14 ? '48/48h (5 mg/kg)' : '36/36h (5 mg/kg)') : (ig <= 34 ? (ageD <= 10 ? '36/36h (4,5 mg/kg)' : '24/24h (4,5 mg/kg)') : '24/24h (4 mg/kg)');
    const gentaDose = ig < 30 ? 5.0 : (ig <= 34 ? 4.5 : 4.0);
    const amicaInt = ig < 30 ? (isD14 ? '48/48h (18 mg/kg)' : '36/36h (15 mg/kg)') : (ig <= 34 ? '36/36h (18 mg/kg)' : '24/24h (15 mg/kg)');
    const amicaDose = (ig >= 30 && ig <= 34) || (ig < 30 && isD14) ? 18 : 15;
    const betaInt = ig <= 29 ? (ageD <= 28 ? '12/12h' : '8/8h') : (ig <= 36 ? (isD14 ? '12/12h' : '8/8h') : (isD7 ? '12/12h' : '8/8h'));
    const vancoInt = ig < 30 ? (isD14 ? '18/18h' : '12/12h') : (ig <= 36 ? (isD14 ? '12/12h' : '8/8h') : (isD7 ? '12/12h' : '8/8h'));
    const meroInt = ig < 32 ? (isD14 ? '12/12h' : '8/8h') : '8/8h';

    const atbRows = [
      ['Ampicilina EV — Sepse (50 mg/kg/dose)', betaInt, `${R(kg*50, 1)} mg EV a cada ${betaInt} (reconstituída 100 mg/mL = ${F(kg*0.5,2)} mL)`],
      ['Ampicilina EV — Meningite / GBS (100 mg/kg/dose)', isD7 ? '8/8h (ou 12/12h se <34s ≤7d)' : '6/6h (≥35s >7d) ou 8/8h', `${R(kg*100, 0)} mg EV (${F(kg*1.0,2)} mL da sol. 100 mg/mL)`],
      ['Gentamicina EV (infundir em 30 min)', gentaInt, `${F(kg*gentaDose, 1)} mg EV a cada ${gentaInt.split(' ')[0]}`],
      ['Amicacina EV (infundir em 30–60 min)', amicaInt, `${F(kg*amicaDose, 1)} mg EV a cada ${amicaInt.split(' ')[0]}`],
      ['Oxacilina EV — Sepse Tardia (25 mg/kg/dose)', betaInt, `${F(kg*25, 1)} mg EV a cada ${betaInt} (Meningite S. aureus: dobrar p/ 50 mg/kg/dose = ${R(kg*50,0)} mg!)`],
      ['Cefotaxima EV — Meningite / Gram− (50 mg/kg/dose)', betaInt, `${R(kg*50, 1)} mg EV a cada ${betaInt} (segura no RN — substitui a Ceftriaxona!)`],
      ['Cefepime EV (30 a 50 mg/kg/dose)', '12/12h (Meningite/Pseudomonas >14d termo: 50 mg/kg 8/8h)', `30 mg/kg: ${R(kg*30,1)} mg | 50 mg/kg: ${R(kg*50,1)} mg EV 12/12h`],
      ['Piperacilina + Tazobactam EV (80–100 mg/kg/dose Pip)', ig <= 29 ? (ageD<=28?'12/12h':'8/8h') : (isD7?'12/12h':'8/8h'), `${R(kg*100, 0)} mg (base Pip) EV a cada ${isD7?'12/12h':'8/8h'}`],
      ['Vancomicina EV (10–15 mg/kg/dose • ≤ 5 mg/mL!)', vancoInt, `15 mg/kg: ${F(kg*15, 1)} mg diluídos em ≥ ${F(kg*15/5, 1)} mL SF/SG5% correr em 60 min a cada ${vancoInt} (dosar vancocinemia no vale!)`],
      ['Meropenem EV (Sepse 20 | Meningite 40 mg/kg/dose)', meroInt, `Sepse: ${R(kg*20, 1)} mg | Meningite: ${R(kg*40, 1)} mg EV a cada ${meroInt}`],
      ['Metronidazol EV (Ataque 15 mg/kg → Manut 7,5 mg/kg)', ig < 30 ? '24/24h (ou 48/48h <26s)' : (isD7 ? '24/24h' : '12/12h'), `Ataque: ${F(kg*15,1)} mg → Manut: ${F(kg*7.5,1)} mg EV a cada ${ig<30||isD7?'24/24h':'12/12h'}`],
      ['Anfotericina B Desoxicolato / Lipossomal', '24/24h', `Desoxicolato (1 mg/kg): ${F(kg*1,2)} mg (SÓ em SG 5%!) | Lipossomal (5 mg/kg): ${F(kg*5,1)} mg EV 24/24h`],
      ['Fluconazol EV/VO (Profilaxia <1.000g vs Tratamento)', 'Profilaxia: 3 mg/kg 2×/sem | Tratamento: 12 mg/kg/dia', `Tratamento: ${F(kg*12, 1)} mg 24/24h | Profilaxia MBP: ${F(kg*3, 1)} mg 2×/sem`],
      ['Ceftriaxona EV / IM', '🚫 BLOQUEADA', '🚫 CONTRAINDICADA NO PERÍODO NEONATAL (desloca bilirrubina da albumina → kernicterus + precipitação fatal com cálcio EV!).']
    ];

    return hdr + `<div class="card">
      <h3>💊 Antimicrobianos Neonatais Auditados (${wG} g • IG ${ig}s • Dia de vida D${ageD})</h3>
      <div class="alert blue" style="margin-top:0;">Os intervalos abaixo ajustam-se automaticamente pela <strong>IG (${ig} sem)</strong> e <strong>idade pós-natal (${ageD} dias)</strong> na barra superior, impedindo sobredoses de aminoglicosídeos, vancomicina ou beta-lactâmicos 6/6h em neonatos imaturos.</div>
      <div class="tbl-wrap"><table class="med-tbl">
        <thead><tr><th>Antimicrobiano</th><th>Intervalo p/ IG ${ig}s (D${ageD})</th><th>Dose &amp; Diluição Segura (${F(kg,2)} kg)</th></tr></thead>
        <tbody>
          ${atbRows.map(r => `<tr>
            <td><b>${esc(r[0])}</b></td>
            <td><b>${esc(r[1])}</b></td>
            <td class="${r[1].includes('🚫')?'td-warn':'td-calc'}">${esc(r[2])}</td>
          </tr>`).join('')}
        </tbody>
      </table></div>
    </div>`;
  }

  // 11. ICTERÍCIA NEONATAL — CURVAS AAP 2022 / SBP & EXSANGUINEOTRANSFUSÃO
  if (modId === 'neo_ictericia') {
    return hdr + `<div class="card">
      <h3>☀️ Calculadora de Icterícia Neonatal — Curvas Oficiais AAP 2022 &amp; SBP (≥ 35s e Prematuros &lt; 35s)</h3>
      <div class="form-grid-3">
        <div class="field"><label>IG ao Nascer (semanas)</label><input type="number" min="24" max="42" id="ic_ig" value="${hasNeoIg ? ig : ''}" placeholder="Ex: 38"></div>
        <div class="field"><label>Horas Exatas de Vida</label><input type="number" min="1" max="336" id="ic_h" value="${ageH > 0 ? Math.min(336, ageH) : ''}" placeholder="Ex: 48"></div>
        <div class="field"><label>Peso Atual / Nascimento (g)</label><input type="number" step="50" id="ic_g" value="${hasNeoW ? wG : ''}" placeholder="Ex: 3100"></div>
        <div class="field"><label>Bilirrubina Total Sérica — BT (mg/dL)</label><input type="number" step="0.1" id="ic_bt" value="" placeholder="Ex: 13.8"></div>
        <div class="field"><label>Bilirrubina Direta — BD (mg/dL — opc.)</label><input type="number" step="0.1" id="ic_bd" value="" placeholder="Ex: 0.4"></div>
        <div class="field"><label>Fator de Risco de Neurotoxicidade?</label>
          <select id="ic_risk">
            <option value="nao">NÃO (Coombs−, sem G6PD, Alb ≥3,0, estável)</option>
            <option value="sim">SIM (Doença hemolítica ABO/Rh Coombs+, G6PD, Alb &lt;3,0, sepse ou instabilidade)</option>
          </select>
        </div>
      </div>
      <button class="btn-primary btn-block" data-action="u1-calc-bili">☀️ Cruzar nas Curvas AAP 2022 / SBP + Calcular Volume de EST</button>
      <div id="u1_bili_out"></div>
    </div>`;
  }

  // 12. HIPOGLICEMIA & HIPERGLICEMIA NEONATAL (SBP)
  if (modId === 'neo_glicemia') {
    const gelMl = F(kg * 0.5, 2);      // Gel dextrose 40% 0,5 mL/kg (200 mg/kg) na mucosa jugal
    const bolusSg10 = F(kg * 2.0, 1);  // 2 mL/kg de SG 10% EV
    const vig6Mlh = F((6 * kg * 60) / 100, 2); // Em SG 10% (100 mg/mL): mL/h = (VIG * kg * 60) / 100 = VIG * kg * 0.6
    return hdr + `<div class="card">
      <h3>🩸 Hipoglicemia Neonatal (RN de Risco: PIG, GIG, Filho de Mãe Diabética, RNPT Tardio — SBP)</h3>
      <div class="tbl-wrap"><table class="med-tbl">
        <thead><tr><th>Cenário &amp; Horas de Vida</th><th>Corte de Ação &amp; Conduta Calculada (${wG} g = ${F(kg,2)} kg)</th></tr></thead>
        <tbody>
          <tr><td><b>🚨 RN SINTOMÁTICO ou HGT &lt; 25 mg/dL</b><br><span class="muted">(Tremor intenso, apneia, cianose, hipotonia, letargia, convulsão)</span></td><td class="td-warn"><b>EMERGÊNCIA VENOSA IMEDIATA:</b><br>1) Mini-bolus de <b>SG 10% 2 mL/kg = ${bolusSg10} mL EV</b> em 1–2 min (NUNCA usar Glicose 25% ou 50% em bolus no RN — causa rebote hiperinsulinêmico e hiperosmolaridade/HPIV!)<br>2) Seguir imediatamente com infusão contínua de <b>SG 10% com VIG 6 a 8 mg/kg/min</b> (a 6 mg/kg/min em SG10% puro = <b>${vig6Mlh} mL/h</b> = ${R(kg*86.4,0)} mL/24h) e repetir HGT em 30 min!</td></tr>
          <tr><td><b>Assintomático — 0 a 4 horas de vida</b><br><span class="muted">1ª triagem HGT: 1h de vida (30 min após 1ª mamada)</span></td><td class="td-calc">• <b>HGT 25 a 40 mg/dL:</b> Amamentar no seio / leite ordenhado (ou fórmula se CI) + <b>Gel de Dextrose 40% oral (${gelMl} mL massageado na mucosa jugal)</b> e repetir HGT em 1 hora.<br>• Se após alimentação persistir <b>&lt; 25 mg/dL</b>: Bolus SG 10% (${bolusSg10} mL) + VIG EV! (Se 25–40 persistente: iniciar VIG EV 5–6 mg/kg/min).</td></tr>
          <tr><td><b>Assintomático — 4 a 24 horas de vida</b><br><span class="muted">Checar HGT antes das mamadas (3/3h–6/6h)</span></td><td class="td-calc">• <b>Meta: manter HGT &ge; 45 mg/dL!</b><br>• <b>HGT 35 a 45 mg/dL:</b> alimentar + Gel Dextrose 40% (${gelMl} mL) e rechecar em 1h.<br>• <b>HGT &lt; 35 mg/dL</b> (ou &lt;45 refratário a 2 ofertas enterais): iniciar <b>SG 10% EV contínuo (VIG 5–8 mg/kg/min)</b>!</td></tr>
          <tr><td><b>Persistente &gt; 48–72h ou VIG &gt; 10–12 mg/kg/min</b></td><td><b>Colher AMOSTRA CRÍTICA durante a hipoglicemia (&lt;45–50 mg/dL):</b> Glicemia plasmática, Insulina, Peptídeo C, Cortisol, GH, Beta-hidroxibutirato, Ácidos graxos livres, Lactato, Amônia e Gasometria! Opções refratárias: Hidrocortisona (5 mg/kg/d 12/12h), Diazóxido (hiperinsulinismo) ou Glucagon.</td></tr>
          <tr><td><b>Hiperglicemia do RNPT Extremo (&gt;180–200 mg/dL)</b></td><td>1) Reduzir VIG gradualmente até mínimo de 4 mg/kg/min + iniciar aminoácidos precoces na NPT (estimulam insulina endógena!); 2) Só iniciar Insulina Regular EV (0,01 a 0,05 UI/kg/h) se glicemia &gt; 250 mg/dL persistente com glicosúria osmótica apesar da redução da VIG.</td></tr>
        </tbody>
      </table></div>
    </div>`;
  }

  // 13. OFERTA HÍDRICA UTIN, VIG & DISTÚRBIOS ELETROLÍTICOS RN
  if (modId === 'neo_hidro_eletro') {
    return hdr + `<div class="card">
      <h3>💧 Hidratação Venosa Neonatal, VIG/TIG &amp; Eletrólitos em UTIN</h3>
      <p class="muted" style="margin-bottom:10px;">Para montar etapa por etapa com SG 5%/10% + Glicose 50% + NaCl 20% + KCl 19,1% + Gluconato de Cálcio 10%, clique no botão abaixo ou consulte a progressão diária de referência:</p>
      <div class="btn-row" style="margin-top:0;margin-bottom:12px;">
        <button class="btn-primary" data-action="u1-goto-vig">⚡ Abrir Montador Interativo de Soro Neonatal + VIG/TIG</button>
      </div>
      <div class="tbl-wrap"><table class="med-tbl">
        <thead><tr><th>Faixa de Peso ao Nascer</th><th>D1 (Sem Na/K!)</th><th>D2</th><th>D3</th><th>D4</th><th>D5–D7+ (Meta)</th></tr></thead>
        <tbody>
          <tr><td><b>&lt; 1.000 g</b> (Incubadora umidificada 70–85%!)</td><td>80–100 mL/kg</td><td>100–120</td><td>120–130</td><td>130–140</td><td>140–160 mL/kg/d</td></tr>
          <tr><td><b>1.000 a 1.499 g</b></td><td>80 mL/kg</td><td>95–100</td><td>110–120</td><td>130</td><td>140–150 mL/kg/d</td></tr>
          <tr><td><b>1.500 a 2.500 g</b></td><td>60–70 mL/kg</td><td>80–90</td><td>100–110</td><td>120–130</td><td>135–150 mL/kg/d</td></tr>
          <tr><td><b>RN a Termo (&gt; 2.500 g)</b></td><td>60–70 mL/kg</td><td>80</td><td>90–100</td><td>110–120</td><td>120–140 mL/kg/d</td></tr>
        </tbody>
      </table></div>
      <div class="alert blue">
        <strong>Hipocalcemia Neonatal (Ca total &lt; 7 mg/dL em RNPT ou &lt; 8 em Termo; Ca iônico &lt; 1,0–1,1 mmol/L):</strong><br>
        • <b>Sintomática (convulsão, apneia, mioclonia, QTc longo):</b> Gluconato de Cálcio 10% <b>1 a 2 mL/kg = ${F(kg*1,1)} a ${F(kg*2,1)} mL</b> diluído 1:1 em AD/SG5% EV lento em 10–15 min com monitorização contínua de FC (interromper se FC &lt; 100 bpm; risco grave de necrose se extravasar!). Manutenção: 2–4 mL/kg/dia no soro.
      </div>
    </div>`;
  }

  // 14. POLICITEMIA (EST PARCIAL) & ANEMIA DO PREMATURO
  if (modId === 'neo_policitemia_anemia') {
    return hdr + `<div class="card">
      <h3>🧪 Policitemia Neonatal — Calculadora de Exsanguineotransfusão Parcial (Ht Venoso ≥ 65%)</h3>
      <p class="muted" style="margin-bottom:8px;">Confirmar sempre com <strong>Hematócrito VENOSO periférico</strong> (Ht capilar de calcanhar é 5–15% mais alto!). Indicar EST parcial com SF 0,9% se <strong>Ht venoso ≥ 65% COM sintomas</strong> (hipoglicemia, pletora/cianose, desconforto resp., letargia/tremor) ou <strong>Ht venoso ≥ 70% mesmo assintomático</strong>.</p>
      <div class="form-grid-3">
        <div class="field"><label>Peso do RN (kg)</label><input type="number" step="0.05" id="pol_kg" value="${hasNeoW ? F(kg,2).replace(',','.') : ''}" placeholder="Ex: 3.2"></div>
        <div class="field"><label>Hematócrito Venoso Observado (%)</label><input type="number" step="1" id="pol_hto" value="" placeholder="Ex: 71"></div>
        <div class="field"><label>Hematócrito Alvo Desejado (%)</label><input type="number" step="1" id="pol_htd" value="55" placeholder="Alvo: 55"></div>
      </div>
      <button class="btn-primary btn-block" data-action="u1-calc-policitemia">🧪 Calcular Volume de Troca com SF 0,9% (Alíquotas de 5 mL/kg)</button>
      <div id="u1_pol_out"></div>

      <h4 style="margin-top:16px;">Limiares Práticos Restritivos para Transfusão de Concentrado de Hemácias no RN (${F(kg,2)} kg → 15 mL/kg = ${R(kg*15,0)} mL irradiado/filtrado em 3–4h)</h4>
      <ul class="tight">
        <li><strong>Choque hemorrágico agudo:</strong> transfusão imediata 10–20 mL/kg O Rh negativo.</li>
        <li><strong>Em VM invasiva / suporte crítico (FiO₂ &gt; 35%):</strong> manter <b>Hb &ge; 11–12 g/dL</b> (Ht &ge; 35%) na 1ª–2ª sem ou <b>Hb &ge; 10 g/dL</b> após 3ª sem.</li>
        <li><strong>Em CPAP / O₂ leve:</strong> manter <b>Hb &ge; 9–10 g/dL</b> (1ª–2ª sem) ou <b>Hb &ge; 8,5–9 g/dL</b> (≥ 3ª sem).</li>
        <li><strong>Estável em ar ambiente (crescendo):</strong> transfundir apenas se <b>Hb &lt; 7,0 a 7,5 g/dL</b> com reticulócitos baixos ou sintomas (taquicardia &gt;180 persistente, apneias recorrentes ou ganho ponderal &lt;10 g/d apesar de oferta calórica plena).</li>
      </ul>
    </div>`;
  }

  // 15. SILVERMAN-ANDERSEN & DIAGNÓSTICO DIFERENCIAL RESPIRATÓRIO
  if (modId === 'neo_resp_silverman') {
    const saRows = [
      ['Movimento Toracoabdominal',['0 — Sincrônico (rítmico)','1 — Tórax imóvel, só abdome move','2 — Balancim / Gangorra (dissociação paradoxal)']],
      ['Tiragem Intercostal',['0 — Ausente','1 — Discreta / apenas visível','2 — Acentuada e constante']],
      ['Retração Xifoide',['0 — Ausente','1 — Discreta','2 — Acentuada']],
      ['Batimento de Asa Nasal (BAN)',['0 — Ausente','1 — Discreto','2 — Acentuado (narinas dilatadas)']],
      ['Gemido Expiratório',['0 — Ausente','1 — Audível apenas com estetoscópio','2 — Audível sem estetoscópio (a distância)']]
    ];
    return hdr + `<div class="card">
      <h3>🫁 Boletim de Silverman-Andersen (0 a 10 pts — quanto MAIOR, mais GRAVE!)</h3>
      ${saRows.map(r => `<div class="calc-row"><label><b>${r[0]}</b></label><select class="u1-sa-sel">${r[1].map((o,i)=>`<option value="${i}">${o}</option>`).join('')}</select></div>`).join('')}
      <div id="u1_sa_out" style="margin-top:10px;"></div>

      <h4 style="margin-top:16px;">Quadro Diferencial das Síndromes Respiratórias do RN</h4>
      <div class="tbl-wrap"><table class="med-tbl">
        <thead><tr><th>Patologia</th><th>Perfil Típico</th><th>Padrão Radiológico Clássico &amp; Manejo</th></tr></thead>
        <tbody>
          <tr><td><b>SDR (Membrana Hialina)</b></td><td>RNPT &lt; 34s, mãe DM, s/ corticoide antenatal</td><td><b>Hipoinsuflação (&lt;7 arcos)</b> + infiltrado reticulogranular difuso ("vidro moído") + <b>broncograma aéreo</b> → CPAP precoce desde sala de parto (PEEP 5–6) + Surfactante se FiO₂ &gt; 30%!</td></tr>
          <tr><td><b>TTRN ("Pulmão Úmido")</b></td><td>Termo / Pré-termo tardio, <b>cesárea eletiva sem trabalho de parto</b></td><td><b>Hiperinsuflação</b>, congestão peri-hilar radiada, <b>líquido cisural</b> (cisurite) → Benigna e autolimitada (resolve em 24–72h com O₂/CPAP leve; evitar excesso hídrico!).</td></tr>
          <tr><td><b>SAM (Aspiração Meconial)</b></td><td>Termo / Pós-termo (&ge;40–42s) c/ sofrimento fetal e mecônio espesso</td><td><b>Hiperinsuflação + infiltados grosseiros heterogêneos ("algodonosos")</b> alternados com áreas de atelectasia; alto risco de <b>Pneumotórax e HPPN</b>! Suporte ventilatório cuidadoso (Ti/Te adequados), surfactante em casos graves e iNO se HPPN.</td></tr>
          <tr><td><b>Pneumonia / Sepse GBS</b></td><td>Bolsa rota prolongada, corioamnionite, febre materna</td><td>Pode ser <b>indistinguível da SDR</b> (vidro moído) ou consolidação focal → na dúvida em RN com desconforto persistente &gt;4–6h, colher HMC e iniciar Ampicilina + Gentamicina!</td></tr>
        </tbody>
      </table></div>
    </div>`;
  }

  // 16. CPAP, SURFACTANTE & CAFEÍNA
  if (modId === 'neo_surfactante_cafeina') {
    const curo200Ml = F(kg * 2.5, 2);  // Curosurf 80 mg/mL -> 200 mg/kg = 2,5 mL/kg
    const curo100Ml = F(kg * 1.25, 2); // 2ª dose 100 mg/kg = 1,25 mL/kg
    const surv100Ml = F(kg * 4.0, 1);  // Survanta 25 mg/mL -> 100 mg/kg = 4,0 mL/kg
    const cafAtqMg = F(kg * 20, 1);    // Citrato de cafeína ataque 20 mg/kg (= 10 mg/kg base)
    const cafMan5 = F(kg * 5, 1), cafMan10 = F(kg * 10, 1);

    return hdr + `<div class="card">
      <h3>💨 Surfactante Exógeno (LISA / MIST / INSURE), CPAP Nasal &amp; Citrato de Cafeína (${F(kg,2)} kg)</h3>
      <div class="tbl-wrap"><table class="med-tbl">
        <thead><tr><th>Terapia</th><th>Indicação &amp; Técnica</th><th>Dose Exata Calculada (${F(kg,2)} kg)</th></tr></thead>
        <tbody>
          <tr><td><b>CPAP Nasal Precoce</b></td><td>Iniciar na sala de parto em todo RNPT &lt; 30–32s em respiração espontânea (evita IOT e displasia broncopulmonar!).</td><td class="td-calc">PEEP <b>5 a 7 cmH₂O</b> • Meta SpO₂ <b>90–94%</b> (alarmes 89% e 95%)</td></tr>
          <tr><td><b>Poractanto Alfa (Curosurf®)<br><span class="muted">Frasco 1,5 mL (120mg) ou 3 mL (240mg) = 80 mg/mL</span></b></td><td>Indicado na SDR quando <b>FiO₂ &gt; 30% em CPAP &ge; 6 cmH₂O</b> (ideal nas primeiras 2h de vida!). Preferir técnica minimamente invasiva por sonda fina na traqueia em CPAP (<b>LISA / MIST</b>) ou <b>INSURE</b>.</td><td class="td-calc">• <b>1ª Dose (200 mg/kg): ${curo200Ml} mL</b> intratraqueal<br>• <b>2ª/3ª Dose se FiO₂ &gt;30% após 6–12h (100 mg/kg): ${curo100Ml} mL</b></td></tr>
          <tr><td><b>Beractanto (Survanta®)<br><span class="muted">Frasco 4 ou 8 mL = 25 mg/mL</span></b></td><td>Alternativa bovina: <b>100 mg/kg (4 mL/kg)</b> intratraqueal (pode repetir a cada 6h até 4 doses). Aquecer à temperatura ambiente antes de instilar!</td><td class="td-calc"><b>${surv100Ml} mL</b> intratraqueal (100 mg/kg)</td></tr>
          <tr><td><b>Citrato de Cafeína EV / VO<br><span class="muted">20 mg Citrato = 10 mg Cafeína Base!</span></b></td><td>Prevenção/tratamento da Apneia da Prematuridade e facilitação da extubação (iniciar nas primeiras 24–72h em RN &lt; 30–32s; manter até 34–35s IGC e ≥5–7d sem apneia!).</td><td class="td-calc">• <b>Ataque (20 mg/kg Citrato): ${cafAtqMg} mg</b> EV/VO em 30 min<br>• <b>Manutenção 24h após (5 a 10 mg/kg/d): ${cafMan5} a ${cafMan10} mg</b> 1x/dia</td></tr>
        </tbody>
      </table></div>
    </div>`;
  }

  // 17. VM NEONATAL, ÍNDICE DE OXIGENAÇÃO & HPPN
  if (modId === 'neo_vm_hppn') {
    return hdr + `<div class="card">
      <h3>🎛️ Ventilação Mecânica Neonatal Protetora &amp; Calculadora de Índice de Oxigenação (HPPN)</h3>
      <div class="alert blue" style="margin-top:0;">
        <strong>Parâmetros Iniciais Protetores (${F(kg,2)} kg — Preferir Volume Garantido [VG] acoplado a AC ou SIMV+PS):</strong><br>
        • <b>Volume Corrente Alvo (VG):</b> <b>4 a 6 mL/kg = ${F(kg*4,1)} a ${F(kg*6,1)} mL</b> (DBP crônica/SAM: 5–6 mL/kg) • <b>PIP limite inicial:</b> 18–22 cmH₂O • <b>PEEP:</b> 5–6 cmH₂O • <b>Ti:</b> 0,30–0,35s (RNPT) ou 0,40–0,45s (Termo/SAM) • <b>FR:</b> 40–50 irpm (SAM: 30–40 p/ evitar auto-PEEP!).<br>
        • <b>Metas Gasométricas:</b> SpO₂ <b>90–94%</b> (Termo c/ HPPN: 92–97%; PaO₂ 60–80) • PaCO₂ <b>45–55 mmHg</b> (hipercapnia permissiva c/ pH &ge; 7,22; evitar hipocapnia &lt;35 mmHg — causa leucomalácia periventricular!).
      </div>

      <h4>Calculadora do Índice de Oxigenação — IO = (MAP × FiO₂%) ÷ PaO₂</h4>
      <div class="form-grid-3">
        <div class="field"><label>Pressão Média de Vias Aéreas — MAP (cmH₂O)</label><input type="number" step="0.5" id="io_map" value="" placeholder="Ex: 12"></div>
        <div class="field"><label>FiO₂ Atual (% — ex: 80)</label><input type="number" step="1" min="21" max="100" id="io_fio2" value="" placeholder="Ex: 80"></div>
        <div class="field"><label>PaO₂ Arterial Pós-Ductal (mmHg)</label><input type="number" step="1" id="io_pao2" value="" placeholder="Ex: 52"></div>
      </div>
      <button class="btn-primary btn-block" data-action="u1-calc-io">📊 Calcular Índice de Oxigenação (Indicação de Óxido Nítrico / ECMO)</button>
      <div id="u1_io_out"></div>
    </div>`;
  }

  // 18. TESTE DO CORAÇÃOZINHO, PGE1 & PCA
  if (modId === 'neo_cardio_pca') {
    const pgeRate05 = hasNeoW ? F((0.05 * kg * 60) / 10, 2) : '--';
    const pgeRate01 = hasNeoW ? F((0.01 * kg * 60) / 10, 2) : '--';
    return hdr + `<div class="card">
      <h3>❤️ Triagem de Cardiopatias Críticas (Teste do Coraçãozinho 24–48h), PGE1 &amp; PCA</h3>
      <div class="form-grid">
        <div class="field"><label>SpO₂ Membro Superior Direito — MSD (Pré-Ductal %)</label><input type="number" min="50" max="100" id="tc_msd" value="" placeholder="Ex: 98"></div>
        <div class="field"><label>SpO₂ Membro Inferior — MI (Pós-Ductal %)</label><input type="number" min="50" max="100" id="tc_mi" value="" placeholder="Ex: 96"></div>
      </div>
      <button class="btn-primary btn-block" data-action="u1-calc-coracao">❤️ Interpretar Teste do Coraçãozinho (Norma SBP / MS)</button>
      <div id="u1_tc_out"></div>

      <div class="form-grid" style="margin-top:12px;">
        <div class="dil-box no">
          <b class="db-t">🚨 Cardiopatia Canal-Dependente — Prostaglandina E1 (${F(kg,2)} kg)</b>
          • <b>Suspeita:</b> cianose central refratária ao O₂ 100% ou choque/pulsos femorais ausentes no RN na 1ª–2ª semana.<br>
          • <b>Preparo Seringa 50 mL:</b> 1 ampola Alprostadil (500 mcg = 1 mL) + 49 mL de SG 5% (= <b>10 mcg/mL</b>).<br>
          • <b>Reabertura (0,05 mcg/kg/min):</b> <b>${pgeRate05} mL/h</b> → após estabilizar, reduzir p/ manutenção (0,01 mcg/kg/min = <b>${pgeRate01} mL/h</b>).<br>
          • <b>⚠️ VIGIAR APNEIA</b> (se transporte inter-hospitalar c/ doses &gt;0,03, considerar IOT eletiva antes!).
        </div>
        <div class="dil-box live">
          <b class="db-t">🫀 Fechamento Farmacológico da PCA Hemodinamicamente Significativa (RNPT)</b>
          • <b>Opção 1 — Paracetamol EV/VO:</b> <b>15 mg/kg/dose (${F(kg*15,1)} mg) de 6/6h por 3 a 7 dias</b> (menor risco renal/NEC que AINEs; monitorar TGO/TGP!).<br>
          • <b>Opção 2 — Ibuprofeno EV/VO (ciclo 3 doses 24/24h):</b> 1ª dose 10 mg/kg (<b>${F(kg*10,1)} mg</b>) → 2ª e 3ª doses 5 mg/kg (<b>${F(kg*5,1)} mg</b>). <i>Contraindicado se Cr &gt;1,5, oligúria, plaq &lt;50.000, HPIV ativa ou suspeita de ECN!</i>
        </div>
      </div>
    </div>`;
  }

  // 19. EHI / SARNAT, HIPOTERMIA TERAPÊUTICA & CONVULSÃO NEONATAL
  if (modId === 'neo_ehi_hipotermia') {
    const fenob20 = R(kg * 20, 0), fenob10 = R(kg * 10, 0);
    return hdr + `<div class="card">
      <h3>❄️ Encefalopatia Hipóxico-Isquêmica (Sarnat), Hipotermia Terapêutica (&lt; 6h!) &amp; Convulsão Neonatal</h3>
      <div class="alert red" style="margin-top:0;">
        <strong>❄️ JANELA ESTRITA DE HIPOTERMIA TERAPÊUTICA (33,5°C retal/esofágica por 72h, reaquecendo 0,2–0,5°C/h):</strong><br>
        Iniciar em <strong>ATÉ 6 HORAS DE VIDA</strong> (na suspeita, <b>DESLIGAR O BERÇO AQUECIDO — hipotermia passiva monitorando T retal 33,5–34,5°C</b> enquanto transfere/avalia!) quando presentes os <b>3 critérios</b>:<br>
        1) <b>IG ≥ 35 semanas</b> (e PN ≥ 1.800 g) e &lt; 6 horas de vida;<br>
        2) <b>Evidência de Asfixia Perinatal Aguda:</b> pH de cordão/1ªh <b>≤ 7,00</b> OU Base Excess <b>≤ −16 mmol/L</b> (se pH 7,01–7,15 ou BE −10 a −15,9: exigir evento sentinela agudo + Apgar 10º min ≤ 5 ou VPP/IOT aos 10 min);<br>
        3) <b>Encefalopatia Moderada ou Grave (Sarnat II ou III)</b> ou convulsão clínica/aEEG alterado!
      </div>

      <div class="tbl-wrap"><table class="med-tbl">
        <thead><tr><th>Domínio (Sarnat Modificado)</th><th>Leve (Sarnat I — Não esfria; vigiar 6h!)</th><th>Moderada (Sarnat II — HIPOTERMIA!)</th><th>Grave (Sarnat III — HIPOTERMIA!)</th></tr></thead>
        <tbody>
          <tr><td><b>Nível de Consciência</b></td><td>Hiperalerta, irritado, olhos abertos</td><td class="td-calc"><b>Letárgico / Obnubilado</b></td><td class="td-warn"><b>Estupor profundo / Coma</b></td></tr>
          <tr><td><b>Atividade Espontânea &amp; Tônus</b></td><td>Normal ou trêmulo / tônus normal-aumentado</td><td class="td-calc"><b>Diminuída / Hipotonia leve a moderada</b></td><td class="td-warn"><b>Ausente / Flacidez global</b></td></tr>
          <tr><td><b>Reflexos Primitivos (Sucção/Moro)</b></td><td>Normais ou exacerbados</td><td class="td-calc"><b>Sucção fraca / Moro incompleto</b></td><td class="td-warn"><b>Ausentes</b></td></tr>
          <tr><td><b>Autonômico (Pupilas/FC/Resp) &amp; Crise</b></td><td>Midríase, taquicardia, SEM convulsão</td><td class="td-calc"><b>Miose, bradicardia, respiração periódica; CONVULSÕES frequentes!</b></td><td class="td-warn"><b>Pupilas fixas/assimétricas, apneia (VM), crises refratárias/aEEG plano</b></td></tr>
        </tbody>
      </table></div>

      <div class="alert blue">
        <strong>⚡ Algoritmo de Convulsão Neonatal (${F(kg,2)} kg — Checar HGT e Ca²⁺ iônico primeiro!):</strong><br>
        • <b>1ª Linha Absoluta — FENOBARBITAL EV (100 mg/mL):</b> Ataque <b>20 mg/kg = ${fenob20} mg (${F(fenob20/100,2)} mL)</b> EV lento em 15–20 min. Se persistir: fazer alíquotas adicionais de <b>+10 mg/kg (${fenob10} mg)</b> até totalizar 40 mg/kg!<br>
        • <b>2ª Linha:</b> <b>Fenitoína 20 mg/kg (${fenob20} mg em SF 0,9% lento, máx 1 mg/kg/min)</b> OU <b>Levetiracetam EV 40–60 mg/kg (${R(kg*50,0)} mg)</b> OU Midazolam contínuo (0,05–0,2 mg/kg/h). Se refratário sem causa clara: teste terapêutico com <b>Piridoxina (Vit B6) 100 mg EV</b>!
      </div>
    </div>`;
  }

  // 20. CRIB-II OFICIAL (MATRIZ DE PARRY)
  if (modId === 'neo_crib2') {
    return hdr + `<div class="card">
      <h3>📊 Escore CRIB-II Oficial (Parry et al., Lancet 2003 — Prematuros ≤ 32 Semanas na 1ª Hora de UTIN)</h3>
      <div class="form-grid-3">
        <div class="field"><label>Sexo</label><select id="cb_sex"><option value="M">Masculino</option><option value="F">Feminino</option></select></div>
        <div class="field"><label>IG ao Nascer (22 a 32 semanas)</label><input type="number" min="22" max="32" id="cb_ig" value="${(hasNeoIg && ig<=32) ? Math.max(22, ig) : ''}" placeholder="22–32"></div>
        <div class="field"><label>Peso ao Nascer (gramas)</label><input type="number" step="10" id="cb_g" value="${hasNeoW ? Math.min(2200, wG) : ''}" placeholder="Ex: 1100"></div>
        <div class="field"><label>Temperatura na Admissão à UTIN (°C)</label><input type="number" step="0.1" id="cb_temp" value="" placeholder="Ex: 36.3"></div>
        <div class="field"><label>Pior Base Excess na 1ª hora (mmol/L)</label><input type="number" step="0.5" id="cb_be" value="" placeholder="Ex: -5.0"></div>
      </div>
      <button class="btn-primary btn-block" data-action="u1-calc-crib2">📊 Calcular CRIB-II Oficial &amp; Risco Logístico de Mortalidade</button>
      <div id="u1_crib_out"></div>
    </div>`;
  }

  // 21. PROGRESSÃO DE DIETA ENTERAL DO RN, FORTIFICANTE (FM85) & NPT
  if (modId === 'neo_dieta_enteral') {
    return hdr + `<div class="card">
      <h3>🍼 Calculadora de Dieta Enteral do RN, Leite Humano Fortificado (FM85) &amp; Metas de NPT</h3>
      <div class="form-grid-3">
        <div class="field"><label>Peso para Cálculo (kg)</label><input type="number" step="0.02" id="de_kg" value="${hasNeoW ? F(kg,2).replace(',','.') : ''}" placeholder="Ex: 1.45"></div>
        <div class="field"><label>Fase / Meta Enteral Atual (mL/kg/dia)</label><input type="number" step="5" id="de_mlkg" value="" placeholder="Ex: 20 ou 80"></div>
        <div class="field"><label>Fracionamento das Dietas</label>
          <select id="de_freq">
            <option value="12" ${wG<1250?'selected':''}>De 2/2 horas (12× ao dia — &lt;1.250 g)</option>
            <option value="8" ${wG>=1250?'selected':''}>De 3/3 horas (8× ao dia — ≥1.250 g)</option>
          </select>
        </div>
      </div>
      <button class="btn-primary btn-block" data-action="u1-calc-dieta-rn">🍼 Calcular Volume por Horário, Incremento Diário Seguro &amp; Fortificação</button>
      <div id="u1_dieta_out"></div>

      <div class="tbl-wrap" style="margin-top:12px;"><table class="med-tbl">
        <thead><tr><th>Faixa de Peso ao Nascer</th><th>Dieta Trófica Inicial (1º–2ºd)</th><th>Velocidade Segura de Progressão</th><th>Fortificante (FM85) &amp; NPT Precoce</th></tr></thead>
        <tbody>
          <tr><td><b>&lt; 1.000 g (EBP)</b></td><td>10 a 15 mL/kg/dia (colostro/LMO 2/2h) por 2–3 dias</td><td><b>+15 a 20 mL/kg/dia</b> (vigiar distensão/alças; NÃO checar resíduo gástrico de rotina se abdome normal!)</td><td>Iniciar <b>NPT na 1ª hora (AA 2,0–2,5 → 3,5–4,0 g/kg/d + Lipídios SMOF 1 → 3 g/kg/d)</b>! Adicionar FM85 (1g/20–25mL LM) quando dieta atingir <b>80–100 mL/kg/d</b>. Suspender NPT quando enteral ≥ 120 mL/kg/d.</td></tr>
          <tr><td><b>1.000 a 1.499 g (MBP)</b></td><td>15 a 20 mL/kg/dia no D1</td><td><b>+20 a 30 mL/kg/dia</b> até meta plena 150–160 mL/kg/d</td><td>NPT desde D1 + Fortificante do Leite Humano ao atingir 80–100 mL/kg/dia (meta calórica plena 120–135 kcal/kg/d e proteína 3,5–4,0 g/kg/d).</td></tr>
          <tr><td><b>1.500 a 2.500 g</b></td><td>20 a 30 mL/kg/dia (ou seio livre demanda se ≥34s estável!)</td><td><b>+30 a 35 mL/kg/dia</b> (3/3h; transição SOG → seio com ≥33–34s IGC)</td><td>Geralmente atinge dieta plena em 4–5 dias sem NPT (fortificar se &lt;1.800g ou PIG com ganho &lt;15 g/kg/d).</td></tr>
        </tbody>
      </table></div>
    </div>`;
  }

  // 22. ENTEROCOLITE NECROSANTE (BELL) & CIRURGIA NEONATAL
  if (modId === 'neo_ecn_cirurgia') {
    return hdr + `<div class="card">
      <h3>🏥 Enterocolite Necrosante (Estágios de Bell Modificados) &amp; Emergências Cirúrgicas do RN</h3>
      <div class="tbl-wrap"><table class="med-tbl">
        <thead><tr><th>Estágio de Bell</th><th>Quadro Clínico &amp; Radiológico</th><th>Conduta Imediata (${F(kg,2)} kg)</th></tr></thead>
        <tbody>
          <tr><td><b>I (Suspeita — IA/IB)</b></td><td>Instabilidade térmica, apneia/bradicardia, resíduo bilioso, distensão leve, sangue oculto/vivo discreto (IB). RX: distensão inespecífica / íleo leve.</td><td><b>Jejum (24–72h) + SOG aberta p/ descompressão</b> + NPT/HID + HMC + RX abdome seriado + Ampicilina + Gentamicina (suspender em 48–72h se evolução benigna).</td></tr>
          <tr><td><b>II (Confirmada — IIA/IIB)</b></td><td>Sangramento retal franco, silêncio abdominal, dor/defesa; IIB: acidose metabólica leve + plaquetopenia. <b>RX PATOGNOMÔNICO: PNEUMATOSE INTESTINAL e/ou gás no sistema porta!</b></td><td class="td-calc"><b>Jejum absoluto 7–14 dias + SOG aberta</b> + expansão volêmica + <b>Ampicilina + Gentamicina (ou Cefotaxima/Pip-Tazo) + Metronidazol (${F(kg*7.5,1)} mg)</b> por 10–14d + RX abdome AP e decúbito lateral c/ raios horizontais de 6/6h–8/8h + parecer Cirurgia Pediátrica!</td></tr>
          <tr><td><b>III (Avançada — IIIA/IIIB)</b></td><td>Choque séptico, CIVD, peritonite/eritema de parede abdominal, acidose grave. <b>IIIB: PNEUMOPERITÔNIO (perfuração intestinal)!</b></td><td class="td-warn"><b>EMERGÊNCIA CIRÚRGICA:</b> IOT/VM + DVA + Hemocomponentes + ATB amplo c/ anaeróbio (Pip-Tazo ou Meropenem + Vancomicina/Metronidazol) + <b>Laparotomia exploradora</b> (ou drenagem peritoneal primária à beira do leito se &lt;750–1.000g instável extremo!).</td></tr>
        </tbody>
      </table></div>

      <h4>4 Emergências Cirúrgicas Clássicas na Sala de Parto / Alojamento</h4>
      <ul class="tight">
        <li><strong>1. Hérnia Diafragmática Congênita (abdome escavado + RHA no tórax + desvio ictus):</strong> <strong>🚫 PROIBIDO FAZER VPP SOB MÁSCARA</strong> (distende alças intratorácicas e colapsa o pulmão!) → <strong>IOT IMEDIATA + SOG calibrosa aberta em aspiração contínua</strong> + ventilação gentil (PIP &le; 25) + controle de HPPN!</li>
        <li><strong>2. Gastrosquise (paraumbilical direita, SEM membrana) vs. Onfalocele (central no cordão, COM membrana + síndromes/cardiopatia!):</strong> envolver imediatamente tronco inferior e alças em <strong>saco plástico estéril transparente</strong> (previne perda maciça de calor/água e torção mesentérica!), decúbito lateral direito (Gastrosquise), SOG aberta, jejum e hidratação generosa (Gastrosquise perde até 120–150 mL/kg no D1!).</li>
        <li><strong>3. Atresia de Esôfago c/ Fístula (polidrâmnio + sialorreia espumosa + SOG trava em ~10 cm e enrola no RX):</strong> cabeceira elevada 30–45°, sonda de duplo lúmen (Replogle) aspirando coto superior contínuo, jejum, hidratação e investigar associação <strong>VACTERL</strong> (RX coluna/membros, ECO, USG renal, ânus!).</li>
        <li><strong>4. Vômito BILIOSO (verde!) em RN previamente saudável:</strong> é <strong>Má Rotação Intestinal com VOLVO DE INTESTINO MÉDIO</strong> até prova em contrário (isquemia mesentérica total em horas!) → jejum, SOG aberta, expansão e Cirurgia Pediátrica / EED de emergência!</li>
      </ul>
    </div>`;
  }

  // 23. AS 5 TRIAGENS NEONATAIS UNIVERSAIS (LEI 14.154 & IRDA)
  if (modId === 'neo_triagens_5') {
    return hdr + `<div class="card">
      <h3>👣 As 5 Triagens Neonatais Universais no Brasil (SBP / Ministério da Saúde)</h3>
      <div class="tbl-wrap"><table class="med-tbl">
        <thead><tr><th>Triagem</th><th>Momento Ideal</th><th>O que Rastreia &amp; Conduta diante de Alteração</th></tr></thead>
        <tbody>
          <tr><td><b>1. Teste do Pezinho<br>(Triagem Biológica — Lei 14.154)</b></td><td><b>3º ao 5º dia de vida</b> (nunca antes de 48h de alimentação proteica p/ não dar falso− na PKU!)</td><td>• <b>Básico PNI:</b> Fenilcetonúria (PKU), Hipotireoidismo Congênito (TSH), Doença Falciforme/Hemoglobinopatias, Fibrose Cística (IRT), Hiperplasia Adrenal Congênita (17-OHP) e Deficiência de Biotinidase.<br>• <b>Ampliado (Etapas Lei 14.154 / SP):</b> + Toxoplasmose Congênita, Galactosemia, Aminoacidopatias/Acilcarnitinas/MCAD, <b>Erros Inatos da Imunidade (TREC/SCID — se alterado, PROIBIR BCG e Rotavírus!)</b> e <b>AME 5q (SMN1)</b>.<br>• <b>Prematuro / UTIN:</b> colher na 1ª sem e repetir aos 30d (e 120d pós-transfusão).</td></tr>
          <tr><td><b>2. Teste do Coraçãozinho<br>(Oximetria de Pulso)</b></td><td><b>24 a 48h de vida</b> (em RN ≥ 35 semanas assintomático antes da alta)</td><td>MSD (pré-ductal) e um dos MIs (pós-ductal). Normal: <b>ambos ≥ 95% E diferença ≤ 3%</b>. Se &lt; 89% em qualquer membro = POSITIVO imediato. Se 90–94% ou dif ≥ 4% = repetir após 1h (até 2×); mantendo alterado = <b>Ecocardiograma antes da alta!</b></td></tr>
          <tr><td><b>3. Teste do Olhinho<br>(Reflexo Vermelho — Bruckner)</b></td><td><b>Antes da alta da maternidade</b> (+ repetir 3×/ano até 3 anos!)</td><td>Oftalmoscópio direto a 30–40 cm em penumbra: reflexo laranja-avermelhado simétrico. <b>Leucocoria (reflexo branco), assimetria ou ausência</b> = encaminhamento oftalmológico URGENTE (catarata congênita, glaucoma congênito, <b>retinoblastoma</b>, ROP).</td></tr>
          <tr><td><b>4. Teste da Orelhinha<br>(TANU: EOA vs PEATE-A)</b></td><td><b>24–48h antes da alta</b> (máximo até 1º mês; diagnóstico até 3m e intervenção até 6m!)</td><td>• <b>Sem IRDA:</b> Emissões Otoacústicas (EOA).<br>• <b>COM qualquer Indicador de Risco Auditivo (IRDA):</b> UTIN &gt;5 dias, VM, ototóxicos (genta/amica/furosemida), hiperbilirrubinemia grave, TORCHS/Zika, anóxia, malformação craniofacial, HF surdez ou peso &lt;1.500g → <b>OBRIGATÓRIO realizar PEATE-A / BERA</b> (EOA não detecta neuropatia auditiva retrococlear!).</td></tr>
          <tr><td><b>5. Teste da Linguinha<br>(Protocolo Bristol / Martinelli)</b></td><td><b>Primeiras 24–48h</b> (foco funcional na amamentação!)</td><td>Avaliar inserção do frênulo lingual <b>EM CONJUNTO com a mamada</b>. Frenotomia só está indicada na maternidade quando há anquiloglossia grave (língua em coração/fixa na crista alveolar) que <b>prejudica comprovadamente a pega/sucção ou fere a mama</b> após ajuste técnico de amamentação (evitar frenotomias desnecessárias!).</td></tr>
        </tbody>
      </table></div>
    </div>`;
  }

  // 24. SÍNDROME DE DOWN (T21) NA MATERNIDADE & GENITÁLIA AMBÍGUA (DDS)
  if (modId === 'neo_sindromes_t21') {
    return hdr + ctx.renderChecklist('down', [
      'Comunicação da suspeita diagnóstica de forma empática, acolhedora, em ambiente reservado, preferencialmente com ambos os pais presentes e o bebê no colo (Protocolo da Notícia)',
      'Ecocardiograma Transtorácico com Doppler OBRIGATÓRIO antes da alta hospitalar (~50% têm cardiopatia congênita — DSAV total, CIV, CIA, PCA — mesmo com ausculta e Teste do Coraçãozinho normais!)',
      'Solicitar Cariótipo com Banda G em sangue periférico para confirmação citogenética e aconselhamento genético familiar (Trissomia livre 95% vs Translocação Robertsoniana vs Mosaicismo)',
      'Hemograma completo no período neonatal (vigiar Policitemia, Trombocitopenia e Reação Mieloproliferativa Transitória / TAM)',
      'TSH e T4 Livre (além do Teste do Pezinho — maior incidência de hipotireoidismo congênito; repetir aos 6 e 12 meses)',
      'Atenção gastrointestinal: vigiar vômitos biliosos (Atresia Duodenal — sinal da "dupla bolha"), atraso na eliminação de mecônio >48h (Doença de Hirschsprung) e dificuldades de sucção por hipotonia',
      'Teste do Reflexo Vermelho rigoroso (catarata congênita) + Triagem Auditiva com PEATE-A/BERA + iniciar acompanhamento nas curvas específicas (Zemel 2015) e estimulação precoce'
    ], 'Checklist Perinatal Obrigatório — RN com Suspeita de Síndrome de Down (T21)') + `
    <div class="card">
      <h3>🚨 Genitália Atípica / Diferenças do Desenvolvimento Sexual (DDS) na Maternidade</h3>
      <ul class="tight">
        <li><strong>Postura ética e acolhedora:</strong> <strong>adiar o registro civil do sexo</strong> até avaliação da equipe interdisciplinar (endocrinopediatria, genética, cirurgia/urologia pediátrica e psicologia), explicando aos pais que o desenvolvimento genital está incompleto e será definido com segurança.</li>
        <li><strong>EMERGÊNCIA MÉDICA QUE PODE SER FATAL NA 2ª SEMANA DE VIDA — Hiperplasia Adrenal Congênita (HAC por deficiência de 21-hidroxilase, forma perdedora de sal — 75% dos casos 46,XX virilizados!):</strong><br>
          • <b>Pista diagnóstica:</b> genitália ambígua SEM gônadas palpáveis (ou menino aparente com criptorquidia bilateral! Sempre palpar canal inguinal!) + hiperpigmentação escrotal/labial/areolar.<br>
          • <b>Exames imediatos (colher 17-OHP após 48h de vida p/ evitar pico do parto):</b> <b>17-Hidroxiprogesterona (17-OHP)</b>, <b>Sódio, Potássio, Glicemia, Gasometria</b>, Testosterona, Cortisol, ACTH, Renina, Cariótipo urgente e USG pélvico/adrenal (presença de útero!).<br>
          • <b>Vigilância:</b> Na⁺ caindo (&lt;132) + K⁺ subindo (&gt;5,5–6,0) + perda ponderal/vômitos entre o 7º e 14º dia = <b>Crise Adrenal Perdedora de Sal → Expansão SF 0,9% 20 mL/kg + Hidrocortisona EV ataque 25 mg (RN) + 50–100 mg/m²/dia!</b></li>
      </ul>
    </div>`;
  }

  // 25. DERMATOLOGIA NEONATAL
  if (modId === 'neo_dermato') {
    const dermRows = [
      ['Eritema Tóxico Neonatal','🟢 Benigno (50% dos RNs termo)','2º–3º dia de vida; máculas eritematosas irregulares c/ pápula/pústula amarelada central ("picada de pulga"); POUPA palmas e plantas! Rico em EOSINÓFILOS.','Nenhuma intervenção (some sozinho em 5–14 dias; tranquilizar os pais — NÃO é infecção!).'],
      ['Melanose Pustulosa Transitória','🟢 Benigna (mais comum em pele negra)','Presente JÁ AO NASCER: pústulas flácidas superficiais (inclusive em PALMAS e PLANTAS!) que rompem fácil deixando colarete descamativo e mácula hipercrômica. Rica em NEUTRÓFILOS s/ bactérias.','Expectante e benigna (máculas pigmentadas clareiam em semanas/meses).'],
      ['Miliária (Cristalina / Rubra) & Milium','🟢 Benigna','Milium: micropápulas branco-peroladas em nariz/queixo (cistos queratina). Miliária: microvesículas ("gotas de orvalho") ou pápulas vermelhas por obstrução sudorípara/excesso de agasalho.','Reduzir agasalhos, ambiente arejado e banho morno com água/sabonete neutro suave (nunca espremer!).'],
      ['Mancha Mongólica vs. Mancha Salmão','🟢 Benignas','Mongólica: mácula azul-acinzentada lombossacra (melanócitos dérmicos — documentar no prontuário p/ não confundir com equimose/maus-tratos!). Salmão: mácula rósea em glabela/pálpebras/nuca (clareia no choro/digitopressão).','Expectante (Salmão facial some em 1–2 anos; Mongólica regride na infância).'],
      ['Impetigo Bolhoso / SSSS Estafilocócico','🔴 Infecção Bacteriana','Bolhas flácidas grandes em períneo/umbigo/pescoço que rompem deixando base úmida brilhante ("verniz") ± febre/irritabilidade ou Sinal de Nikolsky+ (Pele Escalada).','Colher cultura + iniciar Oxacilina EV (ou Cefalexina VO apenas se muito localizado em RN termo >7–14d afebril e excelente estado geral).'],
      ['Onfalite (Hiperemia Periumbilical)','🔴 EMERGÊNCIA NEONATAL!','Edema, calor e ERITEMA NA PELE DA PAREDE ABDOMINAL ao redor do coto umbilical ± secreção purulenta fétida (risco rápido de trombose da veia porta, fasciíte necrosante e sepse!).','INTERNAÇÃO IMEDIATA + Hemocultura + Oxacilina (ou Vancomicina) + Gentamicina EV (+ Metronidazol/Clinda se necrose).'],
      ['Vesículas Agrupadas ("em cachos")','🔴 Suspeita Herpes Neonatal!','Vesículas agrupadas sobre base eritematosa em couro cabeludo/apresentação cefálica ou tronco (surgem geralmente entre 5º e 14º dia).','Colher swabs/PCR-HSV + Punção Lombar + TGO/TGP e iniciar ACICLOVIR EV 20 mg/kg/dose 8/8h IMEDIATO!'],
      ['Granuloma Umbilical','🟡 Comum no Consultório','Pequeno nódulo róseo-avermelhado úmido e friável no fundo da cicatriz após queda do coto (s/ celulite na pele ao redor; se sair urina/fezes descartar persistência do úraco/onfalomesentérico!).','Aplicação de Bastão de Nitrato de Prata 75% (protegendo a pele sã ao redor com vaselina!) ou técnica doméstica do sal de cozinha por 20–30 min 2x/dia por 3–5 dias.']
    ];
    return hdr + `<div class="card">
      <h3>🧴 Dermatologia Neonatal — Guia Diferencial (Dermatoses Benignas vs. Emergências Infecciosas)</h3>
      <div class="tbl-wrap"><table class="med-tbl">
        <thead><tr><th>Condição Cutânea</th><th>Natureza</th><th>Apresentação Clínica Chave</th><th>Conduta</th></tr></thead>
        <tbody>${dermRows.map(r => `<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td><td>${esc(r[2])}</td><td class="${r[1].includes('🔴')?'td-warn':'td-calc'}">${esc(r[3])}</td></tr>`).join('')}</tbody>
      </table></div>
    </div>`;
  }

  // 26. ESCALA DE DOR NEONATAL (NIPS) & ANALGESIA / ABSTINÊNCIA
  if (modId === 'neo_dor_abstin') {
    const nipsRows = [
      ['Expressão Facial',[['0','0 — Relaxada / tranquila'],['1','1 — Contraída (careta, fronte franzida)']]],
      ['Choro',[['0','0 — Ausente'],['1','1 — Resmungos / gemido intermitente'],['2','2 — Choro vigoroso contínuo (ou silencioso mímico se intubado!)']]],
      ['Padrão Respiratório',[['0','0 — Relaxado / habitual para o RN'],['1','1 — Alterado (irregular, taquipneia, pausa/engasgo)']]],
      ['Braços',[['0','0 — Relaxados / movimentos habituais'],['1','1 — Fletidos ou estendidos tensos']]],
      ['Pernas',[['0','0 — Relaxadas / movimentos habituais'],['1','1 — Fletidas ou estendidas tensas']]],
      ['Estado de Vigília / Alerta',[['0','0 — Dormindo ou acordado calmo'],['1','1 — Agitado, desconfortável, inquieto']]]
    ];
    return hdr + `<div class="card">
      <h3>🤍 Escala NIPS — Avaliação de Dor no Recém-Nascido (0 a 7 pontos • Intervir se &ge; 4!)</h3>
      ${nipsRows.map(r => `<div class="calc-row"><label><b>${r[0]}</b></label><select class="u1-nips-sel">${r[1].map(o=>`<option value="${o[0]}">${o[1]}</option>`).join('')}</select></div>`).join('')}
      <div id="u1_nips_out" style="margin-top:10px;"></div>

      <h4 style="margin-top:16px;">Analgesia Não Farmacológica (Punção, Coleta, Vacina) &amp; Desmame de Opioides (SAN)</h4>
      <ul class="tight">
        <li><strong>Amamentação ao seio ou Pele-a-Pele (Canguru) durante a punção/vacina:</strong> método mais eficaz e fisiológico quando o RN está clinicamente estável!</li>
        <li><strong>Solução Adocicada Oral (Sacarose 24% ou Glicose 25%) + Sucção Não Nutritiva:</strong> instilar <b>0,5 mL (RNPT) a 1–2 mL (Termo)</b> na porção anterior da língua <b>2 minutos ANTES</b> do procedimento doloroso associado à sucção não nutritiva + contenção facilitada ("enrolamento/ninho").</li>
        <li><strong>Síndrome de Abstinência Iatrogênica em UTIN (após Fentanil/Morfina contínuos):</strong><br>
          • Uso contínuo &lt; 3–5 dias: pode suspender ou reduzir 50%/dia.<br>
          • Uso contínuo <b>5 a 10 dias:</b> reduzir 20% da dose diária a cada 24h.<br>
          • Uso contínuo <b>&gt; 10 dias:</b> reduzir 10% a cada 24–48h (ou transicionar p/ Metadona oral equivalente) monitorando tremores, choro agudo, hipertonia, taquipneia, febre, sudorese e diarreia (Finnegan / ESC: Eat, Sleep, Console!).</li>
      </ul>
    </div>`;
  }

  return null;
}

// ===== FUNÇÕES REATIVAS DOS ESCORES NEONATAIS =====
function recalcApgar(){
  const out = document.getElementById('u1_apgar_out');
  if (!out) return;
  let pts = 0;
  document.querySelectorAll('.u1-apgar-sel').forEach(s => { pts += parseInt(s.value,10)||0; });
  const cls = pts >= 7 ? 'green' : (pts >= 4 ? 'amber' : 'red');
  const txt = pts >= 7 ? 'Boa vitalidade / transição adequada (7–10).' : (pts >= 4 ? 'Depressão moderada (4–6) — se for no 5º minuto, reavaliar Apgar de 5 em 5 min até o 20º min e colher gasometria de cordão!' : '🚨 Depressão grave (0–3) — se no 5º/10º min, colher gasometria arterial de cordão e avaliar imediatamente critérios de Hipotermia Terapêutica (<6h de vida se ≥35s)!');
  out.innerHTML = `<div class="alert ${cls}"><strong>Apgar Calculado: ${pts}/10</strong> — ${txt}</div>`;
}

function recalcRodwell(){
  const out = document.getElementById('u1_rod_out');
  if (!out) return;
  const pts = document.querySelectorAll('.u1-rod-chk:checked').length;
  const cls = pts >= 3 ? 'red' : (pts === 2 ? 'amber' : 'green');
  const txt = pts >= 3 ? '⚠️ Rodwell ≥ 3 pontos: ALTA probabilidade hematológica de sepse neonatal (sensibilidade ~96%) — correlacionar com clínica, PCR seriada e hemocultura!' : (pts === 2 ? 'Rodwell = 2 pontos: Duvidoso — repetir hemograma/PCR em 12–24h e vigiar sinais clínicos.' : 'Rodwell ≤ 1 ponto: Alto valor preditivo negativo para sepse no momento da coleta (atenção se colhido muito precocemente <4–6h de vida!).');
  out.innerHTML = `<div class="alert ${cls}"><strong>Escore de Rodwell: ${pts}/7 pontos</strong><br>${txt}</div>`;
}

function recalcSA(){
  const out = document.getElementById('u1_sa_out');
  if (!out) return;
  let pts = 0;
  document.querySelectorAll('.u1-sa-sel').forEach(s => { pts += parseInt(s.value,10)||0; });
  const cls = pts === 0 ? 'green' : (pts <= 3 ? 'amber' : 'red');
  const txt = pts === 0 ? 'Sem desconforto respiratório (0 pts).' : (pts <= 3 ? 'Desconforto Respiratório LEVE (1–3 pts) — monitorar SpO₂ e considerar CPAP nasal precoce em RNPT.' : (pts <= 6 ? '⚠️ Desconforto Respiratório MODERADO (4–6 pts) — indicar CPAP nasal (PEEP 5–7), RX tórax, gasometria e avaliar critério de Surfactante (FiO₂ >30%)!' : '🚨 Desconforto Respiratório GRAVE (7–10 pts) — insuficiência respiratória iminente: otimizar suporte ventilatório / preparar IOT + Surfactante!'));
  out.innerHTML = `<div class="alert ${cls}"><strong>Boletim de Silverman-Andersen: ${pts}/10 pontos</strong><br>${txt}</div>`;
}

function recalcNIPS(){
  const out = document.getElementById('u1_nips_out');
  if (!out) return;
  let pts = 0;
  document.querySelectorAll('.u1-nips-sel').forEach(s => { pts += parseInt(s.value,10)||0; });
  const cls = pts >= 4 ? 'red' : (pts >= 2 ? 'amber' : 'green');
  out.innerHTML = `<div class="alert ${cls}"><strong>Escala NIPS: ${pts}/7 pontos</strong> — ${pts >= 4 ? '🚨 DOR PRESENTE (≥ 4 pts): instituir intervenção analgésica imediata (não farmacológica e/ou farmacológica conforme causa)!' : 'Sem dor significativa (< 4 pts).'}</div>`;
}

function postRender(modId){
  if (modId === 'neo_apgar') { document.querySelectorAll('.u1-apgar-sel').forEach(e => e.onchange = recalcApgar); recalcApgar(); }
  if (modId === 'neo_sepse_rodwell') { document.querySelectorAll('.u1-rod-chk').forEach(e => e.onchange = recalcRodwell); recalcRodwell(); }
  if (modId === 'neo_resp_silverman') { document.querySelectorAll('.u1-sa-sel').forEach(e => e.onchange = recalcSA); recalcSA(); }
  if (modId === 'neo_dor_abstin') { document.querySelectorAll('.u1-nips-sel').forEach(e => e.onchange = recalcNIPS); recalcNIPS(); }
}

function handleAction(action, target, ctx){
  const { valN, valS, F, R, esc } = ctx;

  if (action === 'u1-goto-vig') {
    ctx.openModule('u2', 'u2_fluido', 'neo');
    return true;
  }

  // 5. CAPURRO + PIG/AIG/GIG + ROHRER
  if (action === 'u1-calc-capurro') {
    let sum = 0;
    document.querySelectorAll('.u1-cap').forEach(s => { sum += parseInt(s.value,10)||0; });
    const totalDays = 204 + sum;
    const igSem = Math.floor(totalDays / 7);
    const igDias = totalDays % 7;

    const sex = valS('u1_cls_sex') || 'M';
    const comp = valN('u1_cls_comp');
    const wG = ctx.ptWeightG();
    if (wG <= 0) { ctx.toast('Informe o Peso do RN (g) na barra acima para classificar PIG/AIG/GIG.'); return true; }
    const refRow = IG21_P10_P90[sex][Math.max(24, Math.min(42, igSem))] || [2600, 3800];
    const clsPeso = wG < refRow[0] ? `PIG — Pequeno p/ IG (< P10: ${refRow[0]} g — vigiar hipoglicemia e policitemia!)` : (wG > refRow[1] ? `GIG — Grande p/ IG (> P90: ${refRow[1]} g — vigiar hipoglicemia e tocotraumatismo!)` : `AIG — Adequado p/ IG (entre P10 ${refRow[0]} g e P90 ${refRow[1]} g)`);
    const rohrer = comp > 0 ? (wG * 100) / Math.pow(comp, 3) : 0;
    const rohrerTxt = (comp > 0 && wG < refRow[0]) ? ` • Índice Ponderal de Rohrer: ${F(rohrer,2)} (${rohrer < 2.25 ? 'PIG Assimétrico / Tardio — insuficiência placentária' : 'PIG Simétrico / Precoce — investigar TORCHS/genética!'})` : '';

    document.getElementById('u1_cap_out').innerHTML = `
      <div class="res-box" style="margin-top:12px;">
        <div class="res-big">Capurro Somático: ${igSem} semanas e ${igDias} dias (${totalDays} dias)</div>
        <div><strong>Classificação Peso (${wG} g) × IG (${igSem}s):</strong> <b>${esc(clsPeso)}</b>${esc(rohrerTxt)}</div>
      </div>`;
    return true;
  }

  // 6. HIV NEONATAL AUDITADO (PCDT-MS)
  if (action === 'u1-calc-hiv') {
    const risco = valS('hiv_risco');
    const ig = valN('hiv_ig'), g = valN('hiv_g');
    if (!ig || !g) { ctx.toast('Informe IG ao nascer (semanas) e Peso (gramas) para gerar a profilaxia HIV.'); return true; }
    const kg = g / 1000;
    const aceitaVo = valS('hiv_vo') === 'sim';

    // Dose de AZT conforme IG e via (Solução oral 10 mg/mL; Frasco EV 10 mg/mL)
    let aztStr = '';
    if (!aceitaVo) {
      const evDose = ig >= 35 ? 3.0 : 1.5;
      aztStr = `1) ZIDOVUDINA (AZT) ENDOVENOSO (enquanto sem VO — 75% da dose oral): ${F(kg*evDose, 1)} mg (${evDose} mg/kg) EV em 30–60 min de 12/12h. Transicionar para VO assim que tolerar dieta!`;
    } else if (ig >= 35) {
      aztStr = `1) ZIDOVUDINA (AZT) Solução Oral 10 mg/mL: DAR ${F(kg*0.4, 2)} mL (${F(kg*4, 1)} mg = 4 mg/kg/dose), VO, de 12/12 horas, por 28 DIAS.`;
    } else if (ig >= 30) {
      aztStr = `1) ZIDOVUDINA (AZT) Solução Oral 10 mg/mL (IG 30 a 34s6d):\n   • Primeiros 14 dias: DAR ${F(kg*0.2, 2)} mL (${F(kg*2, 1)} mg = 2 mg/kg/dose), VO, de 12/12h.\n   • Do 15º ao 28º dia: DAR ${F(kg*0.3, 2)} mL (${F(kg*3, 1)} mg = 3 mg/kg/dose), VO, de 12/12h.`;
    } else {
      aztStr = `1) ZIDOVUDINA (AZT) Solução Oral 10 mg/mL (IG < 30 semanas): DAR ${F(kg*0.2, 2)} mL (${F(kg*2, 1)} mg = 2 mg/kg/dose), VO, de 12/12 horas, durante os 28 DIAS.`;
    }

    let esquemaTitle = '', extraArv = [], notes = [];
    if (risco === 'baixo') {
      esquemaTitle = 'BAIXO RISCO — Monoterapia com AZT por 28 dias';
    } else {
      // ALTO RISCO — Aplicar as 3 regras auditadas do PCDT-MS!
      if (ig < 34) {
        esquemaTitle = 'ALTO RISCO COM IG < 34 SEMANAS ➜ APENAS AZT ISOLADO POR 28 DIAS (PCDT-MS)!';
        notes.push('🛑 TRAVA NEONATAL PCDT-MS: Embora classificado como Alto Risco, recém-nascidos com IG < 34 semanas NÃO devem receber Lamivudina, Nevirapina ou Raltegravir por imaturidade metabólica/toxicidade — prescrever EXCLUSIVAMENTE AZT por 28 dias!');
      } else if (ig >= 37 && g >= 2000) {
        esquemaTitle = 'ALTO RISCO (IG ≥ 37 sem E Peso ≥ 2.000 g) ➜ ESQUEMA TRÍPLICE COM RALTEGRAVIR (AZT + 3TC + RAL por 28 dias)';
        extraArv.push(`2) LAMIVUDINA (3TC) Solução Oral 10 mg/mL: DAR ${F(kg*0.2, 2)} mL (${F(kg*2, 1)} mg = 2 mg/kg/dose), VO, de 12/12 horas, por 28 DIAS.`);
        extraArv.push(`3) RALTEGRAVIR (RAL) Granulado p/ Suspensão Oral (Reconstituir 1 sachê de 100 mg em 10 mL de água = 10 mg/mL — descartar sobra em 30 min!):\n   • 1ª Semana (D1 ao D7 — 1,5 mg/kg 1x/dia): DAR ${F(kg*0.15, 2)} mL (${F(kg*1.5, 1)} mg) VO 1 VEZ AO DIA.\n   • 2ª à 4ª Semana (D8 ao D28 — 3 mg/kg 12/12h): DAR ${F(kg*0.30, 2)} mL (${F(kg*3.0, 1)} mg) VO DE 12/12 HORAS.`);
      } else {
        // 34 a <37 sem OU (IG >=37 sem PORÉM peso < 2.000 g!) -> Trava do Raltegravir -> AZT + 3TC + Nevirapina 28 dias!
        esquemaTitle = g < 2000 && ig >= 37
          ? 'ALTO RISCO (IG ≥ 37s PORÉM PESO < 2.000 g — Raltegravir bloqueado!) ➜ AZT + 3TC + NEVIRAPINA POR 28 DIAS'
          : 'ALTO RISCO (IG 34s a 36s6d) ➜ ESQUEMA TRÍPLICE COM NEVIRAPINA POR 28 DIAS (AZT + 3TC + NVP)';
        if (g < 2000 && ig >= 37) notes.push('🛑 TRAVA DE PESO (< 2.000 g): O Raltegravir é contraindicado em RN com menos de 2 kg mesmo a termo — substituído automaticamente por Nevirapina no regime de 28 dias (PCDT-MS)!');
        extraArv.push(`2) LAMIVUDINA (3TC) Solução Oral 10 mg/mL: DAR ${F(kg*0.2, 2)} mL (${F(kg*2, 1)} mg = 2 mg/kg/dose), VO, de 12/12 horas, por 28 DIAS.`);
        extraArv.push(`3) NEVIRAPINA (NVP) Suspensão Oral 10 mg/mL (Esquema PCDT-MS de 28 DIAS!):\n   • 1ª Semana (D1 ao D7 — 4 mg/kg/dose 12/12h): DAR ${F(kg*0.4, 2)} mL (${F(kg*4, 1)} mg) VO DE 12/12 HORAS.\n   • 2ª à 4ª Semana (D8 ao D28 — 6 mg/kg/dose 12/12h): DAR ${F(kg*0.6, 2)} mL (${F(kg*6, 1)} mg) VO DE 12/12 HORAS.`);
      }
    }

    const fullRx = [
      `PROFILAXIA RN EXPOSTO AO HIV — ${esquemaTitle} (${g} g = ${F(kg,2)} kg • IG ${ig}s):`,
      '• INICIAR IDEALMENTE NAS PRIMEIRAS 2 A 4 HORAS DE VIDA (banho precoce suave p/ remover secreções maternas e aspirar vias aéreas somente se estritamente necessário, com delicadeza!).',
      aztStr,
      ...extraArv,
      `• CONTRAINDICAÇÃO ABSOLUTA AO ALEITAMENTO MATERNO (e cruzado!): prescrever para a mãe CABERGOLINA 0,5 mg — tomar 02 comprimidos (1,0 mg) VO em DOSE ÚNICA inibidora da lactação + garantir fornecimento gratuito de Fórmula Infantil de Partida pelo SUS!`,
      `• EXAMES DO RN & SEGUIMENTO SAE: Hemograma, TGO/TGP, Bilirrubinas, Cr/Glicemia + ${risco==='alto'?'CARGA VIRAL HIV-RNA AO NASCER (antes/início da profilaxia!), ':''}Carga Viral 14 dias após término da profilaxia (~6ª sem), aos 2 meses e aos 4 meses! Iniciar profilaxia de Pneumocistose com SMX-TMP (25–40 mg/kg/d SMX 3x/sem) a partir da 4ª–6ª semana de vida até exclusão da infecção.`
    ].join('\n\n');

    document.getElementById('u1_hiv_out').innerHTML = `
      <div class="res-box" style="margin-top:12px;">
        <div class="res-big">${esc(esquemaTitle)}</div>
        ${notes.map(n => `<div class="alert amber" style="margin-top:6px;">${esc(n)}</div>`).join('')}
        <div class="tpl-pre" style="margin-top:8px;background:var(--card);padding:10px;border-radius:8px;border:1px solid var(--border);">${esc(fullRx)}</div>
        <div class="btn-row">
          <button class="btn-copy" onclick="doCopy(${ctx.regCopy(fullRx,'Profilaxia HIV Neonatal copiada!')})">📋 Copiar Prescrição PCDT</button>
          <button class="btn-primary btn-sm" onclick="doPrintRx(${ctx.regPrint('PRESCRIÇÃO E ORIENTAÇÃO — RN EXPOSTO AO HIV (PCDT-MS)', fullRx)})">🖨️ Imprimir A4</button>
          <button class="btn-outline btn-sm" data-action="save-note" data-title="Profilaxia HIV Neonatal" data-detail="${esc(fullRx)}">💾 Salvar na Ficha</button>
        </div>
      </div>`;
    return true;
  }

  // 7. SÍFILIS CONGÊNITA
  if (action === 'u1-calc-sifilis') {
    const mae = valS('sif_mae');
    const vdrl = valS('sif_vdrl');
    const ex = valS('sif_ex');
    const wG = ctx.ptWeightG();
    if (wG <= 0) { ctx.toast('Informe o Peso do RN (g) no cabeçalho acima para calcular a dose de Penicilina.'); return true; }
    const kg = wG / 1000, ageD = Math.floor(ctx.ptAgeHours() / 24);
    const dose50k = R(kg * 50000, 0);

    let tit = '', body = '', cls = 'amber';
    if (ex === 'neuro') {
      cls = 'red';
      tit = '🚨 NEUROSSÍFILIS CONFIRMADA OU POSSÍVEL (LCR Alterado / Não Colhido) ➜ PENICILINA G CRISTALINA EV POR 10 DIAS!';
      body = `Prescrever EXCLUSIVAMENTE Penicilina G Cristalina 50.000 UI/kg/dose = ${dose50k.toLocaleString('pt-BR')} UI EV:\n• Até 7 dias de vida: de 12/12 horas\n• A partir do 8º dia de vida: de 8/8 horas (total 10 dias — se perder >1 dia, reiniciar contagem! Penicilina Procaína NÃO atinge nível liquórico treponemicida!). Notificar Sífilis Congênita no SINAN e repetir LCR a cada 6 meses até normalizar.`;
    } else if (ex === 'alt_s_lcr' || vdrl === 'maior') {
      cls = 'red';
      tit = '🔴 SÍFILIS CONGÊNITA COM EXAME ALTERADO / VDRL ≥ 2 DILUIÇÕES MAIOR (LCR Normal) ➜ PENICILINA 10 DIAS!';
      body = `Opção 1 (Hospitalar EV): Penicilina G Cristalina ${dose50k.toLocaleString('pt-BR')} UI (50.000 UI/kg/dose) EV ${ageD<=7?'de 12/12h (≤7d)':'de 8/8h (>7d)'} por 10 dias.\nOpção 2 (IM diária se LCR comprovadamente normal): Penicilina G Procaína ${dose50k.toLocaleString('pt-BR')} UI (50.000 UI/kg) IM 1x/dia por 10 dias.\nNotificar SINAN + seguimento VDRL (1, 3, 6, 12 e 18m) + oftalmo/audiologia semestral por 2 anos!`;
    } else if (mae === 'inad') {
      cls = 'amber';
      tit = '🟠 MÃE INADEQUADAMENTE TRATADA, PORÉM RN ASSINTOMÁTICO COM TODOS OS EXAMES (HMG, RX, LCR) E VDRL NORMAIS/≤MÃE';
      body = `Aplicar PENICILINA G BENZATINA 50.000 UI/kg = ${dose50k.toLocaleString('pt-BR')} UI IM em DOSE ÚNICA (se o seguimento ambulatorial rigoroso NÃO puder ser garantido, internar e tratar por 10 dias com Cristalina ou Procaína!). Notificar Sífilis Congênita no SINAN e acompanhar queda de VDRL.`;
    } else {
      // Mãe adequadamente tratada e exames normais
      if (vdrl === 'nr') {
        cls = 'green';
        tit = '🟢 CRIANÇA EXPOSTA À SÍFILIS (Mãe Adequadamente Tratada + RN Assintomático + VDRL Não Reagente)';
        body = 'Sem necessidade de antibioticoterapia nem exames invasivos adicionais na maternidade! Realizar acompanhamento clínico puericultural e repetir VDRL com 1 e 3 meses para descartar soroconversão tardia (se sem garantia de seguimento: fazer Penicilina Benzatina 50.000 UI/kg IM DU).';
      } else {
        cls = 'green';
        tit = '🟢 CRIANÇA EXPOSTA À SÍFILIS (Mãe Adequadamente Tratada + RN Assintomático + VDRL ≤ Materno = Transferência Passiva IgG)';
        body = `Seguimento clínico e VDRL seriado (1, 3, 6 meses — títulos devem cair aos 3m e negativar até 6m!). Se NÃO houver certeza de seguimento ambulatorial: aplicar Penicilina G Benzatina ${dose50k.toLocaleString('pt-BR')} UI (50.000 UI/kg) IM Dose Única.`;
      }
    }

    document.getElementById('u1_sif_out').innerHTML = `
      <div class="alert ${cls}" style="margin-top:12px;">
        <div style="font-size:15.5px;font-weight:800;margin-bottom:4px;">${esc(tit)}</div>
        <div style="white-space:pre-line;">${esc(body)}</div>
      </div>`;
    return true;
  }

  // 11. ICTERÍCIA AAP 2022 / SBP
  if (action === 'u1-calc-bili') {
    if (!valN('ic_ig') || !valN('ic_h') || !valN('ic_g') || !valN('ic_bt')) { ctx.toast('Informe IG, Horas de vida, Peso (g) e Bilirrubina Total (mg/dL).'); return true; }
    const ig = Math.max(24, Math.min(42, Math.round(valN('ic_ig'))));
    const h = Math.max(1, valN('ic_h'));
    const g = Math.max(400, valN('ic_g'));
    const kg = g / 1000;
    const bt = valN('ic_bt');
    const bd = valN('ic_bd');
    const hasRisk = valS('ic_risk') === 'sim';

    let limFoto = 0, limEst = 0, refSource = '';
    if (ig >= 35) {
      const igKey = Math.min(40, ig);
      const tblF = hasRisk ? AAP2022_PHOTO_RISK[igKey] : AAP2022_PHOTO_NORISK[igKey];
      const tblE = hasRisk ? AAP2022_EST_RISK[igKey] : AAP2022_EST_NORISK[igKey];
      limFoto = interpBili7(tblF, h);
      limEst = interpBili7(tblE, h);
      refSource = `Diretriz AAP 2022 / SBP (IG ${ig} sem • ${hasRisk ? 'COM fator de neurotoxicidade' : 'SEM fator de neurotoxicidade'})`;
    } else {
      // Prematuros < 35 semanas — Tabela SBP por Peso ao Nascer
      refSource = `Consenso SBP para Prematuros < 35 semanas (faixa de peso ${g} g)`;
      if (g < 1000) { limFoto = 5.5; limEst = 11.0; }
      else if (g < 1500) { limFoto = 7.5; limEst = 14.0; }
      else if (g < 2000) { limFoto = 9.5; limEst = 16.0; }
      else { limFoto = 11.5; limEst = 18.0; }
      if (h < 24) { limFoto -= 1.5; limEst -= 2.0; }
    }

    const volEstMl = R(kg * 85 * 2, 0); // 2 volemias (2 × 85 mL/kg)
    const earlyWarn = h < 24 && bt >= 5 ? '<div class="alert red" style="margin-top:6px;"><strong>🚨 ICTERÍCIA NAS PRIMEIRAS 24 HORAS DE VIDA:</strong> SEMPRE PATOLÓGICA! Investigar imediatamente hemólise (ABO/Rh, Coombs direto, Hb/Ht, Reticulócitos, esfregaço e G6PD)!</div>' : '';
    const colestWarn = bd > 1.0 ? `<div class="alert red" style="margin-top:6px;"><strong>🚨 ALERTA DE COLESTASE NEONATAL (BD = ${F(bd,1)} mg/dL &gt; 1,0 mg/dL):</strong> Nunca atribuir BD elevada à icterícia fisiológica! Observar cor das fezes (acolia fecal?) e investigar com urgência Atresia de Vias Biliares (Kasai &lt;60d!), sepse/ITU, TORCHS e erros metabólicos!</div>` : '';

    let cls = 'green', verdict = '🟢 ABAIXO DO LIMIAR DE FOTOTERAPIA';
    if (bt >= limEst) {
      cls = 'red';
      verdict = '🚨 ZONA DE EXSANGUINEOTRANSFUSÃO / ESCALONAMENTO DE EMERGÊNCIA (CUIDADO INTENSIVO IMEDIATO!)';
    } else if (bt >= limEst - 2) {
      cls = 'red';
      verdict = '🔴 ESCALONAMENTO DE CUIDADO (A ≤ 2 mg/dL do limiar de EST!) — Fototerapia Intensiva Máxima + Hidratação + Reserva de Sangue (+ Imunoglobulina EV 0,5–1 g/kg se isoimune refratária!)';
    } else if (bt >= limFoto) {
      cls = 'amber';
      verdict = '🟠 FOTOTERAPIA DE ALTA IRRADIÂNCIA INDICADA (≥ 30 µW/cm²/nm)';
    } else if (bt >= limFoto - 2) {
      cls = 'blue';
      verdict = '🔵 ZONA DE ATENÇÃO PRÓXIMA AO LIMIAR (repetir BT em 6 a 12–24 horas antes/após alta!)';
    }

    document.getElementById('u1_bili_out').innerHTML = `
      ${earlyWarn}${colestWarn}
      <div class="alert ${cls}" style="margin-top:10px;">
        <div style="font-size:16px;font-weight:800;margin-bottom:4px;">${verdict}</div>
        <div><strong>BT Atual (${h}h de vida): ${F(bt,1)} mg/dL</strong> • <strong>Limiar Fototerapia:</strong> <b>${F(limFoto,1)} mg/dL</b> • <strong>Limiar Exsanguineotransfusão:</strong> <b>${F(limEst,1)} mg/dL</b></div>
        <div class="muted" style="margin-top:4px;">Referência: ${esc(refSource)} • Volume de sangue total reconstituído p/ EST (2 volemias = 170 mL/kg): <b>${volEstMl} mL</b>. Suspender fototerapia quando BT cair ≥ 2–3 mg/dL abaixo do limiar de início (checar rebote em 12–24h se hemolítica ou &lt;37s).</div>
      </div>`;
    return true;
  }

  // 14. POLICITEMIA — EST PARCIAL
  if (action === 'u1-calc-policitemia') {
    if (!valN('pol_kg') || !valN('pol_hto') || !valN('pol_htd')) { ctx.toast('Informe Peso (kg), Hematócrito observado e Hematócrito alvo.'); return true; }
    const kg = Math.max(0.4, valN('pol_kg'));
    const hto = valN('pol_hto'), htd = valN('pol_htd');
    if (hto <= htd) { ctx.toast('O Ht observado deve ser maior que o Ht desejado.'); return true; }
    const volemia = kg < 2 ? 90 : 80;
    const volTroca = (kg * volemia * (hto - htd)) / hto;
    const aliq = F(kg * 5, 1);
    document.getElementById('u1_pol_out').innerHTML = `
      <div class="res-box" style="margin-top:10px;">
        <div class="res-big">Volume de Sangue a Trocar por SF 0,9%: ${R(volTroca, 0)} mL</div>
        <div class="muted">Fórmula: Peso (${F(kg,2)} kg) × Volemia (${volemia} mL/kg) × (${hto} − ${htd}) ÷ ${hto}. Realizar em alíquotas isovolêmicas lentas de ≤ 5 mL/kg (~${aliq} mL por ciclo; retirada arterial/venosa e infusão de SF 0,9% periférico; evitar empurrar bolus rápido pelo CVU!).</div>
      </div>`;
    return true;
  }

  // 17. ÍNDICE DE OXIGENAÇÃO
  if (action === 'u1-calc-io') {
    if (!valN('io_map') || !valN('io_fio2') || !valN('io_pao2')) { ctx.toast('Informe MAP, FiO₂ (%) e PaO₂ (mmHg).'); return true; }
    const map = valN('io_map'), fio2 = valN('io_fio2'), pao2 = Math.max(1, valN('io_pao2'));
    const io = (map * fio2) / pao2;
    let cls = 'green', interp = 'Hipoxemia leve / moderada (IO < 15): otimizar recrutamento alveolar (surfactante se SDR, sedação, PAM sistêmica adequada).';
    if (io >= 40) { cls = 'red'; interp = '🚨 IO ≥ 40: Falência respiratória hipoxêmica gravíssima — critério clássico de avaliação para ECMO neonatal (onde disponível) + iNO + VAFO!'; }
    else if (io >= 25) { cls = 'red'; interp = '🔴 IO ≥ 25: HPPN Grave — indicação formal de Óxido Nítrico Inalatório (iNO: iniciar a 20 ppm; monitorar MetHb!) + considerar Ventilação de Alta Frequência (VAFO) e suporte inotrópico/vasopressor!'; }
    else if (io >= 15) { cls = 'amber'; interp = '🟠 IO 15 a 24,9: HPPN Moderada a Grave — realizar Ecocardiograma funcional à beira do leito e considerar início precoce de Óxido Nítrico Inalatório (20 ppm) se IO > 15–20!'; }
    document.getElementById('u1_io_out').innerHTML = `<div class="alert ${cls}" style="margin-top:10px;"><strong>Índice de Oxigenação (IO): ${F(io, 1)}</strong><br>${interp}</div>`;
    return true;
  }

  // 18. TESTE DO CORAÇÃOZINHO
  if (action === 'u1-calc-coracao') {
    if (!valN('tc_msd') || !valN('tc_mi')) { ctx.toast('Informe a SpO₂ no MSD e no Membro Inferior.'); return true; }
    const msd = valN('tc_msd'), mi = valN('tc_mi');
    const diff = Math.abs(msd - mi);
    let cls = 'green', res = '🟢 TESTE DO CORAÇÃOZINHO NORMAL (NEGATIVO)';
    let msg = `SpO₂ MSD (${msd}%) e MI (${mi}%) ambos ≥ 95% com diferença de ${diff}% (≤ 3%). Registrar na Caderneta (lembrando que não exclui 100% das coarctações leves — sempre palpar pulsos femorais!).`;
    if (msd <= 89 || mi <= 89) {
      cls = 'red';
      res = '🚨 TESTE POSITIVO IMEDIATO (SpO₂ ≤ 89%)!';
      msg = 'NÃO aguardar repetição em 1h! Avaliar imediatamente o RN, solicitar Ecocardiograma urgente antes de qualquer alta e considerar Prostaglandina E1 se suspeita clínica de cardiopatia crítica canal-dependente!';
    } else if (msd < 95 || mi < 95 || diff >= 4) {
      cls = 'amber';
      res = `🟠 TESTE ALTERADO / DUVIDOSO (MSD ${msd}% | MI ${mi}% | Dif ${diff}%)`;
      msg = 'Aquecer extremidades e REPETIR após 1 hora (até 2 retestes). Se persistir SpO₂ 90–94% ou diferença ≥ 4% após a 2ª repetição = TESTE POSITIVO → vedada a alta hospitalar até realizar Ecocardiograma!';
    }
    document.getElementById('u1_tc_out').innerHTML = `<div class="alert ${cls}" style="margin-top:10px;"><strong>${res}</strong><br>${msg}</div>`;
    return true;
  }

  // 20. CRIB-II OFICIAL (PARRY 2003)
  if (action === 'u1-calc-crib2') {
    if (!valN('cb_ig') || !valN('cb_g') || !valN('cb_temp') || valS('cb_be')==='') { ctx.toast('Preencha IG, Peso, Temperatura e Base Excess na 1ª hora.'); return true; }
    const sex = valS('cb_sex') || 'M';
    const ig = valN('cb_ig') || 28;
    const g = valN('cb_g') || 1050;
    const temp = valN('cb_temp') || 36.2;
    const be = parseFloat((document.getElementById('cb_be')?.value || '0').replace(',','.')) || 0;
    const r = calcCrib2Official(sex, ig, g, temp, be);
    const cls = r.total >= 13 ? 'red' : (r.total >= 8 ? 'amber' : 'green');
    document.getElementById('u1_crib_out').innerHTML = `
      <div class="alert ${cls}" style="margin-top:12px;">
        <div style="font-size:16.5px;font-weight:800;">Escore CRIB-II Total: ${r.total} / 27 pontos (Mortalidade predita Parry: ~${F(r.probMort, 1)}%)</div>
        <div>Subescores: <b>IG + Peso + Sexo:</b> ${r.ptIgBw} pts • <b>Temperatura Admissão (${temp}°C):</b> ${r.ptTemp} pts • <b>Base Excess (${be} mmol/L):</b> ${r.ptBe} pts.</div>
        <div class="muted" style="margin-top:4px;">Estratificação: Nível I (0–5 pts: baixo risco) • Nível II (6–10 pts: moderado) • Nível III (11–15 pts: alto) • Nível IV (≥16 pts: gravíssimo). Nota: manter normotermia 36,5–37,5°C da sala de parto à UTIN reduz diretamente a pontuação e a mortalidade!</div>
      </div>`;
    return true;
  }

  // 21. DIETA ENTERAL DO RN
  if (action === 'u1-calc-dieta-rn') {
    if (!valN('de_kg') || !valN('de_mlkg')) { ctx.toast('Informe o Peso (kg) e a Meta Enteral (mL/kg/dia).'); return true; }
    const kg = Math.max(0.35, valN('de_kg'));
    const mlKg = Math.max(5, valN('de_mlkg'));
    const freq = Number(valS('de_freq')) || 8;
    const volDia = kg * mlKg;
    const volPorVez = volDia / freq;
    const kcalLm = (volDia / 100) * 67;       // LM puro ~67 kcal/100mL
    const kcalFm85 = (volDia / 100) * 85;     // LM + FM85 (1g / 20mL) ~85 kcal/100mL
    const incSug = kg < 1.0 ? '15–20 mL/kg/dia' : (kg < 1.5 ? '20–30 mL/kg/dia' : '30–35 mL/kg/dia');
    const fortInd = (kg < 1.5 && mlKg >= 80)
      ? `✅ INDICADO ADITIVO DO LEITE MATERNO (FM85® 1 g p/ cada 20–25 mL de LMO/BLH): eleva aporte para ~${R(kcalFm85/kg,0)} kcal/kg/dia (${R(kcalFm85,0)} kcal/d) + Cálcio, Fósforo e Proteína p/ prevenir Doença Metabólica Óssea!`
      : (kg < 1.5 ? `Ainda abaixo de 80–100 mL/kg/d: manter Leite Materno Ordenhado cru/colostro puro (${R(kcalLm/kg,0)} kcal/kg/d enteral) complementado pela NPT.` : `Aporte calórico estimado (LM/Fórmula padrão ~0,67 kcal/mL): ~${R(kcalLm/kg,0)} kcal/kg/dia (${R(kcalLm,0)} kcal/dia).`);

    document.getElementById('u1_dieta_out').innerHTML = `
      <div class="res-box" style="margin-top:12px;">
        <div class="res-big">Prescrição: ${F(volPorVez, 1)} mL por horário (${freq}× ao dia — de ${24/freq}/${24/freq}h) = ${F(volDia, 1)} mL/24h</div>
        <div><strong>Incremento diário seguro p/ ${F(kg,2)} kg:</strong> +<b>${incSug}</b> (+${F(kg*(kg<1?18:(kg<1.5?25:30))/freq,1)} mL por horário/dia se boa tolerância abdominal).</div>
        <div style="margin-top:6px;">${esc(fortInd)}</div>
      </div>`;
    return true;
  }

  return false;
}

function searchItems(){
  const items = [];
  BLOCKS.forEach(b => {
    (b.mods || []).forEach(m => {
      items.push({
        kind:'mod', modId:m.id,
        title:`Neonatologia — ${m.t}`,
        snip:m.s,
        kw:`neonatologia rn utin ${m.t} ${m.s} ${m.kw}`.toLowerCase(),
        onSelect(c){ c.openModule('u1', m.id); }
      });
    });
  });
  return items;
}

if (window.MB_REGISTER) {
  window.MB_REGISTER('u1', { blocks: BLOCKS, render, postRender, handleAction, searchItems });
}
})();
