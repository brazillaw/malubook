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
  const autoInj = kg < 7.5
    ? 'Autoinjetor: em <7,5 kg avaliar ampola/seringa graduada com alergista (ou caneta 0,15 mg entre 7,5 e 25 kg $).'
    : (kg < 25 ? 'ADRENALINA AUTOINJETORA 0,15 MG (EpiPen Jr® $) — 02 canetas (portar sempre consigo).' : 'ADRENALINA AUTOINJETORA 0,30 MG (EpiPen® $) — 02 canetas (portar sempre consigo).');

  const rxAlta = isAd
    ? `ALTA PÓS-ANAFILAXIA (ADULTO):\n1) PREDNISONA 20 MG (SUS) --------------------------------------------------- 06 A 10 CPS\n   TOMAR 02 COMPRIMIDOS (40 MG), VIA ORAL, PELA MANHÃ, POR 3 A 5 DIAS.\n2) LORATADINA 10 MG (SUS) --------------------------------------------------- 05 CPS\n   TOMAR 01 COMPRIMIDO, VIA ORAL, 1X/DIA, POR 05 DIAS.\n3) ${autoInj}\nORIENTAÇÕES:\n- EVITAR ESTRITAMENTE O ALÉRGENO SUSPEITO E PORTAR CARTÃO DE IDENTIFICAÇÃO DE ALERGIA GRAVE.\n- ATENÇÃO À REAÇÃO BIFÁSICA NAS PRÓXIMAS 24–72H: SE RETORNO DE PLACAS, INCHAÇO LABIAL/LÍNGUA, ROUQUIDÃO, CHIADO OU TONTURA, RETORNAR IMEDIATAMENTE AO PRONTO-SOCORRO / LIGAR 192!\n- ENCAMINHAMENTO AO ALERGISTA / IMUNOLOGISTA.`
    : `ALTA PÓS-ANAFILAXIA (PEDIATRIA — ${F(kg,1)} kg):\n1) PREDNISOLONA SOLUÇÃO ORAL 3 MG/ML (SUS) ---------------------------------- 01 FRASCO\n   DAR ${F(Math.min(20, kg/3),1)} ML (1 MG/KG), VIA ORAL, 1X/DIA PELA MANHÃ, POR 3 A 5 DIAS.\n2) ${P.idadeAnos < 2 ? `HIDROXIZINA XAROPE 2 MG/ML ($): DAR ${F(Math.min(12.5, kg*0.5/2),1)} ML DE 8/8H POR 5 DIAS` : `LORATADINA XAROPE 1 MG/ML (SUS): DAR ${kg<30?'5 ML':'10 ML'} VO 1X/DIA POR 5 DIAS`}.\n3) ${autoInj}\nORIENTAÇÕES:\n- EXCLUSÃO TOTAL DO ALÉRGENO SUSPEITO + PLANO DE AÇÃO POR ESCRITO PARA CASA E ESCOLA.\n- RETORNO IMEDIATO AO PS SE RECIDIVA DE SINTOMAS NAS PRÓXIMAS 24–72H (REAÇÃO BIFÁSICA). ENCAMINHAMENTO AO ALERGISTA PEDIÁTRICO.`;

  return `
    <div class="pills">
      <button class="pill ${isAd?'active':''}" data-subtab="u4_anafilaxia:ad">🩺 Anafilaxia Adulto (${F(A.kg,1)} kg)</button>
      <button class="pill ${!isAd?'active':''}" data-subtab="u4_anafilaxia:ped">🧸 Anafilaxia Pediátrica (${F(P.kg,P.kg<5?2:1)} kg)</button>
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
            ? `6 amp (6 mL) + 94 mL SF = 60 mcg/mL → iniciar 0,05–0,1 mcg/kg/min (<b>${F(0.05*kg*60/60,1)} a ${F(0.1*kg*60/60,1)} mL/h</b>)`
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
          <div class="field"><label>Peso do Paciente (kg)</label><input type="number" step="0.5" id="ca_kg" value="${P.kg || 20}"></div>
          <div class="field"><label>Tempo desde a Ingestão (horas)</label><input type="number" step="0.25" min="0" id="ca_horas" value="1"></div>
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
            <li><b>Pediatria (${F(P.kg,1)} kg):</b> <b>Gluconato de Cálcio 10% — 0,5 a 1 mL/kg = ${F(Math.min(20,P.kg*0.6),1)} a ${F(Math.min(20,P.kg*1),1)} mL</b> (máx 20 mL) diluído 1:1 em SF 0,9%, EV lento em 5–10 min (parar se bradicardia!).</li>
          </ul>
        </div>

        <div class="met-step shift">
          <h4>PASSO 2 — Shift Intracelular de Potássio (Ação em 15–30 min • Dura 2–4h)</h4>
          <ul>
            <li><b>Solução Polarizante Adulto:</b> <b>Insulina Regular 10 UI</b> (reduzir p/ <b>5 UI se DRC/ClCr &lt;30</b> pelo alto risco de hipoglicemia tardia!) + <b>100 mL de Glicose 50%</b> (= 50 g glicose; ou 500 mL SG 10%) EV em 15–30 min. Checar HGT 1h, 2h e 4h após!</li>
            <li><b>Solução Polarizante Pediátrica (${F(P.kg,1)} kg):</b> <b>Insulina Regular 0,1 UI/kg (${F(Math.min(10,P.kg*0.1),1)} UI)</b> + <b>SG 10% 5 mL/kg (${R(Math.min(250,P.kg*5),0)} mL = 0,5 g/kg glicose)</b> EV em 30 min.</li>
            <li><b>Beta-2 Agonista Inalatório em Dose Alta (AUDITADO):</b><br>
              • <b>Adulto:</b> Nebulização com <b>SALBUTAMOL solução 5 mg/mL: 10 a 20 mg (2 a 4 mL = 40 a 80 gotas em 4 mL SF)</b> OU <b>Salbutamol Spray 100 mcg: 10 a 20 jatos</b> com espaçador.<br>
              • <b>Pediatria (${F(P.kg,1)} kg):</b> Salbutamol Spray 100 mcg <b>${Math.max(4,Math.min(12,R(P.kg/2,0)))} jatos</b> c/ espaçador (ou NBZ Salbutamol 5mg/mL: &lt;25kg 2,5 mg [0,5 mL = 10 gts]; &ge;25kg 5 mg [1 mL = 20 gts]).<br>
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
            • <b>Veia Periférica Adulto (conc. máx 40 mEq/L • vel. máx 10 mEq/h):</b> diluir <b>7,8 mL de KCl 19,1% (20 mEq)</b> em <b>500 mL de SF 0,9%</b> (evitar SG pois insulina endógena baixa ainda mais o K⁺ inicialmente!) e correr em 2 a 4 horas.<br>
            • <b>Acesso Central c/ Monitor Contínuo:</b> até 60–80 mEq/L (vel. máx 20 mEq/h em BI).<br>
            • <b>Pediatria (${F(P.kg,1)} kg):</b> 0,5 mEq/kg = <b>${F(Math.min(20,P.kg*0.5),1)} mEq (${F(Math.min(20,P.kg*0.5)/2.56,2)} mL de KCl 19,1%)</b> diluído em pelo menos <b>${R(Math.max(50,(Math.min(20,P.kg*0.5)/40)*1000),0)} mL de SF 0,9%</b> (≤40 mEq/L periférico) para correr em 1 a 2 horas em BI com monitorização cardíaca!</li>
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
          <div class="field"><label>Peso (kg)</label><input type="number" step="0.5" id="na3_kg" value="${A.kg}"></div>
          <div class="field"><label>Sódio Atual (mEq/L)</label><input type="number" step="1" id="na3_atual" value="114"></div>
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
          <thead><tr><th>Janela Temporal</th><th>Conduta Adulto (${F(A.kg,0)} kg)</th><th>Conduta Pediátrica / Neonatal (${F(P.kg,1)} kg)</th></tr></thead>
          <tbody>
            <tr>
              <td><b>0 a 5 min<br>(Estabilização)</b></td>
              <td>ABC, decúbito lateral, O₂ MNR 15 L/min, acesso venoso, <b>HGT IMEDIATO</b> (se &lt;70: Tiamina 100 mg + 40 mL Glicose 50% EV!).</td>
              <td>ABC, O₂, <b>HGT IMEDIATO</b> (se hipoglicemia: RN 2 mL/kg SG10% = <b>${F(P.kg*2,1)} mL</b> | Ped 5 mL/kg SG10% = <b>${R(Math.min(250,P.kg*5),0)} mL</b>). Checar Ca²⁺/Na⁺.</td>
            </tr>
            <tr>
              <td><b>5 a 10 min<br>(1ª Linha — BZD)</b></td>
              <td class="td-calc">• Com acesso EV: <b>Diazepam 10 mg (2 mL) EV lento puro</b> (repetir +10 mg após 5 min se persistir)<br>• Sem acesso EV: <b>Midazolam 10 mg (2 mL da amp 5mg/mL) IM vasto lateral</b> (dose única).</td>
              <td class="td-calc">${P.isNeo
                ? `<b>⚠️ NEONATO (&le;28d):</b> Pular BZD como 1ª linha → fazer <b>FENOBARBITAL 20 mg/kg = ${R(P.kg*20,0)} mg (${F(P.kg*20/100,2)} mL da amp 100mg/mL)</b> EV lento em 15–20 min!`
                : `• Com EV: <b>Diazepam 0,2–0,3 mg/kg = ${F(Math.min(10,P.kg*0.25),1)} mg (${F(Math.min(2,P.kg*0.25/5),2)} mL)</b> EV puro<br>• Sem EV: <b>Midazolam 0,2 mg/kg = ${F(Math.min(10,P.kg*0.2),1)} mg (${F(Math.min(2,P.kg*0.2/5),2)} mL) IM ou Intranasal</b>. Pode repetir 1× após 5 min.`}</td>
            </tr>
            <tr>
              <td><b>10 a 30 min<br>(2ª Linha — Ataque)</b></td>
              <td class="td-calc">• <b>Fenitoína 20 mg/kg = ${Math.min(1500,R(A.kg*20,0))} mg (${F(Math.min(30,A.kg*20/50),1)} mL)</b> diluída <b>SÓ EM SF 0,9%</b> (250 mL) em 25–30 min (máx 50 mg/min; repetir +10 mg/kg se preciso)<br>• Alternativas (ESETT): Levetiracetam EV 60 mg/kg (máx 4.500 mg) ou Valproato EV 40 mg/kg (máx 3.000 mg) em 15 min.</td>
              <td class="td-calc">${P.isNeo
                ? `Se persistir no RN: <b>2º bolus de Fenobarbital +10 a 20 mg/kg (${R(P.kg*10,0)}–${R(P.kg*20,0)} mg)</b> até 40 mg/kg total → depois Fenitoína 20 mg/kg (${R(P.kg*20,0)} mg em SF 0,9% lento).`
                : `• <b>Fenitoína 20 mg/kg = ${Math.min(1500,R(P.kg*20,0))} mg (${F(Math.min(30,P.kg*20/50),1)} mL)</b> em SF 0,9% (≤6,7 mg/mL) correr em 20–30 min (máx 1 mg/kg/min)<br>• Se &lt;2 anos ou falha: <b>Fenobarbital 20 mg/kg = ${Math.min(1000,R(P.kg*20,0))} mg (${F(Math.min(10,P.kg*20/100),2)} mL)</b> EV em 15–20 min.`}</td>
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
  if (modId === 'u4_anafilaxia') return renderAnafilaxia(ctx);
  if (modId === 'u4_intox') return renderIntox(ctx);
  if (modId === 'u4_eletro_crit') return renderEletroCrit(ctx);
  return null;
}

function postRender(modId, ctx){
  if (modId === 'u4_intox') {
    const q = document.getElementById('u4_ant_q');
    if (q) q.oninput = () => { ctx.STATE.filterText = q.value; ctx.refreshDynamic(); };
  }
}

function handleAction(action, target, ctx){
  const { valN, valS, F, R, esc } = ctx;

  // --- SEMÁFORO DO CARVÃO ATIVADO ---
  if (action === 'u4-calc-carvao') {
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
    { kind:'mod', modId:'u4_anafilaxia', title:'Anafilaxia & Choque Anafilático (Adulto & Pediátrico)', snip:'Adrenalina IM 1:1.000 pura no vasto lateral, BIC refratária, Glucagon e alta', kw:'anafilaxia choque anafilatico adrenalina im glucagon epipen alergia grave', onSelect(c){ c.openModule('u4','u4_anafilaxia'); } },
    { kind:'mod', modId:'u4_intox', title:'Semáforo do Carvão Ativado & Intoxicações Agudas', snip:'Dose 1 g/kg, múltiplas doses e contraindicações (cáusticos, hidrocarbonetos, ferro, lítio)', kw:'carvao ativado intoxicacao exogena ciatox caustico chumbinho', onSelect(c){ c.subTab.u4_intox='carvao'; c.openModule('u4','u4_intox'); } },
    { kind:'mod', modId:'u4_intox', title:'Tabela Calculada de Antídotos (Adulto & Pediátrico)', snip:'NAC (Paracetamol), Naloxona, Atropina, Flumazenil, NaHCO₃, Glucagon/HIET, Azul de Metileno, Intralipid, Biperideno', kw:'antidotos paracetamol acetilcisteina nac naloxona flumazenil atropina organofosforado triciclico metemoglobina intralipid biperideno', onSelect(c){ c.subTab.u4_intox='antid'; c.openModule('u4','u4_intox'); } },
    { kind:'mod', modId:'u4_eletro_crit', title:'Hipercalemia Grave — Protocolo Escalonado Auditado', snip:'Gluconato de Cálcio + Solução Polarizante + Salbutamol 5 mg/mL (sem erro c/ Fenoterol!)', kw:'hipercalemia potassio alto polarizante gluconato calcio salbutamol', onSelect(c){ c.subTab.u4_eletro_crit='hiperk'; c.openModule('u4','u4_eletro_crit'); } },
    { kind:'mod', modId:'u4_eletro_crit', title:'Salina Hipertônica NaCl 3% — Hiponatremia Sintomática Grave', snip:'Preparo exato (11 mL NaCl 20% + 89 mL SF 0,9%) + bolus Adulto/Ped', kw:'hiponatremia grave salina hipertonica nacl 3 mielinolise convulsao', onSelect(c){ c.subTab.u4_eletro_crit='nacl3'; c.openModule('u4','u4_eletro_crit'); } },
    { kind:'mod', modId:'u4_eletro_crit', title:'Status Epilepticus (0–60 min — Adulto, Pediátrico & Neonatal)', snip:'Diazepam/Midazolam IM/IN, Fenitoína em SF 0,9%, Fenobarbital 1ª linha no RN e IOT', kw:'status epilepticus mal epiletico crise convulsiva fenitoina fenobarbital midazolam', onSelect(c){ c.subTab.u4_eletro_crit='status'; c.openModule('u4','u4_eletro_crit'); } }
  ];
}

if (window.MB_REGISTER) {
  window.MB_REGISTER('u4', { blocks: BLOCKS, render, postRender, handleAction, searchItems });
}
})();
