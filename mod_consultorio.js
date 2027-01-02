/* =========================================================================
   MALUBOOK UNIFICADO — ETAPA 6B (UNIDADE 5 PARTE 2: CONSULTÓRIO & DEVOLUTIVA)
   - 5. Altas Neonatais (Alojamento Conjunto) & Seguimento do Prematuro
        (Cálculo automático das janelas de ROP, 2º Teste do Pezinho, PEATE/BERA)
   - 6. Suplementações Pediátricas (Ferro SBP/PNI por IG e peso, Vitamina D,
        Vit A, Zinco e B12 — SUS vs Particular + Receita 1 clique)
   - 7. Seguimento Ambulatorial de DM1 Pediátrico (Metas CGM/TIR, RIC 500,
        FS 1800, Bolus da Refeição, Rastreio Autoimune e Sick-Day Rules)
   - 8. Fórmulas Infantis, APLV & Gerador de Laudo/Latas p/ SUS Alto Custo
   - 9. Pacotes de Pedidos de Exames & Devolutiva Visual Elástica Multipágina
        (quantas linhas forem precisas + quebra limpa de página no timbrado.jpg)
   - 10. Atestados (Escolar, Acompanhante/Mãe, Aptidão Física), Declarações,
         Encaminhamentos Multiprofissionais/PEI & Receituário Livre A4
   ========================================================================= */
(function(){
'use strict';

const EXAM_PACKAGES = [
  {
    id:'puer_12m',
    t:'Triagem Puericultura / Anemia & Ferro (12–24 meses)',
    ind:'Avaliação hematológica e estoque de ferro no lactente/pré-escolar.',
    itens:['Hemograma completo com contagem de plaquetas','Reticulócitos','Ferritina sérica','Proteína C Reativa (PCR — interpretar ferritina)','Ferro sérico e Índice de Saturação de Transferrina (IST)']
  },
  {
    id:'baixa_est',
    t:'Investigação Inicial de Baixa Estatura / Desaceleração',
    ind:'Baixa estatura (Z < -2), queda de canal de crescimento ou velocidade < 4,5–5 cm/ano.',
    itens:['Hemograma completo, VHS e PCR','Ferritina, Ferro sérico, Vitamina B12 e Zinco','Ureia, Creatinina, Sódio, Potássio, Cálcio, Fósforo, Fosfatase Alcalina e Gasometria venosa (excluir ATR)','TGO, TGP, Albumina e Proteínas totais','TSH e T4 Livre','IGF-1 e IGFBP-3','Anti-transglutaminase tecidual IgA (tTG-IgA) e Dosagem de IgA sérica total','Urina Tipo I (EAS) e Parasitológico de fezes (3 amostras)','RX de mãos e punho esquerdo para Idade Óssea (Greulich-Pyle)','Cariótipo com Banda G em sangue periférico (obrigatório em meninas com baixa estatura inexplicada — excluir Síndrome de Turner!)']
  },
  {
    id:'pub_precoce',
    t:'Investigação de Puberdade Precoce (< 8a meninas / < 9a meninos)',
    ind:'Telarca, pubarca ou aumento testicular precoce com avanço antropométrico.',
    itens:['LH basal (método ultrassensível ICMA/ECLIA), FSH', 'Estradiol (meninas) ou Testosterona total (meninos)', 'DHEA-S (SDHEA), Androstenediona e 17-Hidroxiprogesterona (17-OHP matinal)', 'TSH e T4 Livre', 'RX de mãos e punho esquerdo para Idade Óssea', 'USG Pélvico/Transabdominal com medida de volume uterino e ovariano (se menina)']
  },
  {
    id:'obesidade_ped',
    t:'Sobrepeso / Obesidade & Risco Cardiometabólico Pediátrico',
    ind:'Avaliação metabólica em sobrepeso/obesidade infantil e adolescente (SBP).',
    itens:['Glicemia de jejum e Hemoglobina Glicada (HbA1c)','Colesterol Total, HDL, LDL, VLDL e Triglicérides','TGO (AST), TGP (ALT) e GGT (rastreio DHGNA/MASLD)','Ureia, Creatinina e Ácido Úrico','TSH e T4 Livre','25-OH-Vitamina D','USG de Abdome Total (se elevação de transaminases ou obesidade grave)']
  },
  {
    id:'celiaca_diarr',
    t:'Rastreio de Doença Celíaca & Diarreia Crônica',
    ind:'Manter dieta COM glúten até concluir investigação diagnóstica!',
    itens:['Anti-transglutaminase tecidual IgA (tTG-IgA)','Imunoglobulina A (IgA total sérica)','Anti-endomísio IgA (ou Anti-gliadina deaminada IgG se deficiência de IgA)','Hemograma completo, Ferritina, Vitamina B12, Ácido Fólico e 25-OH-Vitamina D','Albumina, TGO, TGP, Cálcio e Fósforo','Parasitológico de fezes (3 amostras) + Giardia/Cryptosporidium','Calprotectina fecal e Elastase pancreática fecal (conforme clínica)']
  },
  {
    id:'down_anual',
    t:'Seguimento Anual — Síndrome de Down (T21 — SBP / AAP)',
    ind:'Rastreio periódico anual/protocolar na Trissomia do 21.',
    itens:['Hemograma completo, Reticulócitos, Ferritina e PCR (anual)','TSH e T4 Livre + Anti-TPO (6m, 12m e depois anual)','Anti-transglutaminase IgA + IgA total (se sintomas GI ou conforme protocolo)','Glicemia de jejum / Perfil lipídico (escolares e adolescentes)','Avaliação Audiológica (Audiometria/Imitanciometria) e Oftalmológica periódicas','Observação: RX coluna cervical apenas se sintomas neurológicos/mielopatia ou exigência paradesportiva específica (SBP/AAP).']
  },
  {
    id:'dm1_anual',
    t:'Seguimento Anual — Diabetes Mellitus Tipo 1 (ISPAD / SBD)',
    ind:'Controle glicêmico e rastreio de autoimunidade/complicações.',
    itens:['Hemoglobina Glicada (HbA1c — trimestral)','TSH, T4 Livre e Anti-TPO','Anti-transglutaminase IgA (tTG-IgA) e IgA total','Colesterol Total, HDL, LDL e Triglicérides','Ureia, Creatinina e Relação Albumina/Creatinina em amostra isolada de urina (RAC)','25-OH-Vitamina D']
  },
  {
    id:'itu_ped',
    t:'Investigação de Infecção do Trato Urinário (ITU Pediátrica)',
    ind:'Coletar por jato médio limpo ou cateterismo vesical (evitar saco coletor para cultura!).',
    itens:['Urina Tipo I (EAS / Sumário de Urina)','Urocultura quantitativa com Antibiograma','Hemograma completo, PCR, Ureia e Creatinina (se ITU febril / lactente)','USG de Rins e Vias Urinárias (após 1º episódio de ITU febril confirmada)']
  }
];

const FORMULAS_DB = [
  { cat:'Partida (0 a 6m)', nome:'Aptamil Pro Futura 1 / Premium 1, Nan Supreme Pro 1 / Comfor 1, Nestogeno 1, Enfamil Premium 1', kcalMl:0.67, ind:'Lactentes saudáveis de 0 a 6 meses na impossibilidade de aleitamento materno.', sus:'Fornecimento restrito a casos específicos (ex.: filho de mãe HIV+/HTLV+ recebe gratuitamente pelo programa!).' },
  { cat:'Seguimento (6 a 12m)', nome:'Aptamil 2, Nan 2, Nestogeno 2, Enfamil 2', kcalMl:0.67, ind:'Lactentes de 6 a 12 meses em conjunto com a introdução alimentar.', sus:'Aquisição domiciliar (exceto programas específicos de vulnerabilidade/HIV).' },
  { cat:'Pré-Termo / Pós-Alta', nome:'Pre-Nan / Aptamil Pre (hospitalar) • Nan Pós-Alta / Enfamil Enfacare (~0,73–0,75 kcal/mL)', kcalMl:0.74, ind:'RN pré-termo (<34s ou <1.800 g) na transição pós-alta para catch-up ponderoestatural e mineralização óssea.', sus:'Avaliar protocolo municipal/estadual de seguimento de prematuro de alto risco.' },
  { cat:'Antirregurgitação (AR)', nome:'Aptamil AR, Nan AR, Enfamil AR (espessadas com goma jataí ou amido pré-gelatinizado)', kcalMl:0.67, ind:'DRGE não complicado em lactentes já em uso exclusivo de fórmula com regurgitações volumosas e prejuízo ponderal.', sus:'Particular ($). Contra-indicado trocar leite materno por fórmula AR!' },
  { cat:'Sem Lactose (SL)', nome:'Nan Sem Lactose, Aptamil SL, Enfamil O-Lac', kcalMl:0.67, ind:'Intolerância secundária transitória à lactose (ex.: diarreia persistente pós-GECA grave por 2–4 semanas) ou Galactosemia.', sus:'NÃO USAR NA APLV! (Contém proteína intacta do leite de vaca!).' },
  { cat:'APLV — Extensamente Hidrolisada (FEH)', nome:'Pregomin Pepti, Alfaré (sem lactose — ideal em enteropatia/diarreia), Aptamil Pepti, Nutramigen LGG', kcalMl:0.67, ind:'1ª escolha terapêutica na maioria dos casos de APLV (< 6m e > 6m sem anafilaxia grave).', sus:'Fornecida pelo SUS (Programa Estadual/Municipal de Fórmulas para APLV até 24 meses mediante Laudo Médico + TPO!).' },
  { cat:'APLV Grave — Aminoácidos Livres (FAA)', nome:'Neocate LCP, Alfamino, Puramino', kcalMl:0.67, ind:'1ª escolha em Anafilaxia por LV, Esofagite Eosinofílica, FPIES grave com desnutrição, síndrome do intestino curto ou falha comprovada de FEH após 2–4 semanas.', sus:'Fornecida pelo SUS / Alto Custo mediante justificativa clínica documentada (anafilaxia ou falha da FEH).' },
  { cat:'Proteína Isolada de Soja / Arroz Hidrolisado', nome:'Aptamil Soja 2, Nan Soja (>6 meses) • Novamil Rice (arroz hidrolisado 0–36m)', kcalMl:0.67, ind:'Soja: opção apenas em > 6 meses nas formas IgE-mediadas (evitar em <6m e nas formas GI não-IgE por reação cruzada!). Arroz hidrolisado: opção vegetal na APLV.', sus:'Alguns municípios disponibilizam soja para >6m IgE; arroz hidrolisado geralmente particular ($).' }
];

const BLOCKS = [
  {
    title: '💼 CONSULTÓRIO, ALTAS, SUPLEMENTAÇÕES, EXAMES & DOCUMENTOS A4',
    mods: [
      { id:'cons_altas', ico:'🏥', t:'5. Altas (Alojamento & Prematuro / ROP / Pezinho)', s:'Checklist alta segura RN + janelas exatas de ROP (4–6s), 2º Pezinho (30d) e PEATE', c:'red', kw:'alta alojamento conjunto maternidade prematuro utin retinopatia rop fundo de olho teste do pezinho 30 dias bera peate' },
      { id:'cons_suplem', ico:'💧', t:'6. Suplementações (Ferro, Vit D, Zinco — SUS vs $)', s:'Cálculo ao vivo SBP/PNI (termo e RNPT) em gotas SUS, Ferripolimaltose e Quelato', c:'green', kw:'suplementacao ferro sulfato ferroso neutrofer ultrafer noripurum vitamina d colecalciferol addera zinco b12' },
      { id:'cons_dm1', ico:'🩸', t:'7. Seguimento DM1 Pediátrico (RIC, FS & Rastreios)', s:'Metas HbA1c/TIR sensor, calculadora de bolus (CHO + correção) e rastreio anual', c:'purple', kw:'dm1 diabetes tipo 1 insulina basal bolus contagem carboidrato ric fator sensibilidade libre tir celiaca tireoide' },
      { id:'cons_formulas', ico:'🍼', t:'8. Fórmulas Infantis, APLV & Laudo Alto Custo SUS', s:'Volume, medidas, latas/mês, algoritmo TPO e relatório pronto p/ farmácia SUS', c:'amber', kw:'formulas infantis aplv pregomin alfare neocate alfamino latas por mes tpo provocacao oral alto custo sus' },
      { id:'bib_exames', ico:'📊', t:'9. Pedidos de Exames & Devolutiva Visual Elástica', s:'8 pacotes prontos + Devolutiva p/ família c/ linhas ilimitadas e paginação A4 limpa', c:'blue', kw:'pedidos solicitacao exames checkup baixa estatura puberdade precoce devolutiva visual familia resultados timbrado' },
      { id:'cons_atestados', ico:'📜', t:'10. Atestados (Escolar & Mãe), Declarações & PEI', s:'Atestado c/ ou s/ CID, acompanhante p/ mãe, aptidão física, relatório PEI e receita', c:'green', kw:'atestado medico escolar creche acompanhante mae declaracao comparecimento aptidao fisica encaminhamento pei fono to' }
    ]
  }
];

function addDaysBR(baseDateStr, days){
  const d = baseDateStr ? new Date(baseDateStr) : new Date();
  if (isNaN(d.getTime())) return '-';
  const out = new Date(d.getTime() + days * 86400000);
  return out.toLocaleDateString('pt-BR');
}

// ===== 5. ALTAS NEONATAIS & SEGUIMENTO DO PREMATURO =====
function renderAltas(ctx){
  const tab = ctx.subTab.cons_altas || 'ac';
  const p = ctx.activePt();
  const defDob = (p && p.dob) ? p.dob.slice(0,10) : '';
  const defIgW = (p && p.igW) ? p.igW : '';
  const defPn = (p && p.birthWeight) ? p.birthWeight : '';

  return `
    <div class="pills">
      <button class="pill ${tab==='ac'?'active':''}" data-subtab="cons_altas:ac">👶 Alta do Alojamento Conjunto (RN Termo / Tardio)</button>
      <button class="pill ${tab==='prem'?'active':''}" data-subtab="cons_altas:prem">🏥 Alta da UTIN &amp; Janelas do Prematuro (ROP / Pezinho / BERA)</button>
    </div>

    ${tab === 'ac' ? `
      ${ctx.renderChecklist('aloj', [
        'Tempo mínimo de vida cumprido (≥ 48h parto vaginal; ≥ 72h cesárea ou RN pré-termo tardio 35–36s) com SSVV estáveis em berço comum',
        'Perda ponderal dentro do esperado (< 7% em 48h e < 10% acumulada) + mamada observada com boa pega, sucção e deglutição',
        'Diurese presente e eliminação de mecônio documentada nas primeiras 48 horas',
        'Risco de hiperbilirrubinemia avaliado por horas exatas de vida (curva AAP 2022 / SBP) + Tipagem ABO/Rh mãe-RN e Coombs revisados',
        'Sorologias maternas checadas e registradas na Caderneta (HIV, VDRL, HBsAg, Toxoplasmose)',
        'Teste do Coraçãozinho (oximetria MSD e MI entre 24–48h: SpO₂ ≥ 95% e diferença ≤ 3%) normal',
        'Teste do Olhinho (Reflexo Vermelho bilateral), Teste da Linguinha e Triagem Auditiva (EOA ou PEATE-A se risco) realizados/agendados',
        'Teste do Pezinho coletado (ideal entre 3º e 5º dia de vida; se alta antes de 48h, agendar coleta obrigatória na UBS no 3º–5º dia!)',
        'Vacinas BCG (se peso ≥ 2.000 g) e Hepatite B aplicadas e anotadas na Caderneta da Criança',
        'Vitamina D 400 UI/dia prescrita (a partir da 1ª semana) + orientações de sono seguro (barriga para cima), coto umbilical e sinais de alarme entregues',
        'Consulta de retorno agendada em 48 a 72 horas após a alta hospitalar (ou até o 5º–7º dia de vida)'
      ], 'Checklist de Alta Segura do Alojamento Conjunto (SBP / MS)')}
    ` : `
      <div class="card">
        <h3>🏥 Planejador Automático de Alta &amp; Rastreios Obrigatórios do Prematuro</h3>
        <div class="form-grid-3">
          <div class="field"><label>Data de Nascimento</label><input type="date" id="al_dob" value="${ctx.esc(defDob)}"></div>
          <div class="field"><label>IG ao Nascer (semanas)</label><input type="number" min="22" max="37" id="al_igw" value="${defIgW}" placeholder="Ex: 31"></div>
          <div class="field"><label>Peso ao Nascer (gramas)</label><input type="number" step="10" id="al_pn" value="${defPn}" placeholder="Ex: 1420"></div>
          <div class="field"><label>Recebeu Hemotransfusão?</label><select id="al_transf"><option value="nao">Não</option><option value="sim" ${(p&&p.hadTransfusion)?'selected':''}>Sim (repetir Pezinho 120d após!)</option></select></div>
          <div class="field"><label>Data da Última Transfusão (se sim)</label><input type="date" id="al_dt_tr" value="${ctx.esc(defDob)}"></div>
          <div class="field"><label>Internou em UTIN &gt;5d / O₂ / Aminoglicosídeo?</label><select id="al_utin"><option value="sim" selected>Sim</option><option value="nao">Não</option></select></div>
        </div>
        <button class="btn-primary btn-block" data-action="u5-calc-alta-prem">📅 Gerar Cronograma de Exames, ROP, Pezinho &amp; Resumo de Alta</button>
        <div id="al_prem_out"></div>
      </div>
    `}`;
}

// ===== 6. SUPLEMENTAÇÕES PEDIÁTRICAS (SUS vs PARTICULAR) =====
function renderSuplementacoes(ctx){
  const p = ctx.activePt();
  const P = ctx.getPed();
  const defKg = P.hasKg ? ctx.R(P.kg, 2) : '';
  const hasPtAge = Boolean((p && p.dob) || P.hasAge);
  const defAgeM = hasPtAge ? Math.round(ctx.ptAgeMonths()) : '';
  const defPn = (p && p.birthWeight) ? p.birthWeight : 3200;

  return `
    <div class="card">
      <h3>💧 Calculadora de Suplementação de Ferro &amp; Vitamina D (Consenso SBP / PNI-MS)</h3>
      <div class="form-grid-3">
        <div class="field"><label>Peso Atual (kg)</label><input type="number" step="0.1" id="sup_kg" value="${defKg}" placeholder="Ex: 7.5"></div>
        <div class="field"><label>Idade Cronológica (meses)</label><input type="number" step="0.5" id="sup_m" value="${defAgeM}" placeholder="Ex: 6"></div>
        <div class="field"><label>Perfil Perinatal / Objetivo</label>
          <select id="sup_perfil">
            <option value="termo_sfr" ${defPn>=2500?'selected':''}>RN Termo ≥2.500g SEM fator de risco (início 6m: 1 mg/kg/d)</option>
            <option value="termo_cfr">RN Termo ≥2.500g COM fator de risco (início 3m: 1 mg/kg/d)</option>
            <option value="bp_2500" ${defPn>=1500&&defPn<2500?'selected':''}>RNPT / Baixo Peso 1.500 a 2.499g (início 30d: 2 mg/kg/d)</option>
            <option value="mbp_1500" ${defPn>=1000&&defPn<1500?'selected':''}>RNPT Muito Baixo Peso 1.000 a 1.499g (início 30d: 3 mg/kg/d)</option>
            <option value="ebp_1000" ${defPn<1000?'selected':''}>RNPT Extremo Baixo Peso &lt;1.000g (início 30d: 4 mg/kg/d)</option>
            <option value="tto_anemia">Tratamento de Anemia Ferropriva (4 mg Fe elem./kg/dia por 3–6m)</option>
          </select>
        </div>
        <div class="field"><label>Apresentação de Ferro Preferida</label>
          <select id="sup_fe_apres">
            <option value="sus25">Sulfato Ferroso Gotas SUS (25 mg Fe/mL ≈ 1,25 mg Fe/gota)</option>
            <option value="poli50">Ferripolimaltose Gotas 50 mg Fe/mL (2,5 mg Fe/gt — Noripurum/Ultrafer $)</option>
            <option value="quel50">Bisglicinato Quelato Gotas 50 mg Fe/mL (2,5 mg Fe/gt — Neutrofer $)</option>
          </select>
        </div>
        <div class="field"><label>Apresentação de Vitamina D3</label>
          <select id="sup_vd_apres">
            <option value="200">Gotas 200 UI/gota (Addera D3 / Depura / genérico — 2 gts=400 UI; 3 gts=600 UI)</option>
            <option value="400">Gotas 400 UI/gota (1 gt = 400 UI)</option>
            <option value="500">Gotas 500 UI/gota (1 gt = 500 UI)</option>
          </select>
        </div>
        <div class="field"><label>Associar Zinco / Vit B12?</label>
          <select id="sup_extra">
            <option value="nenhum">Não (apenas Ferro + Vitamina D)</option>
            <option value="zinco">Incluir Zinco (RNPT 1–2 mg/kg/d ou pós-diarreia 10–20 mg/d)</option>
            <option value="b12">Incluir Vitamina B12 (mãe vegana/bariátrica/deficiência)</option>
          </select>
        </div>
      </div>
      <button class="btn-primary btn-block" data-action="u5-calc-suplem">💊 Calcular Doses em Gotas &amp; Gerar Receituário</button>
      <div id="sup_out"></div>
    </div>`;
}

// ===== 7. SEGUIMENTO AMBULATORIAL DE DM1 PEDIÁTRICO =====
function renderDM1(ctx){
  const P = ctx.getPed();
  const defKg = P.hasKg ? ctx.R(P.kg, 1) : '';

  return `
    <div class="card">
      <h3>🩸 Calculadora Ambulatorial de DM1 Pediátrico — Basal-Bolus, RIC (500) &amp; FS (1800)</h3>
      <div class="alert blue" style="margin-top:0;">
        <strong>Metas ISPAD / SBD:</strong> HbA1c <strong>&lt; 7,0%</strong> • Tempo no Alvo (TIR 70–180): <strong>&gt; 70%</strong> • Tempo &lt;70: <strong>&lt; 4%</strong> (&lt;54: &lt;1%) • Pré-refeição: <strong>70–130 mg/dL</strong> • Ao deitar: <strong>90–150 mg/dL</strong>.
      </div>
      <div class="form-grid-3">
        <div class="field"><label>Peso (kg)</label><input type="number" step="0.5" id="dm_kg" value="${defKg}" placeholder="Ex: 25"></div>
        <div class="field"><label>Fase / Fator DTD (UI/kg/dia)</label>
          <select id="dm_fator">
            <option value="0.4">Lua de mel / Remissão parcial (0,4 UI/kg/d)</option>
            <option value="0.8" selected>Pré-púbere habitual (0,8 UI/kg/d)</option>
            <option value="1.2">Puberdade / Estirão (1,2 UI/kg/d)</option>
            <option value="1.5">Resistência puberal intensa / Intercorrência (1,5 UI/kg/d)</option>
          </select>
        </div>
        <div class="field"><label>OU DTD Atual já em uso (UI/dia — opc.)</label><input type="number" step="0.5" id="dm_dtd_in" placeholder="Vazio = calcular pelo peso"></div>
        <div class="field"><label>Tipo de Insulina Rápida</label>
          <select id="dm_rap">
            <option value="ultra" selected>Ultrarrápida (Lispro/Asparte/Glulisina — Regra 1800 / 500)</option>
            <option value="reg">Regular Humana SUS (Regra 1500 / 450 — aplicar 30 min antes)</option>
          </select>
        </div>
        <div class="field"><label>Carboidratos da Refeição (g — simulação)</label><input type="number" step="1" id="dm_cho" value="" placeholder="Ex: 45"></div>
        <div class="field"><label>Glicemia Pré-Refeição Atual (mg/dL)</label><input type="number" step="1" id="dm_hgt" value="" placeholder="Ex: 210"></div>
      </div>
      <button class="btn-primary btn-block" data-action="u5-calc-dm1">⚡ Calcular Esquema Basal-Bolus, RIC, FS &amp; Bolus da Refeição</button>
      <div id="dm1_out"></div>
    </div>

    <div class="card">
      <h3>🛡️ Rastreios Periódicos &amp; Regras para Dias de Doença (Sick-Day Rules — DM1)</h3>
      <div class="tbl-wrap"><table class="med-tbl">
        <thead><tr><th>Eixo de Cuidado</th><th>Protocolo ISPAD / SBD</th></tr></thead>
        <tbody>
          <tr><td><b>Tireoide &amp; Doença Celíaca</b></td><td>• <b>TSH, T4L e Anti-TPO:</b> logo após compensação ao diagnóstico e a cada 1–2 anos (ou antes se bócio/desaceleração do crescimento).<br>• <b>tTG-IgA + IgA total:</b> ao diagnóstico, após 2 e 5 anos (ou se sintomas GI/hipoglicemias inexplicadas/déficit ponderal).</td></tr>
          <tr><td><b>Microvasculares &amp; Lipídios</b></td><td>Iniciar aos <b>11 anos de idade</b> (com 2–5 anos de DM1): <b>Relação Albumina/Creatinina urinária (RAC)</b> anual, <b>Fundo de Olho</b> (retinografia), <b>Exame neurológico dos pés</b> e <b>Perfil lipídico</b>.</td></tr>
          <tr><td><b>Dias de Doença (Sick-Day)</b></td><td><b>JAMAIS suspender completamente a insulina basal</b> mesmo se a criança estiver inapetente/vomitando (falta de insulina precipita CAD!). Medir HGT e cetonemia/cetonúria a cada 2–4h, hidratar (água/SRO se HGT &gt;180; líquidos açucarados se HGT &lt;150) e procurar PS imediato se vômitos persistentes, respiração rápida/hálito cetônico ou cetonemia ≥ 1,5–3,0 mmol/L.</td></tr>
        </tbody>
      </table></div>
    </div>`;
}

// ===== 8. FÓRMULAS INFANTIS, APLV & LAUDO SUS =====
function renderFormulas(ctx){
  const P = ctx.getPed();
  const defKg = (P.hasKg && P.kg <= 25) ? ctx.R(P.kg, 2) : '';

  return `
    <div class="card">
      <h3>🍼 Calculadora Prática de Fórmula Infantil &amp; Quantitativo de Latas/Mês (Laudo SUS/APLV)</h3>
      <div class="form-grid-3">
        <div class="field"><label>Peso do Bebê (kg)</label><input type="number" step="0.1" id="fm_kg" value="${defKg}" placeholder="Ex: 6.2"></div>
        <div class="field"><label>Meta Hídrica/Láctea (mL/kg/dia)</label><input type="number" step="5" id="fm_mlkg" value="150"></div>
        <div class="field"><label>Nº de Mamadeiras / Dia</label>
          <select id="fm_n">
            <option value="8" selected>8 mamadas/dia (3/3h)</option>
            <option value="7">7 mamadas/dia</option>
            <option value="6">6 mamadas/dia (4/4h)</option>
            <option value="5">5 mamadas/dia (+ alimentação complementar)</option>
            <option value="4">4 mamadas/dia</option>
          </select>
        </div>
        <div class="field"><label>Tipo de Fórmula p/ Relatório</label>
          <select id="fm_tipo">
            <option value="Fórmula Infantil Extensamente Hidrolisada (FEH — ex.: Pregomin Pepti / Alfaré / Aptamil Pepti)">APLV: Extensamente Hidrolisada (FEH — 1ª escolha)</option>
            <option value="Fórmula Infantil à Base de Aminoácidos Livres (FAA — ex.: Neocate LCP / Alfamino / Puramino)">APLV Grave / Anafilaxia / Falha FEH: Aminoácidos (FAA)</option>
            <option value="Fórmula Infantil de Partida (Fase 1 — 0 a 6 meses)">Partida Fase 1 (0–6m)</option>
            <option value="Fórmula Infantil de Seguimento (Fase 2 — 6 a 12 meses)">Seguimento Fase 2 (6–12m)</option>
          </select>
        </div>
        <div class="field"><label>Tamanho da Lata (gramas)</label><select id="fm_lata"><option value="400" selected>Lata de 400 g (padrão FEH/FAA)</option><option value="800">Lata de 800 g</option></select></div>
        <div class="field"><label>Gramas de pó por medida (padrão ~4,5g / 30mL)</label><input type="number" step="0.1" id="fm_gmed" value="4.5"></div>
      </div>
      <button class="btn-primary btn-block" data-action="u5-calc-formula">🍼 Calcular Mamadas, Latas/Mês &amp; Gerar Laudo SUS APLV</button>
      <div id="fm_out"></div>
    </div>

    <div class="card">
      <h3>📋 Guia Comparativo de Fórmulas &amp; Regra do TPO na APLV</h3>
      <div class="alert amber" style="margin-top:0;"><strong>Diagnóstico Padrão-Ouro na APLV não anafilática:</strong> Dieta de exclusão diagnóstica por 2–4 semanas (materna se em AME — repondo Cálcio 1.000 mg/d + Vit D na mãe! — ou FEH se em fórmula) seguida de <strong>Teste de Provocação Oral (TPO)</strong> para confirmar o diagnóstico e evitar dietas/custos desnecessários. Reavaliar tolerância a cada 6–12 meses.</div>
      <div class="tbl-wrap"><table class="med-tbl">
        <thead><tr><th>Categoria</th><th>Exemplos no Brasil</th><th>Indicação Principal</th><th>Observação / Acesso SUS</th></tr></thead>
        <tbody>${FORMULAS_DB.map(f => `<tr><td><b>${ctx.esc(f.cat)}</b></td><td>${ctx.esc(f.nome)}</td><td>${ctx.esc(f.ind)}</td><td>${ctx.esc(f.sus)}</td></tr>`).join('')}</tbody>
      </table></div>
    </div>`;
}

// ===== 9. PACOTES DE PEDIDOS DE EXAMES & DEVOLUTIVA VISUAL ELÁSTICA =====
function ensureDevolRows(){
  if (!Array.isArray(window._devolRows) || !window._devolRows.length) {
    window._devolRows = [
      { nome:'', valor:'', status:'● No ideal', obs:'' }
    ];
  }
  return window._devolRows;
}

function renderExamesConsultorio(ctx){
  const tab = ctx.subTab.bib_exames || 'pacotes';

  if (tab === 'pacotes') {
    const selPkgId = ctx.subTab.u5_pkg_id || EXAM_PACKAGES[0].id;
    const pkg = EXAM_PACKAGES.find(x => x.id === selPkgId) || EXAM_PACKAGES[0];
    const defaultText = `Solicito a realização dos seguintes exames complementares:\n\n` + pkg.itens.map(x => `• ${x}`).join('\n') + `\n\nIndicação clínica: ${pkg.ind}`;
    return `
      <div class="pills">
        <button class="pill active" data-subtab="bib_exames:pacotes">🧾 1. Pacotes de Solicitação de Exames</button>
        <button class="pill" data-subtab="bib_exames:devol">📊 2. Devolutiva Visual Elástica p/ Família (${(window._devolRows||[]).length || 3})</button>
      </div>
      <div class="card">
        <h3>🧾 Pacotes Rápidos de Solicitação de Exames</h3>
        <div class="field"><label>Cenário Clínico / Protocolo</label>
          <select id="u5_pkg_sel">
            ${EXAM_PACKAGES.map(k => `<option value="${k.id}" ${k.id===pkg.id?'selected':''}>${ctx.esc(k.t)}</option>`).join('')}
          </select>
        </div>
        <div class="field"><label>Texto do Pedido (editável antes de imprimir)</label>
          <textarea id="u5_pkg_txt" style="min-height:210px;line-height:1.5;">${ctx.esc(defaultText)}</textarea>
        </div>
        <div class="btn-row">
          <button class="btn-primary btn-sm" data-action="u5-print-pkg" data-mode="timbrado">🖨️ Imprimir no Timbrado A4</button>
          <button class="btn-outline btn-sm" data-action="u5-print-pkg" data-mode="limpo">📄 Imprimir Limpo (SUS)</button>
          <button class="btn-outline btn-sm" data-action="u5-cfm-pkg" title="Copia o pedido e abre o Portal do CFM para assinar com QR Code (VIDaaS/Bird ID/A1)">🔏 Assinar no CFM</button>
          <button class="btn-outline btn-sm" data-action="ext-sign-pdf" title="Abre o assinador web (Gov.br/ITI, VIDaaS ou Bird ID) para assinar o PDF salvo do seu timbrado">✒️ Assinar PDF</button>
          <button class="btn-outline btn-sm" data-action="u5-copy-pkg">📋 Copiar Pedido</button>
          <button class="btn-outline btn-sm" data-action="u5-wa-pkg">💬 WhatsApp</button>
          <button class="btn-outline btn-sm" data-action="u5-save-pkg" data-title="${ctx.esc(pkg.t)}">💾 Salvar na Ficha</button>
        </div>
      </div>`;
  }

  // ABA DE DEVOLUTIVA VISUAL ELÁSTICA (INFINITAS LINHAS + PAGINAÇÃO MULTIPÁGINA A4)
  const rows = ensureDevolRows();
  const noteGeral = window._devolNote ?? 'Exames avaliados em conjunto com a história clínica e o exame físico. Seguir as orientações e suplementações prescritas em consulta.';
  const statusBadge = st => st.includes('Abaixo') ? 'amber' : (st.includes('Acima') ? 'red' : 'green');

  return `
    <div class="pills">
      <button class="pill" data-subtab="bib_exames:pacotes">🧾 1. Pacotes de Solicitação de Exames</button>
      <button class="pill active" data-subtab="bib_exames:devol">📊 2. Devolutiva Visual Elástica p/ Família (${rows.length})</button>
    </div>

    <div class="card">
      <div class="card-head" style="flex-wrap:wrap;">
        <div>
          <h3>📊 Devolutiva Visual de Exames para a Família (${rows.length} exame(s))</h3>
          <p class="muted">As linhas se expandem automaticamente quando enviadas pelo Leitor de Exames (Prontuário ou Ferramentas) e paginam sem cortar no rodapé do A4.</p>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button class="btn-outline btn-sm" data-action="u5-devol-add">+ Adicionar Exame</button>
          <button class="btn-outline btn-sm" data-action="u5-goto-leitor">⚡ Importar Novo Laudo (Leitor)</button>
          <button class="btn-outline btn-sm" data-action="u5-devol-clear">↺ Limpar Lista</button>
        </div>
      </div>

      <div id="u5_devol_list">
        ${rows.map((r, i) => `
          <div style="border:1px solid var(--border);border-left:4px solid ${statusBadge(r.status)==='green'?'var(--green)':(statusBadge(r.status)==='amber'?'var(--amber-bd)':'var(--red-bd)')};border-radius:9px;padding:10px 12px;margin-bottom:9px;background:var(--zebra);">
            <div class="form-grid-3" style="margin-bottom:6px;">
              <div class="field" style="margin:0;"><label>Exame #${i+1}</label><input type="text" class="u5-dv-inp" data-idx="${i}" data-f="nome" value="${ctx.esc(r.nome)}"></div>
              <div class="field" style="margin:0;"><label>Resultado &amp; Referência</label><input type="text" class="u5-dv-inp" data-idx="${i}" data-f="valor" value="${ctx.esc(r.valor)}"></div>
              <div class="field" style="margin:0;"><label>Faixa Visual</label>
                <select class="u5-dv-inp" data-idx="${i}" data-f="status">
                  <option value="● No ideal" ${r.status.includes('No ideal')?'selected':''}>🟢 ● No ideal</option>
                  <option value="▼ Abaixo do ideal" ${r.status.includes('Abaixo')?'selected':''}>🟠 ▼ Abaixo do ideal</option>
                  <option value="▲ Acima do ideal" ${r.status.includes('Acima')?'selected':''}>🔴 ▲ Acima do ideal</option>
                </select>
              </div>
            </div>
            <div style="display:flex;gap:8px;align-items:center;">
              <input type="text" class="u5-dv-inp" data-idx="${i}" data-f="obs" value="${ctx.esc(r.obs)}" placeholder="Explicação acolhedora em 1 frase..." style="flex:1;height:36px;padding:0 10px;border:1px solid var(--border);border-radius:7px;background:var(--card);color:var(--text);">
              <button class="btn-outline btn-sm" data-action="u5-devol-del" data-idx="${i}" title="Remover linha">🗑️</button>
            </div>
          </div>`).join('')}
      </div>

      <div class="field" style="margin-top:10px;"><label>Conclusão &amp; Orientações Finais para a Família</label>
        <textarea id="u5_devol_note" style="min-height:74px;">${ctx.esc(noteGeral)}</textarea>
      </div>

      <div class="btn-row">
        <button class="btn-primary btn-sm" data-action="u5-devol-print" data-mode="timbrado">🖨️ Imprimir Devolutiva Visual no Timbrado A4 (Multipágina)</button>
        <button class="btn-outline btn-sm" data-action="u5-devol-print" data-mode="limpo">📄 Imprimir Devolutiva Limpa (SUS)</button>
        <button class="btn-outline btn-sm" data-action="ext-sign-pdf" title="Salve como PDF na impressão acima e clique aqui para assinar digitalmente com Gov.br/ITI, VIDaaS ou Bird ID">✒️ Assinar PDF Timbrado</button>
        <button class="btn-outline btn-sm" data-action="u5-devol-wa">💬 Enviar Resumo por WhatsApp</button>
        <button class="btn-outline btn-sm" data-action="u5-devol-copy">📋 Copiar Texto</button>
        <button class="btn-outline btn-sm" data-action="u5-devol-save">💾 Salvar na Ficha</button>
      </div>
    </div>`;
}

// ===== 10. ATESTADOS (INCLUINDO MÃE/ACOMPANHANTE), DECLARAÇÕES & ENCAMINHAMENTOS =====
function renderAtestados(ctx){
  const p = ctx.activePt();
  const tipo = ctx.subTab.cons_atestados || 'escolar';
  const ptName = p ? p.name : '[Nome do Paciente]';
  const momName = (p && p.mother) ? p.mother : '[Nome da Mãe / Responsável Legal]';
  const hoje = new Date().toLocaleDateString('pt-BR');
  const hora = new Date().toTimeString().slice(0,5);

  const buildDocTemplate = (tp, incCid, cidVal, dias) => {
    const cidLine = incCid && cidVal ? `\n\nCID-10 (inserido mediante autorização expressa do paciente/responsável legal): ${cidVal.toUpperCase()}` : '';
    if (tp === 'escolar') {
      return `Atesto, para os devidos fins escolares/laborais, que ${ptName} esteve sob meus cuidados médicos na data de ${hoje}, necessitando de ${dias} dia(s) de afastamento de suas atividades habituais/escolares a partir desta data para recuperação clínica.${cidLine}`;
    }
    if (tp === 'acomp_mae') {
      return `Atesto, para os devidos fins trabalhistas e legais (Estatuto da Criança e do Adolescente — Lei nº 8.069/90), que ${momName} esteve acompanhando seu(sua) filho(a)/dependente menor ${ptName} em atendimento/tratamento médico sob meus cuidados em ${hoje}, necessitando permanecer como acompanhante por ${dias} dia(s) para assistência direta indispensável à criança.${cidLine}`;
    }
    if (tp === 'comparec') {
      return `Declaro, para os devidos fins de comprovação junto ao empregador/instituição de ensino, que ${ptName} (acompanhado(a) por ${momName}) compareceu a atendimento médico nesta data (${hoje}), no período das ${hora} às ____:____ horas.`;
    }
    if (tp === 'aptidao') {
      return `Atesto, para fins de prática esportiva recreativa e Educação Física escolar, que examinei ${ptName} na data de ${hoje}, encontrando-se clinicamente APTO(A), sob o ponto de vista clínico-pediátrico, para a realização de atividades físicas compatíveis com sua faixa etária.`;
    }
    if (tp === 'multi_pei') {
      return `À Equipe Multiprofissional / Coordenação Pedagógica Escolar,\n\nEncaminho o(a) paciente ${ptName} para avaliação, acompanhamento integrado e elaboração/adaptação de Plano Educacional Individualizado (PEI).\n\nSíntese clínica e necessidades de suporte observadas:\n• [Descrever quadro clínico / neurodesenvolvimento / sensibilidades]\n• Sugestões de acomodações pedagógicas: assento próximo ao professor, instruções fracionadas e objetivas, previsibilidade de rotina, tempo adicional em avaliações escritas e pausas regulatórias quando necessário.\n\nColoco-me à disposição para discussão interdisciplinar do caso.${cidLine}`;
    }
    return `USO INTERNO:\n\n1) [MEDICAMENTO + CONCENTRAÇÃO] ------------------------------------ 01 FRASCO/CX\n   [POSOLOGIA EM GOTAS / ML / COMPRIMIDOS, VIA, INTERVALO E DURAÇÃO].\n\nORIENTAÇÕES:\n• Retornar para reavaliação conforme agendado ou imediatamente em caso de sinais de alarme.`;
  };

  const titleMap = {
    escolar: 'ATESTADO MÉDICO',
    acomp_mae: 'ATESTADO MÉDICO DE ACOMPANHANTE',
    comparec: 'DECLARAÇÃO DE COMPARECIMENTO',
    aptidao: 'ATESTADO DE APTIDÃO FÍSICA',
    multi_pei: 'RELATÓRIO E ENCAMINHAMENTO MÉDICO',
    receita: 'RECEITUÁRIO MÉDICO'
  };

  const defBody = buildDocTemplate(tipo, false, '', '01 (um)');

  return `
    <div class="pills">
      <button class="pill ${tipo==='escolar'?'active':''}" data-subtab="cons_atestados:escolar">🏫 Atestado Escolar / Paciente</button>
      <button class="pill ${tipo==='acomp_mae'?'active':''}" data-subtab="cons_atestados:acomp_mae">👩‍👧 Atestado p/ Mãe / Acompanhante</button>
      <button class="pill ${tipo==='comparec'?'active':''}" data-subtab="cons_atestados:comparec">🕒 Declaração Comparecimento</button>
      <button class="pill ${tipo==='aptidao'?'active':''}" data-subtab="cons_atestados:aptidao">⚽ Aptidão Física / Natação</button>
      <button class="pill ${tipo==='multi_pei'?'active':''}" data-subtab="cons_atestados:multi_pei">🧩 Encaminhamento Fono/TO/PEI</button>
      <button class="pill ${tipo==='receita'?'active':''}" data-subtab="cons_atestados:receita">💊 Receituário Livre A4</button>
    </div>

    <div class="card">
      <h3>📜 ${ctx.esc(titleMap[tipo] || 'DOCUMENTO MÉDICO')}</h3>
      <div class="form-grid-3">
        <div class="field"><label>Dias de Afastamento (se aplicável)</label><input type="text" id="at_dias" value="01 (um)"></div>
        <div class="field"><label>CID-10 (SOMENTE se autorizado!)</label><input type="text" id="at_cid" placeholder="Ex: J06.9 / Z76.3"></div>
        <div class="field" style="justify-content:flex-end;">
          <label class="chk-item" style="border:none;padding:4px 0;">
            <input type="checkbox" id="at_inc_cid">
            <span>Autorizado incluir CID-10</span>
          </label>
        </div>
      </div>
      <div class="btn-row" style="margin-top:0;margin-bottom:8px;">
        <button class="btn-outline btn-sm" data-action="u5-regen-at" data-tipo="${tipo}">↻ Atualizar Texto com Dias / CID acima</button>
      </div>
      <div class="field"><label>Conteúdo do Documento (totalmente editável)</label>
        <textarea id="at_body" style="min-height:180px;line-height:1.54;">${ctx.esc(defBody)}</textarea>
      </div>
      <div class="btn-row">
        <button class="btn-primary btn-sm" data-action="u5-print-at" data-mode="timbrado" data-title="${ctx.esc(titleMap[tipo])}">🖨️ Imprimir no Timbrado A4</button>
        <button class="btn-outline btn-sm" data-action="u5-print-at" data-mode="limpo" data-title="${ctx.esc(titleMap[tipo])}">📄 Imprimir Limpo (SUS)</button>
        <button class="btn-outline btn-sm" data-action="u5-cfm-at" data-title="${ctx.esc(titleMap[tipo])}" title="Copia o texto do atestado/relatório e abre o Portal do CFM para assinar com QR Code">🔏 Assinar no CFM</button>
        <button class="btn-outline btn-sm" data-action="ext-sign-pdf" title="Assinar PDF do seu timbrado com Gov.br/ITI, VIDaaS ou Bird ID">✒️ Assinar PDF</button>
        <button class="btn-outline btn-sm" data-action="u5-copy-at">📋 Copiar</button>
        <button class="btn-outline btn-sm" data-action="u5-save-at" data-title="${ctx.esc(titleMap[tipo])}">💾 Salvar na Ficha</button>
      </div>
    </div>`;
}

// ===== HOOKS DO MÓDULO =====
function render(modId, ctx){
  if (modId === 'cons_altas') return renderAltas(ctx);
  if (modId === 'cons_suplem') return renderSuplementacoes(ctx);
  if (modId === 'cons_dm1') return renderDM1(ctx);
  if (modId === 'cons_formulas') return renderFormulas(ctx);
  if (modId === 'bib_exames') return renderExamesConsultorio(ctx);
  if (modId === 'cons_atestados') return renderAtestados(ctx);
  return null;
}

function postRender(modId, ctx){
  if (modId === 'bib_exames') {
    const pkgSel = document.getElementById('u5_pkg_sel');
    if (pkgSel) pkgSel.onchange = () => { ctx.subTab.u5_pkg_id = pkgSel.value; ctx.rerender(); };

    document.querySelectorAll('.u5-dv-inp').forEach(el => {
      const ev = el.tagName === 'SELECT' ? 'onchange' : 'oninput';
      el[ev] = () => {
        const idx = Number(el.dataset.idx);
        const f = el.dataset.f;
        if (window._devolRows && window._devolRows[idx]) {
          window._devolRows[idx][f] = el.value;
          if (f === 'status') ctx.refreshDynamic();
        }
      };
    });
    const noteEl = document.getElementById('u5_devol_note');
    if (noteEl) noteEl.oninput = () => { window._devolNote = noteEl.value; };
  }
}

function handleAction(action, target, ctx){
  const { valN, valS, F, R, esc } = ctx;

  // --- 5B. ALTA DO PREMATURO (ROP, PEZINHO 30D, BERA) ---
  if (action === 'u5-calc-alta-prem') {
    const dob = valS('al_dob'), igW = valN('al_igw'), pn = valN('al_pn');
    if (!dob || !igW || !pn) { ctx.toast('Informe Data de Nascimento, IG (semanas) e Peso ao nascer (gramas).'); return true; }
    const transf = valS('al_transf') === 'sim';
    const dtTr = valS('al_dt_tr') || dob;
    const utin = valS('al_utin') === 'sim';

    const items = [];
    // ROP: IG <= 32s ou PN <= 1500g (ou curso instável em UTIN)
    if (igW <= 32 || pn <= 1500 || utin) {
      const startDays = igW < 27 ? (31 - igW) * 7 : 28;
      const endDays = startDays + 14;
      items.push(`🚨 RASTREIO DE RETINOPATIA DA PREMATURIDADE (ROP — Fundo de Olho sob dilatação com Oftalmologista): janela obrigatória entre ${addDaysBR(dob, startDays)} e ${addDaysBR(dob, endDays)} (4 a 6 semanas de vida / 31–33s IG pós-menstrual).`);
    }
    // Repetição Teste do Pezinho
    if (igW < 37 || pn < 2500 || utin) {
      items.push(`⚠️ RECOLETA DO TESTE DO PEZINHO (30 dias de vida): agendar para ${addDaysBR(dob, 30)}.`);
    }
    if (transf) {
      items.push(`⚠️ RECOLETA PÓS-HEMOTRANSFUSÃO DO PEZINHO (120 dias após última transfusão para perfil hemoglobínico): agendar para ${addDaysBR(dtTr, 120)}.`);
    }
    // PEATE / BERA
    items.push(`👂 TRIAGEM AUDITIVA COM PEATE-A / BERA (obrigatório em UTIN >5d, uso de aminoglicosídeo/furosemida, VM ou hiperbilirrubinemia — EOA isolada não afasta neuropatia auditiva!): realizar antes da alta e reavaliar audiologia aos 6–12 meses.`);
    // Ferro e Vit D
    const feDose = pn < 1000 ? 4 : (pn < 1500 ? 3 : (pn < 2500 ? 2 : 1));
    items.push(`💊 SUPLEMENTAÇÃO A PARTIR DE 30 DIAS (${addDaysBR(dob, 30)}): Ferro elementar ${feDose} mg/kg/dia até 12 meses + Vitamina D3 400 UI/dia.`);
    // Imunização especial
    items.push(`💉 VACINAÇÃO (pela idade cronológica!): BCG ao atingir ≥ 2.000 g; Hepatite B em esquema de 4 doses (se PN <2.000g ou <33s); solicitar Penta/Hexa acelular + Pneumo + Anticorpo Anti-VSR (Palivizumabe se ≤28s6d/DBP/cardiopatia ou Nirsevimabe) via CRIE!`);

    const txt = `PLANO DE ALTA E SEGUIMENTO DO PREMATURO (DN ${new Date(dob+'T12:00:00').toLocaleDateString('pt-BR')} • IG ${igW}s • PN ${pn}g):\n\n` + items.map((x,i)=>`${i+1}. ${x}`).join('\n\n');
    document.getElementById('al_prem_out').innerHTML = `
      <div class="res-box" style="margin-top:12px;">
        ${items.map(x => `<div class="kv-row">${esc(x)}</div>`).join('')}
        <div class="btn-row">
          <button class="btn-primary btn-sm" onclick="doPrintRx(${ctx.regPrint('PLANO DE ALTA E SEGUIMENTO DO PREMATURO', txt)})">🖨️ Imprimir Plano A4</button>
          <button class="btn-copy" onclick="doCopy(${ctx.regCopy(txt,'Plano de alta copiado!')})">📋 Copiar</button>
          <button class="btn-outline btn-sm" data-action="save-note" data-title="Plano de Alta do Prematuro" data-detail="${esc(txt)}">💾 Salvar na Ficha</button>
        </div>
      </div>`;
    return true;
  }

  // --- 6. SUPLEMENTAÇÕES ---
  if (action === 'u5-calc-suplem') {
    if (!valN('sup_kg') || valS('sup_m')==='') { ctx.toast('Informe o Peso Atual (kg) e a Idade (meses).'); return true; }
    const kg = Math.max(0.5, valN('sup_kg'));
    const ageM = valN('sup_m');
    const perfil = valS('sup_perfil');
    const feApres = valS('sup_fe_apres');
    const vdApres = Number(valS('sup_vd_apres')) || 200;
    const extra = valS('sup_extra');

    const feMap = { termo_sfr:1, termo_cfr:1, bp_2500:2, mbp_1500:3, ebp_1000:4, tto_anemia:4 };
    const feMgKg = ageM >= 12 && perfil !== 'tto_anemia' ? 1 : (feMap[perfil] || 1);
    const feTotalMg = Math.min(perfil === 'tto_anemia' ? 120 : 60, R(kg * feMgKg, 1));

    let feNome = '', feGts = 0, feObs = '';
    if (feApres === 'sus25') {
      feNome = 'SULFATO FERROSO GOTAS 25 MG FE ELEMENTAR/ML (SUS)';
      feGts = Math.max(1, R(feTotalMg / 1.25, 0));
      feObs = 'Oferecer preferencialmente 30 min antes da refeição/fruta cítrica (se intolerância gástrica, pode fracionar em 2 tomadas ou dar próximo à refeição). Escovar os dentes/limpar gengiva após para evitar mancha extrínseca temporária.';
    } else if (feApres === 'poli50') {
      feNome = 'HIDRÓXIDO DE FERRO III POLIMALTOSADO GOTAS 50 MG FE/ML (Ex.: Noripurum® / Ultrafer®)';
      feGts = Math.max(1, R(feTotalMg / 2.5, 0));
      feObs = 'Pode ser administrado durante ou logo após a refeição principal (não sofre redução relevante de absorção pelos alimentos).';
    } else {
      feNome = 'FERRO QUELATO BISGLICINATO GOTAS 50 MG FE/ML (Ex.: Neutrofer® Gotas)';
      feGts = Math.max(1, R(feTotalMg / 2.5, 0));
      feObs = 'Boa tolerabilidade gastrointestinal; administrar 1x ao dia.';
    }

    const vdUi = ageM < 12 ? 400 : 600;
    const vdGts = Math.max(1, R(vdUi / vdApres, 0));

    const rxLines = [
      `USO INTERNO (SUPLEMENTAÇÃO PEDIÁTRICA — ${F(kg,1)} kg):`,
      `1) ${feNome} ---------------- 01 FRASCO\n   DAR ${feGts} GOTAS (≈ ${F(feTotalMg,1)} mg de Ferro elementar = ${feMgKg} mg/kg/dia), VIA ORAL, 1 VEZ AO DIA.\n   • ${feObs}`,
      `2) VITAMINA D3 (COLECALCIFEROL) GOTAS ${vdApres} UI/GOTA ------------------ 01 FRASCO\n   DAR ${vdGts} GOTA(S) (≈ ${vdGts*vdApres} UI/dia), VIA ORAL, 1 VEZ AO DIA, DIRETAMENTE NA BOCA.`
    ];
    if (extra === 'zinco') rxLines.push(`3) SULFATO DE ZINCO / ZINCO QUELATO SOLUÇÃO ORAL ($) ---------------- 01 FRASCO\n   DAR ${ageM < 6 ? '5 a 10 mg' : '10 a 20 mg'} DE ZINCO ELEMENTAR AO DIA CONFORME INDICAÇÃO CLÍNICA.`);
    if (extra === 'b12') rxLines.push(`3) VITAMINA B12 (METILCOBALAMINA / CIANOCOBALAMINA) GOTAS ($) ------- 01 FRASCO\n   USO CONFORME DOSE AJUSTADA PARA FAIXA ETÁRIA E NÍVEL SÉRICO.`);

    const rxFull = rxLines.join('\n\n');
    document.getElementById('sup_out').innerHTML = `
      <div class="res-box" style="margin-top:12px;">
        <div class="res-big">Ferro: ${feGts} gotas/dia (${F(feTotalMg,1)} mg Fe elem.) • Vitamina D3: ${vdGts} gota(s)/dia (${vdGts*vdApres} UI)</div>
        <div class="tpl-pre" style="margin-top:8px;background:var(--card);padding:10px;border-radius:8px;border:1px solid var(--border);">${esc(rxFull)}</div>
        <div class="btn-row">
          <button class="btn-primary btn-sm" onclick="doPrintRx(${ctx.regPrint('RECEITUÁRIO — SUPLEMENTAÇÃO PEDIÁTRICA', rxFull)})">🖨️ Imprimir Receita A4</button>
          <button class="btn-copy" onclick="doCopy(${ctx.regCopy(rxFull,'Suplementação copiada!')})">📋 Copiar</button>
          <button class="btn-outline btn-sm" data-action="send-rx-json" data-src="Suplementação SBP" data-items="${esc(JSON.stringify(rxLines.slice(1)))}">+ Enviar p/ Prescrição</button>
        </div>
      </div>`;
    return true;
  }

  // --- 7. DM1 AMBULATORIAL ---
  if (action === 'u5-calc-dm1') {
    if (!valN('dm_kg') && !valN('dm_dtd_in')) { ctx.toast('Informe o Peso (kg) ou a DTD atual (UI/dia).'); return true; }
    const kg = Math.max(2, valN('dm_kg'));
    const fat = parseFloat(valS('dm_fator')) || 0.8;
    const dtdIn = valN('dm_dtd_in');
    const dtd = dtdIn > 0 ? dtdIn : R(kg * fat, 1);
    const isUltra = valS('dm_rap') === 'ultra';
    const cho = valN('dm_cho'), hgt = valN('dm_hgt');

    const basal = R(dtd * 0.45, 1);
    const ric = R((isUltra ? 500 : 450) / Math.max(1, dtd), 0); // g de CHO por 1 UI
    const fs = R((isUltra ? 1800 : 1500) / Math.max(1, dtd), 0); // mg/dL por 1 UI
    const alvo = 110;
    const doseCho = ric > 0 ? cho / ric : 0;
    const doseCorr = (hgt > alvo && fs > 0) ? (hgt - alvo) / fs : 0;
    const bolusTot = Math.max(0, doseCho + doseCorr);

    const summary = `DM1 (${F(kg,1)} kg | DTD ${F(dtd,1)} UI/dia): Basal sugerida ~${F(basal,1)} UI/dia | RIC 1 UI : ${ric} g CHO | Fator de Sensibilidade 1 UI reduz ~${fs} mg/dL. Simulação (${cho}g CHO + HGT ${hgt}): ${F(doseCho,1)} UI (alimento) + ${F(doseCorr,1)} UI (correção p/ alvo ${alvo}) = ${F(bolusTot,1)} UI (arredondar p/ caneta de 0,5 ou 1 UI).`;
    document.getElementById('dm1_out').innerHTML = `
      <div class="res-box" style="margin-top:12px;">
        <div class="res-big">DTD: ${F(dtd,1)} UI/dia • RIC: 1 UI para ${ric} g CHO • FS: 1 UI reduz ${fs} mg/dL</div>
        <div><strong>Basal estimada (40–50% DTD):</strong> ~${F(dtd*0.4,1)} a ${F(dtd*0.5,1)} UI/dia (Glargina/Degludeca ou NPH fracionada).</div>
        <div style="margin-top:6px;"><strong>Simulação da Refeição (${cho} g CHO e HGT ${hgt} mg/dL):</strong> ${F(doseCho,2)} UI (CHO) + ${F(doseCorr,2)} UI (correção) = <strong>${F(bolusTot,1)} UI</strong> de ${isUltra?'Ultrarrápida (10–15 min antes)':'Regular (30 min antes)'}.</div>
        <div class="btn-row"><button class="btn-copy" onclick="doCopy(${ctx.regCopy(summary,'Cálculo DM1 copiado!')})">📋 Copiar Plano DM1</button></div>
      </div>`;
    return true;
  }

  // --- 8. FÓRMULAS & LAUDO APLV SUS ---
  if (action === 'u5-calc-formula') {
    if (!valN('fm_kg')) { ctx.toast('Informe o Peso do bebê (kg).'); return true; }
    const kg = Math.max(1, valN('fm_kg'));
    const mlKg = valN('fm_mlkg') || 150;
    const nMam = Number(valS('fm_n')) || 8;
    const tipo = valS('fm_tipo');
    const lataG = Number(valS('fm_lata')) || 400;
    const gMed = valN('fm_gmed') || 4.5;

    const volDia = R(kg * mlKg, 0);
    const volPorMamRaw = volDia / nMam;
    const medidasPorMam = Math.max(1, Math.round(volPorMamRaw / 30));
    const aguaPorMam = medidasPorMam * 30;
    const medidasDia = medidasPorMam * nMam;
    const poMesG = medidasDia * gMed * 30;
    const latasMes = Math.ceil(poMesG / lataG);

    const p = ctx.activePt();
    const ptName = p ? p.name : '[Nome do Lactente]';
    const laudo = `RELATÓRIO MÉDICO E PRESCRIÇÃO NUTRICIONAL — DISPENSAÇÃO DE FÓRMULA ESPECIAL (SUS)\n\nPaciente: ${ptName} | Peso atual: ${F(kg,2)} kg\nDiagnóstico: Alergia à Proteína do Leite de Vaca (APLV — CID-10: K52.2 / T78.1)\n\nJustificativa técnica: Lactente com quadro clínico compatível com APLV, necessitando de dieta isenta de proteína intacta do leite de vaca para recuperação nutricional e controle sintomático.\n\nPrescrição e memória de cálculo mensal:\n• Produto indicado: ${tipo}\n• Posologia: Diluir ${medidasPorMam} medidas rasas em ${aguaPorMam} mL de água filtrada/fervida morna, ${nMam} vezes ao dia (total: ${medidasDia} medidas/dia = ~${aguaPorMam*nMam} mL/dia).\n• Consumo mensal estimado: ${medidasDia} medidas/dia × ${gMed} g × 30 dias = ${R(poMesG,0)} g de pó/mês.\n• QUANTIDADE SOLICITADA: ${latasMes} (${latasMes}) latas de ${lataG} g por mês, pelo período de 03 (três) meses até reavaliação especializada / Teste de Provocação Oral.`;

    document.getElementById('fm_out').innerHTML = `
      <div class="res-box" style="margin-top:12px;">
        <div class="res-big">${nMam}× ao dia de ${aguaPorMam} mL + ${medidasPorMam} medidas rasas ➜ ${latasMes} latas de ${lataG} g / mês</div>
        <div>Meta calculada (${mlKg} mL/kg): ${volDia} mL/dia • Total medidas/dia: ${medidasDia} (${R(poMesG,0)} g pó/mês).</div>
        <div class="tpl-pre" style="margin-top:8px;background:var(--card);padding:10px;border-radius:8px;border:1px solid var(--border);">${esc(laudo)}</div>
        <div class="btn-row">
          <button class="btn-primary btn-sm" onclick="doPrintRx(${ctx.regPrint('RELATÓRIO MÉDICO — FÓRMULA ESPECIAL SUS', laudo)})">🖨️ Imprimir Laudo A4</button>
          <button class="btn-copy" onclick="doCopy(${ctx.regCopy(laudo,'Laudo de fórmula copiado!')})">📋 Copiar Laudo</button>
        </div>
      </div>`;
    return true;
  }

  // --- 9A. PACOTES DE EXAMES ---
  if (action === 'u5-print-pkg') { ctx.printDocument('SOLICITAÇÃO DE EXAMES', valS('u5_pkg_txt'), target.dataset.mode === 'timbrado'); return true; }
  if (action === 'u5-copy-pkg') { ctx.copyText(valS('u5_pkg_txt'), 'Pedido de exames copiado!'); return true; }
  if (action === 'u5-cfm-pkg') { if (ctx.openPortalCfmWithText) ctx.openPortalCfmWithText('SOLICITAÇÃO DE EXAMES', valS('u5_pkg_txt')); return true; }
  if (action === 'u5-wa-pkg') { window.open('https://wa.me/?text=' + encodeURIComponent(valS('u5_pkg_txt')), '_blank'); return true; }
  if (action === 'u5-save-pkg') { ctx.addTimeline('Solicitação de Exames: ' + target.dataset.title, valS('u5_pkg_txt'), 'Exame'); return true; }

  // --- 9B. DEVOLUTIVA VISUAL ELÁSTICA MULTIPÁGINA ---
  if (action === 'u5-devol-add') {
    ensureDevolRows().push({ nome:'', valor:'', status:'● No ideal', obs:'Dentro do esperado para a faixa etária.' });
    ctx.rerender();
    return true;
  }
  if (action === 'u5-devol-del') {
    const idx = Number(target.dataset.idx);
    ensureDevolRows().splice(idx, 1);
    ctx.rerender();
    return true;
  }
  if (action === 'u5-devol-clear') {
    window._devolRows = [{ nome:'', valor:'', status:'● No ideal', obs:'' }];
    ctx.rerender();
    return true;
  }
  if (action === 'u5-goto-leitor') {
    ctx.openModule('u6', 'u6_leitor_ia', 'fmt');
    return true;
  }
  if (action === 'u5-devol-print') {
    const rows = ensureDevolRows().filter(r => (r.nome || r.valor));
    const note = valS('u5_devol_note');
    const blocksHtml = rows.map(r => {
      const color = r.status.includes('Abaixo') ? '#B45309' : (r.status.includes('Acima') ? '#B91C1C' : '#047857');
      const bg = r.status.includes('Abaixo') ? '#FFFBEB' : (r.status.includes('Acima') ? '#FEF2F2' : '#ECFDF5');
      return `<div class="devol-print-row">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:3px;">
          <strong style="font-size:10.3pt;color:#0F172A;">${esc(r.nome)} — <span style="color:#521024;">${esc(r.valor)}</span></strong>
          <span style="font-size:8.8pt;font-weight:800;padding:2px 8px;border-radius:999px;background:${bg};color:${color};border:1px solid ${color};white-space:nowrap;">${esc(r.status)}</span>
        </div>
        <div style="font-size:9.3pt;color:#334155;">${esc(r.obs)}</div>
      </div>`;
    });
    if (note) {
      blocksHtml.push(`<div class="devol-print-row" style="background:#FDF6F7;border-color:#B67B88;margin-top:8px;">
        <strong style="color:#6E1D34;">Conclusão &amp; Orientações Gerais:</strong><br>
        <span style="white-space:pre-wrap;">${esc(note)}</span>
      </div>`);
    }
    // 7 blocos por página A4 timbrada para evitar qualquer corte no rodapé!
    ctx.printRichPages('DEVOLUTIVA COMENTADA DE EXAMES', blocksHtml, 7, target.dataset.mode === 'timbrado');
    return true;
  }
  if (action === 'u5-devol-copy' || action === 'u5-devol-wa' || action === 'u5-devol-save') {
    const rows = ensureDevolRows().filter(r => r.nome || r.valor);
    const note = valS('u5_devol_note');
    const txt = `DEVOLUTIVA COMENTADA DE EXAMES\n\n` +
      rows.map(r => `• ${r.nome}: ${r.valor} [${r.status}]\n  ↳ ${r.obs}`).join('\n\n') +
      (note ? `\n\nConclusão: ${note}` : '');
    if (action === 'u5-devol-copy') ctx.copyText(txt, 'Devolutiva copiada!');
    else if (action === 'u5-devol-wa') window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank');
    else ctx.addTimeline('Devolutiva Comentada de Exames', txt, 'Exame');
    return true;
  }

  // --- 10. ATESTADOS & DECLARAÇÕES ---
  if (action === 'u5-regen-at') {
    const tp = target.dataset.tipo;
    const dias = valS('at_dias') || '01 (um)';
    const cid = valS('at_cid');
    const inc = !!document.getElementById('at_inc_cid')?.checked;
    const p = ctx.activePt();
    const ptName = p ? p.name : '[Nome do Paciente]';
    const momName = (p && p.mother) ? p.mother : '[Nome da Mãe / Responsável Legal]';
    const hoje = new Date().toLocaleDateString('pt-BR');
    const cidLine = (inc && cid) ? `\n\nCID-10 (inserido mediante autorização expressa do paciente/responsável legal): ${cid.toUpperCase()}` : '';
    let body = valS('at_body');
    if (tp === 'escolar') body = `Atesto, para os devidos fins escolares/laborais, que ${ptName} esteve sob meus cuidados médicos na data de ${hoje}, necessitando de ${dias} dia(s) de afastamento de suas atividades habituais/escolares a partir desta data para recuperação clínica.${cidLine}`;
    else if (tp === 'acomp_mae') body = `Atesto, para os devidos fins trabalhistas e legais (Estatuto da Criança e do Adolescente — Lei nº 8.069/90), que ${momName} esteve acompanhando seu(sua) filho(a)/dependente menor ${ptName} em atendimento/tratamento médico sob meus cuidados em ${hoje}, necessitando permanecer como acompanhante por ${dias} dia(s) para assistência direta indispensável à criança.${cidLine}`;
    const ta = document.getElementById('at_body');
    if (ta) ta.value = body;
    ctx.toast('Texto atualizado!');
    return true;
  }
  if (action === 'u5-print-at') { ctx.printDocument(target.dataset.title || 'ATESTADO MÉDICO', valS('at_body'), target.dataset.mode === 'timbrado'); return true; }
  if (action === 'u5-copy-at') { ctx.copyText(valS('at_body'), 'Documento copiado!'); return true; }
  if (action === 'u5-cfm-at') { if (ctx.openPortalCfmWithText) ctx.openPortalCfmWithText(target.dataset.title || 'ATESTADO MÉDICO', valS('at_body')); return true; }
  if (action === 'u5-save-at') { ctx.addTimeline(target.dataset.title || 'Documento', valS('at_body'), 'Documento'); return true; }

  return false;
}

function searchItems(){
  return [
    { kind:'mod', modId:'bib_exames', title:'Devolutiva Visual Elástica de Exames (Família / A4)', snip:'Linhas ilimitadas + quebra de página automática no timbrado.jpg', kw:'devolutiva visual familia resultados exames timbrado multipagina', onSelect(c){ c.subTab.bib_exames='devol'; c.openModule('u5','bib_exames'); } },
    { kind:'mod', modId:'cons_altas', title:'Alta da UTIN & Rastreio de ROP (4–6 sem) / 2º Teste do Pezinho', snip:'Calcula datas exatas de fundo de olho (ROP), Pezinho 30d/120d e PEATE/BERA', kw:'retinopatia prematuridade rop fundo de olho teste pezinho 30 dias alta prematuro', onSelect(c){ c.subTab.cons_altas='prem'; c.openModule('u5','cons_altas'); } },
    { kind:'mod', modId:'cons_suplem', title:'Calculadora de Suplementação de Ferro & Vitamina D (SBP / SUS)', snip:'Sulfato ferroso SUS, Ferripolimaltose e Quelato por peso e IG', kw:'suplementacao ferro vitamina d gotas sulfato ferroso neutrofer noripurum', onSelect(c){ c.openModule('u5','cons_suplem'); } },
    { kind:'mod', modId:'cons_formulas', title:'Fórmulas Infantis, APLV & Gerador de Laudo/Latas SUS', snip:'Cálculo de medidas, mamadas e latas/mês para farmácia de alto custo', kw:'formulas aplv pregomin alfare neocate alfamino latas mes laudo sus', onSelect(c){ c.openModule('u5','cons_formulas'); } },
    { kind:'mod', modId:'cons_atestados', title:'Atestado Médico Escolar & Atestado de Acompanhante (Mãe)', snip:'Com ou sem CID autorizado + impressão em Timbrado A4 ou Limpo SUS', kw:'atestado acompanhante mae escolar creche declaracao comparecimento pei', onSelect(c){ c.openModule('u5','cons_atestados'); } }
  ];
}

if (window.MB_REGISTER) {
  window.MB_REGISTER('u5', { blocks: BLOCKS, render, postRender, handleAction, searchItems });
}
})();
