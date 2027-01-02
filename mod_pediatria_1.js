/* =========================================================================
   MALUBOOK UNIFICADO — ETAPA 3A (UNIDADE 2 PARTE 1: PORTA & PS PEDIÁTRICO)
   - 1. Porta & Ambulatório Pediátrico (Calc 19 Meds VO/Inalatórios com
        seletor explícito de Ibuprofeno 50 vs 100 mg/mL + 12 Protocolos SUS/$)
   - 2. Emergências no PS Pediátrico (12 Protocolos c/ doses ao vivo + Calc
        27 Meds Parenterais/NBZ + Escores Westley, Asma/BVA e Glasgow Ped)
   - 3. Mordeduras, Raiva (4 doses + SAR/IGHAR UI/kg), Tétano, PEP HIV (<35kg)
        & Animais Peçonhentos na Criança (Escorpião <7-10a, Loxosceles, Ofídios)
   - 4. Corpos Estranhos SBP (Pilha Botão + Protocolo do Mel >=12m, Ímãs,
        Moedas, OVACE <1a vs >=1a) & Procedimentos (Pronação Dolorosa, PL, Sonda)
   - 5. Prescrições Prontas Pediátricas Ao Vivo (16 Receitas Calculadas p/ A4)
   ========================================================================= */
(function(){
'use strict';

const BLOCKS = [
  {
    title: '🧸 PORTA, PRONTO-SOCORRO PEDIÁTRICO, ACIDENTES & RECEITAS AO VIVO',
    mods: [
      { id:'u2_porta_amb', ico:'🏥', t:'1. Porta & Ambulatório Ped (12 Prot. + Calc 19 Meds)', s:'Ibuprofeno 50 vs 100 mg/mL auditado, Amoxi 50/90, Clav 7:1, IVAS, OMA, Asma, ITU e Dengue', c:'green', kw:'porta ambulatorio pediatria calculadora gotas ml dipirona paracetamol ibuprofeno 50 100 amoxicilina clavulanato azitromicina cefalexina prednisolona ondansetrona ivas oma sinusite amigdalite itu geca escabiose dengue' },
      { id:'u2_ps_emerg', ico:'🚨', t:'2. Emergências PS Ped (12 Prot. + 27 Meds + Westley)', s:'Asma aguda, Crupe (Westley), BVA, Convulsão, Planos B e C, Dengue C/D, Sepse e Glasgow Ped', c:'red', kw:'emergencia ps pediatria crise asmatica laringite crupe westley adrenalina nbz bronquiolite convulsao febril status desidratacao plano b plano c dengue c d sepse pneumonia glasgow pediatrico' },
      { id:'u2_mord_pecon', ico:'🐍', t:'3. Mordeduras, Raiva, Tétano, PEP & Peçonhentos Ped', s:'Amoxi-Clav/alergia, SAR/IGHAR por kg, PEP HIV <35kg e Escorpião/Aranha/Serpentes na criança', c:'amber', kw:'mordedura cao gato crianca raiva soro antirrabico sar ighar tetano pep hiv pediatrica escorpiao crianca aranha marrom loxosceles jararaca cascavel' },
      { id:'u2_corpos_proc', ico:'🧲', t:'4. Corpos Estranhos (Pilha Botão) & Procedimentos Ped', s:'Pilha botão (mel ≥12m), ímãs, OVACE (<1a vs ≥1a), Pronação Dolorosa (hiperpronação) e PL', c:'purple', kw:'corpo estranho pilha botao bateria mel imas moeda engasgo ovace desengasgo pronacao dolorosa subluxacao cabeca radio hiperpronacao puncao lombar sedacao intranasal' },
      { id:'u2_rx_ped', ico:'📝', t:'5. Prescrições Prontas Pediátricas Ao Vivo (16)', s:'Receitas calculadas pelo peso atual (Ibuprofeno alinhado, OMA, Asma, GECA, Crupe, PEG 4000)', c:'green', kw:'prescricoes receitas prontas pediatria ao vivo imprimir timbrado sus oma ivas asma geca itu crupe constipacao peg muvinlax oxiuriase' }
    ]
  }
];

function getPortaCalcHelper(P){
  if (window.MB_CALC_PED_PORTA) return window.MB_CALC_PED_PORTA(P);
  const R = window.MB_R, F = window.MB_F;
  const kg = P.kg, id = P.idadeAnos;
  const ibuMg = Math.min(400, R(kg * 10, 0));
  const amox90Mg = Math.min(1500, R(kg * 45, 0));
  const amox50Mg = Math.min(500, R(kg * 25, 0));
  const paraGts = Math.max(1, Math.min(55, P.isNeo ? R((kg * 10) / 13.333, 0) : R(kg * 1.0, 0)));
  return {
    dipBlock: id < 0.25 || kg < 5,
    dipGts: Math.min(40, R(kg * 0.8, 0)),
    paraMgKg: P.isNeo ? 10 : 13.3,
    paraGts,
    paraDoseMg: Math.min(750, R(paraGts * 13.333, 0)),
    ibuBlock: id < 0.5,
    ibuMg,
    ibuPosoCurta: P.ibuApres === '50'
      ? `${Math.max(1, Math.min(80, R(ibuMg/5,0)))} gotas (50mg/mL • 10gts/mL)`
      : (P.ibuApres === '50_20'
          ? `${Math.max(1, Math.min(160, R(ibuMg/2.5,0)))} gotas (50mg/mL • 20gts/mL)`
          : (P.ibuApres === 'susp30' ? `${F(Math.min(13.3, ibuMg/30),1)} mL (30mg/mL)` : `${Math.max(1, Math.min(40, R(ibuMg/10,0)))} gotas (100mg/mL • 1gt/kg)`)),
    amox90: R(amox90Mg / 50, 1),
    amox90_400: R(amox90Mg / 80, 1),
    amox90Mg,
    amox50: R(amox50Mg / 50, 1),
    amox50_400: R(amox50Mg / 80, 1),
    amox50Mg,
    clav: Math.min(11, R((kg * 45) / 80, 1)),
    azit: Math.min(12.5, R((kg * 10) / 40, 1)),
    cefa: Math.min(10, R((kg * 12.5) / 50, 1)),
    smx: Math.min(20, R((kg * 20) / 40, 1)),
    pred: Math.min(20, R(kg / 3, 1)),
    onda: Math.min(8, R(kg * 0.15, 1)),
    lora: id < 2 ? 'CI <2a' : (kg < 30 ? '5 mL/d' : '10 mL/d'),
    iver: (id < 5 || kg < 15) ? 'Não ind. <5a/<15kg' : F(R((kg*0.2)/6*2,0)/2, 1) + ' cp DU',
    salb: Math.max(2, Math.min(10, R(kg / 3, 0))),
    sro: id < 1 ? '50–100 mL pós-evac' : '100–200 mL pós-evac'
  };
}

function getG1PedLiveDose(cond, P, S, ctx){
  if (!P.hasKg) return '';
  const { F, R } = ctx;
  if (cond.includes('IVAS')) return `${S.dipBlock ? 'Dipirona evitada <3m/<5kg | ' : `Dipirona 500mg/mL: ${S.dipGts} gts 6/6h | `}Paracetamol 200mg/mL: ${S.paraGts} gts 6/6h | Lavagem nasal SF 0,9%`;
  if (cond.includes('Rinossinusite') || cond.includes('Otite Média')) return `Amoxicilina 250mg/5mL (90 mg/kg/d): ${F(S.amox90,1)} mL 12/12h | Amoxi+Clav 400+57/5mL: ${F(S.clav,1)} mL 12/12h${S.ibuBlock?'':` | Ibuprofeno: ${S.ibuPosoCurta} 8/8h`}`;
  if (cond.includes('Faringoamigdalite')) return `Amoxicilina 250mg/5mL (50 mg/kg/d): ${F(S.amox50,1)} mL 12/12h ×10d | Pen. Benzatina IM: ${P.kg<20?'600.000 UI':'1.200.000 UI'} DU | Alergia (Azitro 200/5): ${F(S.azit,1)} mL/d ×5d`;
  if (cond.includes('Asma')) return `Salbutamol spray 100 mcg c/ espaçador: ${S.salb} jatos 20/20m (crise) ou 4/4h | Prednisolona 3 mg/mL: ${F(S.pred,1)} mL VO manhã ×3–5d`;
  if (cond.includes('Gastroenterite')) return `SRO Plano A: ${S.sro} | Ondansetrona VO: ${F(S.onda,1)} mg (${S.onda<=2?'½ cp 4mg':(S.onda<=4?'1 cp 4mg':'1½–2 cp 4mg')}) 8/8h | Zinco: ${P.idadeAnos<0.5?'10 mg':'20 mg'}/d ×10–14d`;
  if (cond.includes('Escabiose') || cond.includes('Pediculose')) return `Permetrina tópica (repetir em 7d) | Ivermectina 6 mg: ${S.iver}${P.idadeAnos<0.17?' | <2m: Enxofre precipitado 5–10%':''}`;
  if (cond.includes('Impetigo')) return `Cefalexina 250mg/5mL (50 mg/kg/d): ${F(S.cefa,1)} mL VO 6/6h ×7d | Localizado: Mupirocina 2% tópica 8/8h`;
  if (cond.includes('Trato Urinário')) return `Cefalexina 250mg/5mL: ${F(S.cefa,1)} mL 6/6h${P.idadeAnos>=0.17?` | SMX+TMP 200+40/5mL: ${F(S.smx,1)} mL 12/12h`:' (SMX-TMP CI <2m!)'} | Amoxi+Clav 400/5: ${F(R(P.kg*22.5/80,1),1)} mL 12/12h`;
  if (cond.includes('Conjuntivite')) return `Tobramicina 0,3% colírio 1 gt 6/6h (se bacteriana) | Loratadina 1 mg/mL (se alérgica): ${S.lora}`;
  if (cond.includes('Dengue')) {
    const meta = P.kg <= 10 ? R(P.kg*130,0) : (P.kg <= 20 ? R(P.kg*100,0) : R(P.kg*80,0));
    return `Meta Hidratação Oral: ${meta} mL/dia (${R(meta/3,0)} mL SRO + ${R(meta*2/3,0)} mL líquidos) | Paracetamol: ${S.paraGts} gts${S.dipBlock?'':` | Dipirona: ${S.dipGts} gts`} (PROIBIDO IBUPROFENO/AAS!)`;
  }
  return '';
}

// ===== 1. PORTA & AMBULATÓRIO PEDIÁTRICO (CALC 19 MEDS + 12 PROTOCOLOS) =====
function renderPortaPed(ctx){
  const tab = ctx.subTab.u2_porta_amb || 'calc';
  const P = ctx.getPed();
  const S = getPortaCalcHelper(P);
  const { F, R, esc } = ctx;
  const kg = P.kg, id = P.idadeAnos;
  const list = (window.KIT && window.KIT.g1_ped) || [];
  const q = (ctx.STATE.filterText || '').toLowerCase();

  const ibuDoseMg = Math.min(400, R(kg * 10, 0));
  const ibuBulaWarn = (ibuDoseMg > 200 && id < 12) ? ' • Nota bula <12a: máx 200 mg/dose' : '';
  const ibuCalcStr = S.ibuBlock
    ? '🚫 Evitar em < 6 meses'
    : (P.ibuApres === '50'
        ? `${Math.max(1, Math.min(80, R(ibuDoseMg/5, 0)))} gotas de 8/8h (50 mg/mL • 10 gts/mL = 5 mg/gt • ${ibuDoseMg} mg${ibuBulaWarn})`
        : (P.ibuApres === '50_20'
            ? `${Math.max(1, Math.min(160, R(ibuDoseMg/2.5, 0)))} gotas de 8/8h (50 mg/mL • 20 gts/mL = 2,5 mg/gt • ${ibuDoseMg} mg${ibuBulaWarn})`
            : (P.ibuApres === 'susp30'
                ? `${F(Math.min(13.3, ibuDoseMg/30), 1)} mL de 8/8h (Susp. 30 mg/mL • ${ibuDoseMg} mg${ibuBulaWarn})`
                : `${Math.max(1, Math.min(40, R(ibuDoseMg/10, 0)))} gotas de 8/8h (100 mg/mL • 10 gts/mL = 10 mg/gt = 1 gt/kg • ${ibuDoseMg} mg${ibuBulaWarn})`)));

  const ibuLblRow = P.ibuApres === '50'
    ? 'Gotas 50 mg/mL (10 gts/mL = 5 mg/gt)'
    : (P.ibuApres === '50_20' ? 'Gotas 50 mg/mL (20 gts/mL = 2,5 mg/gt)' : (P.ibuApres === 'susp30' ? 'Susp 30 mg/mL' : 'Gotas 100 mg/mL (10 gts/mL = 10 mg/gt)'));

  const voRows = [
    ['Paracetamol Gotas 200 mg/mL (15 gts/mL ≈ 13,3 mg/gt)', P.isNeo ? 'RN: 10 mg/kg/dose 6/6–8/8h (máx 40–60 mg/kg/d)' : '1 gota/kg/dose (~13,3 mg/kg) 6/6h (máx 5×/d; teto 75 mg/kg/d ou 750 mg/dose)', `${S.paraGts} gotas (~${S.paraDoseMg || R(Math.min(750, S.paraGts*13.333),0)} mg) até 6/6h`, false],
    ['Dipirona Gotas 500 mg/mL (20 gts/mL = 25 mg/gt)', '20 mg/kg/dose (0,8 gt/kg) até 6/6h (evitar <3m ou <5 kg; máx 40 gts = 1 g)', S.dipBlock ? '🚫 Evitar (<3 meses ou <5 kg — usar Paracetamol)' : `${S.dipGts} gotas (${R(Math.min(1000,kg*20),0)} mg) até 6/6h`, S.dipBlock],
    ['Dipirona Solução Oral 50 mg/mL ($)', '20 mg/kg/dose (0,4 mL/kg) até 6/6h (10× mais diluída que gotas!)', S.dipBlock ? '🚫 Evitar (<3 meses ou <5 kg)' : `${F(Math.min(20, kg*0.4), 1)} mL (${R(Math.min(1000,kg*20),0)} mg) até 6/6h`, S.dipBlock],
    [`Ibuprofeno (${ibuLblRow})`, '10 mg/kg/dose 8/8h (conferir gotejador do frasco! Evitar <6m, LRA e PROIBIDO na Dengue)', ibuCalcStr, S.ibuBlock],
    ['Amoxicilina 250 mg/5 mL — Dose Padrão (50 mg/kg/d)', 'Faringoamigdalite (teto 500 mg 12/12h = 1 g/d) | PAC leve (teto 500 mg 8/8h)', `${F(S.amox50, 1)} mL (${S.amox50Mg || Math.min(500,R(kg*25,0))} mg) VO 12/12h (ou ${F(Math.min(10,kg*50/3/50),1)} mL 8/8h)`, false],
    ['Amoxicilina 250 mg/5 mL — Dose Alta (90 mg/kg/d)', 'OMA / Rinossinusite / PAC resistente (45 mg/kg/dose 12/12h • teto 1.500 mg/dose)', `${F(S.amox90, 1)} mL (${S.amox90Mg || Math.min(1500,R(kg*45,0))} mg) VO 12/12h${S.amox90>18?' (vol. alto → preferir 400mg/5mL ou cp)':''}`, false],
    ['Amoxicilina 400 mg/5 mL — Concentrada (90 mg/kg/d)', '80 mg/mL — mesmo teto de 1.500 mg/dose (18,8 mL) c/ menor volume (45 mg/kg 12/12h)', `${F(S.amox90_400 || Math.min(18.8, kg*45/80), 1)} mL (${S.amox90Mg || Math.min(1500,R(kg*45,0))} mg) VO 12/12h`, false],
    ['Amoxicilina + Clavulanato 400 + 57 mg/5 mL (7:1)', 'Dose alta 90 mg/kg/d Amoxi (teto 11 mL 12/12h = 875/125 mg p/ não exceder clavulanato)', `${F(S.clav, 1)} mL VO de 12/12h`, false],
    ['Amoxicilina + Clavulanato 250 + 62,5 mg/5 mL (4:1)', 'Dose padrão 45–50 mg/kg/d (NÃO usar a 90 mg/kg/d pela diarreia!)', `${F(Math.min(10, kg*15/50), 1)} mL VO de 8/8h (ou ${F(Math.min(10,kg*22.5/50),1)} mL 12/12h)`, false],
    ['Azitromicina Susp. 200 mg/5 mL (40 mg/mL)', '10 mg/kg/dia 1x/dia por 3–5 dias (máx 500 mg/dia)', `${F(S.azit, 1)} mL VO 1x/dia`, false],
    ['Claritromicina Susp. 250 mg/5 mL (50 mg/mL)', '15 mg/kg/dia dividido de 12/12h (coqueluche/atípicos; máx 500 mg/dose)', `${F(Math.min(10, kg*7.5/50), 1)} mL VO de 12/12h`, false],
    ['Cefalexina Susp. 250 mg/5 mL (50 mg/mL)', '50 mg/kg/dia dividido de 6/6h (impetigo, celulite leve, ITU baixa)', `${F(S.cefa, 1)} mL VO de 6/6h`, false],
    ['Cefuroxima Susp. 250 mg/5 mL (50 mg/mL)', '30 mg/kg/dia dividido de 12/12h (≥3 meses; máx 500 mg/dose)', id < 0.25 ? '🚫 Evitar < 3 meses' : `${F(Math.min(10, kg*15/50), 1)} mL VO de 12/12h`, id < 0.25],
    ['SMX + TMP Susp. 200 + 40 mg/5 mL (40 mg/mL SMX)', '40 mg/kg/dia de SMX dividido de 12/12h (CI em < 2 meses!)', id < 0.17 ? '🚫 CONTRAINDICADO em < 2 meses (kernicterus!)' : `${F(S.smx, 1)} mL VO de 12/12h`, id < 0.17],
    ['Prednisolona Sol. Oral 3 mg/mL (SUS)', '1 a 2 mg/kg/dia 1x/dia pela manhã por 3–5d (máx 60 mg/dia)', `1 mg/kg: ${F(S.pred,1)} mL | 2 mg/kg: ${F(Math.min(20,kg*2/3),1)} mL manhã`, false],
    ['Dexametasona Elixir 0,1 mg/mL (Crupe VO)', '0,15 a 0,6 mg/kg dose única (se volume alto, usar cp 4 mg ou IM)', `0,15 mg/kg: ${F(Math.min(40,kg*0.15/0.1),1)} mL (${F(Math.min(10,kg*0.15),1)} mg; máx 10 mg)`, false],
    ['Salbutamol Spray 100 mcg/jato (c/ Espaçador!)', '1 jato a cada 3 kg (mín 2, máx 10 jatos/ciclo)', `${S.salb} jatos c/ espaçador (1 jato por vez, 5–6 respirações)`, false],
    ['Ondansetrona 4 mg Comp. Orodispersível', '0,15 mg/kg/dose até 8/8h (8–15kg: 2mg | 15–30kg: 4mg | >30kg: 4–8mg)', id < 0.5 ? 'Cautela < 6 meses' : `${F(S.onda,1)} mg (${S.onda<=2?'½ cp de 4 mg':(S.onda<=4?'1 cp de 4 mg':'1½ a 2 cp de 4 mg')}) VO 8/8h`, false],
    ['Anti-histamínicos VO (Loratadina / Desloratadina)', 'Loratadina 1mg/mL (≥2a) | Desloratadina 0,5mg/mL ($ ≥6m)', id < 0.5 ? '🚫 Evitar anti-H1 em < 6 meses' : (id < 2 ? `Loratadina CI <2a → Desloratadina 0,5mg/mL ($): ${id<1?'2 mL':'2,5 mL'} 1x/d` : `Loratadina 1mg/mL (SUS): ${S.lora} (ou Desloratadina ${id<6?'2,5 mL':(id<12?'5 mL':'10 mL')} 1x/d)`), id < 0.5]
  ];

  return `
    ${ctx.renderPedBar(false)}
    <div class="pills">
      <button class="pill ${tab==='calc'?'active':''}" data-subtab="u2_porta_amb:calc">💊 1. Calculadora VO / Inalatória de Porta (19 Meds)</button>
      <button class="pill ${tab==='prot'?'active':''}" data-subtab="u2_porta_amb:prot">📋 2. Protocolos de Porta &amp; UBS Pediátrica (${list.length})</button>
    </div>

    ${tab === 'calc' ? (!P.hasKg ? `<div class="alert amber"><strong>⚠️ Informe o Peso da criança (kg ou gramas) e a Idade na barra acima</strong> para liberar a tabela de 19 medicações orais/inalatórias calculadas.</div>` : `
      <div class="card">
        <div class="card-head" style="flex-wrap:wrap;">
          <h3>💊 Doses Calculadas ao Vivo — Ambulatório &amp; Porta Pediátrica (${F(kg,kg<5?2:1)} kg)</h3>
          <button class="btn-outline btn-sm" data-action="u2-jump" data-mod="u2_rx_ped">📝 Ir p/ Receitas Prontas A4</button>
        </div>
        <div class="alert blue" style="margin-top:0;">
          <strong>Apresentação ativa de Ibuprofeno:</strong> <strong>${P.ibuApres==='50'?'Gotas 50 mg/mL — 10 gts/mL (5 mg/gota • 2 gts/kg)':(P.ibuApres==='50_20'?'Gotas 50 mg/mL — 20 gts/mL (2,5 mg/gota • 4 gts/kg)':(P.ibuApres==='susp30'?'Suspensão 30 mg/mL':'Gotas 100 mg/mL — 10 gts/mL (10 mg/gota • 1 gt/kg)'))}</strong> — confira sempre o gotejador na bula/rótulo do frasco e altere na barra do paciente acima para recalcular instantaneamente!
        </div>
        <div class="tbl-wrap"><table class="med-tbl">
          <thead><tr><th>Medicamento &amp; Apresentação</th><th>Faixa Posológica &amp; Travas</th><th>Dose Calculada (${F(kg,kg<5?2:1)} kg)</th></tr></thead>
          <tbody>
            ${voRows.map(r => `<tr>
              <td><b>${esc(r[0])}</b></td>
              <td>${esc(r[1])}</td>
              <td class="${r[3]?'td-warn':'td-calc'}">${esc(r[2])}</td>
            </tr>`).join('')}
          </tbody>
        </table></div>
      </div>`)
     : `
      <div class="filter-bar">
        <input type="search" id="u2_g1_q" value="${esc(ctx.STATE.filterText)}" placeholder="Filtrar condição pediátrica (ex.: oma, sinusite, amigdalite, asma, geca, itu, impetigo, dengue)...">
      </div>
      ${list.filter(x => !q || JSON.stringify(x).toLowerCase().includes(q)).map((it, idx) => {
        const live = getG1PedLiveDose(it.condicao, P, S, ctx);
        const copyStr = `${it.condicao} (${F(kg,1)} kg)\n• Doses: ${live}\n• Critérios: ${it.criterios}\n• SUS: ${it.sus}\n• Orientações: ${it.orientacoes}\n• Exames: ${it.exames}`;
        return `<div class="card" id="u2-g1-${idx}">
          <div class="card-head">
            <div class="card-title">${esc(it.condicao)}</div>
            <button class="btn-copy" onclick="doCopy(${ctx.regCopy(copyStr, it.condicao+' copiado!')})">📋 Copiar</button>
          </div>
          ${live ? `<div class="kv-dose-live"><span class="kv-val">⚡ ${ctx.doseList(live)}</span></div>` : ''}
          <div class="kv-row kv-grid"><span class="kv-lbl">Critérios Clínicos:</span><span class="kv-val">${esc(it.criterios)}</span></div>
          <div class="kv-row kv-grid"><span class="kv-lbl">Conduta SUS:</span><span class="kv-val">${ctx.badgeText(it.sus + ' (SUS)')}</span></div>
          <div class="kv-row kv-grid"><span class="kv-lbl">Alternativas ($):</span><span class="kv-val">${ctx.badgeText(it.particular)}</span></div>
          <div class="kv-row kv-grid"><span class="kv-lbl">Orientações aos Pais:</span><span class="kv-val">${esc(it.orientacoes)}</span></div>
          <div class="kv-row kv-grid kv-exam"><span class="kv-lbl">Exames:</span><span class="kv-val">${esc(it.exames)}</span></div>
        </div>`;
      }).join('')}
    `}`;
}

// ===== 2. EMERGÊNCIAS NO PS PEDIÁTRICO (12 PROT + 27 MEDS + ESCORES PS) =====
function getG2PedLiveDose(cond, P, ctx){
  if (!P.hasKg) return '';
  const { F, R } = ctx;
  const kg = P.kg;
  if (cond.includes('Parada')) return `Choque 2→4 J/kg: ${R(Math.min(200,kg*2),0)} J → ${R(Math.min(200,kg*4),0)} J | Adrenalina 1:10.000 (0,1 mg/mL): ${F(Math.min(10,kg*0.1),2)} mL EV/IO | Amiodarona (50 mg/mL): ${F(Math.min(6,kg*5/50),2)} mL (${R(Math.min(300,kg*5),0)} mg)`;
  if (cond.includes('Anafilaxia')) return `Adrenalina IM PURA (1 mg/mL) vasto lateral: ${F(Math.min(0.5,kg*0.01),2)} mL | Expansão SF 20 mL/kg: ${P.exp20} mL | Hidrocortisona EV: ${R(Math.min(250,kg*5),0)} mg`;
  if (cond.includes('Asmática')) return `Salbutamol 100mcg: ${Math.max(2,Math.min(10,R(kg/3,0)))} jatos + Ipratrópio ${kg<20?4:8} jatos (20/20m ×3) | Prednisolona 3mg/mL: ${F(Math.min(20,kg*1.5/3),1)} mL VO | Refratária: MgSO₄ 50% ${F(Math.min(4,kg*50/500),2)} mL (${R(Math.min(2000,kg*50),0)} mg) em 100mL SF 20min`;
  if (cond.includes('Laringite')) return `Dexametasona (0,15–0,6 mg/kg): ${F(Math.min(10,kg*0.3),1)} mg VO/IM/EV (= ${F(Math.min(2.5,kg*0.3/4),2)} mL da amp 4mg/mL) | Moderada/Grave: NBZ c/ Adrenalina PURA (1mg/mL) 0,5 mL/kg (máx 5 mL) = ${F(Math.min(5,kg*0.5),1)} mL puro + observar 3–4h!`;
  if (cond.includes('Bronquiolite')) return `Lavagem/aspiração suave VAS + O₂ se SpO₂ <90–92% | Hidratação SNG ou EV isotônica restrita (~80%): ${P.isNeo ? P.rnVol : R(P.holl100*0.8,0)} mL/24h`;
  if (cond.includes('Convulsiva')) return P.isNeo
    ? `RN (≤28d): 1ª linha Fenobarbital 20 mg/kg = ${R(kg*20,0)} mg (${F(kg*20/100,2)} mL) EV lento | HGT <45: SG10% 2 mL/kg = ${F(kg*2,1)} mL`
    : `1ª linha: Midazolam IM/IN 0,2 mg/kg = ${F(Math.min(2,kg*0.2/5),2)} mL (${F(Math.min(10,kg*0.2),1)} mg) OU Diazepam EV 0,25 mg/kg = ${F(Math.min(2,kg*0.25/5),2)} mL | 2ª linha: Fenitoína 20 mg/kg = ${R(Math.min(1500,kg*20),0)} mg em SF 0,9% 25min`;
  if (cond.includes('Desidratação')) {
    const plBMin = R(kg * 50, 0), plBMax = R(kg * 100, 0);
    const plC1 = R(kg * 30, 0), plC2 = R(kg * 70, 0);
    return `Plano B (VO 4–6h): ${plBMin} a ${plBMax} mL de SRO | Plano C MS (${P.idadeAnos<1?'<1 ano: 1h + 5h':'≥1 ano: 30min + 2h30'}): Fase 1 (30 mL/kg) = ${plC1} mL + Fase 2 (70 mL/kg) = ${plC2} mL RL/SF (ou PALS choque: bolus 20 mL/kg = ${P.exp20} mL)`;
  }
  if (cond.includes('Dengue Pediátrica')) return `Grupo C (alarme — 10 mL/kg em 1h): ${P.exp10} mL SF 0,9% (repetir até 3× guiado por Ht) | Grupo D (choque — 20 mL/kg em 20 min): ${P.exp20} mL SF/RL`;
  if (cond.includes('Cetoacidose')) return `1ª hora: SF 0,9% 10 mL/kg = ${P.exp10} mL em 60 min (SEM bolus de insulina!) | 2ª hora (se K⁺ ≥3,5): Insulina Regular BIC 0,05–0,1 UI/kg/h = ${F(kg*0.05,2)} a ${F(kg*0.1,2)} UI/h`;
  if (cond.includes('Sepse')) return P.isNeo
    ? `RN: SF 0,9% 10 mL/kg = ${P.exp10} mL | Ampicilina ${R(kg*50,0)}–${R(kg*100,0)} mg + Gentamicina ${F(kg*4.5,1)} mg EV (SEM Ceftriaxona!)`
    : `Bolus RL/SF 10–20 mL/kg: ${P.exp10} a ${P.exp20} mL (reavaliando fígado/pulmão!) | Ceftriaxona 50–100 mg/kg: ${R(Math.min(2000,kg*75),0)} mg EV na 1ªh`;
  if (cond.includes('Pneumonia Grave')) return `Ampicilina EV 200 mg/kg/d (50 mg/kg 6/6h): ${R(Math.min(2000,kg*50),0)} mg/dose | Ceftriaxona: ${R(Math.min(2000,kg*50),0)} mg 24/24h | Se necrosante/derrame: + Oxacilina ${R(Math.min(2000,kg*50),0)} mg 6/6h`;
  if (cond.includes('Trauma')) return `Trauma RL 20 mL/kg: ${P.exp20} mL | Parkland Ped 3 mL×kg×%SCQ (+ basal glicosado <30kg) | Carvão ativado (<1–2h VA segura): ${Math.min(50,R(kg*1,0))} g`;
  return '';
}

function renderPsPed(ctx){
  const tab = ctx.subTab.u2_ps_emerg || 'prot';
  const P = ctx.getPed();
  const { F, R, esc } = ctx;
  const kg = P.kg;
  const list = (window.KIT && window.KIT.g2_ped) || [];
  const q = (ctx.STATE.filterText || '').toLowerCase();

  const psMeds = [
    ['Adrenalina PCR EV/IO (1:10.000 = 0,1 mg/mL)', '1 mL amp + 9 mL SF • 0,01 mg/kg (RN: 0,02 mg/kg)', P.isNeo ? `${F(kg*0.2,2)} mL (${F(kg*0.02,3)} mg)` : `${F(Math.min(10,kg*0.1),2)} mL (${F(Math.min(1,kg*0.01),2)} mg)`],
    ['Adrenalina Anafilaxia IM (1:1.000 PURA = 1 mg/mL)', '0,01 mg/kg IM vasto lateral (máx 0,3–0,5 mL)', `${F(Math.min(P.idadeAnos>=12||kg>=30?0.5:0.3, kg*0.01), 2)} mL IM pura`],
    ['Adrenalina Crupe NBZ (1:1.000 PURA = 1 mg/mL)', '0,5 mL/kg pura no nebulizador (máx 5 mL) + obs 3–4h', `${F(Math.min(5, kg*0.5), 1)} mL pura em NBZ`],
    ['Atropina EV/IO (Amp 0,25 mg/mL — Auditada)', '0,02 mg/kg (SEM mínimo de 0,1 mg; máx 0,5 mg)', `${F(Math.min(2, kg*0.02/0.25), 2)} mL (${F(Math.min(0.5,kg*0.02),2)} mg)`],
    ['Adenosina TSV (Amp 6 mg/2 mL = 3 mg/mL)', '1ª: 0,1 mg/kg (máx 6mg) → 2ª: 0,2 mg/kg (máx 12mg) + flush rápido', `1ª: ${F(Math.min(2,kg*0.1/3),2)} mL | 2ª: ${F(Math.min(4,kg*0.2/3),2)} mL`],
    ['Amiodarona PCR/TV (Amp 50 mg/mL)', '5 mg/kg bolus PCR (com pulso: correr em 20–60 min SG5%)', `${F(Math.min(6, kg*5/50), 2)} mL (${R(Math.min(300,kg*5),0)} mg)`],
    ['Dexametasona EV/IM (Amp 4 mg/mL)', 'Crupe/Asma/Meningite: 0,15 a 0,6 mg/kg (máx 10 mg)', `0,15 mg/kg: ${F(Math.min(2.5,kg*0.15/4),2)} mL | 0,6 mg/kg: ${F(Math.min(2.5,kg*0.6/4),2)} mL`],
    ['Hidrocortisona EV (Frasco 100 mg + 2 mL AD = 50 mg/mL)', 'Asma/Anafilaxia: ataque 4–8 mg/kg (máx 250 mg); manut 2 mg/kg 6/6h', `Ataque (5 mg/kg): ${R(Math.min(250,kg*5),0)} mg (${F(Math.min(5,kg*5/50),2)} mL)`],
    ['Metilprednisolona EV (125 mg + 2 mL = 62,5 mg/mL)', 'Asma grave: ataque 2 mg/kg (máx 60–80 mg); manut 0,5–1 mg/kg 6/6h', `Ataque: ${R(Math.min(60,kg*2),0)} mg (${F(Math.min(1,kg*2/62.5),2)} mL)`],
    ['Sulfato de Magnésio 50% (500 mg/mL)', 'Asma grave refratária: 50 mg/kg (máx 2.000 mg = 4 mL) em 100mL SF 20–30m', `${R(Math.min(2000,kg*50),0)} mg = ${F(Math.min(4,kg*50/500),2)} mL`],
    ['Terbutalina EV Ataque / Salbutamol NBZ (5 mg/mL)', 'NBZ Salbutamol 5mg/mL: 0,15 mg/kg (mín 2,5 mg = 0,5 mL; máx 5 mg = 1 mL)', kg < 20 ? '0,5 mL (10 gotas = 2,5 mg) + 3 mL SF' : '1,0 mL (20 gotas = 5 mg) + 3 mL SF'],
    ['Midazolam IM / Intranasal / EV (Amp 5 mg/mL)', 'IM/IN s/ acesso: 0,2 mg/kg (máx 10 mg) | EV lento: 0,1 mg/kg (máx 5 mg)', `IM/IN: ${F(Math.min(2,kg*0.2/5),2)} mL | EV: ${F(Math.min(1,kg*0.1/5),2)} mL`],
    ['Diazepam EV Puro (Amp 10 mg/2 mL = 5 mg/mL)', '0,2 a 0,3 mg/kg EV lento s/ diluir (máx 10 mg = 2 mL)', `${F(Math.min(2, kg*0.25/5), 2)} mL (${F(Math.min(10,kg*0.25),1)} mg)`],
    ['Fenitoína EV Ataque (Amp 50 mg/mL — SÓ SF 0,9%!)', '20 mg/kg (máx 1.500 mg) em SF 0,9% ≤6,7 mg/mL em 20–30 min', `${R(Math.min(1500,kg*20),0)} mg = ${F(Math.min(30,kg*20/50),1)} mL`],
    ['Fenobarbital EV Ataque (Amp 100 mg/mL)', '20 mg/kg (1ª linha no RN! Máx 1.000 mg) EV lento em 15–20 min', `${R(Math.min(1000,kg*20),0)} mg = ${F(Math.min(10,kg*20/100),2)} mL`],
    ['Levetiracetam EV (100 mg/mL)', 'Status 2ª linha: 40 a 60 mg/kg (máx 4.500 mg) EV em 15 min', `${R(Math.min(4500,kg*50),0)} mg`],
    ['Dipirona EV (Amp 500 mg/mL)', '20 mg/kg/dose diluída EV lento (evitar <3m ou <5 kg)', (P.idadeAnos<0.25||kg<5) ? '🚫 Evitar <3m/<5kg' : `${R(Math.min(1000,kg*20),0)} mg = ${F(Math.min(2,kg*20/500),2)} mL`],
    ['Cetoprofeno EV (100 mg) / Ibuprofeno', 'Cetoprofeno EV (>1 ano, s/ dengue/LRA): 1 mg/kg/dose (máx 100 mg) 8/8–12/12h', P.idadeAnos < 1 ? 'Evitar < 1 ano' : `${R(Math.min(100,kg*1),0)} mg EV diluído em 20 min`],
    ['Morfina EV (Diluir 1 mL [10mg] + 9 mL AD = 1 mg/mL!)', '0,05 a 0,1 mg/kg EV lento (RN: 0,05 mg/kg; máx inicial 5 mg)', `Da sol. 1 mg/mL: ${F(Math.min(5,kg*(P.isNeo?0.05:0.1)),2)} mL`],
    ['Fentanil EV / Intranasal (Amp 50 mcg/mL)', 'EV lento (1–2 min!): 1 mcg/kg | Intranasal dor aguda: 1,5 mcg/kg (máx 100 mcg)', `EV (1 mcg/kg): ${F(Math.min(2,kg*1/50),2)} mL | IN: ${F(Math.min(2,kg*1.5/50),2)} mL`],
    ['Cetamina Analgesia/Sedação EV (Amp 50 mg/mL)', 'Analgesia subdissociativa: 0,25 mg/kg | Sedação proced.: 1–1,5 mg/kg EV', `Sedação (1 mg/kg): ${F(kg*1,1)} mg = ${F(kg*1/50,2)} mL`],
    ['Ondansetrona EV (Amp 4 mg/2 mL = 2 mg/mL)', '0,15 mg/kg/dose EV lento (máx 8 mg = 4 mL)', `${F(Math.min(8,kg*0.15),2)} mg = ${F(Math.min(4,kg*0.15/2),2)} mL`],
    ['Ceftriaxona EV (1 g + 10 mL AD = 100 mg/mL)', 'Sepse/PAC: 50–75 mg/kg/d | Meningite: 100 mg/kg/d (12/12h). PROIBIDA NO RN!', P.isNeo ? '🚫 PROIBIDA EM RN ≤28d (usar Ampi+Genta/Cefotaxima!)' : `50 mg/kg: ${R(Math.min(2000,kg*50),0)} mg (${F(Math.min(20,kg*50/100),1)} mL)`],
    ['Ampicilina EV (1 g + 10 mL AD = 100 mg/mL)', 'PAC/Sepse: 50 mg/kg/dose (RN ≤7d 12/12h; >7d 8/8h; >28d 6/6h; Meningite 100 mg/kg/dose)', `50 mg/kg/dose: ${R(Math.min(2000,kg*50),0)} mg (${F(Math.min(20,kg*50/100),1)} mL)`],
    ['Gentamicina EV (Amp 40 mg/mL → diluir p/ 10 mg/mL)', 'RN: 4–5 mg/kg 24/24h (RNPT <34s: 36–48h) | Ped: 5–7,5 mg/kg 24/24h', `${F(Math.min(300,kg*(P.isNeo?4.5:6)),1)} mg EV em 30 min 1x/dia`],
    ['Gluconato de Cálcio 10% (100 mg/mL)', '0,5 a 1 mL/kg (máx 10–20 mL) diluído 1:1 em SF, EV lento c/ monitor', `${F(Math.min(10,kg*0.6),1)} a ${F(Math.min(10,kg*1),1)} mL`],
    ['Glicose EV Bolus — SG 10% (100 mg/mL)', 'RN (<28d): 2 mL/kg SG 10% | Lactente/Criança: 5 mL/kg SG 10% (máx 250 mL)', P.isNeo ? `RN: ${F(kg*2,1)} mL de SG 10%` : `Ped: ${R(Math.min(250,kg*5),0)} mL de SG 10%`]
  ];

  return `
    ${ctx.renderPedBar(false)}
    <div class="pills">
      <button class="pill ${tab==='prot'?'active':''}" data-subtab="u2_ps_emerg:prot">🚨 1. Protocolos de Emergência PS Ped (${list.length})</button>
      <button class="pill ${tab==='calc'?'active':''}" data-subtab="u2_ps_emerg:calc">💉 2. Calculadora Sala de Medicação / PS (27 Meds)</button>
      <button class="pill ${tab==='esc'?'active':''}" data-subtab="u2_ps_emerg:esc">📊 3. Escores PS (Westley Crupe, Asma &amp; Glasgow Ped)</button>
    </div>

    ${tab === 'prot' ? `
      <div class="filter-bar">
        <input type="search" id="u2_g2_q" value="${esc(ctx.STATE.filterText)}" placeholder="Filtrar emergência pediátrica (ex.: asma, crupe, bronquiolite, convulsão, plano b, plano c, cad, sepse, dengue)...">
      </div>
      ${list.filter(x => !q || JSON.stringify(x).toLowerCase().includes(q)).map((it, idx) => {
        const live = getG2PedLiveDose(it.condicao, P, ctx);
        const copyStr = `${it.condicao} (${F(kg,1)} kg)\n• Dose: ${live}\n• Critérios: ${it.criterios}\n• Conduta: ${it.conduta}\n• Destino: ${it.alta}\n• Exames: ${it.exames}`;
        return `<div class="card" id="u2-g2-${idx}">
          <div class="card-head">
            <div class="card-title">${esc(it.condicao)}</div>
            <button class="btn-copy" onclick="doCopy(${ctx.regCopy(copyStr, it.condicao+' copiado!')})">📋 Copiar</button>
          </div>
          ${live ? `<div class="kv-dose-live"><span class="kv-val">⚡ ${ctx.doseList(live)}</span></div>` : ''}
          <div class="kv-row kv-grid"><span class="kv-lbl">Critérios / Gravidade:</span><span class="kv-val">${esc(it.criterios)}</span></div>
          <div class="kv-row kv-grid"><span class="kv-lbl">Conduta no PS:</span><span class="kv-val">${esc(it.conduta)}</span></div>
          <div class="kv-row kv-grid"><span class="kv-lbl">Alta / Internação:</span><span class="kv-val">${esc(it.alta)}</span></div>
          <div class="kv-row kv-grid kv-exam"><span class="kv-lbl">Exames:</span><span class="kv-val">${esc(it.exames)}</span></div>
        </div>`;
      }).join('')}
    ` : tab === 'calc' ? (!P.hasKg ? `<div class="alert amber"><strong>⚠️ Informe o Peso da criança (kg ou gramas) e a Idade na barra acima</strong> para liberar as 27 doses parenterais e de nebulização.</div>` : `
      <div class="card">
        <h3>💉 Calculadora Parenteral &amp; Nebulização de Emergência Pediátrica (${F(kg,kg<5?2:1)} kg)</h3>
        <div class="tbl-wrap"><table class="med-tbl">
          <thead><tr><th>Fármaco &amp; Apresentação</th><th>Regra &amp; Diluição</th><th>Volume / Dose (${F(kg,kg<5?2:1)} kg)</th></tr></thead>
          <tbody>
            ${psMeds.map(r => `<tr>
              <td><b>${esc(r[0])}</b></td>
              <td>${esc(r[1])}</td>
              <td class="${r[2].includes('🚫')?'td-warn':'td-calc'}">${esc(r[2])}</td>
            </tr>`).join('')}
          </tbody>
        </table></div>
      </div>`)
     : `
      <div class="card">
        <h3>🗣️ Escore de Westley — Gravidade da Laringite Aguda / Crupe Viral (0 a 17 pts)</h3>
        <div class="form-grid">
          <div class="field"><label>Estridor Inspiratório</label><select class="u2-west"><option value="0">Ausente (0)</option><option value="1">Apenas com agitação/estetoscópio (+1)</option><option value="2">Audível em repouso (+2)</option></select></div>
          <div class="field"><label>Tiragem / Retrações</label><select class="u2-west"><option value="0">Ausente (0)</option><option value="1">Leve (+1)</option><option value="2">Moderada (+2)</option><option value="3">Acentuada / Grave (+3)</option></select></div>
          <div class="field"><label>Entrada de Ar à Ausculta</label><select class="u2-west"><option value="0">Normal (0)</option><option value="1">Diminuída (+1)</option><option value="2">Muito diminuída (+2)</option></select></div>
          <div class="field"><label>Cianose</label><select class="u2-west"><option value="0">Ausente (0)</option><option value="4">Com agitação (+4)</option><option value="5">Em repouso (+5)</option></select></div>
          <div class="field"><label>Nível de Consciência</label><select class="u2-west"><option value="0">Normal / Alerta (0)</option><option value="5">Desorientado / Letárgico (+5)</option></select></div>
        </div>
        <div id="u2_west_out"></div>
      </div>

      <div class="card">
        <h3>🧠 Escala de Coma de Glasgow Pediátrica (&lt; 2 anos / Pré-Verbal vs. ≥ 2 anos) &amp; Crise Febril</h3>
        <div class="form-grid-3">
          <div class="field"><label>Abertura Ocular</label>
            <select class="u2-pgcs">
              <option value="4">4 — Espontânea</option>
              <option value="3">3 — À voz / chamado</option>
              <option value="2">2 — À dor / pressão</option>
              <option value="1">1 — Ausente</option>
            </select>
          </div>
          <div class="field"><label>Resposta Verbal (Lactente / Criança)</label>
            <select class="u2-pgcs">
              <option value="5">5 — Arrulha, balbucia, sorri / Orientada</option>
              <option value="4">4 — Choro irritado consolável / Confusa</option>
              <option value="3">3 — Chora apenas à dor / Palavras desconexas</option>
              <option value="2">2 — Geme à dor / Sons incompreensíveis</option>
              <option value="1">1 — Ausente</option>
            </select>
          </div>
          <div class="field"><label>Resposta Motora (Lactente / Criança)</label>
            <select class="u2-pgcs">
              <option value="6">6 — Movimentos espontâneos normais / Obedece</option>
              <option value="5">5 — Retira ao toque / Localiza dor</option>
              <option value="4">4 — Retira à dor (flexão normal)</option>
              <option value="3">3 — Flexão anormal (decorticação)</option>
              <option value="2">2 — Extensão anormal (descerebração)</option>
              <option value="1">1 — Ausente / Flácida</option>
            </select>
          </div>
        </div>
        <div id="u2_pgcs_out"></div>
        <div class="alert blue" style="margin-top:10px;">
          <strong>🌡️ Crise Febril Simples vs. Complexa (6 meses a 5 anos, sem infecção do SNC nem distúrbio metabólico):</strong><br>
          • <strong>Simples (~75%):</strong> Tônico-clônica <b>generalizada</b> + duração <b>&lt; 15 min</b> + <b>única em 24 horas</b> + recuperação pós-ictal rápida e completa. Conduta: antitérmico p/ conforto, buscar foco da febre; NÃO pede EEG/TC/anticonvulsivante contínuo (punção lombar se sinais meníngeos, &lt;6–12m não vacinado p/ Hib/Pneumo ou uso prévio de ATB que mascare meningite!).<br>
          • <strong>Complexa:</strong> Focal, duração <b>&ge; 15 min</b> ou <b>recorrência em &lt; 24 horas</b> → observação hospitalar prolongada e investigação individualizada.
        </div>
      </div>
    `}`;
}

// ===== 3. MORDEDURAS, RAIVA, TÉTANO, PEP HIV (<35kg) & PEÇONHENTOS NA CRIANÇA =====
function renderMordPeconPed(ctx){
  const tab = ctx.subTab.u2_mord_pecon || 'mord';
  const P = ctx.getPed();
  const { F, R, esc } = ctx;
  const kg = P.kg;

  const clavMl = Math.min(11, R((kg * 45) / 80, 1)); // 90 mg/kg/d em 400+57/5mL (ou 50 mg/kg/d profilaxia = 25 mg/kg/dose)
  const clavProfMl = Math.min(11, R((kg * 25) / 80, 1));
  const clindaMg = Math.min(600, R(kg * 10, 0));
  const smxMl = Math.min(20, R((kg * 20) / 40, 1));
  const sarUi = R(kg * 40, 0);   // SAR 40 UI/kg (amp 1.000 UI/5 mL = 200 UI/mL)
  const igharUi = R(kg * 20, 0); // IGHAR 20 UI/kg (150 UI/mL)

  // PEP HIV Pediátrica (< 35 kg) PCDT-MS
  let pepPedStr = '';
  if (kg >= 35) {
    pepPedStr = '≥ 35 kg (Esquema Adulto SUS por 28 dias): Tenofovir (TDF) 300 mg + Lamivudina (3TC) 300 mg (1 cp VO 1x/dia) + Dolutegravir (DTG) 50 mg (1 cp VO 1x/dia).';
  } else if (P.idadeDias >= 28 && kg >= 3) {
    const dtgDisp = kg < 6 ? '5 mg (1 cp disp. 5mg)' : (kg < 10 ? '15 mg (3 cp disp. 5mg)' : (kg < 14 ? '20 mg (4 cp disp. 5mg)' : (kg < 20 ? '25 mg (5 cp disp. 5mg)' : '30 mg (6 cp disp. 5mg) ou 1 cp film-coated 50mg se ≥20kg!')));
    pepPedStr = `Criança ≥ 4 semanas e ${F(kg,1)} kg (por 28 dias — PCDT-MS): AZT sol. oral 10 mg/mL (${kg<9?F(kg*12/10,1)+' mL (12 mg/kg)':(kg<30?F(kg*9/10,1)+' mL (9 mg/kg)':'30 mL (300 mg)')} 12/12h) + Lamivudina (3TC) sol. 10 mg/mL (${F(Math.min(15,kg*4/10),1)} mL = 4 mg/kg 12/12h, máx 150 mg) + Dolutegravir comprimido dispersível 5 mg: ${dtgDisp} VO 1x/dia (se indisponível: Raltegravir granulado/mastigável ou LPV/r).`;
  } else {
    pepPedStr = 'RN < 28 dias: consultar protocolo de Profilaxia de Exposição ao HIV Neonatal na Unidade 1 (Neonatologia).';
  }

  return `
    ${ctx.renderPedBar(true)}
    <div class="pills">
      <button class="pill ${tab==='mord'?'active':''}" data-subtab="u2_mord_pecon:mord">🐶 1. Mordeduras, Raiva (SAR/IGHAR), Tétano &amp; PEP Ped</button>
      <button class="pill ${tab==='pecon'?'active':''}" data-subtab="u2_mord_pecon:pecon">🦂 2. Animais Peçonhentos na Criança (Escorpião, Aranha, Serpentes)</button>
    </div>

    ${tab === 'mord' ? (!P.hasKg ? `<div class="alert amber"><strong>⚠️ Informe o Peso e a Idade na barra acima</strong> para calcular Amoxicilina+Clavulanato, SAR/IGHAR (UI/kg) e PEP HIV pediátrica.</div>` : `
      <div class="card">
        <h3>🐶 Mordeduras (Cão, Gato, Humana), Raiva, Tétano &amp; PEP HIV na Criança (${F(kg,1)} kg)</h3>
        <div class="tbl-wrap"><table class="med-tbl">
          <thead><tr><th>Eixo de Conduta</th><th>Cálculo &amp; Regra Pediátrica (${F(kg,1)} kg)</th></tr></thead>
          <tbody>
            <tr><td><b>1. Limpeza &amp; Sutura</b></td><td>Lavagem exaustiva com água corrente e sabão + irrigação sob pressão com SF 0,9%. <b>NÃO suturar</b> feridas puntiformes (gato!), mordeduras em mãos/pés, &gt;8h ou infectadas. Em <b>face (&lt;8h, importante estética na criança):</b> permitido aproximar com pontos simples frouxos espaçados + ATB profilático obrigatório!</td></tr>
            <tr><td><b>2. Antibiótico Pediátrico<br>(Profilaxia 5d | Infecção 7–10d)</b></td><td class="td-calc">• <b>1ª Escolha — Amoxicilina + Clavulanato 400+57 mg/5 mL:</b> Dose padrão (50 mg/kg/d) = <b>${F(clavProfMl,1)} mL 12/12h</b> | Infecção instalada (90 mg/kg/d) = <b>${F(clavMl,1)} mL 12/12h</b>.<br>• <b>Alergia à Penicilina na Criança:</b> Clindamicina (${clindaMg} mg VO/EV 8/8h) + SMX-TMP 200+40/5mL (${P.idadeAnos<0.17?'CI <2m — usar Cefotaxima/Ceftriaxona se não anafilática':F(smxMl,1)+' mL VO 12/12h'}).<br>• <b>Grave/Internada EV:</b> Ampicilina + Sulbactam 50 mg/kg/dose (${R(Math.min(2000,kg*50),0)} mg Ampi) EV 6/6h ou Ceftriaxona + Clindamicina.</td></tr>
            <tr><td><b>3. Profilaxia de Raiva (MS)</b></td><td class="td-calc">• <b>Vacina Antirrábica (4 doses — D0, D3, D7, D14):</b> mesma dose do adulto (0,5 ou 1 mL conforme frasco) IM no <b>vasto lateral da coxa em &lt; 2 anos</b> ou deltoide em &ge; 2 anos (NUNCA no glúteo!).<br>• <b>Acidente Grave s/ animal observável ou Qualquer Morcego/Silvestre — Soro infiltrado na ferida:</b><br>  - <b>SAR heterólogo (40 UI/kg):</b> <b>${sarUi} UI</b> (= ${F(sarUi/200,1)} mL do frasco 200 UI/mL)<br>  - <b>IGHAR humana (20 UI/kg):</b> <b>${igharUi} UI</b> (= ${F(igharUi/150,2)} mL do frasco 150 UI/mL)</td></tr>
            <tr><td><b>4. Profilaxia de Tétano</b></td><td>Conferir doses de <b>Penta / DTP / dT</b> na caderneta: se &lt; 3 doses ou incerta em ferimento sujo/mordedura/profundo → atualizar vacina + <b>IGHAT 250 UI IM</b> (ou SAT 5.000 UI IM) em grupo muscular diferente da vacina! Se &ge; 3 doses e última há &lt; 5 anos: nada a fazer.</td></tr>
            <tr><td><b>5. PEP HIV Pediátrica (&le;72h)</b></td><td class="td-calc">${esc(pepPedStr)}</td></tr>
          </tbody>
        </table></div>
      </div>`)
     : `
      <div class="card">
        <h3>🦂 Acidentes por Animais Peçonhentos na Criança — Regras que Salvam Vidas (CIATox: 0800-722-6001)</h3>
        <div class="alert red" style="margin-top:0;">
          <strong>🚨 DUAS REGRAS DE OURO EM PEDIATRIA:</strong><br>
          1) <strong>A DOSE (NÚMERO DE AMPOLAS) DE SORO ANTIVENENO NA CRIANÇA É EXATAMENTE IGUAL À DO ADULTO!</strong> O soro neutraliza a quantidade de veneno injetada pelo animal (a criança recebe a mesma carga de veneno em menor massa corporal, sendo muito mais grave — NUNCA reduzir ampolas pelo peso!).<br>
          2) <strong>ESCORPIÃO EM CRIANÇAS &lt; 7 A 10 ANOS = EMERGÊNCIA DE ALTO RISCO DE ÓBITO!</strong> O surgimento de <strong>VÔMITOS, sudorese profusa, agitação/sonolência, taqui/bradicardia ou priapismo</strong> classifica como Moderado/Grave → aplicar Soro Antiescorpiônico (SAEsc) EV IMEDIATO / transferir em Vaga Zero para polo de soro! Mesmo assintomática (só dor local), observar criança por <strong>no mínimo 6 a 12 horas!</strong>
        </div>

        <div class="tbl-wrap"><table class="med-tbl">
          <thead><tr><th>Acidente</th><th>Classificação &amp; Sinais na Criança</th><th>Ampolas de Soro EV (Padrão MS — Igual Adulto!) &amp; Suporte (${F(kg,1)} kg)</th></tr></thead>
          <tbody>
            <tr><td><b>Escorpião<br>(Tityus serrulatus)</b></td><td>• <b>Leve:</b> só dor/parestesia local (obs 6–12h!).<br>• <b>Moderado:</b> dor + vômitos ocasionais, sudorese, agitação, taquicardia.<br>• <b>Grave:</b> vômitos profusos incoercíveis, sialorreia, arritmia, <b>EAP cardiogênico/adrenérgico e choque!</b></td><td class="td-calc">• <b>Leve:</b> Compressa morna + Dipirona + Bloqueio local Lidocaína 2% s/ vaso (${F(Math.min(4,kg*0.15),1)} mL).<br>• <b>Moderado:</b> <b>2 a 3 ampolas de SAEsc</b> (ou SAAr) EV!<br>• <b>Grave:</b> <b>4 a 6 ampolas de SAEsc</b> EV + UTI (Dobutamina se choque cardiogênico/EAP; evitar sobrecarga de SF!). Pedir ECG, Troponina, HGT, K⁺, Amilase e RX tórax.</td></tr>
            <tr><td><b>Aranha-Marrom<br>(Loxosceles)</b></td><td>Picada pouco dolorosa → 12–36h placa marmórea (isquemia/equimose/bolha) → necrose seca. <b>Forma Cutâneo-Visceral (Hemolítica):</b> febre, icterícia, hemoglobinúria (urina escura), anemia aguda e LRA!</td><td class="td-calc">• Compressa fria + analgesia + <b>Prednisolona 1 mg/kg/dia (${F(Math.min(20,kg/3),1)} mL da 3mg/mL) por 5 dias</b>.<br>• <b>Cutânea grave:</b> <b>5 ampolas SALox</b> (ou 5 SAA) EV.<br>• <b>Cutâneo-hemolítica:</b> <b>10 ampolas SALox/SAA</b> EV + hidratação vigorosa (colher Hb, Retic, BT/BI, LDH, Cr, EAS).</td></tr>
            <tr><td><b>Serpente Jararaca<br>(Bothrops — 90%)</b></td><td>Edema tenso ascendente, dor, equimose, bolhas, sangramento gengival/urinário e Tempo de Coagulação (TC/INR) alargado.</td><td class="td-calc">• Elevar membro, hidratar, analgesia (<b>PROIBIDO AINE!</b>).<br>• <b>Soro Antibotrópico (SAB) EV:</b> Leve <b>2–4 amp</b> | Moderado <b>4–8 amp</b> | Grave <b>12 amp</b>. Repetir +2 amp se TC permanecer incoagulável após 12h!</td></tr>
            <tr><td><b>Cascavel (Crotalus) &amp; Coral (Micrurus)</b></td><td>• <b>Cascavel:</b> discreto sinal local + <b>ptose palpebral (fácies miastênica)</b> + mialgia + urina cor de Coca-Cola (rabdomiólise/CPK alta/LRA).<br>• <b>Coral:</b> ptose + fraqueza muscular → paralisia respiratória!</td><td class="td-calc">• <b>Cascavel (SAC EV):</b> Leve <b>5 amp</b> | Mod <b>10 amp</b> | Grave <b>20 amp</b> + hidratação p/ diurese 1–2 mL/kg/h (${R(kg*1.5,0)} mL/h).<br>• <b>Coral (SAEla EV):</b> Todo caso sintomático é GRAVE = <b>10 ampolas EV</b> + prontidão p/ IOT/VM!</td></tr>
          </tbody>
        </table></div>
      </div>`}
    `}`;
}

// ===== 4. CORPOS ESTRANHOS (SBP) & PROCEDIMENTOS RÁPIDOS NO PS PED =====
function renderCorposProc(ctx){
  const tab = ctx.subTab.u2_corpos_proc || 'ce';
  const P = ctx.getPed();
  const { F, R } = ctx;
  const kg = P.kg;

  return `
    ${ctx.renderPedBar(true)}
    <div class="pills">
      <button class="pill ${tab==='ce'?'active':''}" data-subtab="u2_corpos_proc:ce">🧲 1. Ingestão de Corpo Estranho (Pilha Botão, Ímãs, Moedas) &amp; OVACE</button>
      <button class="pill ${tab==='proc'?'active':''}" data-subtab="u2_corpos_proc:proc">🦴 2. Procedimentos Ped (Pronação Dolorosa, Sedação IN &amp; Punção Lombar)</button>
    </div>

    ${tab === 'ce' ? `
      <div class="card">
        <h3>🔋 Ingestão de Corpo Estranho — Diretriz SBP / NASPGHAN (RX Pescoço + Tórax + Abdome PA e Perfil!)</h3>
        <div class="alert red" style="margin-top:0;">
          <strong>🚨 EMERGÊNCIA MÁXIMA — BATERIA / PILHA BOTÃO NO ESÔFAGO (Sinal do "Duplo Halo / Anel" no RX PA e "Degrau" no Perfil):</strong><br>
          Causa necrose liquefativa transmural e fístula traqueoesofágica ou aortoesofágica fatal em <strong>2 horas</strong>! <strong>Endoscopia Digestiva Alta (EDA) de EMERGÊNCIA (&lt; 2h, mesmo sem jejum completo!)</strong>.<br>
          🍯 <strong>PROTOCOLO DO MEL PURO / SUCRALFATO (Ponte até a EDA — neutraliza o pH alcalino na mucosa!):</strong><br>
          • <strong>SOMENTE se criança &ge; 12 MESES de idade</strong> (PROIBIDO em &lt; 1 ano pelo risco de botulismo!), ingestão há <strong>&lt; 12 horas</strong>, acordada/deglutindo e SEM sinais de perfuração/mediastinite/sepse: dar <strong>10 mL (2 colheres de chá) de MEL PURO VO a cada 10 minutos</strong> (até 6 doses) a caminho da endoscopia!<br>
          • Alternativa (qualquer idade se &lt; 12h e sem perfuração): <strong>Sucralfato suspensão (1 g/5 mL): 10 mL VO a cada 10 minutos</strong> (até 3 doses). Não induzir vômito!
        </div>

        <div class="tbl-wrap"><table class="med-tbl">
          <thead><tr><th>Objeto Ingerido</th><th>Localização / Cenário</th><th>Conduta &amp; Prazo para Remoção Endoscópica (SBP)</th></tr></thead>
          <tbody>
            <tr><td><b>Pilha / Bateria Botão</b></td><td><b>Esôfago</b> (qualquer sintoma ou assintomática)</td><td class="td-red"><b>EMERGÊNCIA ABSOLUTA (&lt; 2 horas)!</b> Mel ≥12m / Sucralfato (&lt;12h) enquanto mobiliza endoscopista/centro cirúrgico.</td></tr>
            <tr><td><b>Pilha / Bateria Botão</b></td><td><b>Estômago / Pós-pilórica</b></td><td>• Sintomática, co-ingestão de ímã, ou criança &lt;5 anos c/ bateria &ge;20 mm: <b>EDA urgente (&lt;12–24h)</b>.<br>• Assintomática (&gt;5a ou &lt;20 mm): observação domiciliar + RX em 48h (se &ge;20mm) ou 7–14d; PS imediato se dor, vômito, febre ou melena!</td></tr>
            <tr><td><b>Ímãs (Neodímio)</b></td><td><b>&ge; 2 Ímãs</b> (ou 1 ímã + objeto metálico)</td><td class="td-red"><b>URGÊNCIA (&lt; 12–24h)</b> se alcançáveis por EDA/colonoscopia! Atraem alças intestinais distintas causando isquemia, fístula e perfuração silenciosa! Se pós-ligamento de Treitz: internar + RX seriado 8–12h (cirurgia se parar de progredir ou dor!).</td></tr>
            <tr><td><b>Objetos Pontiagudos</b><br>(agulha, alfinete aberto, osso, vidro)</td><td><b>Esôfago ou Estômago/Duodeno</b></td><td class="td-red">Esôfago = <b>Emergência (&lt;2h)</b>. Estômago/Duodeno proximal = <b>Urgência (&lt;24h)</b> pelo risco de perfuração (15–35% na válvula ileocecal!). Se já passou do duodeno: internar + RX diário.</td></tr>
            <tr><td><b>Moeda / Objeto Rombo</b></td><td><b>Esôfago vs. Estômago</b></td><td>• <b>Esôfago c/ sialorreia/dispneia:</b> Emergência (&lt;2h). Assintomático no esôfago: remover em <b>&lt;24h</b>.<br>• <b>Estômago assintomático:</b> se diâmetro &lt;2,5 cm e comprimento &lt;6 cm → alta com observação das fezes + RX semanal (EDA só se retido no estômago após 3–4 semanas!).</td></tr>
          </tbody>
        </table></div>
      </div>

      <div class="card">
        <h3>🫁 Engasgo / Obstrução de Via Aérea por Corpo Estranho (OVACE — PALS)</h3>
        <div class="form-grid">
          <div class="dil-box ok">
            <b class="db-t">🟢 Obstrução Leve (Tosse Efetiva, Chora, Respira)</b>
            • <b>NÃO</b> bater nas costas nem sacudir!<br>
            • Manter calma, incentivar a tosse espontânea sob vigilância contínua e preparar oxigênio/suporte caso evolua para obstrução grave.
          </div>
          <div class="dil-box no">
            <b class="db-t">🔴 Obstrução Grave (Tosse Silenciosa, Cianose, Incapaz de Chorar/Falar)</b>
            • <b>Lactente &lt; 1 ano (consciente):</b> apoiar de bruços no antebraço (cabeça mais baixa que o tronco, segurando a mandíbula) → <b>5 golpes interescapulares</b> + virar de barriga p/ cima → <b>5 compressões torácicas</b> (2 dedos na linha intermamilar). <i>NUNCA fazer Heimlich abdominal em &lt; 1 ano (risco de rotura hepática)!</i><br>
            • <b>Criança &ge; 1 ano (consciente):</b> <b>Manobra de Heimlich</b> (compressões abdominais rápidas para dentro e para cima, acima da cicatriz umbilical) até expelir ou desmaiar.<br>
            • <b>Tornou-se Inconsciente (qualquer idade):</b> apoiar em superfície rígida, iniciar <b>RCP pelas compressões</b> e, antes de cada ventilação, abrir a boca e retirar o objeto <b>SOMENTE se visível</b> (proibida varredura digital às cegas!).
          </div>
        </div>
      </div>
    ` : `
      <div class="card">
        <h3>🦴 Redução da Pronação Dolorosa (Subluxação da Cabeça do Rádio — 1 a 4 anos)</h3>
        <p class="muted" style="margin-bottom:8px;"><strong>Quadro típico:</strong> após tração longitudinal pelo braço estendido ("puxão" para não cair), a criança para imediatamente de usar o membro, mantendo-o imóvel ao lado do corpo com cotovelo levemente fletido e antebraço pronado (sem edema, equimose ou deformidade óssea focal → <strong>dispensa RX!</strong> Se houve queda/trauma direto ou dor óssea focal no côndilo/olécrano: fazer RX antes para excluir fratura supracondiliana!).</p>
        <div class="form-grid">
          <div class="dil-box live">
            <b class="db-t">🥇 Técnica 1 — HIPERPRONAÇÃO (1ª Escolha — Maior Sucesso na 1ª Tentativa!)</b>
            1) Segure o cotovelo da criança a ~90°, apoiando seu polegar suavemente sobre a <b>cabeça do rádio</b>.<br>
            2) Com a outra mão no punho da criança, gire o antebraço firmemente em <b>HIPERPRONAÇÃO</b> máxima (palma virada para baixo e para fora) até sentir/ouvir um pequeno <i>"click"</i> sob seu polegar.<br>
            3) Aguarde 10–15 min na sala de espera: a criança volta a elevar o braço acima da cabeça para pegar um brinquedo!
          </div>
          <div class="dil-box ok">
            <b class="db-t">🥈 Técnica 2 — SUPINAÇÃO + FLEXÃO MÁXIMA (Clássica)</b>
            1) Polegar apoiado sobre a cabeça do rádio.<br>
            2) Realize <b>supinação completa</b> do antebraço (palma para cima) seguida imediatamente, num movimento contínuo, de <b>flexão total do cotovelo</b> (levando a mão da criança ao ombro dela).
          </div>
        </div>
      </div>

      ${!P.hasKg ? `<div class="alert amber"><strong>⚠️ Informe o Peso na barra acima</strong> para calcular Lidocaína máxima e Sedoanalgesia Intranasal.</div>` : `<div class="card">
        <h3>💉 Sedoanalgesia Rápida p/ Procedimentos, Punção Lombar &amp; Sondagem (${F(kg,1)} kg)</h3>
        <div class="tbl-wrap"><table class="med-tbl">
          <thead><tr><th>Procedimento</th><th>Doses &amp; Calibres Calculados (${F(kg,1)} kg)</th></tr></thead>
          <tbody>
            <tr><td><b>Anestesia Local Segura<br>(Lidocaína 2% = 20 mg/mL)</b></td><td class="td-calc">• <b>Sem vasoconstritor (teto 4,5 mg/kg):</b> máx <b>${F(Math.min(15, kg*4.5/20), 1)} mL</b> (${R(Math.min(300,kg*4.5),0)} mg)<br>• <b>Com vasoconstritor (teto 7 mg/kg):</b> máx <b>${F(Math.min(25, kg*7/20), 1)} mL</b> (${R(Math.min(500,kg*7),0)} mg — proibido em dedos, pênis, ponta nasal e orelha!). Tamponar 9 mL Lido + 1 mL NaHCO₃ 8,4% reduz dor da infiltração!</td></tr>
            <tr><td><b>Sedoanalgesia Intranasal<br>(Atomizador / Sutura / Redução)</b></td><td class="td-calc">• <b>Fentanil IN (50 mcg/mL — dor):</b> 1,5 mcg/kg = <b>${F(Math.min(2, kg*1.5/50), 2)} mL</b> (dividir metade em cada narina; máx 100 mcg)<br>• <b>Midazolam IN (5 mg/mL — ansiólise):</b> 0,2–0,3 mg/kg = <b>${F(Math.min(2, kg*0.25/5), 2)} mL</b> (arde — avisar pais!)<br>• <b>Sacarose 25% / Leite materno</b> (em RN e &lt;3 meses: 0,5–2 mL VO 2 min antes da punção).</td></tr>
            <tr><td><b>Punção Lombar Pediátrica</b></td><td>• <b>Espaço:</b> L3–L4 ou L4–L5 (linha das cristas ilíacas = L4). Agulha 22G (1,5 pol em RN/lactente; 2,5–3,5 pol em maiores). Evitar flexão cervical excessiva em RN/lactentes (hipóxia/apneia!).<br>• <b>Contraindicações imediatas (fazer ATB empírico 1º!):</b> instabilidade cardiorrespiratória, sinais de HIC/herniação, déficit focal, plaquetas &lt;50.000/coagulopatia ou infecção cutânea no sítio.</td></tr>
            <tr><td><b>Cateterismo Vesical p/ Urocultura</b></td><td><b>Calibre Sonda Uretral:</b> RN prematuro: <b>4 Fr</b> | RN termo / &lt;1a: <b>5 a 6 Fr</b> | 1 a 5 anos: <b>6 a 8 Fr</b> | 6 a 12 anos: <b>8 a 10 Fr</b> | Adolescente: <b>12 a 14 Fr</b>. (Corte urocultura por cateterismo AAP: &ge; 50.000 UFC/mL + piúria).</td></tr>
          </tbody>
        </table></div>
      </div>
    `}`;
}

// ===== 5. PRESCRIÇÕES PRONTAS PEDIÁTRICAS AO VIVO (16 RECEITAS) =====
function renderRxPed(ctx){
  const P = ctx.getPed();
  const S = getPortaCalcHelper(P);
  const { F, R, esc } = ctx;
  const kg = P.kg;
  const wLbl = `${F(kg, kg<5?2:1)} kg`;
  const q = (ctx.STATE.filterText || '').toLowerCase();

  const baseList = window.MB_BUILD_PED_RX ? window.MB_BUILD_PED_RX(P) : [];
  const pegManutG = R(kg * 0.7, 0);
  const pegDesimpG = Math.min(60, R(kg * 1.2, 0));

  const extraRx = [
    {
      title: `LARINGITE AGUDA / CRUPE VIRAL — ALTA PÓS-PS (${wLbl})`,
      text: `LARINGITE AGUDA / CRUPE VIRAL (${wLbl}):\n(DEXAMETASONA DOSE ÚNICA JÁ ADMINISTRADA NO PRONTO-SOCORRO)\nUSO INTERNO:\n1) ${S.dipBlock ? `PARACETAMOL GOTAS 200 MG/ML (SUS): DAR ${S.paraGts} GOTAS VO 6/6H SE FEBRE/DOR` : `DIPIRONA GOTAS 500 MG/ML (SUS): DAR ${S.dipGts} GOTAS VO 6/6H SE FEBRE/DOR`}.\nUSO NASAL:\n2) SORO FISIOLÓGICO 0,9% — LAVAGEM NASAL SUAVE FREQUENTE (MANTER CRIANÇA CALMA NO COLO).\nORIENTAÇÕES:\n- UMIDIFICAR O AMBIENTE E EVITAR CHORO/AGITAÇÃO (PIORA O ESTRIDOR).\n- RETORNAR IMEDIATAMENTE AO PS SE ESTRIDOR ("SOM ROUCO AO PUXAR O AR") EM REPOUSO, AFUNDAMENTO DAS COSTELAS/FÚRCULA, SALIVAÇÃO EXCESSIVA OU PROSTRAÇÃO.`
    },
    {
      title: `CONSTIPAÇÃO FUNCIONAL INFANTIL — PEG 4000 (${wLbl})`,
      text: `CONSTIPAÇÃO FUNCIONAL INFANTIL (${wLbl}):\nUSO INTERNO:\n1) POLIETILENOGLICOL 4000 SEM ELETRÓLITOS ($ — SACHÊ 14 G OU PÓ):\n   • SE FECALOMA / DESIMPACTAÇÃO ORAL (3 A 6 DIAS): DILUIR ${pegDesimpG} G (≈ ${F(pegDesimpG/14,1)} SACHÊ(S) DE 14G) EM ÁGUA/SUCO AO DIA.\n   • MANUTENÇÃO DIÁRIA CONTÍNUA (MÍNIMO 2 MESES): DILUIR ${pegManutG} G (≈ ${F(pegManutG/14,1)} SACHÊ(S) DE 14G) EM ÁGUA 1X/DIA, AJUSTANDO PARA 1 EVACUAÇÃO MACIA E INDOLOR AO DIA.\nOU (ALTERNATIVA REMUME/SUS):\n1) LACTULOSE 667 MG/ML: DAR ${F(Math.min(30, kg*1.5), 1)} ML/DIA DIVIDIDO DE 12/12H.\nORIENTAÇÕES: ÁGUA ABUNDANTE, MAMÃO/AMEIXA/AVEIA E TREINO DE VASO 5 MIN APÓS REFEIÇÕES COM BANQUINHO SOB OS PÉS (NÃO SUSPENDER ABRUPTAMENTE!).`
    },
    {
      title: `MORDEDURA ANIMAL — PROFILAXIA / TRATAMENTO AMBULATORIAL (${wLbl})`,
      text: `MORDEDURA ANIMAL (${wLbl}):\nUSO INTERNO:\n1) AMOXICILINA + CLAVULANATO SUSP. 400 + 57 MG/5 ML ($ / REMUME) ----------- 01 FRASCO\n   DAR ${F(S.clav, 1)} ML, VIA ORAL, DE 12/12 HORAS, POR 5 DIAS (PROFILAXIA) A 7–10 DIAS (SE INFECÇÃO).\n2) ${S.dipBlock ? `PARACETAMOL GOTAS 200 MG/ML: DAR ${S.paraGts} GOTAS` : `DIPIRONA GOTAS 500 MG/ML: DAR ${S.dipGts} GOTAS`} VO DE 6/6H SE DOR OU FEBRE.\nORIENTAÇÕES:\n- LAVAR DIARIAMENTE COM ÁGUA E SABÃO NEUTRO. CONFERIR ESQUEMA DE VACINA ANTIRRÁBICA E TÉTANO NA UBS.\n- REAVALIAÇÃO OBRIGATÓRIA EM 48H (OU IMEDIATA SE VERMELHIDÃO CRESCENTE, PUS OU FEBRE).`
    },
    {
      title: `VERMINOSES / OXIURÍASE PEDIÁTRICA (${wLbl})`,
      text: `PARASITOSE INTESTINAL / OXIURÍASE (${wLbl}):\nUSO INTERNO:\n${P.idadeAnos < 1 ? '• CRIANÇA < 1 ANO: EVITAR ALBENDAZOL DE ROTINA (AVALIAR NITAZOXANIDA ≥1A OU TRATAMENTO ESPECÍFICO APÓS EPF).' : (P.idadeAnos < 2 ? '1) ALBENDAZOL SUSP. 40 MG/ML (SUS — 1 A 2 ANOS): DAR 5 ML (200 MG) VO DOSE ÚNICA.' : '1) ALBENDAZOL SUSP. 40 MG/ML (SUS — ≥ 2 ANOS): DAR 10 ML (400 MG — 1 FRASCO INTEIRO) VO DOSE ÚNICA (NA OXIURÍASE: REPETIR EM 14 DIAS E TRATAR TODOS DA CASA; NA GIARDÍASE: 10 ML/DIA POR 5 DIAS!).')}\nORIENTAÇÕES: CORTAR UNHAS CURTAS, LAVAR ROUPAS ÍNTIMAS E DE CAMA COM ÁGUA QUENTE NO DIA DO TRATAMENTO.`
    },
    {
      title: `DERMATITE DE FRALDAS & CANDIDÍASE PERINEAL (${wLbl})`,
      text: `DERMATITE DA ÁREA DE FRALDAS (${wLbl}):\nUSO TÓPICO:\n1) CREME DE BARREIRA COM ÓXIDO DE ZINCO (SUS / $) ------------------------- 01 BISNAGA\n   APLICAR CAMADA GENEROSA A CADA TROCA DE FRALDAS APÓS HIGIENE COM ÁGUA MORNA E ALGODÃO (EVITAR LENÇO UMEDECIDO PERFUMADO).\n2) SE CANDIDÍASE ASSOCIADA (VERMELHO VIVO NAS DOBRAS + LESÕES SATÉLITES):\n   NISTATINA CREME 100.000 UI/G (SUS) OU MICONAZOL CREME 2% (SUS) — APLICAR FINA CAMADA NAS LESÕES 3 A 4X/DIA (ANTES DO CREME DE BARREIRA) POR 7 A 10 DIAS.`
    }
  ];

  const allRx = baseList.concat(extraRx).filter(x => !q || x.title.toLowerCase().includes(q) || x.text.toLowerCase().includes(q));

  if (!P.hasKg) {
    return `${ctx.renderPedBar(true)}<div class="alert amber"><strong>⚠️ Informe o Peso e a Idade da criança na barra acima</strong> para gerar as 16 receitas pediátricas calculadas ao vivo em gotas e mL.</div>`;
  }
  return `
    ${ctx.renderPedBar(true)}
    <div class="filter-bar">
      <input type="search" id="u2_rx_q" value="${esc(ctx.STATE.filterText)}" placeholder="Filtrar receita pediátrica (ex.: oma, ivas, asma, geca, itu, dengue, crupe, constipação, mordedura, assadura)...">
    </div>
    <div class="rx-grid">
      ${allRx.map((x, i) => `
        <div class="tpl-box" id="u2-rx-${i}">
          <div class="tpl-head">
            <b>${esc(x.title)} <span class="tag-sus">Ao Vivo</span></b>
            <div class="tpl-acts">
              <button class="btn-copy" onclick="doCopy(${ctx.regCopy(x.text, x.title+' copiada!')})">Copiar</button>
              <button class="btn-copy" onclick="doPrintRx(${ctx.regPrint(x.title, x.text)})">Imprimir</button>
              <button class="btn-outline btn-sm" data-action="send-rx-json" data-src="${esc(x.title)}" data-items="${esc(JSON.stringify([x.text]))}">+ Ficha</button>
            </div>
          </div>
          <div class="tpl-pre">${ctx.badgeText(x.text)}</div>
        </div>`).join('')}
    </div>`;
}

// ===== RECALC ESCORES PS PED =====
function recalcWestley(ctx){
  const out = document.getElementById('u2_west_out');
  if (!out) return;
  let pts = 0;
  document.querySelectorAll('.u2-west').forEach(s => { pts += parseInt(s.value,10)||0; });
  const P = ctx.getPed();
  const dexMg = P.hasKg ? ctx.F(Math.min(10, P.kg * 0.3), 1) + ' mg' : '0,15–0,6 mg/kg (informe peso acima)';
  const adrMl = P.hasKg ? ctx.F(Math.min(5, P.kg * 0.5), 1) + ' mL' : '0,5 mL/kg, máx 5 mL (informe peso acima)';
  let cls = 'green', lvl = 'Crupe Leve (≤ 2 pts)', cond = `Dexametasona dose única (${dexMg} VO) + manter criança tranquila no colo + alta com sinais de alarme (sem necessidade de NBZ com adrenalina).`;
  if (pts >= 8) {
    cls = 'red'; lvl = pts >= 12 ? `Falência Respiratória Iminente (${pts} pts)` : `Crupe Grave (${pts} pts)`;
    cond = `O₂ umidificado + NBZ IMEDIATA com Adrenalina PURA 1 mg/mL (${adrMl} puro) + Dexametasona ${dexMg} IM/EV + Sala Vermelha / UTI Pediátrica (prontidão p/ IOT com tubo 0,5 mm menor!).`;
  } else if (pts >= 3) {
    cls = 'amber'; lvl = `Crupe Moderado (${pts} pts)`;
    cond = `Dexametasona (${dexMg} VO ou IM) + NBZ com Adrenalina PURA 1 mg/mL (${adrMl} puro) + OBSERVAÇÃO OBRIGATÓRIA no PS por no mínimo 3 a 4 horas após a nebulização (risco de efeito rebote!).`;
  }
  out.innerHTML = `<div class="alert ${cls}" style="margin-top:10px;"><strong>Westley: ${lvl}</strong><br>${cond}</div>`;
}

function recalcPedGcs(){
  const out = document.getElementById('u2_pgcs_out');
  if (!out) return;
  let pts = 0;
  document.querySelectorAll('.u2-pgcs').forEach(s => { pts += parseInt(s.value,10)||0; });
  const cls = pts <= 8 ? 'red' : (pts <= 12 ? 'amber' : 'green');
  const msg = pts <= 8 ? '🚨 ECG ≤ 8: Coma grave — indicação de proteção definitiva da via aérea (SRI/IOT) + checar HGT imediato!' : (pts <= 12 ? '⚠️ ECG 9–12: Rebaixamento moderado — monitorização rigorosa, HGT e neuroimagem/investigação.' : '✅ ECG 13–15: Vigilância neurológica seriada.');
  out.innerHTML = `<div class="alert ${cls}" style="margin-top:10px;"><strong>Glasgow Pediátrico: ${pts}/15 pontos</strong> — ${msg}</div>`;
}

// ===== HOOKS DO MÓDULO =====
function render(modId, ctx){
  if (modId === 'u2_porta_amb') return renderPortaPed(ctx);
  if (modId === 'u2_ps_emerg') return renderPsPed(ctx);
  if (modId === 'u2_mord_pecon') return renderMordPeconPed(ctx);
  if (modId === 'u2_corpos_proc') return renderCorposProc(ctx);
  if (modId === 'u2_rx_ped') return renderRxPed(ctx);
  return null;
}

function postRender(modId, ctx){
  ['u2_g1_q','u2_g2_q','u2_rx_q'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.oninput = () => { ctx.STATE.filterText = el.value; ctx.refreshDynamic(); };
  });
  if (modId === 'u2_ps_emerg') {
    document.querySelectorAll('.u2-west').forEach(el => el.onchange = () => recalcWestley(ctx));
    document.querySelectorAll('.u2-pgcs').forEach(el => el.onchange = recalcPedGcs);
    recalcWestley(ctx);
    recalcPedGcs();
  }
}

function handleAction(action, target, ctx){
  if (action === 'u2-jump') {
    ctx.openModule('u2', target.dataset.mod);
    return true;
  }
  return false;
}

function searchItems(){
  const items = [];
  const K = window.KIT || {};
  (K.g1_ped || []).forEach((it, i) => {
    items.push({
      kind:'mod', modId:'u2_porta_amb', anchor:'u2-g1-'+i,
      title:`Porta Pediátrica — ${it.condicao}`,
      snip:it.sus,
      kw:`porta pediatria crianca ${it.condicao} ${it.sus}`.toLowerCase(),
      onSelect(c){ c.subTab.u2_porta_amb = 'prot'; c.STATE.filterText = ''; c.openModule('u2','u2_porta_amb'); }
    });
  });
  (K.g2_ped || []).forEach((it, i) => {
    items.push({
      kind:'mod', modId:'u2_ps_emerg', anchor:'u2-g2-'+i,
      title:`PS Pediátrico — ${it.condicao}`,
      snip:it.criterios.slice(0, 110),
      kw:`ps emergencia pediatria crianca ${it.condicao} ${it.conduta}`.toLowerCase(),
      onSelect(c){ c.subTab.u2_ps_emerg = 'prot'; c.STATE.filterText = ''; c.openModule('u2','u2_ps_emerg'); }
    });
  });
  items.push(
    { kind:'mod', modId:'u2_ps_emerg', title:'Escore de Westley — Laringite Aguda / Crupe Viral', snip:'Cálculo interativo + dose de Dexametasona e Adrenalina pura NBZ', kw:'westley crupe laringite estridor tosse ladrante adrenalina nebulizacao', onSelect(c){ c.subTab.u2_ps_emerg='esc'; c.openModule('u2','u2_ps_emerg'); } },
    { kind:'mod', modId:'u2_mord_pecon', title:'Escorpião, Aranha-Marrom, Serpentes & Mordeduras na Criança', snip:'Soroterapia (mesmo nº de ampolas do adulto!), SAR/IGHAR por kg e PEP HIV <35kg', kw:'escorpiao crianca mordedura raiva sar ighar loxosceles jararaca pep hiv pediatrica', onSelect(c){ c.openModule('u2','u2_mord_pecon'); } },
    { kind:'mod', modId:'u2_corpos_proc', title:'Ingestão de Pilha/Bateria Botão (Protocolo do Mel ≥12m) & Ímãs (SBP)', snip:'Emergência endoscópica <2h, ímãs, moedas e manobra de desengasgo OVACE', kw:'pilha botao bateria corpo estranho mel sucralfato ima moeda engasgo ovace', onSelect(c){ c.subTab.u2_corpos_proc='ce'; c.openModule('u2','u2_corpos_proc'); } },
    { kind:'mod', modId:'u2_corpos_proc', title:'Redução de Pronação Dolorosa (Hiperpronação) & Sedação Intranasal Ped', snip:'Subluxação da cabeça do rádio, Fentanil/Midazolam IN, Lidocaína máx e Punção Lombar', kw:'pronacao dolorosa cotovelo babá hiperpronacao sedacao intranasal fentanil puncao lombar', onSelect(c){ c.subTab.u2_corpos_proc='proc'; c.openModule('u2','u2_corpos_proc'); } }
  );
  return items;
}

if (window.MB_REGISTER) {
  window.MB_REGISTER('u2', { blocks: BLOCKS, render, postRender, handleAction, searchItems });
}
})();
