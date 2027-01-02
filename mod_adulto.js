/* =========================================================================
   MALUBOOK UNIFICADO — ETAPA 4A (UNIDADE 3 PARTE 1: CLÍNICA, PS & UTI ADULTO)
   - 1. Ambulatório & Porta Adulto (18 Protocolos SUS / Particular + Exames)
   - 2. Emergências PS & UPA Adulto (22 Protocolos + Tenecteplase/Alteplase/
        Lidocaína/Fenitoína/Insulina CAD/Dengue calculados ao vivo pelo peso!)
   - 3. Fluidoterapia Adulto, Adrogué-Madias (Hipo e Hipernatremia), Gotejamento
        & Preparo Exato de Soluções (NaCl 3%, NaCl 0,45%, Bic Isotônico, SG 10%)
   - 4. Enfermaria & UTI Adulto: Insulinoterapia Hospitalar Basal-Bolus + Escala
        de Correção, FAST-HUG, Roteiros SOAP/Cirúrgico e 18 Protocolos Internação
   - 5. Antibióticos & Anticoagulantes: Ajuste Renal Ao Vivo (Cockcroft-Gault)
        destacando a coluna exata do ClCr atual + Guia de Switch EV -> VO
   - 6. Psiquiatria de Emergência, PEP HIV, Violência Sexual, Mordeduras,
        Raiva (4 doses), Tétano & Animais Peçonhentos (Butantan / CIATox)
   - 7. Central de Prescrições Prontas Adulto (37 Receitas Auditadas SUS/PCDT-MS)
   ========================================================================= */
(function(){
'use strict';

const BLOCKS = [
  {
    title: '🩺 PORTA, PRONTO-SOCORRO / UPA, ENFERMARIA & UTI ADULTO',
    mods: [
      { id:'u3_porta_amb', ico:'🏥', t:'1. Porta & Ambulatório Adulto (18 Protocolos)', s:'HAS, DM2, IVAS, Sinusite, Amigdalite, ITU, Dengue A/B, GECA, Asma, ISTs, Lombalgia e Cefaleia', c:'green', kw:'ambulatorio ubs porta adulto has hipertensao dm2 diabetes ivas sinusite amigdalite cistite pielonefrite dengue geca asma candidiase escabiose erisipela celulite lombalgia enxaqueca conjuntivite sifilis drge' },
      { id:'u3_ps_upa', ico:'🚨', t:'2. Emergências PS & UPA Adulto (22 Protocolos)', s:'SCA/Trombólise, EAP, Crise HAS, AVCi/AVCh, Asma/DPOC, PAC, CAD/EHH, Dengue C/D, HDA e Sutura', c:'red', kw:'ps upa emergencia adulto iam iamcsst tenecteplase eap crise hipertensiva avci alteplase avch asma dpoc pac sepse cad cetoacidose ehh hipoglicemia convulsao dengue c d hda varicosa colica nefretica abstinencia estado migranoso sutura lidocaina' },
      { id:'u3_fluidos_na', ico:'💧', t:'3. Fluidos, Adrogué-Madias (Na⁺) & Soluções', s:'Basal adulto, gotejamento, correção segura de Hipo/Hipernatremia e preparo de soluções', c:'blue', kw:'fluidos hidratacao adulto adrogue madias hiponatremia hipernatremia deficit agua livre nacl 3 salina 0,45 bicarbonato isotonico gotejamento gotas min' },
      { id:'u3_enf_uti', ico:'🛏️', t:'4. Enfermaria, UTI, Insulina & FAST-HUG (18 Prot.)', s:'Prescrição Basal-Bolus NPH/Regular, FAST-HUG, IC, Cirrose/PBE, EH, LRA, TEV, Delirium e Dor', c:'purple', kw:'enfermaria uti adulto insulina hospitalar basal bolus nph regular fast hug soap evolucao cirurgica ic stevenson cirrose ascite pbe albumina encefalopatia hepatica lra kdigo aeiou anticoagulacao clostridioides delirium abstinencia paliativos morfina' },
      { id:'u3_atb_renal', ico:'🦠', t:'5. Antibióticos: Ajuste Renal Ao Vivo (ClCr) & Switch', s:'22 antimicrobianos/anticoagulantes com destaque automático pela faixa de ClCr atual', c:'amber', kw:'antibioticos ajuste renal clcr cockcroft gault creatinina vancomicina meropenem cefepime piperacilina tazobactam ciprofloxacino levofloxacino aciclovir enoxaparina switch vo' },
      { id:'u3_psiq_pep', ico:'🧠', t:'6. Psiquiatria, PEP, Mordeduras, Raiva & Peçonhentos', s:'Contenção química segura, risco suicídio, PEP 28d, Violência Sexual, Raiva/Tétano e Soros', c:'red', kw:'psiquiatria agitacao psicomotora haloperidol prometazina olanzapina suicidio panico pep hiv violencia sexual mordedura cao gato raiva tetano escorpiao aranha loxosceles jararaca cascavel coral' },
      { id:'u3_rx_adulto', ico:'📝', t:'7. Prescrições Prontas Adulto (37 Auditadas)', s:'Receitas limpas p/ impressão: Respiratório/PAC, Clínica/ITU/Dengue, ISTs/PEP e Parasitoses MS', c:'green', kw:'prescricoes prontas receitas adulto sus rename pcdt ist sifilis gonorreia pep esquistossomose verminoses pac imprimir copiar' }
    ]
  }
];

// ===== TABELA DE AJUSTE RENAL DE ANTIMICROBIANOS & ANTICOAGULANTES =====
const ATB_RENAL_DB = [
  ['Amoxicilina + Clavulanato VO','875/125 mg 12/12h (ou 500/125 8/8h)','500/125 mg 12/12h (evitar cp 875 mg se <30!)','500/125 mg 12/12h','500/125 mg 24/24h (+ dose extra pós-HD)','Evitar cp 875 mg quando ClCr < 30 mL/min.'],
  ['Ampicilina + Sulbactam EV','1,5 a 3 g EV 6/6h','1,5 a 3 g EV 6/6h–8/8h','1,5 a 3 g EV 12/12h','1,5 a 3 g EV 24/24h (após HD nos dias de diálise)','Boa cobertura p/ aspiração, pé diabético e Acinetobacter sensível.'],
  ['Piperacilina + Tazobactam EV','4,5 g EV 6/6h (sepse/Pseudomonas: correr em 3–4h)','ClCr 20–40: 2,25 g 6/6h (Pseudomonas: 3,375–4,5 g 6/6h)','2,25 g EV 6/6h ou 8/8h','2,25 g EV 8/8h–12/12h (+ 0,75 g pós-HD)','Infusão estendida (3–4h) otimiza PK/PD em graves; evitar associação desnecessária c/ Vancomicina (↑LRA).'],
  ['Cefazolina EV','1 a 2 g EV 8/8h','1 a 2 g EV 8/8h','0,5 a 1 g EV 12/12h','0,5 a 1 g EV 24/24h (ou 2 g pós-HD 3x/sem)','1ª escolha em profilaxia cirúrgica e infecção estafilocócica MSSA.'],
  ['Ceftriaxona EV / IM','1 a 2 g 24/24h (Meningite: 2 g 12/12h)','SEM AJUSTE RENAL','SEM AJUSTE RENAL','SEM AJUSTE RENAL (máx 2 g/d se insuf. hepática + renal concomitantes)','Eliminação biliar/renal dupla — muito prática na LRA!'],
  ['Cefepime EV','1 a 2 g EV 8/8h (ou 12/12h ITU)','1 a 2 g EV 12/12h','1 g EV 12/12h a 24/24h','0,5 a 1 g EV 24/24h (dar após HD)','⚠️ ALTO RISCO DE NEUROTOXICIDADE (mioclonias, encefalopatia, status não convulsivo) se não ajustado na LRA!'],
  ['Ceftazidima EV','2 g EV 8/8h','1 a 2 g EV 12/12h','1 g EV 24/24h','0,5 a 1 g EV 24–48h (após HD)','Cobertura anti-Pseudomonas.'],
  ['Meropenem EV','1 g EV 8/8h (Meningite/choque: 2 g 8/8h)','1 g EV 12/12h','500 mg EV 12/12h','500 mg EV 24/24h (administrar APÓS a sessão de HD)','Infusão estendida em 3h recomendada em choque séptico / MIC elevada.'],
  ['Ertapenem EV / IM','1 g 24/24h','1 g 24/24h','500 mg 24/24h (se ClCr < 30)','500 mg 24/24h (+ 150 mg suplementar se feito <6h antes da HD)','ESBL comunitária (ITU/abdome); NÃO cobre Pseudomonas nem Acinetobacter!'],
  ['Imipenem + Cilastatina EV','500 mg EV 6/6h','500 mg EV 8/8h','250 a 500 mg EV 12/12h','250 mg EV 12/12h (evitar se ClCr <15 s/ HD — risco convulsão!)','Preferir Meropenem em disfunção renal grave ou doença do SNC.'],
  ['Vancomicina EV','Ataque 20–25 mg/kg; Manut. 15–20 mg/kg 12/12h','Ataque igual! Manut. 15 mg/kg 24/24h (guiar por vancocinemia)','Ataque 15–20 mg/kg + guiar doses seguintes por nível sérico (24–48h)','Ataque 15–20 mg/kg → repor 500–1.000 mg pós-HD guiado por vale (alvo 15–20)','SEMPRE fazer dose de ataque plena mesmo na LRA! Infundir ≤5 mg/mL em ≥60–90 min.'],
  ['Teicoplanina EV / IM','Ataque 6–12 mg/kg 12/12h ×3 → 6–12 mg/kg 24/24h','Ataque normal nos 3 primeiros dias → depois metade da dose 24/24h (ou dose inteira 48/48h)','Ataque normal → depois 1/3 da dose 24/24h (ou a cada 72h)','Ataque normal → manutenção a cada 72h','Menor nefrotoxicidade que a Vancomicina.'],
  ['Linezolida EV / VO','600 mg 12/12h','SEM AJUSTE RENAL','SEM AJUSTE RENAL','SEM AJUSTE RENAL (dar após HD)','Biodisponibilidade VO = 100%! Vigiar plaquetopenia se uso >10–14 dias e interação serotoninérgica.'],
  ['Daptomicina EV','4–6 mg/kg (pele) ou 8–10 mg/kg (bacteremia) 24/24h','Mesma dose 24/24h','Mesma dose a cada 48 horas (se ClCr < 30)','Mesma dose a cada 48h (após HD)','INATIVADA pelo surfactante pulmonar (NUNCA usar para pneumonia!). Dosar CPK semanal.'],
  ['Azitromicina EV / VO','500 mg 24/24h','SEM AJUSTE RENAL','SEM AJUSTE RENAL','SEM AJUSTE RENAL','Eliminação biliar; checar QTc no ECG.'],
  ['Claritromicina VO','500 mg 12/12h','500 mg 12/12h','250 mg 12/12h (ou 500 mg 24/24h se ClCr < 30)','250 mg 24/24h (após HD)','Fortes interações via CYP3A4 (sinvastatina, varfarina, carbamazepina) e QTc.'],
  ['Clindamicina EV / VO','600 mg EV 8/8h (ou 300–600 mg VO 8/8h)','SEM AJUSTE RENAL','SEM AJUSTE RENAL','SEM AJUSTE RENAL','Excelente cobertura anaeróbios acima do diafragma, pele/MRSA comunitário e efeito antitoxina estreptocócica.'],
  ['Metronidazol EV / VO','500 mg 8/8h','SEM AJUSTE RENAL','SEM AJUSTE RENAL','500 mg 8/8h–12/12h (reduzir 50% só se insuf. hepática grave ou ClCr <10 prolongado)','Biodisponibilidade VO ~100%.'],
  ['Ciprofloxacino EV / VO','500–750 mg VO 12/12h (ou 400 mg EV 12/12h)','250–500 mg VO 12/12h (ou 400 mg EV 12/12h)','250–500 mg VO 18–24h (ou 200–400 mg EV 24/24h)','250–500 mg VO 24/24h (após HD)','VO tem excelente absorção (não dar junto com cálcio/ferro/antiácido!).'],
  ['Levofloxacino EV / VO','750 mg 24/24h (ou 500 mg 24/24h)','750 mg a cada 48h (ou 500 mg ataque → 250 mg 24/24h)','750 mg ataque → 500 mg a cada 48h','750 mg ataque → 500 mg a cada 48h','Mesma dose EV e VO; vigiar tendinopatia, delirium em idosos, hipoglicemia e QTc.'],
  ['Gentamicina / Amicacina EV','Genta 5–7 mg/kg 24/24h | Amica 15 mg/kg 24/24h','Estender intervalo p/ 36h e monitorar nível/Cr','Estender p/ 48h ou EVITAR (substituir por beta-lactâmico/quinolona!)','EVITAR (se indispensável: dose pós-HD guiada por nível sérico)','Alto risco de nefrotoxicidade irreversível e ototoxicidade.'],
  ['Nitrofurantoína VO','100 mg VO 6/6h (ou macrocristais 12/12h)','Usar com cautela se ClCr 30–45 (eficácia urinária cai)','🚫 CONTRAINDICADA se ClCr < 30 mL/min!','🚫 CONTRAINDICADA!','Ineficaz na urina com ClCr <30 e acumula metabólitos tóxicos (neuropatia/fibrose pulmonar).'],
  ['SMX + TMP (Bactrim) EV / VO','800/160 mg VO 12/12h (Pneumocistose: 15–20 mg/kg/d TMP)','Dose plena','ClCr 15–30: reduzir dose em 50%','ClCr < 15: EVITAR (se indispensável: 50% após HD)','Eleva creatinina por competição tubular sem queda real da TFG e causa HIPERCALEMIA (efeito amilorida-símile!).'],
  ['Fluconazol EV / VO','200 a 400 mg 24/24h (ataque 400–800 mg)','Ataque normal → reduzir manutenção em 50% (se ClCr ≤ 50)','Ataque normal → manutenção 50% 24/24h','100% da dose habitual APÓS cada sessão de HD (3x/sem)','Excelente penetração urinária e liquórica; VO = EV.'],
  ['Aciclovir EV','10 mg/kg EV 8/8h (Encefalite HSV / Zoster grave)','10 mg/kg EV 12/12h (ClCr 25–50)','10 mg/kg EV 24/24h (ClCr 10–25)','2,5 a 5 mg/kg EV 24/24h (após HD)','Infundir em 60 min COM hidratação SF 0,9% prévia para evitar nefropatia obstrutiva por cristais!'],
  ['Oseltamivir VO','75 mg VO 12/12h por 5 dias','ClCr 31–60: 30 mg VO 12/12h','ClCr 11–30: 30 mg VO 24/24h','HD: 30 mg após cada sessão de HD','Iniciar precocemente em SRAG / síndrome gripal de risco.'],
  ['Enoxaparina SC (Anticoagulante)','Profilaxia: 40 mg 24/24h | Plena: 1 mg/kg 12/12h','Dose habitual','ClCr < 30: Profilaxia 20–30 mg 24/24h (preferir HNF!) | Plena: 1 mg/kg 24/24h (melhor trocar p/ HNF BIC!)','🚫 EVITAR em diálise → usar HNF SC 5.000 UI 8/8h–12/12h (prof) ou HNF BIC / Varfarina (plena)!','Acúmulo grave de anti-Xa quando ClCr < 30 mL/min!']
];

// ===== 1. PORTA & AMBULATÓRIO ADULTO (18 PROTOCOLOS) =====
function renderPortaAmb(ctx){
  const list = (window.KIT && window.KIT.g1_adulto) || [];
  const q = (ctx.STATE.filterText || '').toLowerCase();
  const filtered = list.filter(x => !q || JSON.stringify(x).toLowerCase().includes(q));

  return `
    <div class="card" style="border-left:4px solid var(--banner-bd);padding:11px 14px;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
        <div><strong>🤰 Procura Ginecologia, Pré-Natal &amp; Emergências Obstétricas?</strong> <span class="muted">Abra o Submódulo GO aqui na Unidade 3 ou busque no topo (Ctrl+K).</span></div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button class="btn-outline btn-sm" data-action="u3-jump" data-mod="u3_go_calc">🤰 Submódulo GO</button>
          <button class="btn-outline btn-sm" data-action="u3-jump" data-mod="u3_rx_adulto">📝 Receitas Adulto</button>
        </div>
      </div>
    </div>

    <div class="filter-bar">
      <input type="search" id="u3_g1_q" value="${ctx.esc(ctx.STATE.filterText)}" placeholder="Filtrar entre 18 condições de Porta / UBS (ex.: has, dm2, sinusite, cistite, pielonefrite, dengue, sífilis, lombalgia)...">
    </div>

    ${filtered.length ? filtered.map((it, idx) => {
      const copyStr = `${it.condicao.toUpperCase()}\n• Critérios: ${it.criterios}\n• SUS: ${it.sus}\n• Particular ($): ${it.particular}\n• Posologia: ${it.posologia} (${it.duracao})\n• Orientações: ${it.orientacoes}\n• Exames: ${it.exames}`;
      return `<div class="card" id="u3-g1-${idx}">
        <div class="card-head">
          <div class="card-title">${ctx.esc(it.condicao)}</div>
          <div style="display:flex;gap:6px;">
            <button class="btn-copy" onclick="doCopy(${ctx.regCopy(copyStr, it.condicao + ' copiado!')})">📋 Copiar</button>
            <button class="btn-outline btn-sm" data-action="save-note" data-title="${ctx.esc(it.condicao)}" data-detail="${ctx.esc(copyStr)}">+ Ficha</button>
          </div>
        </div>
        <div class="kv-row kv-grid"><span class="kv-lbl">Critérios / Metas:</span><span class="kv-val">${ctx.esc(it.criterios)}</span></div>
        <div class="kv-row kv-grid"><span class="kv-lbl">1ª Linha SUS / RENAME:</span><span class="kv-val">${ctx.badgeText(it.sus + ' (SUS)')}</span></div>
        <div class="kv-row kv-grid"><span class="kv-lbl">Alternativas ($):</span><span class="kv-val">${ctx.badgeText(it.particular)}</span></div>
        <div class="kv-row kv-grid"><span class="kv-lbl">Posologia &amp; Duração:</span><span class="kv-val"><b>${ctx.esc(it.posologia)}</b> • <i>${ctx.esc(it.duracao)}</i></span></div>
        <div class="kv-row kv-grid"><span class="kv-lbl">Orientações:</span><span class="kv-val">${ctx.esc(it.orientacoes)}</span></div>
        <div class="kv-row kv-grid kv-exam"><span class="kv-lbl">Exames:</span><span class="kv-val">${ctx.esc(it.exames)}</span></div>
      </div>`;
    }).join('') : '<div class="card">Nenhum protocolo encontrado para este filtro.</div>'}`;
}

// ===== 2. EMERGÊNCIAS PS & UPA ADULTO (22 PROTOCOLOS + DOSES AO VIVO PELO PESO!) =====
function getAdultPsLiveDose(cond, A, ctx){
  if (!A.hasKg) return '';
  const { F, R } = ctx;
  const kg = A.kg;
  if (cond.includes('Coronariana')) {
    const tnkBaseMg = kg < 60 ? 30 : (kg < 70 ? 35 : (kg < 80 ? 40 : (kg < 90 ? 45 : 50)));
    if (!A.hasAge) {
      return `Tenecteplase IAM p/ ${F(kg,0)} kg: <75a = ${tnkBaseMg} mg (${tnkBaseMg/5} mL) | ≥75a (50% STREAM!) = ${F(tnkBaseMg/2,1)} mg (${F(tnkBaseMg/10,1)} mL) — informe a IDADE acima p/ travar dose exata, Clopidogrel e Enoxaparina!`;
    }
    const is75 = A.idade >= 75;
    const tnkMg = is75 ? (tnkBaseMg / 2) : tnkBaseMg;
    const tnkMl = tnkMg / 5;
    const tnkLbl = is75
      ? `${F(tnkMg,1)} mg (${F(tnkMl,1)} mL — REDUZIDA 50% p/ ≥75a STREAM/SBC!)`
      : `${tnkMg} mg (${tnkMl} mL)`;
    const clopLbl = is75 ? 'Clopidogrel c/ lítico ≥75a: 75 mg s/ ataque' : 'Clopidogrel c/ lítico <75a: 300 mg VO';
    const enoxSc = !is75
      ? `30 mg EV bolus + ${R(Math.min(100,kg*1),0)} mg SC 12/12h (teto 100mg nas 2 1ªs)`
      : `Sem bolus (≥75a): ${R(Math.min(75,kg*0.75),0)} mg SC 12/12h (teto 75mg nas 2 1ªs)`;
    return `Tenecteplase IAM (${F(kg,0)} kg, ${A.idade}a): ${tnkLbl} | ${clopLbl} | Enoxaparina (${(A.hasClcr && A.clcr<30)?'ClCr <30: 1 mg/kg 24/24h s/ bolus ou preferir HNF!':enoxSc})`;
  }
  if (cond.includes('AVC Isquêmico')) {
    const altTot = Math.min(90, R(kg * 0.9, 1));
    const altBol = R(altTot * 0.1, 1);
    const altInf = R(altTot - altBol, 1);
    const tnkAvc = Math.min(25, R(kg * 0.25, 1));
    return `Alteplase 0,9 mg/kg (teto 90 mg): Total ${F(altTot,1)} mg ➜ Bolus 10% (${F(altBol,1)} mg em 1m) + BIC 90% (${F(altInf,1)} mg em 60m) | OU Tenecteplase AVCi 0,25 mg/kg (TETO 25 mg!): ${F(tnkAvc,1)} mg (${F(tnkAvc/5,2)} mL) bolus EV`;
  }
  if (cond.includes('Sepse')) {
    return `Cristaloide 30 mL/kg = ${R(kg*30,0)} mL | Nora padrão (64 mcg/mL) 0,1 mcg/kg/min = ${F(0.1*kg*60/64,1)} mL/h | Vanco ataque 20 mg/kg = ${Math.min(2000,R(kg*20,0))} mg`;
  }
  if (cond.includes('Cetoacidose')) {
    return `Hidratação 1ªh (15–20 mL/kg): ${R(kg*15,0)}–${R(kg*20,0)} mL SF 0,9% | Insulina Regular BIC (1 UI/mL) a 0,1 UI/kg/h = ${F(kg*0.1,1)} mL/h (SÓ iniciar se K⁺ ≥3,3! Se K⁺ <3,3: adiar insulina e repor KCl máx 10 mEq/h por veia periférica [≤40 mEq/L] ou 10–20 mEq/h em CVC c/ monitor ECG)`;
  }
  if (cond.includes('Convulsiva')) {
    const fenMg = Math.min(1500, R(kg * 20, 0));
    return `Hidantalização 20 mg/kg p/ ${F(kg,0)} kg: ${fenMg} mg (${F(fenMg/50,1)} mL da amp 50mg/mL) em 250 mL SF 0,9% correr em 30 min (máx 50 mg/min)`;
  }
  if (cond.includes('Dengue Grupos C e D')) {
    return `Grupo C (10 mL/kg/h por 2h): ${R(kg*10,0)} mL/h (${R(kg*20,0)} mL em 2h) | Grupo D Choque (20 mL/kg em 20 min): ${R(kg*20,0)} mL EV rápido`;
  }
  if (cond.includes('Pequenos Procedimentos')) {
    const lidoSemMg = Math.min(300, R(kg * 4.5, 0));
    const lidoComMg = Math.min(500, R(kg * 7.0, 0));
    return `Dose Máx Lidocaína 2% (20 mg/mL) p/ ${F(kg,0)} kg: SEM vaso (4,5 mg/kg) = ${F(lidoSemMg/20,1)} mL (${lidoSemMg} mg) | COM vaso (7 mg/kg) = ${F(lidoComMg/20,1)} mL (${lidoComMg} mg)`;
  }
  return '';
}

function renderPsUpa(ctx){
  const list = (window.KIT && window.KIT.g2_adulto) || [];
  const A = ctx.getAd();
  const q = (ctx.STATE.filterText || '').toLowerCase();
  const filtered = list.filter(x => !q || JSON.stringify(x).toLowerCase().includes(q));

  return `
    ${ctx.renderAdBar('full')}
    <div class="card" style="border-left:4px solid var(--banner-bd);padding:11px 14px;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
        <div><strong>Atalhos Guiados por Tempo (Sala Vermelha):</strong> <span class="muted">Cronômetros Porta-Agulha/Balão, fibrinolítico do serviço, NIHSS e GRACE/TIMI/HEART → CATE.</span></div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button class="btn-primary btn-sm" data-action="u3-jump" data-unit="u4" data-mod="u4_avc_din">Código AVC Dinâmico</button>
          <button class="btn-primary btn-sm" data-action="u3-jump" data-unit="u4" data-mod="u4_sca_din">Código Dor Torácica / SCA</button>
        </div>
      </div>
    </div>
    <div class="filter-bar">
      <input type="search" id="u3_g2_q" value="${ctx.esc(ctx.STATE.filterText)}" placeholder="Filtrar entre 22 emergências de PS / UPA (ex.: iam, eap, avc, crise hipertensiva, cad, convulsão, dengue c, hda, cólica, sutura)...">
    </div>
    ${filtered.length ? filtered.map((it, idx) => {
      const live = getAdultPsLiveDose(it.condicao, A, ctx);
      const copyStr = `${it.condicao}\n${live ? '• Dose Calculada ('+A.kg+'kg): '+live+'\n' : ''}• Reconhecimento: ${it.criterios}\n• Conduta: ${it.conduta}\n• Medicações: ${it.meds}\n• Destino: ${it.alta}\n• Exames: ${it.exames}`;
      return `<div class="card" id="u3-g2-${idx}">
        <div class="card-head">
          <div class="card-title">${ctx.esc(it.condicao)}</div>
          <button class="btn-copy" onclick="doCopy(${ctx.regCopy(copyStr, it.condicao + ' copiado!')})">📋 Copiar</button>
        </div>
        ${live ? `<div class="kv-dose-live"><span class="kv-val">⚡ ${ctx.doseList(live)}</span><small>Calculado para ${ctx.F(A.kg,1)} kg${A.hasAge ? ' • '+A.idade+'a' : ''}${A.hasClcr ? ' • ClCr '+ctx.F(A.clcr,1)+' mL/min' : ''}</small></div>` : ''}
        <div class="kv-row kv-grid"><span class="kv-lbl">Critérios / Diagnóstico:</span><span class="kv-val">${ctx.esc(it.criterios)}</span></div>
        <div class="kv-row kv-grid"><span class="kv-lbl">Conduta Imediata:</span><span class="kv-val">${ctx.esc(it.conduta)}</span></div>
        <div class="kv-row kv-grid"><span class="kv-lbl">Medicações &amp; Doses:</span><span class="kv-val">${ctx.badgeText(it.meds)}</span></div>
        <div class="kv-row kv-grid"><span class="kv-lbl">Alta / Regulação:</span><span class="kv-val">${ctx.esc(it.alta)}</span></div>
        <div class="kv-row kv-grid kv-exam"><span class="kv-lbl">Exames:</span><span class="kv-val">${ctx.esc(it.exames)}</span></div>
      </div>`;
    }).join('') : '<div class="card">Nenhuma emergência encontrada.</div>'}`;
}

// ===== 3. FLUIDOS, ADROGUÉ-MADIAS (HIPO E HIPERNATREMIA) & SOLUÇÕES =====
function renderFluidosNa(ctx){
  const tab = ctx.subTab.u3_fluidos_na || 'na';
  const A = ctx.getAd();
  const { F, R } = ctx;

  const vol25 = R(A.kg * 25, 0), vol30 = R(A.kg * 30, 0), vol35 = R(A.kg * 35, 0);

  return `
    ${ctx.renderAdBar('compact')}
    <div class="pills">
      <button class="pill ${tab==='na'?'active':''}" data-subtab="u3_fluidos_na:na">🧂 1. Adrogué-Madias (Hiponatremia &amp; Hipernatremia)</button>
      <button class="pill ${tab==='basal'?'active':''}" data-subtab="u3_fluidos_na:basal">💧 2. Hidratação Basal, Gotejamento &amp; Montador de Soluções</button>
    </div>

    ${tab === 'na' ? `
      <div class="card">
        <h3>🧂 Calculadora de Correção Segura do Sódio — Fórmula de Adrogué-Madias${A.hasKg ? ` (${F(A.kg,1)} kg)` : ''}</h3>
        <div class="form-grid-3">
          <div class="field"><label>Perfil Corporal (Água Corporal Total)</label>
            <select id="ad_na_act">
              <option value="0.6">Homem Adulto (ACT = 0,6 × peso${A.hasKg?` = ${F(A.kg*0.6,1)} L`:''})</option>
              <option value="0.5">Mulher Adulta / Homem Idoso (0,5 × peso${A.hasKg?` = ${F(A.kg*0.5,1)} L`:''})</option>
              <option value="0.45">Mulher Idosa (0,45 × peso${A.hasKg?` = ${F(A.kg*0.45,1)} L`:''})</option>
            </select>
          </div>
          <div class="field"><label>Sódio Sérico Atual (mEq/L)</label><input type="number" step="1" id="ad_na_cur" placeholder="Ex: 118"></div>
          <div class="field"><label>Variação Alvo em 24h (mEq/L — Seguro: 6 a 8!)</label><input type="number" step="1" min="2" max="10" id="ad_na_delta" placeholder="Ex: 6"></div>
          <div class="field"><label>Solução Infundida</label>
            <select id="ad_na_sol">
              <option value="513">Salina Hipertônica NaCl 3% (513 mEq/L — Hiponatremia sintomática/SIADH)</option>
              <option value="154">Soro Fisiológico 0,9% (154 mEq/L — Hiponatremia hipovolêmica)</option>
              <option value="130">Ringer Lactato (130 mEq/L)</option>
              <option value="77">Salina ao Meio NaCl 0,45% (77 mEq/L — Hipernatremia c/ hipovolemia leve)</option>
              <option value="0">Soro Glicosado 5% / Água Livre (0 mEq/L — Hipernatremia pura)</option>
            </select>
          </div>
          <div class="field"><label>KCl Adicionado por Litro da Solução (mEq/L — opc.)</label><input type="number" step="5" id="ad_na_k" placeholder="0 (K+ conta osmoticamente!)"></div>
        </div>
        <button class="btn-primary btn-block" data-action="u3-calc-adrogue">⚡ Calcular ΔNa por Litro, Volume 24h &amp; Vazão em Bomba (mL/h)</button>
        <div id="ad_na_out"></div>
      </div>
    ` : `
      <div class="card">
        <h3>💧 Hidratação Basal Venosa Adulto &amp; Conversor de Gotejamento</h3>
        ${A.hasKg ? `<div class="alert blue" style="margin-top:0;">
          <strong>Necessidade Basal Diária (${F(A.kg,1)} kg):</strong><br>
          • <b>Idoso / IC / DRC não oligúrica (25 mL/kg/d):</b> <b>${vol25} mL/24h</b> (~${F(vol25/24,1)} mL/h)<br>
          • <b>Adulto Padrão em Jejum (30 mL/kg/d):</b> <b>${vol30} mL/24h</b> (~${F(vol30/24,1)} mL/h) + ~1 mEq/kg/d de Na⁺ e 0,5–1 mEq/kg/d de K⁺<br>
          • <b>Febre / Perdas aumentadas (35 mL/kg/d):</b> <b>${vol35} mL/24h</b> (~${F(vol35/24,1)} mL/h)
        </div>` : `<div class="alert amber" style="margin-top:0;"><strong>⚠️ Informe o Peso Real (kg) na barra acima</strong> para calcular o volume basal de 24 horas (25–35 mL/kg/dia).</div>`}
        <div class="form-grid-3">
          <div class="field"><label>Volume do Frasco / Esquema (mL)</label><input type="number" step="50" id="gt_vol" placeholder="Ex: 1000"></div>
          <div class="field"><label>Tempo de Infusão (horas)</label><input type="number" step="0.5" id="gt_h" placeholder="Ex: 8"></div>
          <div class="field" style="justify-content:flex-end;"><button class="btn-primary" data-action="u3-calc-gotejo">⏱️ Converter Gotas/min</button></div>
        </div>
        <div id="gt_out"></div>
      </div>

      <div class="card">
        <h3>🧪 Montador Rápido de Soluções Especiais na Enfermaria / UPA</h3>
        <div class="tbl-wrap"><table class="med-tbl">
          <thead><tr><th>Solução Desejada</th><th>Receita Prática Exata (Ampolas SUS: NaCl 20% = 3,4 mEq/mL • Glicose 50% = 0,5 g/mL • KCl 19,1% = 2,56 mEq/mL)</th></tr></thead>
          <tbody>
            <tr><td><b>Salina Hipertônica NaCl 3% (100 mL)</b></td><td><b>11 mL de NaCl 20% + 89 mL de SF 0,9%</b> <i>(ou 15 mL NaCl 20% + 85 mL Água Destilada)</i> = ~513 mEq/L.</td></tr>
            <tr><td><b>Salina Hipertônica NaCl 3% (500 mL)</b></td><td><b>55 mL de NaCl 20% + 445 mL de SF 0,9%</b> <i>(ou 75 mL NaCl 20% + 425 mL AD)</i>.</td></tr>
            <tr><td><b>Salina Hipotônica NaCl 0,45% (500 mL)</b></td><td><b>250 mL de SF 0,9% + 250 mL de Água Destilada</b> (ou + 250 mL de SG 5% se desejar glicosoro ao meio = 77 mEq/L Na⁺).</td></tr>
            <tr><td><b>Bicarbonato Isotônico (~150 mEq/L — 1.000 mL)</b></td><td><b>150 mL de NaHCO₃ 8,4% (15 ampolas de 10 mL) + 850 mL de SG 5% ou Água Destilada</b> (NUNCA montar em SF 0,9%, pois ficaria hipertônico com 304 mEq/L de Na⁺!).</td></tr>
            <tr><td><b>Soro Glicosado 10% (500 mL a partir de SG 5%)</b></td><td>Retirar 55 mL de um frasco de 500 mL de SG 5% e acrescentar <b>55 mL de Glicose 50%</b> (5,5 ampolas de 10 mL) = ~500 mL de SG 10%.</td></tr>
            <tr><td><b>Soro Basal Isotônico c/ Glicose e K⁺ (500 mL)</b></td><td><b>450 mL de SG 5% + 22 mL de NaCl 20% (~75 mEq Na⁺) + 4 mL de KCl 19,1% (~10 mEq K⁺)</b> → solução isotônica (~150 mEq/L Na⁺ + 20 mEq/L K⁺ + glicose).</td></tr>
          </tbody>
        </table></div>
      </div>
    `}`;
}

// ===== 4. ENFERMARIA & UTI ADULTO (INSULINA HOSPITALAR + FAST-HUG + 18 PROTOCOLOS) =====
function renderEnfUti(ctx){
  const tab = ctx.subTab.u3_enf_uti || 'ins';
  const A = ctx.getAd();
  const { F, R, esc } = ctx;
  const g3 = (window.KIT && window.KIT.g3_adulto) || [];
  const fh = (window.KIT && window.KIT.g3_fasthug) || [];
  const rot = (window.KIT && window.KIT.g3_roteiros) || [];
  const q = (ctx.STATE.filterText || '').toLowerCase();

  // Monta prescrição pronta de Insulina Hospitalar Basal-Bolus para o peso e fator de A
  const isOral = A.dieta === 'Oral';
  const step = Math.max(20, A.fs);
  const escCorr = isOral
    ? `Escala de Correção c/ Insulina Regular SC pré-refeição (FS ~${step} mg/dL por 1 UI — somar ao bolus prandial):\n   • HGT 141 a 180 mg/dL: +1 UI\n   • HGT 181 a 220 mg/dL: +2 UI\n   • HGT 221 a 260 mg/dL: +3 UI\n   • HGT 261 a 300 mg/dL: +4 UI\n   • HGT > 300 mg/dL: +5 UI e comunicar plantonista (checar cetonas/hidratação).\n   • Se HGT < 70 mg/dL: NÃO aplicar insulina; oferecer 15g carboidrato rápido VO (ou 40 mL Glicose 50% EV se rebaixado/jejum) e repetir HGT em 15 min.`
    : `Paciente em JEJUM ou DIETA ENTERAL CONTÍNUA (SUSPENDER bolus prandial fixo!):\n   • Basal reduzida (~40–50% DTD): Insulina NPH ${R(A.basal*0.5,0)} UI SC de 12/12h (ou Glargina ${A.basal} UI SC 1x/dia).\n   • HGT de 6/6 horas + Correção com Insulina Regular SC de 6/6h:\n     181–220: 2 UI | 221–260: 3 UI | 261–300: 4 UI | >300: 5 UI + avisar médico | <70: 40 mL Glicose 50% EV.`;

  const rxInsulina = isOral
    ? `CONTROLE GLICÊMICO HOSPITALAR BASAL-BOLUS (${F(A.kg,0)} kg • Fator ${A.fatorIns} UI/kg = DTD ${A.dtd} UI/dia — Dieta Oral):\n1) SUSPENDER antidiabéticos orais durante a internação aguda (Metformina, Sulfonilureias, iSGLT2).\n2) HGT 4x/dia (antes do café, almoço, jantar e às 22h).\n3) INSULINA BASAL (${A.basal} UI/dia):\n   • SUS (NPH): ${A.nphM} UI SC às 07h (antes do café) e ${A.nphN} UI SC às 22h\n   • [OU Análogo $: Insulina Glargina ${A.basal} UI SC 1x/dia no mesmo horário].\n4) INSULINA PRANDIAL FIXA (se aceitar refeição): Insulina Regular ${A.prand} UI SC 30 min antes do café, almoço e jantar [ou Lispro/Asparte logo antes].\n5) ${escCorr}`
    : `CONTROLE GLICÊMICO HOSPITALAR (${F(A.kg,0)} kg — ${A.dieta}):\n1) SUSPENDER antidiabéticos orais.\n2) ${escCorr}`;

  return `
    ${ctx.renderAdBar('enf')}
    <div class="pills">
      <button class="pill ${tab==='ins'?'active':''}" data-subtab="u3_enf_uti:ins">🩸 1. Insulina Hospitalar &amp; FAST-HUG / Evolução</button>
      <button class="pill ${tab==='prot'?'active':''}" data-subtab="u3_enf_uti:prot">🛏️ 2. Protocolos de Enfermaria &amp; UTI Adulto (${g3.length})</button>
    </div>

    ${tab === 'ins' ? `
      ${A.hasKg ? `<div class="tpl-box">
        <div class="tpl-head">
          <b>🩸 Prescrição Pronta — Insulinoterapia Hospitalar Basal-Bolus (SBD / ADA)</b>
          <div class="tpl-acts">
            <button class="btn-copy" onclick="doCopy(${ctx.regCopy(rxInsulina,'Esquema Basal-Bolus copiado!')})">📋 Copiar Esquema</button>
            <button class="btn-outline btn-sm" data-action="save-note" data-title="Esquema Insulina Hospitalar" data-detail="${esc(rxInsulina)}">+ Ficha</button>
          </div>
        </div>
        <div class="tpl-pre">${esc(rxInsulina)}</div>
      </div>` : `<div class="alert amber" style="margin-top:0;"><strong>⚠️ Preencha o Peso Real (kg) na barra acima</strong> para gerar a prescrição hospitalar Basal-Bolus (NPH/Glargina + Regular + Escala de Correção) sem doses fictícias.</div>`}

      <div class="card">
        <h3>📋 Checklist Sistemático de Prescrição Diária (FAST-HUG Adaptado Enfermaria &amp; UTI)</h3>
        ${fh.map(f => `<div class="kv-row"><b>${esc(f.item)}:</b> ${esc(f.desc)}</div>`).join('')}
      </div>

      <div class="card">
        <h3>📝 Roteiros Rápidos de Evolução Clínica, Cirúrgica &amp; Alta Segura</h3>
        ${rot.map(r => `<div class="tpl-box">
          <div class="tpl-head" style="flex-wrap:wrap;">
            <b>${esc(r.item)}</b>
            <div class="tpl-acts">
              <button class="btn-copy" onclick="doCopy(${ctx.regCopy(r.desc, r.item+' copiado!')})">📋 Copiar</button>
              <button class="btn-primary btn-sm" data-action="open-in-evo" data-title="${esc(r.item)}" data-body="${esc(r.desc)}">📝 Abrir na Evolução</button>
            </div>
          </div>
          <div class="tpl-pre">${esc(r.desc)}</div>
        </div>`).join('')}
      </div>
    ` : `
      <div class="filter-bar">
        <input type="search" id="u3_g3_q" value="${esc(ctx.STATE.filterText)}" placeholder="Filtrar entre 18 protocolos de Enfermaria/UTI (ex.: ic, pbe, cirrose, encefalopatia, lra, anticoagulação, clostridioides, delirium, morfina)...">
      </div>
      ${g3.filter(x => !q || JSON.stringify(x).toLowerCase().includes(q)).map((it, idx) => {
        let live = '';
        if (A.hasKg && it.condicao.includes('Ascite & PBE')) {
          live = `Albumina Humana 20% (frasco 50 mL = 10 g) na PBE p/ ${F(A.kg,0)} kg: D1 (1,5 g/kg, teto 100g) = ${Math.min(100,R(A.kg*1.5,0))} g (${Math.ceil(Math.min(100,A.kg*1.5)/10)} frascos) | D3 (1,0 g/kg, teto 100g) = ${Math.min(100,R(A.kg*1.0,0))} g (${Math.ceil(Math.min(100,A.kg*1.0)/10)} frascos)`;
        } else if (A.hasKg && it.condicao.includes('Anticoagulação Plena')) {
          live = !A.hasClcr
            ? `Enoxaparina p/ ${F(A.kg,0)} kg (se ClCr ≥30): ${R(A.kg*1,0)} mg SC 12/12h (informe Idade + Creatinina acima p/ checar trava renal!)`
            : (A.clcr >= 30
                ? `Enoxaparina Plena (ClCr ${F(A.clcr,0)} ≥30): ${R(A.kg*1,0)} mg SC de 12/12h`
                : `⚠️ ClCr ${F(A.clcr,1)} <30 mL/min: EVITAR Enoxaparina plena 12/12h! Preferir HNF em BIC (ataque 80 UI/kg = ${R(A.kg*80,0)} UI + 18 UI/kg/h = ${R(A.kg*18,0)} UI/h guiada por TTPa 6/6h) + Varfarina`);
        }
        const copyStr = `${it.condicao}\n${live ? '• Dose ('+A.kg+'kg): '+live+'\n' : ''}• Critérios: ${it.criterios}\n• Conduta SUS: ${it.sus}\n• Particular/Avançado: ${it.particular}\n• Cuidados/Alta: ${it.cuidados}\n• Exames: ${it.exames}`;
        return `<div class="card" id="u3-g3-${idx}">
          <div class="card-head">
            <div class="card-title">${esc(it.condicao)}</div>
            <button class="btn-copy" onclick="doCopy(${ctx.regCopy(copyStr, it.condicao+' copiado!')})">📋 Copiar</button>
          </div>
          ${live ? `<div class="kv-dose-live"><span class="kv-val">⚡ ${ctx.doseList(live)}</span></div>` : ''}
          <div class="kv-row kv-grid"><span class="kv-lbl">Critérios / Classificação:</span><span class="kv-val">${esc(it.criterios)}</span></div>
          <div class="kv-row kv-grid"><span class="kv-lbl">Conduta SUS / Hospitalar:</span><span class="kv-val">${ctx.badgeText(it.sus)}</span></div>
          <div class="kv-row kv-grid"><span class="kv-lbl">Opções ($) / Refratários:</span><span class="kv-val">${ctx.badgeText(it.particular)}</span></div>
          <div class="kv-row kv-grid"><span class="kv-lbl">Metas, Cuidados &amp; Alta:</span><span class="kv-val">${esc(it.cuidados)}</span></div>
          <div class="kv-row kv-grid kv-exam"><span class="kv-lbl">Exames de Seguimento:</span><span class="kv-val">${esc(it.exames)}</span></div>
        </div>`;
      }).join('')}
    `}`;
}

// ===== 5. ANTIBIÓTICOS & ANTICOAGULANTES: AJUSTE RENAL AO VIVO + SWITCH VO =====
function renderAtbRenal(ctx){
  const A = ctx.getAd();
  const q = (ctx.STATE.filterText || '').toLowerCase();
  const hasClcr = Boolean(A.hasClcr);
  const clcr = A.clcr;
  const activeCol = !hasClcr ? 0 : (clcr > 50 ? 1 : (clcr >= 30 ? 2 : (clcr >= 10 ? 3 : 4)));
  const faixaLbl = !hasClcr ? '' : (clcr > 50 ? 'ClCr > 50 mL/min (Função preservada/leve)' : (clcr >= 30 ? 'ClCr 30–50 mL/min (Disfunção moderada)' : (clcr >= 10 ? 'ClCr 10–29 mL/min (Disfunção grave!)' : 'ClCr < 10 mL/min ou Hemodiálise')));

  const filtered = ATB_RENAL_DB.filter(r => !q || r.join(' ').toLowerCase().includes(q));

  return `
    ${ctx.renderAdBar('compact')}
    ${hasClcr ? `<div class="alert ${activeCol >= 3 ? 'red' : (activeCol === 2 ? 'amber' : 'green')}" style="margin-top:0;">
      <strong>🎯 Faixa Renal Atual do Paciente (Cockcroft-Gault: ${ctx.F(clcr, 1)} mL/min):</strong> <strong>${faixaLbl}</strong> — A coluna correspondente está destacada automaticamente na tabela abaixo!
    </div>` : `<div class="alert blue" style="margin-top:0;"><strong>💡 Destaque Automático por ClCr:</strong> Preencha <b>Peso + Idade + Creatinina</b> na barra acima para calcular o Cockcroft-Gault e destacar automaticamente a coluna de dose do paciente.</div>`}
    <div class="filter-bar">
      <input type="search" id="u3_atb_q" value="${ctx.esc(ctx.STATE.filterText)}" placeholder="Filtrar fármaco (ex.: meropenem, cefepime, vancomicina, piperacilina, ciprofloxacino, aciclovir, enoxaparina)...">
    </div>
    <div class="tbl-wrap"><table class="med-tbl">
      <thead>
        <tr>
          <th>Antimicrobiano / Anticoagulante</th>
          <th style="${activeCol===1?'background:var(--primary);color:#fff;':''}">ClCr &gt; 50 mL/min</th>
          <th style="${activeCol===2?'background:var(--primary);color:#fff;':''}">ClCr 30–50</th>
          <th style="${activeCol===3?'background:var(--primary);color:#fff;':''}">ClCr 10–29</th>
          <th style="${activeCol===4?'background:var(--primary);color:#fff;':''}">ClCr &lt; 10 / HD</th>
          <th>Pérola Clínica</th>
        </tr>
      </thead>
      <tbody>
        ${filtered.map(r => `<tr>
          <td><b>${ctx.esc(r[0])}</b></td>
          <td class="${activeCol===1?'td-calc':''}">${ctx.esc(r[1])}</td>
          <td class="${activeCol===2?'td-calc':''}">${ctx.esc(r[2])}</td>
          <td class="${activeCol===3?'td-warn':'td-calc'}" style="${activeCol!==3?'background:transparent;font-weight:400;':''}">${ctx.esc(r[3])}</td>
          <td class="${activeCol===4?'td-warn':''}">${ctx.esc(r[4])}</td>
          <td>${ctx.esc(r[5])}</td>
        </tr>`).join('')}
      </tbody>
    </table></div>

    <div class="card">
      <h3>🔄 Guia Rápido de Switch Terapêutico EV → VO na Enfermaria</h3>
      <ul class="tight">
        <li><strong>5 Critérios p/ Switch Seguro:</strong> 1) Melhora clínica evidente e afebril há 24–48h; 2) Estabilidade hemodinâmica (s/ DVA) e respiratória; 3) TGI funcionante (aceitando dieta VO/enteral sem vômitos ou diarreia grave/íleo); 4) Ausência de infecção que exija nível sérico parenteral estrito (endocardite, meningite/abscesso SNC, bacteremia por <i>S. aureus</i>); 5) Opção oral com boa biodisponibilidade e sensibilidade confirmada/esperada.</li>
        <li><strong>Fármacos com Biodisponibilidade VO ≈ EV (~90–100%):</strong> Levofloxacino (750 mg EV → 750 mg VO), Ciprofloxacino (400 mg EV 12/12h → 500 mg VO 12/12h), Linezolida (600 mg EV → 600 mg VO), Metronidazol (500 mg EV → 500 mg VO), Fluconazol (EV = VO), SMX-TMP e Clindamicina.</li>
        <li><strong>Step-Down Comuns:</strong> Ceftriaxona EV (PAC) → Amoxicilina ± Clavulanato VO (ou Cefuroxima VO); Ceftriaxona EV (ITU) → guiado por urocultura (Cefalexina / Amoxi-Clav / SMX-TMP / Cipro); Oxacilina EV (Celulite MSSA) → Cefalexina 500 mg 6/6h VO.</li>
      </ul>
    </div>`;
}

// ===== 6. PSIQUIATRIA, PEP HIV, MORDEDURAS, RAIVA, TÉTANO & PEÇONHENTOS =====
function renderPsiqPep(ctx){
  const tab = ctx.subTab.u3_psiq_pep || 'psiq';
  const secs = (window.KIT && window.KIT.anexo5_sections) || [];
  const sec = tab === 'psiq' ? secs[2] : secs[3];

  const renderAnexoSec = (s) => {
    if (!s) return '<div class="card">Seção não encontrada.</div>';
    return `<div class="card">
      <h3>${ctx.esc(s.title)}</h3>
      ${(s.blocks || []).map(b => {
        if (b.type === 'dropdown_bar') {
          return b.items.map(it => `<div class="alert blue" style="margin-top:0;">
            <label style="font-weight:800;display:block;margin-bottom:4px;">${ctx.esc(it.label)}</label>
            <div class="sel-row" style="grid-template-columns:minmax(0,1fr) auto;">
              <select class="sel-inp u3-anx-sel">
                ${(it.sdt.options || []).map(o => `<option value="${ctx.esc(o)}">${ctx.esc(o)}</option>`).join('')}
              </select>
              <button class="btn-copy" data-action="u3-copy-anx-sel">📋 Copiar Esquema</button>
            </div>
          </div>`).join('');
        }
        if (b.type === 'card_title' || b.type === 'subheading') return `<h4 style="margin-top:16px;padding-top:8px;border-top:1px solid var(--line);font-size:14.5px;color:var(--heading);">${ctx.esc(b.text)}</h4>`;
        if (b.type === 'field') return `<div class="kv-row ${b.isExam?'kv-exam':''}">${ctx.renderRichRuns(b.runs)}</div>`;
        if (b.type === 'box') return `<div class="alert-box ${b.kind}"><div class="ab-t">${ctx.esc(b.title)}</div><ul>${b.lines.map(ln=>'<li>'+ctx.renderRichRuns(ln)+'</li>').join('')}</ul></div>`;
        if (b.type === 'table') return `<div class="tbl-wrap"><table class="med-tbl">
          <thead><tr>${b.headers.map(h=>`<th>${ctx.esc(h).replace(/\n/g,'<br>')}</th>`).join('')}</tr></thead>
          <tbody>${b.rows.map(r=>`<tr>${r.map((c,ci)=>`<td class="${(b.redCols||[]).includes(ci)?'td-red':''}">${ci===0?'<b>'+ctx.esc(c).replace(/\n/g,'<br>')+'</b>':ctx.esc(c).replace(/\n/g,'<br>')}</td>`).join('')}</tr>`).join('')}</tbody>
        </table></div>`;
        return '';
      }).join('')}
    </div>`;
  };

  return `
    <div class="pills">
      <button class="pill ${tab==='psiq'?'active':''}" data-subtab="u3_psiq_pep:psiq">🧠 1. Psiquiatria de Emergência (Agitação, Surto, Suicídio &amp; Pânico)</button>
      <button class="pill ${tab==='pep'?'active':''}" data-subtab="u3_psiq_pep:pep">🐍 2. PEP HIV, Violência Sexual, Mordeduras, Raiva, Tétano &amp; Peçonhentos</button>
    </div>
    ${renderAnexoSec(sec)}`;
}

// ===== 7. PRESCRIÇÕES PRONTAS ADULTO (AUDITADAS SUS / RENAME / PCDT-MS) =====
function renderRxAdulto(ctx){
  const K = window.KIT || {};
  const rxAll = K.g1_rx_adulto || [];
  const validCats = ['all', 'resp', 'clin', 'ist', 'verm'];
  const rawS = ctx.subTab.u3_rx_adulto || 'all';
  const s = validCats.includes(rawS) ? rawS : 'all';
  const q = (ctx.STATE.filterText || '').toLowerCase();

  const catLabel = {
    resp: 'Resp / ORL / PAC',
    clin: 'Clínica / ITU / Dor',
    ist:  'ISTs & PEP (PCDT-MS)',
    verm: 'Parasitoses (MS)'
  };
  const countCat = (c) => rxAll.filter(x => (x.cat || 'clin') === c).length;

  const list = rxAll.map((x, i) => ({
    title: x.title,
    text: x.text,
    nota: x.nota || '',
    cat: x.cat || 'clin',
    src: catLabel[x.cat] || 'SUS / RENAME',
    id: 'u3-rx-sus-' + i
  })).filter(x => (s === 'all' || x.cat === s) && (!q || x.title.toLowerCase().includes(q) || x.text.toLowerCase().includes(q) || x.nota.toLowerCase().includes(q)));

  return `
    <div class="alert green" style="margin-top:0;">
      <strong>✅ Receitas Auditadas &amp; Prontas para Entregar:</strong> Cada modelo contém <strong>um único esquema terapêutico limpo</strong> (sem medicamentos duplicados e sem notas médicas internas na folha impressa). As observações clínicas aparecem apenas na tela para apoio à decisão.
    </div>
    <div class="subtabs">
      <button class="subtab ${s==='all'?'active':''}" data-subtab="u3_rx_adulto:all">Todas (${rxAll.length})</button>
      <button class="subtab ${s==='resp'?'active':''}" data-subtab="u3_rx_adulto:resp">🫁 Resp, ORL &amp; PAC (${countCat('resp')})</button>
      <button class="subtab ${s==='clin'?'active':''}" data-subtab="u3_rx_adulto:clin">🩺 Clínica, Dor, ITU &amp; Pele (${countCat('clin')})</button>
      <button class="subtab ${s==='ist'?'active':''}" data-subtab="u3_rx_adulto:ist">🛡️ ISTs &amp; PEP (${countCat('ist')})</button>
      <button class="subtab ${s==='verm'?'active':''}" data-subtab="u3_rx_adulto:verm">🔬 Parasitoses &amp; Esquistossomose (${countCat('verm')})</button>
    </div>
    <div class="filter-bar">
      <input type="search" id="u3_rx_q" value="${ctx.esc(ctx.STATE.filterText)}" placeholder="Filtrar receita auditada (ex.: pac, alergia, sinusite, cistite, dengue, enxaqueca, zoster, sífilis, gonorreia, pep, esquistossomose)...">
    </div>
    <div class="rx-grid">
      ${list.length ? list.map(x => `
        <div class="tpl-box" id="${x.id}">
          <div class="tpl-head" style="flex-wrap:wrap;">
            <b>${ctx.esc(x.title)} <span class="tag-sus">${ctx.esc(x.src)}</span></b>
            <div class="tpl-acts">
              <button class="btn-copy" onclick="doCopy(${ctx.regCopy(x.text, x.title+' copiada!')})">Copiar</button>
              <button class="btn-copy" onclick="doPrintRx(${ctx.regPrint('RECEITUÁRIO MÉDICO', x.text)})">Imprimir</button>
              <button class="btn-outline btn-sm" data-action="send-rx-json" data-src="${ctx.esc(x.title)}" data-items="${ctx.esc(JSON.stringify([x.text]))}">+ Ficha</button>
            </div>
          </div>
          ${x.nota ? `<div class="muted" style="background:var(--zebra);border-left:3px solid var(--banner-bd);padding:6px 9px;border-radius:6px;margin-bottom:8px;font-size:12px;"><strong>💡 Nota Clínica (não sai na impressão):</strong> ${ctx.esc(x.nota)}</div>` : ''}
          <div class="tpl-pre">${ctx.badgeText(x.text)}</div>
        </div>`).join('') : '<div class="card">Nenhuma receita encontrada para este filtro.</div>'}
    </div>`;
}

// ===== HOOKS DO MÓDULO =====
function render(modId, ctx){
  if (modId === 'u3_porta_amb') return renderPortaAmb(ctx);
  if (modId === 'u3_ps_upa') return renderPsUpa(ctx);
  if (modId === 'u3_fluidos_na') return renderFluidosNa(ctx);
  if (modId === 'u3_enf_uti') return renderEnfUti(ctx);
  if (modId === 'u3_atb_renal') return renderAtbRenal(ctx);
  if (modId === 'u3_psiq_pep') return renderPsiqPep(ctx);
  if (modId === 'u3_rx_adulto') return renderRxAdulto(ctx);
  return null;
}

function postRender(modId, ctx){
  ['u3_g1_q','u3_g2_q','u3_g3_q','u3_atb_q','u3_rx_q'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.oninput = () => { ctx.STATE.filterText = el.value; ctx.refreshDynamic(); };
  });
}

function handleAction(action, target, ctx){
  const { valN, valS, F, R, esc } = ctx;

  if (action === 'u3-jump') {
    ctx.openModule(target.dataset.unit || 'u3', target.dataset.mod);
    return true;
  }
  if (action === 'u3-copy-anx-sel') {
    const sel = target.parentElement?.querySelector('.u3-anx-sel');
    if (sel) ctx.copyText(sel.value, 'Esquema copiado!');
    return true;
  }

  // --- ADROGUÉ-MADIAS COMPLETA ---
  if (action === 'u3-calc-adrogue') {
    const A = ctx.getAd();
    if (!A.hasKg) { ctx.toast('Informe o Peso Real (kg) na barra acima antes de calcular Adrogué-Madias.'); return true; }
    const naCur = valN('ad_na_cur');
    if (!naCur || naCur < 90 || naCur > 210) { ctx.toast('Informe o Sódio Sérico Atual (mEq/L).'); return true; }
    const actFrac = parseFloat(valS('ad_na_act')) || 0.6;
    const act = A.kg * actFrac;
    const meta24 = Math.max(1, valN('ad_na_delta') || 6);
    const naInf = parseFloat(valS('ad_na_sol'));
    const kInf = valN('ad_na_k') || 0;

    // Adrogué-Madias: ΔNa por 1 L = ((Na_inf + K_inf) - Na_sérico) / (ACT + 1)
    const deltaPerLiter = ((naInf + kInf) - naCur) / (act + 1);
    const isHipo = naCur < 135;
    const wrongDir = (isHipo && deltaPerLiter <= 0) || (!isHipo && naCur > 145 && deltaPerLiter >= 0);

    if (wrongDir || Math.abs(deltaPerLiter) < 0.1) {
      document.getElementById('ad_na_out').innerHTML = `<div class="alert red" style="margin-top:12px;">
        <strong>⚠️ Solução Inadequada para a Direção da Correção!</strong><br>
        Cada 1 litro desta solução (${naInf + kInf} mEq/L) alteraria o Na⁺ sérico (${naCur} mEq/L) em <b>${deltaPerLiter>=0?'+':''}${F(deltaPerLiter,2)} mEq/L</b>.
        ${isHipo ? 'Para elevar o sódio na hiponatremia, escolha solução com tonicidade maior que o sódio atual (ex.: NaCl 3% ou SF 0,9%).' : 'Para reduzir o sódio na hipernatremia, escolha solução hipotônica (SG 5% ou NaCl 0,45%).'}
      </div>`;
      return true;
    }

    const volLitros = meta24 / Math.abs(deltaPerLiter);
    const volMl = volLitros * 1000;
    const mlh = volMl / 24;
    const defAguaL = naCur > 145 ? act * ((naCur / 140) - 1) : 0;

    document.getElementById('ad_na_out').innerHTML = `
      <div class="res-box" style="margin-top:12px;">
        <div class="res-big">Vazão Calculada p/ variar ${deltaPerLiter>0?'+':'−'}${meta24} mEq/L em 24h: ${F(mlh, 1)} mL/h (${R(volMl, 0)} mL em 24h)</div>
        <div><strong>Água Corporal Total (${actFrac} × ${F(A.kg,1)} kg):</strong> ${F(act,1)} L • <strong>Efeito de 1.000 mL desta solução:</strong> <b>${deltaPerLiter>0?'+':''}${F(deltaPerLiter,2)} mEq/L</b> de Na⁺.</div>
        ${defAguaL > 0 ? `<div><strong>Déficit Estimado de Água Livre (p/ Na 140):</strong> ~${F(defAguaL, 2)} Litros (repor gradualmente em 48–72h + perdas insensíveis!).</div>` : ''}
        <div class="alert ${meta24 > 8 ? 'red' : 'amber'}" style="margin-top:8px;margin-bottom:0;">
          <strong>Segurança:</strong> ${meta24 > 8 ? '🚨 Meta > 8 mEq/L/24h AUMENTA RISCO DE MIELINÓLISE / EDEMA CEREBRAL — reduza o alvo para 6 a 8 mEq/L/24h!' : '✅ Meta dentro do limite seguro (6–8 mEq/L em 24h). Dosar Na⁺ sérico a cada 2–4h inicialmente pois a diurese aquosa pode alterar a velocidade real!'}
        </div>
      </div>`;
    return true;
  }

  // --- CONVERSOR DE GOTEJAMENTO ---
  if (action === 'u3-calc-gotejo') {
    const vol = valN('gt_vol'), h = valN('gt_h');
    if (vol <= 0 || h <= 0) { ctx.toast('Informe o Volume (mL) e o Tempo de Infusão (horas).'); return true; }
    const mlh = vol / h;
    const macroGtsMin = vol / (h * 3);
    const microGtsMin = mlh;
    document.getElementById('gt_out').innerHTML = `
      <div class="res-box" style="margin-top:10px;">
        <div class="res-big">Bomba (BIC): ${F(mlh, 1)} mL/h • Equipo Macrogotas: ${R(macroGtsMin, 0)} gotas/min • Microgotas: ${R(microGtsMin, 0)} mcgts/min</div>
      </div>`;
    return true;
  }

  return false;
}

function searchItems(){
  const items = [];
  const K = window.KIT || {};
  (K.g1_adulto || []).forEach((it, i) => {
    items.push({
      kind:'mod', modId:'u3_porta_amb', anchor:'u3-g1-'+i,
      title:`Porta Adulto — ${it.condicao}`,
      snip:it.sus,
      kw:`porta ubs adulto ${it.condicao} ${it.sus} ${it.criterios}`.toLowerCase(),
      onSelect(c){ c.STATE.filterText = ''; c.openModule('u3','u3_porta_amb'); }
    });
  });
  (K.g2_adulto || []).forEach((it, i) => {
    items.push({
      kind:'mod', modId:'u3_ps_upa', anchor:'u3-g2-'+i,
      title:`PS/UPA Adulto — ${it.condicao}`,
      snip:it.criterios.slice(0, 110),
      kw:`ps upa emergencia adulto ${it.condicao} ${it.meds}`.toLowerCase(),
      onSelect(c){ c.STATE.filterText = ''; c.openModule('u3','u3_ps_upa'); }
    });
  });
  (K.g3_adulto || []).forEach((it, i) => {
    items.push({
      kind:'mod', modId:'u3_enf_uti', anchor:'u3-g3-'+i,
      title:`Enfermaria/UTI Adulto — ${it.condicao}`,
      snip:it.criterios.slice(0, 110),
      kw:`enfermaria uti adulto ${it.condicao} ${it.sus}`.toLowerCase(),
      onSelect(c){ c.subTab.u3_enf_uti = 'prot'; c.STATE.filterText = ''; c.openModule('u3','u3_enf_uti'); }
    });
  });
  (K.g1_rx_adulto || []).forEach((rx, i) => {
    items.push({
      kind:'mod', modId:'u3_rx_adulto', anchor:'u3-rx-sus-'+i,
      title:`Receita Adulto — ${rx.title}`,
      snip:(rx.nota || rx.text).slice(0, 110),
      kw:`receita prescricao adulto ${rx.title} ${rx.cat||''} ${rx.nota||''}`.toLowerCase(),
      onSelect(c){ c.subTab.u3_rx_adulto = 'all'; c.STATE.filterText = ''; c.openModule('u3','u3_rx_adulto'); }
    });
  });
  items.push(
    { kind:'mod', modId:'u3_atb_renal', title:'Ajuste Renal de Antibióticos & Anticoagulantes (Cockcroft-Gault Ao Vivo)', snip:'27 fármacos com destaque automático pelo ClCr atual + Switch EV→VO', kw:'antibioticos ajuste renal clcr creatinina vancomicina meropenem cefepime piperacilina enoxaparina', onSelect(c){ c.openModule('u3','u3_atb_renal'); } },
    { kind:'mod', modId:'u3_fluidos_na', title:'Fórmula de Adrogué-Madias — Correção de Hiponatremia e Hipernatremia', snip:'Cálculo de ΔNa/L, volume 24h, vazão mL/h e déficit de água livre', kw:'adrogue madias hiponatremia hipernatremia sodio nacl 3 salina', onSelect(c){ c.subTab.u3_fluidos_na='na'; c.openModule('u3','u3_fluidos_na'); } },
    { kind:'mod', modId:'u3_enf_uti', title:'Insulinoterapia Hospitalar Adulto (Basal-Bolus NPH/Glargina + Escala)', snip:'Prescrição pronta para dieta oral e jejum/enteral + FAST-HUG', kw:'insulina hospitalar basal bolus nph glargina regular escala correcao fast hug', onSelect(c){ c.subTab.u3_enf_uti='ins'; c.openModule('u3','u3_enf_uti'); } },
    { kind:'mod', modId:'u3_psiq_pep', title:'PEP HIV (28d), Violência Sexual, Mordeduras, Raiva, Tétano & Peçonhentos', snip:'Protocolos MS atualizados e soroterapia antiveneno (Escorpião, Jararaca, Cascavel, Loxosceles)', kw:'pep hiv violencia sexual mordedura raiva tetano peconhentos escorpiao jararaca loxosceles', onSelect(c){ c.subTab.u3_psiq_pep='pep'; c.openModule('u3','u3_psiq_pep'); } }
  );
  return items;
}

if (window.MB_REGISTER) {
  window.MB_REGISTER('u3', { blocks: BLOCKS, render, postRender, handleAction, searchItems });
}
})();
