/* =========================================================================
   MALUBOOK UNIFICADO — ETAPA 7B (UNIDADE 6: FERRAMENTAS & AUDITOR REVERSO)
   - 1. Auditor / Calculadora Reversa de Prescrição ("Check de Dose de Colega")
        (VO Gotas/Susp/Comp • EV/IM Bolus Neo & Ped • Bombas de Infusão Contínua)
   - 2. Leitor Universal de Exames (Offline + OCR Local + IA) + MRPA + HGT + Gaso
   - 3. Lista & Dicionário Pesquisável de Exames (+440 exames + Sacola de Pedido)
   - 4. Central de 15 Escores Clínicos (MDCalc Offline — CHA₂DS₂-VA auditado)
   - 5. Diluições Parenterais & Compatibilidade em Y (cálculo ped/neo ao vivo)
   - 6. Central de Prescrições Prontas Auditadas (Pediatria Ao Vivo + Adulto SUS/PCDT-MS)
   - 7. Painel Rápido de Sincronização Google Drive & Atalhos Cruzados
   ========================================================================= */
(function(){
'use strict';

// ===== BANCO AUDITADO DO CALCULADOR REVERSO ("CHECK DE DOSE DE COLEGA") =====
const REV_VO_DB = [
  { id:'dip_gt', nome:'Dipirona Gotas 500 mg/mL (20 gts/mL ≈ 25 mg/gt)', concMgMl:500, mgPorGota:25, unit:'gotas', minDose:15, maxDose:25, maxDia:100, tetoDoseMg:1000, tetoDiaMg:4000, minMonths:3, minKg:5, nota:'Evitar em < 3 meses ou < 5 kg (preferir Paracetamol). Dose habitual: 20 mg/kg/dose (0,8 gt/kg) até 6/6h.' },
  { id:'dip_sol', nome:'Dipirona Solução Oral 50 mg/mL', concMgMl:50, unit:'mL', minDose:15, maxDose:25, maxDia:100, tetoDoseMg:1000, tetoDiaMg:4000, minMonths:3, minKg:5, nota:'Solução oral infantil (50 mg/mL = 0,4 mL/kg para 20 mg/kg). Não confundir com gotas 500 mg/mL (10x mais concentrada)!' },
  { id:'para_gt200', nome:'Paracetamol Gotas 200 mg/mL (15 gts/mL ≈ 13,3 mg/gota — padrão Anvisa)', concMgMl:200, mgPorGota:13.333, unit:'gotas', minDose:10, maxDose:15, maxDia:75, rnMaxDose:12, rnMaxDia:60, tetoDoseMg:750, tetoDiaMg:4000, nota:'Calibração Anvisa (Tylenol® e genéricos 200 mg/mL): ~15 gotas/mL (1 gota ≈ 13,3 mg) → 1 gota/kg/dose (~13,3 mg/kg) até 6/6h (máx 5×/d; teto 75 mg/kg/d). No RN (≤28d): 10 mg/kg/dose (teto 40–60 mg/kg/d).' },
  { id:'ibu_gt100', nome:'Ibuprofeno Gotas 100 mg/mL (10 gts/mL = 10 mg/gota — Alivium®/Bula)', concMgMl:100, mgPorGota:10, unit:'gotas', minDose:5, maxDose:10, maxDia:40, tetoDoseMg:400, tetoDiaMg:1200, minMonths:6, nota:'Calibração Anvisa 100 mg/mL: 1 mL = 10 gotas (1 gota = 10 mg) → 10 mg/kg = 1 gota/kg (bula <12a: máx 20 gts [200 mg]; SBP/≥12a: máx 40 gts [400 mg]). Evitar <6m, LRA e PROIBIDO na Dengue!' },
  { id:'ibu_gt50', nome:'Ibuprofeno Gotas 50 mg/mL — Gotejador 10 gts/mL (5 mg/gota — Alivium®/Bula)', concMgMl:50, mgPorGota:5, unit:'gotas', minDose:5, maxDose:10, maxDia:40, tetoDoseMg:400, tetoDiaMg:1200, minMonths:6, nota:'Calibração bula referência 50 mg/mL: 1 mL = 10 gotas (5 mg/gota → 10 mg/kg = 2 gotas/kg). Conferir sempre o gotejador do frasco! Evitar <6m e Dengue.' },
  { id:'ibu_gt50_20', nome:'Ibuprofeno Gotas 50 mg/mL — Gotejador 20 gts/mL (2,5 mg/gota — Genérico aquoso)', concMgMl:50, mgPorGota:2.5, unit:'gotas', minDose:5, maxDose:10, maxDia:40, tetoDoseMg:400, tetoDiaMg:1200, minMonths:6, nota:'Apenas para frascos genéricos cujo rótulo informa 20 gotas/mL (2,5 mg/gota → 10 mg/kg = 4 gotas/kg). Evitar <6m e Dengue.' },
  { id:'ibu_susp30', nome:'Ibuprofeno Suspensão 30 mg/mL (150 mg/5 mL)', concMgMl:30, unit:'mL', minDose:5, maxDose:10, maxDia:40, tetoDoseMg:400, tetoDiaMg:1200, minMonths:6, nota:'10 mg/kg/dose = 0,33 mL/kg/dose até 8/8h (máx 13,3 mL = 400 mg/dose). Evitar <6 meses e Dengue.' },
  { id:'amox_250', nome:'Amoxicilina Susp. 250 mg/5 mL (50 mg/mL)', concMgMl:50, unit:'mL', minDose:20, maxDose:50, minDia:40, maxDia:95, tetoDoseMg:1500, tetoDiaMg:3000, nota:'Faringoamigdalite: 50 mg/kg/dia (12/12h ou 8/8h). OMA / Rinossinusite / PAC: 80–90 mg/kg/dia (45 mg/kg/dose 12/12h).' },
  { id:'amox_400', nome:'Amoxicilina Susp. 400 mg/5 mL (80 mg/mL)', concMgMl:80, unit:'mL', minDose:20, maxDose:50, minDia:40, maxDia:95, tetoDoseMg:1500, tetoDiaMg:3000, nota:'Apresentação concentrada para facilitar 12/12h (45 mg/kg/dose = 0,56 mL/kg/dose).' },
  { id:'clav_400', nome:'Amoxicilina + Clavulanato 400 + 57 mg/5 mL (80 mg/mL base Amoxi)', concMgMl:80, unit:'mL', minDose:20, maxDose:50, minDia:45, maxDia:95, tetoDoseMg:875, tetoDiaMg:1750, nota:'Proporção 7:1 ideal para dose alta (80–90 mg/kg/dia de amoxicilina sem excesso de clavulanato/diarreia).' },
  { id:'clav_250', nome:'Amoxicilina + Clavulanato 250 + 62,5 mg/5 mL (50 mg/mL — prop 4:1)', concMgMl:50, unit:'mL', minDose:12, maxDose:25, minDia:25, maxDia:55, tetoDoseMg:500, tetoDiaMg:1500, nota:'Atenção: apresentação 4:1 (250+62,5) NÃO deve ser usada a 90 mg/kg/dia pois dobra o clavulanato (>10 mg/kg/d) causando diarreia intensa!' },
  { id:'azitro_200', nome:'Azitromicina Susp. 200 mg/5 mL (40 mg/mL)', concMgMl:40, unit:'mL', minDose:5, maxDose:12, minDia:5, maxDia:12, tetoDoseMg:500, tetoDiaMg:500, nota:'10 mg/kg/dia 1x/dia por 3–5 dias (faringite estreptocócica se alergia grave: 12 mg/kg/d por 5d, máx 500 mg).' },
  { id:'cefalex_250', nome:'Cefalexina Susp. 250 mg/5 mL (50 mg/mL)', concMgMl:50, unit:'mL', minDose:6.25, maxDose:25, minDia:25, maxDia:100, tetoDoseMg:1000, tetoDiaMg:4000, nota:'Pele/ITU não complicada: 50 mg/kg/dia dividido de 6/6h (12,5 mg/kg/dose = 0,25 mL/kg/dose).' },
  { id:'cefurox_250', nome:'Cefuroxima Susp. 250 mg/5 mL (50 mg/mL)', concMgMl:50, unit:'mL', minDose:10, maxDose:16, minDia:20, maxDia:32, tetoDoseMg:500, tetoDiaMg:1000, minMonths:3, nota:'20–30 mg/kg/dia dividido de 12/12h (máx 500 mg/dose).' },
  { id:'smx_200', nome:'Sulfametoxazol + TMP Susp. 200 + 40 mg/5 mL (40 mg/mL base SMX)', concMgMl:40, unit:'mL', minDose:15, maxDose:30, minDia:30, maxDia:60, tetoDoseMg:800, tetoDiaMg:1600, minMonths:2, nota:'CONTRAINDICADO em < 6–8 semanas de vida (risco de kernicterus). Dose habitual: 40 mg/kg/dia de SMX (20 mg/kg/dose 12/12h).' },
  { id:'pred_3', nome:'Prednisolona Sol. Oral 3 mg/mL', concMgMl:3, unit:'mL', minDose:0.5, maxDose:2.2, minDia:1.0, maxDia:2.2, tetoDoseMg:60, tetoDiaMg:60, nota:'Crise asmática: 1–2 mg/kg/dia (1x/dia pela manhã, máx 40–60 mg/dia) por 3–5 dias.' },
  { id:'pred_1', nome:'Prednisolona Sol. Oral 1 mg/mL', concMgMl:1, unit:'mL', minDose:0.5, maxDose:2.2, minDia:1.0, maxDia:2.2, tetoDoseMg:60, tetoDiaMg:60, nota:'Apresentação 1 mg/mL (exige 3x o volume da apresentação de 3 mg/mL!).' },
  { id:'dexa_elix', nome:'Dexametasona Elixir 0,1 mg/mL (0,5 mg/5 mL)', concMgMl:0.1, unit:'mL', minDose:0.15, maxDose:0.65, minDia:0.15, maxDia:0.65, tetoDoseMg:10, tetoDiaMg:16, nota:'Crupe/Laringite: 0,15–0,6 mg/kg dose única (atenção: no elixir 0,1 mg/mL o volume fica grande em maiores; considerar cp 4 mg ou IM).' },
  { id:'onda_vo', nome:'Ondansetrona 4 mg Comp. Orodispersível', mgPorUnid:4, unit:'comp', minDose:0.1, maxDose:0.2, maxDia:0.6, tetoDoseMg:8, tetoDiaMg:24, minMonths:6, nota:'0,15 mg/kg/dose (8–15 kg: 2 mg = ½ cp; 15–30 kg: 4 mg = 1 cp; >30 kg: 4–8 mg) até 8/8h.' },
  { id:'lora_xar', nome:'Loratadina Xarope 1 mg/mL', concMgMl:1, unit:'mL', minDose:0.12, maxDose:0.35, minDia:0.12, maxDia:0.35, tetoDoseMg:10, tetoDiaMg:10, minMonths:24, nota:'Contraindicada em < 2 anos! 2–5a ou <30 kg: 5 mg (5 mL) 1x/dia; ≥30 kg: 10 mg (10 mL) 1x/dia.' },
  { id:'hidrox_xar', nome:'Hidroxizina Xarope 2 mg/mL', concMgMl:2, unit:'mL', minDose:0.4, maxDose:1.0, minDia:1.0, maxDia:2.5, tetoDoseMg:25, tetoDiaMg:100, minMonths:6, nota:'0,5–0,7 mg/kg/dose de 8/8h ou 6/6h (evitar em < 6 meses).' },
  { id:'ivermec_6', nome:'Ivermectina 6 mg Comprimido', mgPorUnid:6, unit:'comp', minDose:0.15, maxDose:0.26, maxDia:0.26, tetoDoseMg:18, tetoDiaMg:18, minMonths:60, minKg:15, nota:'200 mcg/kg (0,2 mg/kg) dose única. NÃO indicada em < 5 anos ou < 15 kg (usar Permetrina tópica).' },
  { id:'ferro_sus', nome:'Sulfato Ferroso Gotas SUS (25 mg Fe elem./mL ≈ 1,25 mg Fe/gt)', concMgMl:25, mgPorGota:1.25, unit:'gotas', minDose:0.8, maxDose:6.0, minDia:1.0, maxDia:6.0, tetoDoseMg:120, tetoDiaMg:200, nota:'Profilaxia termo: 1 mg Fe/kg/dia (RNPT: 2–4 mg/kg/d). Tratamento anemia ferropriva: 3–5 mg Fe/kg/dia.' },
  { id:'fenob_gt', nome:'Fenobarbital Gotas 4% (40 mg/mL ≈ 1 mg/gota)', concMgMl:40, mgPorGota:1, unit:'gotas', minDose:1.5, maxDose:5.5, minDia:3.0, maxDia:6.0, tetoDoseMg:100, tetoDiaMg:200, nota:'Manutenção anticonvulsivante: 3–5 mg/kg/dia (1x/dia ou 12/12h). Na apresentação 4% pediatricamente 1 gota ≈ 1 mg!' },
  { id:'azt_vo', nome:'Zidovudina (AZT) Solução Oral 10 mg/mL (Profilaxia HIV RN)', concMgMl:10, unit:'mL', minDose:1.8, maxDose:4.2, minDia:3.6, maxDia:8.4, tetoDoseMg:300, tetoDiaMg:600, nota:'PCDT-MS RN: ≥35s = 4 mg/kg/dose 12/12h; 30–34s = 2 mg/kg 12/12h (14d) depois 3 mg/kg 12/12h; <30s = 2 mg/kg 12/12h (28d).' }
];

const REV_EV_DB = [
  { id:'adr_pcr', nome:'Adrenalina EV/IO PCR (1:10.000 = 0,1 mg/mL)', concMgMl:0.1, unit:'mg', minDose:0.01, maxDose:0.03, tetoDoseMg:1.0, maxConcMgMl:0.1, nota:'PALS: 0,01 mg/kg (0,1 mL/kg da 1:10.000), máx 1 mg. PRN-SBP 2026 RN: 0,02 mg/kg (0,2 mL/kg da 1:10.000). NUNCA fazer 1:1.000 pura EV em criança!' },
  { id:'adr_im', nome:'Adrenalina IM Anafilaxia (1:1.000 PURA = 1 mg/mL)', concMgMl:1.0, unit:'mg', minDose:0.008, maxDose:0.012, tetoDoseMg:0.5, maxConcMgMl:1.0, nota:'Anafilaxia IM vasto lateral: 0,01 mg/kg da ampola PURA 1 mg/mL (máx 0,3 mg criança / 0,5 mg adolescente-adulto).' },
  { id:'atro_ev', nome:'Atropina EV/IO (0,25 mg/mL)', concMgMl:0.25, unit:'mg', minDose:0.018, maxDose:0.025, tetoDoseMg:0.5, nota:'PALS atual: 0,02 mg/kg SEM dose mínima de 0,1 mg (a trava antiga de 0,1 mg causava sobredose em <5 kg!). Máx 0,5 mg/dose.' },
  { id:'amio_ev', nome:'Amiodarona EV/IO (50 mg/mL)', concMgMl:50, unit:'mg', minDose:4.5, maxDose:5.5, maxDia:15, tetoDoseMg:300, nota:'PCR chocável / TV: 5 mg/kg (máx 300 mg; repetir até 15 mg/kg/dia). Com pulso: diluir em SG 5% e correr em 20–60 min!' },
  { id:'dzp_ev', nome:'Diazepam EV Convulsão (5 mg/mL — puro)', concMgMl:5, unit:'mg', minDose:0.15, maxDose:0.35, tetoDoseMg:10, nota:'0,2–0,3 mg/kg/dose EV lento sem diluir (máx 10 mg). Vigiar apneia.' },
  { id:'mida_ev', nome:'Midazolam EV/IM/IN (5 mg/mL)', concMgMl:5, unit:'mg', minDose:0.05, maxDose:0.25, tetoDoseMg:10, nota:'EV sedação/crise: 0,05–0,15 mg/kg; IM/IN sem acesso na crise: 0,2 mg/kg (máx 10 mg).' },
  { id:'fenit_ev', nome:'Fenitoína EV Ataque (50 mg/mL — SÓ em SF 0,9%)', concMgMl:50, unit:'mg', minDose:15, maxDose:22, tetoDoseMg:1500, maxConcMgMl:6.7, nota:'Ataque: 15–20 mg/kg (máx 1.500 mg) diluída EXCLUSIVAMENTE em SF 0,9% (≤6,7 mg/mL), correr em 20–30 min (máx 1 mg/kg/min).' },
  { id:'fenob_ev', nome:'Fenobarbital EV Ataque (100 mg/mL)', concMgMl:100, unit:'mg', minDose:15, maxDose:22, tetoDoseMg:1000, nota:'1ª escolha na convulsão neonatal: ataque 20 mg/kg EV lento em 15–20 min.' },
  { id:'ampi_ev', nome:'Ampicilina EV (100 mg/mL reconstituída)', concMgMl:100, unit:'mg', minDose:45, maxDose:105, minDia:90, maxDia:400, tetoDoseMg:2000, tetoDiaMg:12000, rnMinIntH:8, rnD7MinIntH:12, nota:'RN sepse: 50 mg/kg/dose (meningite/GBS: 100 mg/kg/dose); RN ≤7 dias intervalo 12/12h (8/8h se >7d). Pediatria PAC/Meningite: 50–100 mg/kg/dose 6/6h.' },
  { id:'genta_ev', nome:'Gentamicina EV (10 mg/mL diluída)', concMgMl:10, unit:'mg', minDose:3.8, maxDose:7.8, minDia:3.8, maxDia:7.8, tetoDoseMg:360, rnMinIntH:24, nota:'RN termo: 4–5 mg/kg/dose a cada 24h (RNPT <30–34s: 4–5 mg/kg a cada 36–48h!). Pediatria: 5–7,5 mg/kg/dia 24/24h. NUNCA prescrever de 6/6h ou 8/8h em dose plena!' },
  { id:'oxa_ev', nome:'Oxacilina EV (50 mg/mL)', concMgMl:50, unit:'mg', minDose:22, maxDose:55, minDia:50, maxDia:220, tetoDoseMg:2000, tetoDiaMg:12000, rnD7MinIntH:12, rnMinIntH:8, nota:'RN sepse tardia: 25 mg/kg/dose (meningite: 50 mg/kg/dose) de 12/12h (≤7d) ou 8/8h (>7d). Pediatria: 50 mg/kg/dose de 6/6h (200 mg/kg/d).' },
  { id:'ceft_ev', nome:'Ceftriaxona EV (100 mg/mL)', concMgMl:100, unit:'mg', minDose:45, maxDose:105, minDia:45, maxDia:105, tetoDoseMg:2000, tetoDiaMg:4000, blockRN:true, nota:'CONTRAINDICADA EM RN (≤28d: risco de kernicterus e precipitação fatal com cálcio EV — usar Cefotaxima!). Pediatria: 50–75 mg/kg/d (meningite 100 mg/kg/d 12/12h, máx 4 g/d).' },
  { id:'cefot_ev', nome:'Cefotaxima EV (100 mg/mL)', concMgMl:100, unit:'mg', minDose:45, maxDose:75, minDia:90, maxDia:225, tetoDoseMg:2000, tetoDiaMg:12000, rnD7MinIntH:12, rnMinIntH:8, nota:'Segura no RN! 50 mg/kg/dose 12/12h (≤7d) ou 8/8h (>7d; meningite até 6/6h).' },
  { id:'cefep_ev', nome:'Cefepime EV (100 mg/mL)', concMgMl:100, unit:'mg', minDose:28, maxDose:55, minDia:60, maxDia:160, tetoDoseMg:2000, tetoDiaMg:6000, rnMinIntH:12, nota:'RN: 30–50 mg/kg/dose de 12/12h. Pediatria (>2m): 50 mg/kg/dose de 8/8h (neutropenia febril/Pseudomonas/meningite).' },
  { id:'vanco_ev', nome:'Vancomicina EV (diluir p/ ≤ 5 mg/mL)', concMgMl:50, unit:'mg', minDose:10, maxDose:20, minDia:20, maxDia:65, tetoDoseMg:1000, tetoDiaMg:4000, maxConcMgMl:5, rnD7MinIntH:12, rnMinIntH:8, nota:'Diluir SEMPRE ≤ 5 mg/mL e correr em ≥ 60 min (evita Síndrome do Homem Vermelho). RN: 10–15 mg/kg/dose 12/12h–18/18h (≤7d) ou 8/8h (>7d). Pediatria: 15 mg/kg/dose 6/6h.' },
  { id:'mero_ev', nome:'Meropenem EV (50 mg/mL)', concMgMl:50, unit:'mg', minDose:18, maxDose:42, minDia:40, maxDia:125, tetoDoseMg:2000, tetoDiaMg:6000, rnD7MinIntH:12, rnMinIntH:8, nota:'Sepse: 20 mg/kg/dose; Meningite: 40 mg/kg/dose (máx 2 g/dose). RN <32s e ≤14d: 12/12h; demais 8/8h.' },
  { id:'acic_ev', nome:'Aciclovir EV (diluir p/ ≤ 5–7 mg/mL)', concMgMl:25, unit:'mg', minDose:9, maxDose:22, minDia:27, maxDia:65, tetoDoseMg:800, maxConcMgMl:7, rnMinIntH:8, nota:'RN HSV: 20 mg/kg/dose 8/8h (60 mg/kg/dia!). Pediatria encefalite: 10–15 mg/kg/dose 8/8h. Infundir em 60 min bem hidratado (evita cristalúria/LRA).' },
  { id:'dip_ev', nome:'Dipirona EV (500 mg/mL)', concMgMl:500, unit:'mg', minDose:15, maxDose:25, maxDia:100, tetoDoseMg:1000, tetoDiaMg:4000, minMonths:3, minKg:5, nota:'20 mg/kg/dose EV lento diluído (evitar <3 meses ou <5 kg).' },
  { id:'onda_ev', nome:'Ondansetrona EV (2 mg/mL)', concMgMl:2, unit:'mg', minDose:0.1, maxDose:0.18, maxDia:0.5, tetoDoseMg:8, tetoDiaMg:24, nota:'0,15 mg/kg/dose EV lento até 8/8h (máx 8 mg/dose).' },
  { id:'morf_ev', nome:'Morfina EV (diluída 1 mg/mL)', concMgMl:1, unit:'mg', minDose:0.04, maxDose:0.12, tetoDoseMg:5, nota:'0,05–0,1 mg/kg/dose EV lento (RN: iniciar 0,05 mg/kg!). Risco grave se confundir ampola 10 mg/mL com 1 mg/mL!' },
  { id:'furo_ev', nome:'Furosemida EV (10 mg/mL)', concMgMl:10, unit:'mg', minDose:0.5, maxDose:2.0, maxDia:6.0, tetoDoseMg:40, nota:'1–2 mg/kg/dose EV lento (RN: 1 mg/kg/dose 12/12h–24/24h).' }
];

const REV_BIC_DB = [
  { id:'nora', nome:'Noradrenalina', unitBolsa:'mg', outUnit:'mcg/kg/min', factor:'mcg_kg_min', min:0.05, max:1.0, maxAlert:2.0, maxPeriphMcgMl:64, nota:'Faixa habitual: 0,05–1,0 mcg/kg/min (choque refratário até 2). Concentração > 64 mcg/mL exige Acesso Venoso Central!' },
  { id:'adrena', nome:'Adrenalina Contínua', unitBolsa:'mg', outUnit:'mcg/kg/min', factor:'mcg_kg_min', min:0.05, max:1.0, maxAlert:2.0, maxPeriphMcgMl:60, nota:'0,05–0,3 mcg/kg/min efeito beta/inotrópico; >0,3 alfa-vasopressor. Concentração > 60 mcg/mL exige Acesso Central!' },
  { id:'dobuta', nome:'Dobutamina', unitBolsa:'mg', outUnit:'mcg/kg/min', factor:'mcg_kg_min', min:2.0, max:20.0, maxAlert:25.0, maxPeriphMcgMl:5000, nota:'Inotrópico: 2,5 a 20 mcg/kg/min. Concentração máxima recomendada ≤ 5.000 mcg/mL (5 mg/mL).' },
  { id:'dopa', nome:'Dopamina', unitBolsa:'mg', outUnit:'mcg/kg/min', factor:'mcg_kg_min', min:2.0, max:20.0, maxAlert:25.0, maxPeriphMcgMl:1600, nota:'5–20 mcg/kg/min (evitar em choque séptico pelo risco arritmogênico; preferir Nora/Adrena).' },
  { id:'milri', nome:'Milrinona', unitBolsa:'mg', outUnit:'mcg/kg/min', factor:'mcg_kg_min', min:0.25, max:0.75, maxAlert:1.0, maxPeriphMcgMl:200, nota:'Inodilatador: 0,25 a 0,75 mcg/kg/min (reduzir na disfunção renal; vigiar hipotensão).' },
  { id:'nipride', nome:'Nitroprussiato (Nipride)', unitBolsa:'mg', outUnit:'mcg/kg/min', factor:'mcg_kg_min', min:0.25, max:5.0, maxAlert:10.0, maxPeriphMcgMl:400, nota:'Iniciar 0,25–0,5 mcg/kg/min (proteger da luz! Doses >4–8 mcg/kg/min por >24–48h = risco de toxicidade por cianeto/tiocianato).' },
  { id:'pge1', nome:'Prostaglandina E1 (Alprostadil — RN)', unitBolsa:'mcg', outUnit:'mcg/kg/min', factor:'mcg_direct_kg_min', min:0.01, max:0.10, maxAlert:0.20, nota:'Cardiopatia canal-dependente: iniciar 0,05–0,1 mcg/kg/min; manutenção 0,01–0,03 mcg/kg/min. VIGIAR APNEIA!' },
  { id:'mida_bic', nome:'Midazolam Contínuo', unitBolsa:'mg', outUnit:'mg/kg/h', factor:'mg_kg_h', min:0.05, max:0.40, maxAlert:0.60, nota:'Sedação VM pediátrica: 0,05 a 0,3 mg/kg/h (≈ 1 a 5 mcg/kg/min).' },
  { id:'fenta_bic', nome:'Fentanil Contínuo', unitBolsa:'mcg', outUnit:'mcg/kg/h', factor:'mcg_kg_h', min:0.5, max:4.0, maxAlert:6.0, nota:'Analgesia contínua: 1 a 4 mcg/kg/h (RN iniciar 0,5–1 mcg/kg/h). Infusão rápida/alta causa rigidez torácica.' },
  { id:'ceta_bic', nome:'Cetamina Contínua', unitBolsa:'mg', outUnit:'mg/kg/h', factor:'mg_kg_h', min:0.4, max:2.5, maxAlert:3.5, nota:'Sedoanalgesia/broncoespasmo grave: 0,5 a 2 mg/kg/h.' },
  { id:'dex_bic', nome:'Dexmedetomidina (Precedex)', unitBolsa:'mcg', outUnit:'mcg/kg/h', factor:'mcg_kg_h', min:0.2, max:1.0, maxAlert:1.5, nota:'0,2 a 0,7 mcg/kg/h (até 1,0–1,4 em UTIP selecionada; vigiar bradicardia e hipotensão, evitar bolus!).' },
  { id:'prop_bic', nome:'Propofol Contínuo', unitBolsa:'mg', outUnit:'mg/kg/h', factor:'mg_kg_h', min:1.0, max:4.0, maxAlert:4.0, nota:'Adulto: 1–4 mg/kg/h. ATENÇÃO: evitar infusão contínua prolongada (>4 mg/kg/h por >24–48h) em crianças pelo risco fatal de Síndrome da Infusão do Propofol (PRIS)!' },
  { id:'ins_bic', nome:'Insulina Regular BIC (CAD)', unitBolsa:'UI', outUnit:'UI/kg/h', factor:'ui_kg_h', min:0.05, max:0.12, maxAlert:0.15, nota:'CAD Pediátrica: 0,05–0,1 UI/kg/h SEM BOLUS inicial, somente após 1ªh de SF 0,9% e K+ ≥ 3,5 mEq/L!' },
  { id:'tig_bic', nome:'Soro Glicosado — TIG / VIG', unitBolsa:'% Glicose', outUnit:'mg/kg/min', factor:'tig', min:4.0, max:8.0, maxAlert:12.0, nota:'RN basal: 4–6 mg/kg/min (hipoglicemia até 8–12). Concentração de glicose > 12,5% EXIGE ACESSO VENOSO CENTRAL!' }
];

// ===== RECEITAS PEDIÁTRICAS AUDITADAS (COMPARTILHADAS COM UNIDADE 2) =====
function calcAuditedPedPorta(P){
  const R = window.MB_R, F = window.MB_F;
  const kg = P.kg, id = P.idadeAnos, neo = P.isNeo;
  const dipBlock = (id < 0.25 || kg < 5);
  const ibuBlock = (id < 0.5);
  const dipGts = Math.min(40, R(kg * 0.8, 0)); // 500 mg/mL (20 gts/mL = 25 mg/gt) -> 20 mg/kg = 0,8 gt/kg (máx 40 gts = 1g)
  // Paracetamol 200 mg/mL no Brasil: 1 mL ≈ 15 gotas (~13,33 mg/gota) -> 1 gota/kg = ~13,3 mg/kg (RN: 10 mg/kg ≈ 0,75 gt/kg)
  const paraMgKg = neo ? 10 : 13.3;
  const paraGts = Math.max(1, Math.min(55, neo ? R((kg * 10) / 13.333, 0) : R(kg * 1.0, 0)));
  const paraDoseMg = Math.min(750, R(paraGts * 13.333, 0));

  // Calibração auditada Anvisa de Ibuprofeno:
  // - 100 mg/mL (Alivium® e genéricos em suspensão): 1 mL = 10 gotas (10 mg/gota) -> 10 mg/kg = 1 gota/kg (máx 40 gts = 400 mg; bula <12a cita 20 gts = 200 mg)
  // - 50 mg/mL padrão bula (10 gotas/mL = 5 mg/gota): 10 mg/kg = 2 gotas/kg (máx 80 gts = 400 mg; bula <12a cita 40 gts = 200 mg)
  // - 50 mg/mL frasco 20 gotas/mL (2,5 mg/gota): 10 mg/kg = 4 gotas/kg (máx 160 gts = 400 mg)
  let ibuApresTxt = 'IBUPROFENO GOTAS 100 MG/ML (10 mg/gt • 10 gts/mL)', ibuPosoCurta = '', ibuDoseStr = '';
  const ibuMg = Math.min(400, R(kg * 10, 0));
  const ibuBulaNote = (ibuMg > 200 && id < 12) ? ' [Nota: teto bula <12a = 200 mg; SBP permite 10 mg/kg até 400 mg]' : '';
  if (P.ibuApres === '50') {
    const gts50_10 = Math.max(1, Math.min(80, R(ibuMg / 5, 0)));
    ibuApresTxt = 'IBUPROFENO GOTAS 50 MG/ML (5 mg/gt — frasco 10 gts/mL • SUS/$)';
    ibuPosoCurta = `${gts50_10} gotas (50mg/mL • 10gts/mL)`;
    ibuDoseStr = `DAR ${gts50_10} GOTAS (${ibuMg} MG — FRASCO 50 MG/ML DE 10 GOTAS/ML = 5 MG/GOTA; CONFERIR CONTA-GOTAS NA BULA!), VIA ORAL, DE 8/8 HORAS${ibuBulaNote}`;
  } else if (P.ibuApres === '50_20') {
    const gts50_20 = Math.max(1, Math.min(160, R(ibuMg / 2.5, 0)));
    ibuApresTxt = 'IBUPROFENO GOTAS 50 MG/ML (2,5 mg/gt — frasco 20 gts/mL • SUS)';
    ibuPosoCurta = `${gts50_20} gotas (50mg/mL • 20gts/mL)`;
    ibuDoseStr = `DAR ${gts50_20} GOTAS (${ibuMg} MG — APENAS P/ FRASCO 50 MG/ML DE 20 GOTAS/ML = 2,5 MG/GOTA; SE O FRASCO FOR DE 10 GOTAS/ML, DAR METADE!), VIA ORAL, DE 8/8 HORAS${ibuBulaNote}`;
  } else if (P.ibuApres === 'susp30') {
    const ml30 = F(Math.min(13.3, ibuMg / 30), 1);
    ibuApresTxt = 'IBUPROFENO SUSPENSÃO 30 MG/ML ($)';
    ibuPosoCurta = `${ml30} mL (30mg/mL)`;
    ibuDoseStr = `DAR ${ml30} ML (${ibuMg} MG — SUSP. 30 MG/ML), VIA ORAL, DE 8/8 HORAS${ibuBulaNote}`;
  } else {
    const gts100 = Math.max(1, Math.min(40, R(ibuMg / 10, 0)));
    ibuApresTxt = 'IBUPROFENO GOTAS 100 MG/ML (10 mg/gt — 10 gts/mL • SUS/$)';
    ibuPosoCurta = `${gts100} gotas (100mg/mL • 1gt/kg)`;
    ibuDoseStr = `DAR ${gts100} GOTAS (${ibuMg} MG — FRASCO 100 MG/ML DE 10 GOTAS/ML = 10 MG/GOTA = 1 GOTA/KG), VIA ORAL, DE 8/8 HORAS${ibuBulaNote}`;
  }

  // Tetos unificados de Amoxicilina em mg:
  // - Dose alta 90 mg/kg/d (45 mg/kg/dose 12/12h): teto 1.500 mg/dose (3 g/dia) -> 30 mL na 250/5mL e 18,8 mL na 400/5mL
  // - Dose padrão 50 mg/kg/d: Faringoamigdalite 12/12h teto 500 mg/dose (1 g/dia) -> 10 mL na 250/5mL e 6,3 mL na 400/5mL
  const amox90Mg = Math.min(1500, R(kg * 45, 0));
  const amox50Mg = Math.min(500, R(kg * 25, 0));
  const amox90 = R(amox90Mg / 50, 1);
  const amox90_400 = R(amox90Mg / 80, 1);
  const amox50 = R(amox50Mg / 50, 1);
  const amox50_400 = R(amox50Mg / 80, 1);
  const clav = Math.min(11, R((kg * 45) / 80, 1));
  const azit = Math.min(12.5, R((kg * 10) / 40, 1));
  const cefa = Math.min(10, R((kg * 12.5) / 50, 1));
  const smx = Math.min(20, R((kg * 20) / 40, 1));
  const pred = Math.min(20, R(kg / 3, 1)); // 1 mg/kg em 3 mg/mL
  const onda = Math.min(8, R(kg * 0.15, 1));
  const lora = id < 2 ? 'Contraindicado <2a' : (kg < 30 ? '5 mL/dia' : '10 mL/dia');
  const hidr = id < 0.5 ? 'Evitar <6m' : F(Math.min(12.5, R((kg * 0.7) / 2, 1)), 1) + ' mL/dose';
  const iver = (id < 5 || kg < 15) ? 'Não indicado (<5a ou <15kg)' : F(R((kg * 0.2) / 6 * 2, 0) / 2, 1) + ' cp DU';
  const salb = Math.max(2, Math.min(10, R(kg / 3, 0)));
  const sro = id < 1 ? '50–100 mL após evacuação' : (id <= 10 ? '100–200 mL após evacuação' : 'Livre demanda (≥200 mL)');
  const ferroMg = Math.min(120, R(kg * 3, 0));
  const ferroGts = R(ferroMg / 1.25, 0);

  return {
    dipBlock, dipGts, paraMgKg, paraGts, paraDoseMg, ibuBlock, ibuMg, ibuApresTxt, ibuPosoCurta, ibuDoseStr,
    amox90, amox90_400, amox90Mg, amox50, amox50_400, amox50Mg, clav, azit, cefa, smx, pred, onda, lora, hidr, iver, salb, sro, ferroMg, ferroGts
  };
}

function buildAuditedPedRxTemplates(P){
  const F = window.MB_F;
  const S = calcAuditedPedPorta(P);
  const wLabel = `${F(P.kg, P.kg < 5 ? 2 : 1)} kg`;
  const dipTxt = S.dipBlock
    ? `1) PARACETAMOL GOTAS 200 MG/ML (15 GTS/ML ≈ 13,3 MG/GT — SUS) -------------- 01 FRASCO\nDAR ${S.paraGts} GOTAS (~${S.paraDoseMg} MG), VIA ORAL, DE 6/6 HORAS, SE DOR OU FEBRE (MÁX. 4 DOSES/DIA NO RN OU 75 MG/KG/DIA). [Dipirona evitada <3m/<5kg]`
    : `1) DIPIRONA GOTAS 500 MG/ML (20 GTS/ML = 25 MG/GT — SUS) ------------------- 01 FRASCO\nDAR ${S.dipGts} GOTAS, VIA ORAL, DE 6/6 HORAS, SE DOR OU FEBRE (>= 37,8°C).\nOU\n1) PARACETAMOL GOTAS 200 MG/ML (15 GTS/ML ≈ 13,3 MG/GT — SUS) -------------- 01 FRASCO\nDAR ${S.paraGts} GOTAS (1 GOTA/KG ≈ ${S.paraDoseMg} MG), VIA ORAL, DE 6/6 HORAS, SE DOR OU FEBRE (MÁX. 5 DOSES/DIA; TETO 75 MG/KG/DIA).`;
  const ibuLine = S.ibuBlock
    ? `2) PARACETAMOL GOTAS 200 MG/ML (SUS) --------------------------------------- 01 FRASCO\nDAR ${S.paraGts} GOTAS, VIA ORAL, DE 6/6 HORAS, SE DOR OU FEBRE. [Ibuprofeno evitado <6 meses]`
    : `2) DIPIRONA GOTAS 500 MG/ML (SUS) ------------------------------------------ 01 FRASCO\nDAR ${S.dipGts} GOTAS, VIA ORAL, DE 6/6 HORAS, SE DOR OU FEBRE.\nOU\n2) ${S.ibuApresTxt} ------------------------ 01 FRASCO\n${S.ibuDoseStr}, POR ATÉ 3 A 5 DIAS (APÓS ALIMENTAÇÃO — NÃO USAR SE SUSPEITA DE DENGUE!).`;
  const ondaTxt = S.onda <= 2 ? '½ COMP (2 MG)' : (S.onda <= 4 ? '01 COMP (4 MG)' : '1½ A 2 COMP (6 A 8 MG)');

  return [
    { title:`IVAS / RESFRIADO COMUM (PEDIATRIA — ${wLabel})`, text:`IVAS / RESFRIADO COMUM (PEDIATRIA — ${wLabel}):\nUSO INTERNO:\n${dipTxt}\nUSO NASAL:\n2) SORO FISIOLÓGICO 0,9% (SUS) --------------------------------------------- 01 FRASCO\nREALIZAR LAVAGEM NASAL FREQUENTE COM SERINGA SEM AGULHA.\nORIENTAÇÕES:\n- NÃO USAR DESCONGESTIONANTES OU ANTITUSSÍGENOS EM CRIANÇAS PEQUENAS.\n- HIDRATAÇÃO E RETORNO SE FEBRE > 72H, TIRAGEM/CANSAÇO OU PROSTRAÇÃO.` },
    { title:`OTITE MÉDIA AGUDA — OMA (PEDIATRIA — ${wLabel})`, text:`OTITE MÉDIA AGUDA — OMA (PEDIATRIA — ${wLabel}):\nUSO INTERNO:\n1) AMOXICILINA SUSP. 250 MG/5 ML — 90 MG/KG/DIA (SUS) ---------------------- ${S.amox90>15?'02 A 03 FRASCOS':'01 A 02 FRASCOS'}\nDAR ${F(S.amox90,1)} ML (${S.amox90Mg} MG/DOSE${S.amox90>18?` — OU ${F(S.amox90_400,1)} ML DA SUSP. 400 MG/5 ML`:''}), VIA ORAL, DE 12/12 HORAS, POR 7 A 10 DIAS.\nOU (SE FALHA EM 48-72H / ATB <30D / CONJUNTIVITE PURULENTA ASSOCIADA):\n1) AMOXI + CLAVULANATO 400+57 MG/5 ML ($ / REMUME) ------------------------- 01 FRASCO\nDAR ${F(S.clav,1)} ML, VIA ORAL, DE 12/12 HORAS, POR 10 DIAS.\n${ibuLine}\nORIENTAÇÕES:\n- REAVALIAR SE PERSISTÊNCIA DE FEBRE/OTALGIA APÓS 48-72H.` },
    { title:`RINOSSINUSITE BACTERIANA (PEDIATRIA — ${wLabel})`, text:`RINOSSINUSITE BACTERIANA (PEDIATRIA — ${wLabel}):\nUSO INTERNO:\n1) AMOXICILINA SUSP. 250 MG/5 ML — 90 MG/KG/DIA (SUS) ---------------------- ${S.amox90>15?'02 A 03 FRASCOS':'01 A 02 FRASCOS'}\nDAR ${F(S.amox90,1)} ML (${S.amox90Mg} MG/DOSE${S.amox90>18?` — OU ${F(S.amox90_400,1)} ML DA SUSP. 400 MG/5 ML`:''}), VIA ORAL, DE 12/12 HORAS, POR 10 DIAS.\nOU\n1) AMOXI + CLAVULANATO 400+57 MG/5 ML ($ / REMUME) ------------------------- 01 FRASCO\nDAR ${F(S.clav,1)} ML, VIA ORAL, DE 12/12 HORAS, POR 10 DIAS.\n2) SORO FISIOLÓGICO 0,9% (SUS) — LAVAGEM NASAL 4-6X/DIA.\nORIENTAÇÕES: RETORNO IMEDIATO SE EDEMA PERIORBITÁRIO OU CEFALEIA INTENSA.` },
    { title:`FARINGOAMIGDALITE ESTREPTOCÓCICA (PEDIATRIA — ${wLabel})`, text:`FARINGOAMIGDALITE BACTERIANA (PEDIATRIA — ${wLabel}):\nUSO INTERNO:\n1) AMOXICILINA SUSP. 250 MG/5 ML — 50 MG/KG/DIA (SUS) ---------------------- 01 FRASCO\nDAR ${F(S.amox50,1)} ML, VIA ORAL, DE 12/12 HORAS, POR 10 DIAS COMPLETOS.\nOU (SE ALERGIA A PENICILINA):\n1) AZITROMICINA SUSP. 200 MG/5 ML (SUS) ------------------------------------ 01 FRASCO\nDAR ${F(S.azit,1)} ML, VIA ORAL, 1 VEZ AO DIA, POR 05 DIAS.\nORIENTAÇÕES: COMPLETAR OS 10 DIAS DE AMOXICILINA (PREVINE FEBRE REUMÁTICA).` },
    { title:`ASMA — CRISE E MANUTENÇÃO (PEDIATRIA — ${wLabel})`, text:`ASMA — CRISE E CONTROLE (PEDIATRIA — ${wLabel}):\nUSO INALATÓRIO (OBRIGATÓRIO ESPAÇADOR!):\n1) SALBUTAMOL SPRAY 100 MCG/JATO (SUS - RESGATE) --------------------------- 01 FRASCO\nAPLICAR ${S.salb} JATOS COM ESPAÇADOR (1 JATO POR VEZ) DE 4/4H A 6/6H SE FALTA DE AR/CHIADO.\n2) BECLOMETASONA SPRAY (SUS - CONTROLE DIÁRIO) ----------------------------- CONT\nUSO CONTÍNUO DE 12/12H COM ESPAÇADOR + HIGIENE ORAL APÓS.\nUSO INTERNO (CRISE):\n3) PREDNISOLONA SOL. ORAL 3 MG/ML (SUS) ------------------------------------ 01 FRASCO\nDAR ${F(S.pred,1)} ML, VIA ORAL, 1X/DIA PELA MANHÃ, POR 3 A 5 DIAS.` },
    { title:`GASTROENTERITE AGUDA — GECA (PEDIATRIA — ${wLabel})`, text:`GASTROENTERITE AGUDA — GECA (PEDIATRIA — ${wLabel}):\nUSO INTERNO:\n1) SAIS DE REIDRATAÇÃO ORAL — SRO (SUS) ------------------------------------ 06 SACHÊS\nDISSOLVER 01 SACHÊ EM 1 L DE ÁGUA FILTRADA/FERVIDA FRIA. DAR ${S.sro}.\n2) ONDANSETRONA 4 MG ORODISPERSÍVEL ($ UBS / SUS UPA) ---------------------- 01 CX\nDAR ${ondaTxt}, VIA ORAL, ATÉ DE 8/8 HORAS, SE VÔMITOS (AGUARDAR 20 MIN P/ SRO).\n3) ZINCO SOLUÇÃO ORAL ($) -------------------------------------------------- 01 FRASCO\nDAR ${P.idadeAnos < 0.5 ? '10 MG' : '20 MG'}/DIA, VIA ORAL, POR 10 A 14 DIAS.` },
    { title:`INFECÇÃO DO TRATO URINÁRIO — ITU (PEDIATRIA — ${wLabel})`, text:`INFECÇÃO DO TRATO URINÁRIO — ITU (PEDIATRIA — ${wLabel}):\nUSO INTERNO:\n1) CEFALEXINA SUSP. 250 MG/5 ML (SUS) -------------------------------------- 01 FRASCO\nDAR ${F(S.cefa,1)} ML, VIA ORAL, DE 6/6 HORAS, POR 7 A 10 DIAS (GUARDAR EM GELADEIRA APÓS PREPARO).\nOU (SE >= 2 MESES):\n1) SMX + TMP SUSP. 200+40 MG/5 ML (SUS) ------------------------------------ 01 FRASCO\nDAR ${F(S.smx,1)} ML, VIA ORAL, DE 12/12 HORAS, POR 7 A 10 DIAS.\nORIENTAÇÕES: COLHER EAS + UROCULTURA (JATO MÉDIO OU SONDA, NUNCA SACO COLETOR) ANTES DO ATB.` },
    { title:`IMPETIGO / INFECÇÃO DE PELE (PEDIATRIA — ${wLabel})`, text:`IMPETIGO / INFECÇÃO CUTÂNEA (PEDIATRIA — ${wLabel}):\n1) CEFALEXINA SUSP. 250 MG/5 ML (SUS - SE EXTENSO) ------------------------- 01 FRASCO\nDAR ${F(S.cefa,1)} ML, VIA ORAL, DE 6/6 HORAS, POR 07 DIAS.\n2) MUPIROCINA 2% POMADA ($) — APLICAR NAS LESÕES DE 8/8H POR 5-7 DIAS.` },
    { title:`ESCABIOSE & PEDICULOSE (PEDIATRIA — ${wLabel})`, text:`ESCABIOSE / PEDICULOSE (PEDIATRIA — ${wLabel}):\n1) PERMETRINA 5% LOÇÃO (SUS - ESCABIOSE) — APLICAR PESCOÇO AOS PÉS À NOITE, LAVAR MANHÃ, REPETIR EM 7 DIAS (TRATAR TODOS DA CASA!).\n2) PERMETRINA 1% LOÇÃO/XAMPU (SUS - PIOLHO) — 10 MIN + PENTE FINO DIÁRIO; REPETIR EM 7 DIAS.\n3) IVERMECTINA 6 MG (SUS): ${S.iver}. (<2 MESES: ENXOFRE PRECIPITADO 5-10% $).` },
    { title:`CONJUNTIVITE (PEDIATRIA — ${wLabel})`, text:`CONJUNTIVITE (PEDIATRIA — ${wLabel}):\n1) SF 0,9% GELADO + GAZE LIMPA FREQUENTE.\n2) TOBRAMICINA 0,3% COLÍRIO (SUS - SE BACTERIANA): 1 GOTA 6/6H POR 5-7 DIAS.\n3) LORATADINA 1 MG/ML (SUS - SE ALÉRGICA): ${S.lora}.` },
    { title:`DENGUE — GRUPOS A E B (PEDIATRIA — ${wLabel})`, text:`DENGUE — GRUPOS A E B (PEDIATRIA — ${wLabel}):\n1) SRO (SUS) + LÍQUIDOS: META TOTAL ${P.kg<=10?Math.round(P.kg*130):(P.kg<=20?Math.round(P.kg*100):Math.round(P.kg*80))} ML/DIA (1/3 SRO + 2/3 ÁGUA/SUCO/ÁGUA DE COCO).\n${dipTxt}\n3) ONDANSETRONA 4 MG ($ UBS): ${ondaTxt} VO 8/8H SE VÔMITOS.\nALERTA: PROIBIDO IBUPROFENO, AAS E QUALQUER ANTI-INFLAMATÓRIO! RETORNAR IMEDIATO SE DOR ABDOMINAL, VÔMITOS PERSISTENTES, LETARGIA OU SANGRAMENTO.` }
  ];
}

window.MB_CALC_PED_PORTA = calcAuditedPedPorta;
window.MB_BUILD_PED_RX = buildAuditedPedRxTemplates;

// ===== CATÁLOGO DE BLOCOS DA UNIDADE 6 (FERRAMENTAS) =====
const BLOCKS = [
  {
    title: '🛠️ FERRAMENTAS CLÍNICAS, EXAMES, AUDITORIA REVERSA & ESCORES',
    mods: [
      { id:'u6_auditor', ico:'🔍', t:'1. Auditor Reverso de Dose ("Check de Colega")', s:'Audita VO (gotas/mL), EV/IM bolus e Bombas de Infusão por peso e idade c/ semáforo', c:'red', kw:'calculo reverso auditoria dose colega erro prescricao gotas ml bic mg/kg mcg/kg/min' },
      { id:'u6_leitor_ia', ico:'⚡', t:'2. Leitor Universal de Exames, MRPA, HGT & IA', s:'Ctrl+A Offline, OCR Local (Foto/PDF), IA Gemini + Analisadores MRPA, HGT e Gaso', c:'purple', kw:'ocr ia exames formatador ctrl+a pdf foto mrpa pressao hgt glicemia gasometria winter anion gap' },
      { id:'u6_catalogo_ex', ico:'🧬', t:'3. Dicionário & Lista de Exames (+440 Exames)', s:'Busca por grupo (Lab, Hormônios, Culturas, Citologia/LCR) + Sacola de Pedido A4', c:'blue', kw:'lista exames dicionario tuss loinc culturas citologia liquor hormônios pedido solicitacao' },
      { id:'u6_escores', ico:'📊', t:'4. Central de Escores Clínicos (15 • MDCalc Offline)', s:'NEWS2, qSOFA, SOFA, CURB-65, HEART, CHA₂DS₂-VA, Wells, Pádua, Alvarado, Child-Pugh', c:'purple', kw:'escores calculadoras news2 qsofa sofa curb65 gina centor glasgow heart cha2ds2 hasbled wells tep tvp padua alvarado child pugh' },
      { id:'u6_diluicoes', ico:'💉', t:'5. Diluições Parenterais & Compatibilidade em Y', s:'Preparo passo a passo Adulto/Ped/Neo, soluções compatíveis e incompatibilidades fatais', c:'blue', kw:'diluicoes compatibilidade y gluconato calcio adrenalina noradrenalina fenitoina amiodarona bicarbonato kcl vancomicina ceftriaxona' },
      { id:'u6_prescricoes', ico:'📝', t:'6. Central de Prescrições Prontas (Ped & Adulto)', s:'Receitas auditadas prontas p/ A4: Pediatria Ao Vivo, Resp/PAC, Clínica, ISTs/PEP e Parasitoses', c:'green', kw:'prescricoes prontas receitas sus rename pediatria adulto ist sifilis pep esquistossomose imprimir' },
      { id:'u6_atalhos', ico:'☁️', t:'7. Prontuários, Sync Google Drive & Atalhos', s:'Acesso rápido ao Sync Drive, Encerrar PC, Devolutiva Visual e Calculadoras de Plantão', c:'amber', kw:'sincronizacao google drive prontuario encerrar pc atalhos' }
    ]
  }
];

// ===== 1. RENDERIZADOR DO AUDITOR REVERSO DE PRESCRIÇÃO =====
function renderAuditor(ctx){
  const tab = ctx.subTab.u6_auditor || 'vo';
  const P = ctx.getPed();
  const defKg = P.hasKg ? P.kg : '';
  const defAgeM = Math.round(P.idadeDias / 30.4375);

  return `
    <div class="pills">
      <button class="pill ${tab==='vo'?'active':''}" data-subtab="u6_auditor:vo">💧 1. VO (Gotas, Suspensões &amp; Comp)</button>
      <button class="pill ${tab==='ev'?'active':''}" data-subtab="u6_auditor:ev">💉 2. EV / IM / Bolus (Neo &amp; Ped)</button>
      <button class="pill ${tab==='bic'?'active':''}" data-subtab="u6_auditor:bic">🎛️ 3. Bombas de Infusão (DVA, Sedação, TIG)</button>
    </div>

    <div class="card">
      <h3>🔍 Auditoria Reversa de Prescrição — Conferência de Segurança por Peso &amp; Idade</h3>
      <p class="muted" style="margin-bottom:10px;">Insira o peso/idade do paciente e exatamente o que foi prescrito para auditar a dose real em mg/kg, travas neonatais, concentração e teto adulto.</p>
      <div class="form-grid-3">
        <div class="field"><label>Peso do Paciente (kg)</label><input type="number" step="0.05" id="aud_kg" value="${defKg}" placeholder="Ex: 12"></div>
        <div class="field"><label>OU Peso em Gramas (se RN)</label><input type="number" step="10" id="aud_g" value="${(P.hasKg && P.isNeo) ? Math.round(P.kg*1000) : ''}" placeholder="Ex: 3100" placeholder="Opcional (sobrescreve kg)"></div>
        <div class="field"><label>Faixa Etária / Idade</label>
          <select id="aud_faixa">
            <option value="rn7" ${P.isNeo && P.idadeDias<=7 ? 'selected':''}>RN ≤ 7 dias de vida</option>
            <option value="rn28" ${P.isNeo && P.idadeDias>7 ? 'selected':''}>RN 8 a 28 dias de vida</option>
            <option value="lact2" ${!P.isNeo && defAgeM<3 ? 'selected':''}>Lactente 1 a 2 meses</option>
            <option value="lact5" ${defAgeM>=3 && defAgeM<6 ? 'selected':''}>Lactente 3 a 5 meses</option>
            <option value="lact23" ${defAgeM>=6 && defAgeM<24 ? 'selected':''}>Lactente 6 a 23 meses</option>
            <option value="pre4" ${defAgeM>=24 && defAgeM<60 ? 'selected':''}>Pré-escolar 2 a 4 anos</option>
            <option value="cri12" ${defAgeM>=60 && defAgeM<144 ? 'selected':''}>Criança 5 a 11 anos</option>
            <option value="adol" ${defAgeM>=144 ? 'selected':''}>Adolescente / Adulto (≥12 anos)</option>
          </select>
        </div>
      </div>

      ${tab === 'vo' ? `
        <div class="form-grid">
          <div class="field"><label>Medicamento &amp; Apresentação Prescrita</label>
            <select id="aud_vo_drug">
              ${REV_VO_DB.map(d => `<option value="${d.id}">${ctx.esc(d.nome)}</option>`).join('')}
              <option value="custom">⚙️ Outro Medicamento VO (Personalizado)</option>
            </select>
          </div>
          <div class="field"><label>Unidade Prescrita na Receita</label>
            <select id="aud_vo_unit">
              <option value="auto">Automática da apresentação (gotas / mL / comp)</option>
              <option value="gotas">Gotas</option>
              <option value="mL">mL</option>
              <option value="mg">mg (dose direta)</option>
              <option value="comp">Comprimido(s)</option>
            </select>
          </div>
          <div class="field"><label>Quantidade por Dose Prescrita</label><input type="number" step="0.1" id="aud_vo_qty" value="" placeholder="Ex.: 15 gotas ou 5 mL"></div>
          <div class="field"><label>Intervalo / Frequência</label>
            <select id="aud_vo_int">
              <option value="24">24/24h (1x/dia)</option>
              <option value="12">12/12h (2x/dia)</option>
              <option value="8">8/8h (3x/dia)</option>
              <option value="6" selected>6/6h (4x/dia)</option>
              <option value="4">4/4h (6x/dia)</option>
              <option value="du">Dose Única</option>
            </select>
          </div>
        </div>
        <div id="aud_vo_custom" style="display:none;" class="form-grid-3">
          <div class="field"><label>Concentração (mg/mL)</label><input type="number" step="0.1" id="aud_vo_cmgml" value="50"></div>
          <div class="field"><label>Dose Mín Ideal (mg/kg/dose)</label><input type="number" step="0.5" id="aud_vo_cmin" value="10"></div>
          <div class="field"><label>Dose Máx Ideal (mg/kg/dose)</label><input type="number" step="0.5" id="aud_vo_cmax" value="15"></div>
        </div>
        <button class="btn-primary btn-block" data-action="u6-run-audit-vo">🔍 Auditar Prescrição VO</button>
      ` : tab === 'ev' ? `
        <div class="form-grid">
          <div class="field"><label>Droga Parenteral (EV / IM)</label>
            <select id="aud_ev_drug">
              ${REV_EV_DB.map(d => `<option value="${d.id}">${ctx.esc(d.nome)}</option>`).join('')}
            </select>
          </div>
          <div class="field"><label>Como o colega escreveu a dose?</label>
            <select id="aud_ev_unit">
              <option value="mg">Em mg (miligramas)</option>
              <option value="mL">Em mL da apresentação listada</option>
            </select>
          </div>
          <div class="field"><label>Valor da Dose Prescrita</label><input type="number" step="0.01" id="aud_ev_qty" value="" placeholder="Ex: 250"></div>
          <div class="field"><label>Intervalo Prescrito</label>
            <select id="aud_ev_int">
              <option value="du">Bolus / Dose Única / ACM</option>
              <option value="6">6/6 horas (4x/dia)</option>
              <option value="8">8/8 horas (3x/dia)</option>
              <option value="12" selected>12/12 horas (2x/dia)</option>
              <option value="24">24/24 horas (1x/dia)</option>
              <option value="36">36/36 horas (RNPT)</option>
              <option value="48">48/48 horas (RNPT extremo)</option>
            </select>
          </div>
          <div class="field"><label>Volume Final Diluído p/ Infusão (mL — opcional)</label><input type="number" step="1" id="aud_ev_dilml" placeholder="Ex.: 50 mL (audita conc. máx mg/mL)"></div>
        </div>
        <button class="btn-primary btn-block" data-action="u6-run-audit-ev">🔍 Auditar Prescrição EV / IM</button>
      ` : `
        <div class="form-grid">
          <div class="field"><label>Droga / Solução em Bomba de Infusão (BIC)</label>
            <select id="aud_bic_drug">
              ${REV_BIC_DB.map(d => `<option value="${d.id}">${ctx.esc(d.nome)} (${d.outUnit})</option>`).join('')}
            </select>
          </div>
          <div class="field"><label>Total de Droga na Bolsa/Seringa (ou % Glicose se TIG)</label><input type="number" step="0.1" id="aud_bic_amt" value="" placeholder="Ex: 16 mg (4 amp Nora) ou 10 (% SG)"></div>
          <div class="field"><label>Volume Total da Solução (mL)</label><input type="number" step="1" id="aud_bic_vol" value="" placeholder="Ex: 50 mL ou 250 mL"></div>
          <div class="field"><label>Vazão Atual / Prescrita na Bomba (mL/h)</label><input type="number" step="0.1" id="aud_bic_mlh" value="" placeholder="Ex: 5"></div>
        </div>
        <button class="btn-primary btn-block" data-action="u6-run-audit-bic">🔍 Auditar Bomba de Infusão (BIC)</button>
      `}

      <div id="aud_out"></div>
    </div>`;
}

// ===== 2. LEITOR UNIVERSAL + MRPA + HGT + GASOMETRIA + IA =====
function renderLeitorHub(ctx){
  const tab = ctx.subTab.u6_leitor_ia || 'fmt';
  const ST = ctx.STATE;
  const todayStr = window.EXAM_READER ? window.EXAM_READER.todayBR() : new Date().toLocaleDateString('pt-BR');

  return `
    <div class="pills">
      <button class="pill ${tab==='fmt'?'active':''}" data-subtab="u6_leitor_ia:fmt">⚡ Formatador Lab (Offline / OCR / IA)</button>
      <button class="pill ${tab==='mrpa'?'active':''}" data-subtab="u6_leitor_ia:mrpa">🩺 Analisador MRPA (PA)</button>
      <button class="pill ${tab==='hgt'?'active':''}" data-subtab="u6_leitor_ia:hgt">🩸 Diário Glicemia (HGT)</button>
      <button class="pill ${tab==='gaso'?'active':''}" data-subtab="u6_leitor_ia:gaso">🫁 Gasometria, Winter &amp; Ca²⁺</button>
      <button class="pill ${tab==='ia'?'active':''}" data-subtab="u6_leitor_ia:ia">🤖 Consultor IA (Foto / ECG / Laudo)</button>
    </div>

    ${tab === 'fmt' ? `
      <div class="card"><h3>⚡ Leitor &amp; Formatador Universal de Exames (+440 exames • 3 Camadas)</h3>
        <div class="form-grid">
          <div class="field"><label>Foto do Papel ou PDF Multipágina do Laboratório</label><input type="file" id="u6_ex_file" accept="image/*,application/pdf" onchange="const d=document.getElementById('u6_ex_dt');if(d)d.dataset.manual='';"></div>
          <div class="field"><label>Data dos Exames <small style="font-weight:500;opacity:.8;">(auto do laudo ou manual)</small></label><input id="u6_ex_dt" value="${ctx.esc(todayStr)}" placeholder="DD/MM/AAAA" oninput="this.dataset.manual='1'"></div>
        </div>
        <div class="btn-row" style="margin-top:0;margin-bottom:10px;">
          <button class="btn-primary btn-sm" data-action="u6-ocr-ia">🤖 Ler Foto/PDF c/ IA Gemini (Netlify)</button>
          <button class="btn-outline btn-sm" data-action="u6-ocr-local">📴 OCR Local 100% Offline (PDF.js / Tesseract)</button>
        </div>
        <div class="field"><label>Ou cole o Ctrl+A do portal do hospital/laboratório (100% Offline &amp; Instantâneo)</label>
          <textarea id="u6_ex_raw" style="min-height:105px;" placeholder="Cole aqui o texto bruto (MV, Tasy, Fleury, Dasa, Sabin, SUS)..."></textarea>
        </div>
        <button class="btn-primary btn-block" data-action="u6-parse-raw">⚡ Formatar p/ Evolução + Detectar Alertas &amp; Pendências</button>
        <div id="u6_ex_wrap" style="display:none;margin-top:12px;">
          <div class="field"><label>📋 Texto Formatado (editável)</label>
            <textarea id="u6_ex_out" style="min-height:115px;font-family:ui-monospace,monospace;font-size:12.6px;"></textarea>
          </div>
          <div id="u6_ex_alerts"></div>
          <div class="btn-row">
            <button class="btn-primary btn-sm" data-action="u6-copy-ex">📋 Copiar p/ Prontuário</button>
            <button class="btn-outline btn-sm" data-action="u6-save-ex">💾 Salvar na Ficha Vinculada</button>
            <button class="btn-outline btn-sm" data-action="u6-devol-ex">📊 Abrir na Devolutiva Visual (Família)</button>
          </div>
        </div>
      </div>
    ` : tab === 'mrpa' ? `
      <div class="ocr-box">
        <h3>🩺 Analisador Rápido de MRPA / Mapa de PA (100% Offline)</h3>
        <p class="muted" style="margin-bottom:8px;">Digite ou cole medidas no formato <code>138x88</code> ou <code>140/90</code>:</p>
        <textarea id="u6_ta_mrpa">${ctx.esc(ST.ocrText.mrpa)}</textarea>
        <div id="u6_out_mrpa" style="margin-top:10px;"></div>
      </div>
    ` : tab === 'hgt' ? `
      <div class="ocr-box">
        <h3>🩸 Analisador Rápido de Diário de Glicemia / HGT (100% Offline)</h3>
        <p class="muted" style="margin-bottom:8px;">Cole os valores de glicemia capilar em mg/dL separados por espaço, vírgula ou linha:</p>
        <textarea id="u6_ta_hgt">${ctx.esc(ST.ocrText.hgt)}</textarea>
        <div id="u6_out_hgt" style="margin-top:10px;"></div>
      </div>
    ` : tab === 'gaso' ? `
      <div class="card">
        <h3>🫁 Interpretador Completo de Gasometria, Winter, Ânion Gap &amp; Cálcio Corrigido</h3>
        <div class="form-grid-3">
          <div class="field"><label>pH</label><input type="number" step="0.01" id="u6_g_ph" value="" placeholder="Ex: 7.28"></div>
          <div class="field"><label>pCO₂ (mmHg)</label><input type="number" step="0.1" id="u6_g_pco2" value="" placeholder="Ex: 28"></div>
          <div class="field"><label>HCO₃⁻ (mEq/L)</label><input type="number" step="0.1" id="u6_g_bic" value="" placeholder="Ex: 13"></div>
          <div class="field"><label>Na⁺ (mEq/L)</label><input type="number" step="1" id="u6_g_na" value="" placeholder="Ex: 138"></div>
          <div class="field"><label>Cl⁻ (mEq/L)</label><input type="number" step="1" id="u6_g_cl" value="" placeholder="Ex: 103"></div>
          <div class="field"><label>Lactato (mmol/L)</label><input type="number" step="0.1" id="u6_g_lac" value="" placeholder="Ex: 2.6"></div>
          <div class="field"><label>Albumina (g/dL — corrige AG e Ca)</label><input type="number" step="0.1" id="u6_g_alb" value="" placeholder="Padrão: 4.0"></div>
          <div class="field"><label>Cálcio Total (mg/dL — opcional)</label><input type="number" step="0.1" id="u6_g_ca" placeholder="Ex: 7.8"></div>
          <div class="field"><label>PaO₂ / FiO₂% (ex: 85 / 40 — opc.)</label><input type="text" id="u6_g_pf" placeholder="85/40"></div>
        </div>
        <button class="btn-primary btn-block" data-action="u6-calc-gaso">⚡ Interpretar Gasometria &amp; Distúrbios Mistos</button>
        <div id="u6_out_gaso"></div>
      </div>
    ` : `
      <div class="ocr-box">
        <h3>🤖 Consultor Multimodal IA (Foto, PDF ou Texto via Netlify Function)</h3>
        <div class="alert amber" style="margin-top:0;"><strong>LGPD:</strong> cubra ou recorte o nome completo e CPF do paciente antes de enviar fotos. Usa automaticamente a rota segura <code>/.netlify/functions/analisar</code> autenticada pelo seu PIN.</div>
        <div class="form-grid">
          <div class="field"><label>Arquivo (Foto ou PDF)</label><input type="file" id="u6_ia_file" accept="image/*,application/pdf"></div>
          <div class="field"><label>Foco da Análise</label>
            <select id="u6_ia_tipo">
              <option value="exame">Resumo &amp; Alertas de Exames Laboratoriais</option>
              <option value="mrpa">Diário de PA / MRPA</option>
              <option value="glicemia">Diário de Glicemia / Mapa HGT</option>
              <option value="ecg">Leitura Sistemática Didática de ECG</option>
            </select>
          </div>
        </div>
        <div class="field"><label>Texto complementar ou dúvida clínica (opcional)</label>
          <textarea id="u6_ia_txt" style="min-height:80px;" placeholder="Ex.: lactente com febre há 3 dias, avaliar exames..."></textarea>
        </div>
        <button class="btn-primary btn-block" data-action="u6-call-ia">🤖 Analisar com IA Gemini</button>
        <div id="u6_ia_out"></div>
      </div>
    `}`;
}

// ===== 3. DICIONÁRIO & LISTA PESQUISÁVEL DE EXAMES (+440 EXAMES + SACOLA) =====
function renderCatalogoExames(ctx){
  const cat = (window.EXAM_DICTIONARY && window.EXAM_DICTIONARY.CATALOG) || [];
  const groups = (window.EXAM_DICTIONARY && window.EXAM_DICTIONARY.GROUPS) || [];
  const selGrp = ctx.subTab.u6_cat_grp || 'all';
  const q = (ctx.STATE.filterText || '').trim().toLowerCase();
  window._examBag = window._examBag || [];

  const filtered = cat.filter(it => (selGrp === 'all' || it.grupo === selGrp) && (!q || `${it.sigla} ${it.nome} ${it.grupo} ${it.dica}`.toLowerCase().includes(q)));

  return `
    ${window._examBag.length ? `
      <div class="card" style="border-left:4px solid var(--banner-bd);">
        <h3>🧾 Pedido Rápido Montado (${window._examBag.length} exame(s))</h3>
        <div style="font-size:13px;margin-bottom:8px;">${window._examBag.map((n,i)=>`<span class="lab-pill">${i+1}. ${ctx.esc(n)}</span>`).join('')}</div>
        <div class="btn-row">
          <button class="btn-primary btn-sm" data-action="u6-bag-print" data-mode="timbrado">🖨️ Imprimir no Timbrado A4</button>
          <button class="btn-outline btn-sm" data-action="u6-bag-print" data-mode="limpo">📄 Imprimir Limpo (SUS)</button>
          <button class="btn-outline btn-sm" data-action="u6-bag-copy">📋 Copiar Pedido</button>
          <button class="btn-danger btn-sm" data-action="u6-bag-clear">Limpar Sacola</button>
        </div>
      </div>
    ` : ''}

    <div class="pills">
      <button class="pill ${selGrp==='all'?'active':''}" data-subtab="u6_cat_grp:all">Todos (${cat.length})</button>
      ${groups.map(g => `<button class="pill ${selGrp===g?'active':''}" data-subtab="u6_cat_grp:${ctx.esc(g)}">${ctx.esc(g)}</button>`).join('')}
    </div>
    <div class="filter-bar">
      <input type="search" id="u6_cat_q" value="${ctx.esc(ctx.STATE.filterText)}" placeholder="Filtrar entre ${cat.length} exames (ex.: ferritina, prolactina, 17-ohp, ttg, trec, liquor, gbs, baar)...">
    </div>
    <div class="tbl-wrap"><table class="med-tbl">
      <thead><tr><th>Sigla</th><th>Exame &amp; Grupo</th><th>Faixa Orientativa</th><th>Pérola Clínica / Interpretação</th><th>Pedido</th></tr></thead>
      <tbody>
        ${filtered.slice(0, 120).map(it => {
          const refTxt = (it.min != null && it.max != null) ? `${it.min} – ${it.max} ${it.unit}` : (it.max != null ? `≤ ${it.max} ${it.unit}` : (it.min != null ? `≥ ${it.min} ${it.unit}` : (it.unit || 'Qualitativo / Laudo')));
          return `<tr>
            <td><b>${ctx.esc(it.sigla)}</b></td>
            <td><b>${ctx.esc(it.nome)}</b><br><span class="muted">${ctx.esc(it.grupo)}</span></td>
            <td class="td-calc">${ctx.esc(refTxt)}</td>
            <td>${ctx.esc(it.dica)}</td>
            <td><button class="btn-outline btn-sm" data-action="u6-bag-add" data-name="${ctx.esc(it.nome)}">+ Pedido</button></td>
          </tr>`;
        }).join('')}
      </tbody>
    </table></div>
    ${filtered.length > 120 ? `<p class="muted">Exibindo 120 de ${filtered.length} exames — digite na barra acima para refinar.</p>` : ''}`;
}

// ===== 4. CENTRAL DOS 15 ESCORES CLÍNICOS (CHA₂DS₂-VA AUDITADO) =====
function renderEscores(ctx){
  const defs = window.CALC_DEFS || [];
  const cur = ctx.subTab.u6_escores || 'news2';

  const selCard = (id, title, sub, rows) => `<div class="calc-card" id="cc-${id}">
    <div class="calc-main"><h3>${title}</h3><div class="muted" style="margin-bottom:8px;">${sub}</div>
      ${rows.map((r,i)=>`<div class="calc-row"><label>${r.lbl}</label><select class="u6-sc-sel" data-sc="${id}">${r.opts.map(o=>`<option value="${o[0]}">${o[1]}</option>`).join('')}</select></div>`).join('')}
    </div>
    <div class="calc-side">
      <div class="calc-result" id="res-${id}"></div>
      <div class="calc-actions">
        <button class="btn-copy" data-action="u6-copy-score" data-sc="${id}" data-title="${ctx.esc(title)}">📋 Copiar</button>
        <button class="btn-outline btn-sm" data-action="u6-save-score" data-sc="${id}" data-title="${ctx.esc(title)}">💾 Ficha</button>
      </div>
    </div>
  </div>`;

  const chkCard = (id, title, sub, items) => `<div class="calc-card" id="cc-${id}">
    <div class="calc-main"><h3>${title}</h3><div class="muted" style="margin-bottom:8px;">${sub}</div>
      ${items.map(it=>`<label class="calc-check"><input type="checkbox" class="u6-sc-chk" data-sc="${id}" data-pts="${it[1]}"><span>${it[0]}</span><span class="pts">${it[1]>=0?'+'+it[1]:it[1]} pt</span></label>`).join('')}
    </div>
    <div class="calc-side">
      <div class="calc-result" id="res-${id}"></div>
      <div class="calc-actions">
        <button class="btn-copy" data-action="u6-copy-score" data-sc="${id}" data-title="${ctx.esc(title)}">📋 Copiar</button>
        <button class="btn-outline btn-sm" data-action="u6-save-score" data-sc="${id}" data-title="${ctx.esc(title)}">💾 Ficha</button>
      </div>
    </div>
  </div>`;

  const builders = {
    news2: () => selCard('news2','NEWS2 — Deterioração Clínica','Adultos ≥16 anos não gestantes',[
      {lbl:'Frequência Respiratória (irpm)',opts:[[0,'12–20 (0)'],[1,'9–11 (+1)'],[2,'21–24 (+2)'],[3,'≤8 ou ≥25 (+3)']]},
      {lbl:'SpO₂ (%)',opts:[[0,'≥96% (0)'],[1,'94–95% (+1)'],[2,'92–93% (+2)'],[3,'≤91% (+3)']]},
      {lbl:'Suporte de O₂',opts:[[0,'Ar ambiente (0)'],[2,'Em uso de O₂ (+2)']]},
      {lbl:'PA Sistólica (mmHg)',opts:[[0,'111–219 (0)'],[1,'101–110 (+1)'],[2,'91–100 (+2)'],[3,'≤90 ou ≥220 (+3)']]},
      {lbl:'Frequência Cardíaca (bpm)',opts:[[0,'51–90 (0)'],[1,'41–50 ou 91–110 (+1)'],[2,'111–130 (+2)'],[3,'≤40 ou ≥131 (+3)']]},
      {lbl:'Nível de Consciência (ACVPU)',opts:[[0,'Alerta (0)'],[3,'Confusão aguda / Voz / Dor / Inconsciente (+3)']]},
      {lbl:'Temperatura (°C)',opts:[[0,'36,1–38,0 (0)'],[1,'35,1–36,0 ou 38,1–39,0 (+1)'],[2,'≥39,1 (+2)'],[3,'≤35,0 (+3)']]}
    ]),
    qsofa: () => chkCard('qsofa','qSOFA — Triagem Rápida de Sepse','Suspeita de infecção fora da UTI',[['FR ≥ 22 irpm',1],['Alteração aguda do estado mental (ECG < 15)',1],['PAS ≤ 100 mmHg',1]]),
    sofa: () => selCard('sofa','SOFA — Disfunção Orgânica (Sepsis-3)','ΔSOFA ≥ 2 define disfunção orgânica na sepse',[
      {lbl:'PaO₂/FiO₂ (mmHg)',opts:[[0,'≥400 (0)'],[1,'<400 (+1)'],[2,'<300 (+2)'],[3,'<200 c/ suporte (+3)'],[4,'<100 c/ suporte (+4)']]},
      {lbl:'Plaquetas (/mm³)',opts:[[0,'≥150.000 (0)'],[1,'<150.000 (+1)'],[2,'<100.000 (+2)'],[3,'<50.000 (+3)'],[4,'<20.000 (+4)']]},
      {lbl:'Bilirrubina Total (mg/dL)',opts:[[0,'<1,2 (0)'],[1,'1,2–1,9 (+1)'],[2,'2,0–5,9 (+2)'],[3,'6,0–11,9 (+3)'],[4,'≥12,0 (+4)']]},
      {lbl:'Cardiovascular (PAM / DVA)',opts:[[0,'PAM ≥70 (0)'],[1,'PAM <70 (+1)'],[2,'Dopa ≤5 ou Dobuta (+2)'],[3,'Nora/Adr ≤0,1 (+3)'],[4,'Nora/Adr >0,1 (+4)']]},
      {lbl:'Glasgow (ECG)',opts:[[0,'15 (0)'],[1,'13–14 (+1)'],[2,'10–12 (+2)'],[3,'6–9 (+3)'],[4,'<6 (+4)']]},
      {lbl:'Creatinina / Diurese',opts:[[0,'Cr <1,2 (0)'],[1,'Cr 1,2–1,9 (+1)'],[2,'Cr 2,0–3,4 (+2)'],[3,'Cr 3,5–4,9 ou <500 mL/d (+3)'],[4,'Cr ≥5,0 ou <200 mL/d (+4)']]}
    ]),
    curb65: () => chkCard('curb65','CURB-65 — Gravidade da PAC','Estratificação de Pneumonia Adquirida na Comunidade',[['Confusão mental aguda',1],['Ureia > 43–50 mg/dL',1],['FR ≥ 30 irpm',1],['PAS < 90 ou PAD ≤ 60 mmHg',1],['Idade ≥ 65 anos',1]]),
    gina: () => chkCard('gina','GINA — Controle da Asma (últimas 4 semanas)','Marque os itens ocorridos nas últimas 4 semanas',[['Sintomas diurnos > 2x/semana',1],['Algum despertar noturno por asma',1],['Uso de SABA de alívio > 2x/semana',1],['Alguma limitação de atividades pela asma',1]]),
    centor: () => chkCard('centor','Centor Modificado (McIsaac) — Faringoamigdalite','Probabilidade de Streptococcus pyogenes',[['Ausência de tosse',1],['Adenopatia cervical anterior dolorosa',1],['Febre > 38°C',1],['Exsudato ou hipertrofia tonsilar',1],['Idade 3 a 14 anos',1],['Idade ≥ 45 anos',-1]]),
    gcs: () => selCard('gcs','Escala de Coma de Glasgow (ECG)','Soma de 3 a 15 pontos',[
      {lbl:'Abertura Ocular',opts:[[4,'4 — Espontânea'],[3,'3 — Ao comando verbal'],[2,'2 — À pressão/dor'],[1,'1 — Ausente']]},
      {lbl:'Resposta Verbal',opts:[[5,'5 — Orientado'],[4,'4 — Confuso'],[3,'3 — Palavras desconexas'],[2,'2 — Sons incompreensíveis'],[1,'1 — Ausente']]},
      {lbl:'Resposta Motora',opts:[[6,'6 — Obedece comandos'],[5,'5 — Localiza estímulo'],[4,'4 — Flexão normal/retirada'],[3,'3 — Flexão anormal (decorticação)'],[2,'2 — Extensão (descerebração)'],[1,'1 — Ausente']]}
    ]),
    heart: () => selCard('heart','HEART Score — Dor Torácica no PS','Risco de MACE em 6 semanas',[
      {lbl:'História (H)',opts:[[0,'Pouco suspeita (0)'],[1,'Moderadamente suspeita (+1)'],[2,'Altamente suspeita (+2)']]},
      {lbl:'ECG (E)',opts:[[0,'Normal (0)'],[1,'Alteração inespecífica (+1)'],[2,'Desvio significativo de ST (+2)']]},
      {lbl:'Idade (A)',opts:[[0,'< 45 anos (0)'],[1,'45–64 anos (+1)'],[2,'≥ 65 anos (+2)']]},
      {lbl:'Fatores de Risco (R)',opts:[[0,'Nenhum (0)'],[1,'1–2 fatores (+1)'],[2,'≥3 fatores ou DAC prévia (+2)']]},
      {lbl:'Troponina (T)',opts:[[0,'≤ LSN (0)'],[1,'1–3× LSN (+1)'],[2,'> 3× LSN (+2)']]}
    ]),
    cha2ds2: () => chkCard('cha2ds2','CHA₂DS₂-VA — Risco Tromboembólico na FA (Diretriz Atualizada)','Auditoria clínica: sexo feminino isolado foi removido (não indica anticoagulação sozinho!)',[
      ['C — Insuficiência cardíaca / disfunção VE (FE ≤40%)',1],
      ['H — Hipertensão arterial',1],
      ['A₂ — Idade ≥ 75 anos',2],
      ['D — Diabetes Mellitus',1],
      ['S₂ — AVC / AIT / Tromboembolismo prévio',2],
      ['V — Doença vascular (IAM prévio, DAP, placa aórtica)',1],
      ['A — Idade 65 a 74 anos',1]
    ]),
    hasbled: () => chkCard('hasbled','HAS-BLED — Risco de Sangramento','Identifica fatores modificáveis (não contraindica anticoagular isoladamente)',[['HAS não controlada (PAS >160)',1],['Disfunção renal (Cr ≥2,26 / diálise)',1],['Disfunção hepática (cirrose / BT >2x + TGO >3x)',1],['AVC prévio',1],['Sangramento prévio ou predisposição',1],['INR lábil (se varfarina)',1],['Idade > 65 anos',1],['Uso de AINE ou antiagregante',1],['Álcool (≥8 doses/sem)',1]]),
    wells_tep: () => chkCard('wells_tep','Critérios de Wells — TEP','Probabilidade pré-teste de Embolia Pulmonar',[['Sinais clínicos de TVP',3],['TEP é o diagnóstico mais provável',3],['FC > 100 bpm',1.5],['Imobilização ≥3d ou cirurgia <4 sem',1.5],['TVP ou TEP prévio',1.5],['Hemoptise',1],['Neoplasia ativa',1]]),
    wells_tvp: () => chkCard('wells_tvp','Critérios de Wells — TVP','Probabilidade pré-teste de TVP',[['Neoplasia ativa',1],['Paresia/paralisia ou imobilização MMII',1],['Acamado ≥3d ou cirurgia maior <12 sem',1],['Dor localizada no trajeto venoso profundo',1],['Edema de todo o membro inferior',1],['Panturrilha >3 cm maior que contralateral',1],['Cacifo restrito à perna sintomática',1],['Veias superficiais colaterais não varicosas',1],['TVP prévia documentada',1],['Diagnóstico alternativo tão ou mais provável',-2]]),
    padua: () => chkCard('padua','Escore de Pádua — Profilaxia TEV Clínico','≥ 4 pontos indica profilaxia farmacológica se sem sangramento',[['Câncer ativo',3],['TEV prévio',3],['Mobilidade reduzida ≥3 dias',3],['Trombofilia conhecida',3],['Trauma/cirurgia ≤1 mês',2],['Idade ≥ 70 anos',1],['IC e/ou Insuficiência respiratória',1],['IAM ou AVCi agudo',1],['Infecção aguda e/ou doença reumatológica',1],['Obesidade (IMC ≥30)',1],['Tratamento hormonal',1]]),
    alvarado: () => chkCard('alvarado','Escore de Alvarado — Apendicite Aguda','Dor em fossa ilíaca direita',[['Dor migratória para FID',1],['Anorexia',1],['Náuseas ou vômitos',1],['Defesa/dor à palpação em FID',2],['Descompressão brusca dolorosa (Blumberg+)',1],['Temperatura ≥ 37,3°C',1],['Leucocitose > 10.000/mm³',2],['Desvio à esquerda (neutrófilos >75%)',1]]),
    child: () => selCard('child','Child-Pugh — Estadiamento da Cirrose','Classifica em A (5–6), B (7–9) e C (10–15)',[
      {lbl:'Bilirrubina Total (mg/dL)',opts:[[1,'< 2,0 (+1)'],[2,'2,0–3,0 (+2)'],[3,'> 3,0 (+3)']]},
      {lbl:'Albumina (g/dL)',opts:[[1,'> 3,5 (+1)'],[2,'2,8–3,5 (+2)'],[3,'< 2,8 (+3)']]},
      {lbl:'INR',opts:[[1,'< 1,7 (+1)'],[2,'1,7–2,3 (+2)'],[3,'> 2,3 (+3)']]},
      {lbl:'Ascite',opts:[[1,'Ausente (+1)'],[2,'Leve / controlada (+2)'],[3,'Moderada a tensa (+3)']]},
      {lbl:'Encefalopatia Hepática',opts:[[1,'Ausente (+1)'],[2,'Grau I–II (+2)'],[3,'Grau III–IV (+3)']]}
    ])
  };

  return `
    <div class="subtabs">
      ${defs.map(c => `<button class="subtab ${cur===c.id?'active':''}" data-subtab="u6_escores:${c.id}">${ctx.esc(c.label)}</button>`).join('')}
    </div>
    ${(builders[cur] || builders.news2)()}`;
}

function recalcActiveScore(id){
  const card = document.getElementById('cc-' + id);
  const el = document.getElementById('res-' + id);
  if (!card || !el) return;
  let sum = 0, maxSingle = 0;
  card.querySelectorAll('.u6-sc-sel').forEach(s => { const v = parseFloat(s.value)||0; sum += v; if (v > maxSingle) maxSingle = v; });
  card.querySelectorAll('.u6-sc-chk:checked').forEach(c => { sum += parseFloat(c.dataset.pts)||0; });

  const setR = (sc, interp, cls) => {
    el.className = 'calc-result ' + cls;
    el.innerHTML = `<div class="cr-score">${sc}</div><div class="cr-interp">${interp}</div>`;
  };

  if (id === 'news2') {
    if (sum >= 7) setR(sum+' pts — ALTO RISCO', 'Avaliação médica imediata / Sala Vermelha + monitorização contínua.', 'high');
    else if (sum >= 5 || maxSingle === 3) setR(sum+' pts — RISCO MODERADO', 'Reavaliação urgente; considerar sepse e monitorização horária.', 'mod');
    else setR(sum+' pts — BAIXO RISCO', 'Vigilância clínica de rotina.', 'low');
  } else if (id === 'qsofa') setR(sum+'/3 pts', sum>=2 ? '⚠️ qSOFA ≥2: alto risco de sepse/mortalidade — acionar pacote 1ª hora!' : 'qSOFA <2 (não exclui sepse isoladamente; avaliar clínica/lactato).', sum>=2?'high':'low');
  else if (id === 'sofa') setR(sum+' pts', sum>=2 ? '⚠️ ΔSOFA ≥2 define disfunção orgânica (Sepsis-3).' : '<2 pts.', sum>=6?'high':(sum>=2?'mod':'low'));
  else if (id === 'curb65') setR(sum+'/5 pts', sum>=3 ? 'PAC Grave — internação / considerar UTI.' : (sum===2 ? 'PAC Moderada — considerar internação hospitalar.' : 'PAC Leve (0–1) — tratamento ambulatorial se SatO₂ ≥92% e aceita VO.'), sum>=3?'high':(sum===2?'mod':'low'));
  else if (id === 'gina') setR(sum+'/4 itens', sum===0 ? 'Asma Bem Controlada.' : (sum<=2 ? 'Asma Parcialmente Controlada — revisar técnica/adesão e avaliar step-up.' : 'Asma Não Controlada — revisar técnica/comorbidades e realizar step-up.'), sum===0?'low':(sum<=2?'mod':'high'));
  else if (id === 'centor') setR(sum+' pts', sum>=4 ? 'Alta probabilidade estreptocócica — considerar ATB ou TR.' : (sum>=2 ? 'Probabilidade intermediária — ideal Teste Rápido / cultura.' : 'Baixa probabilidade — quadro sugestivo viral (apenas sintomáticos).'), sum>=4?'high':(sum>=2?'mod':'low'));
  else if (id === 'gcs') setR(sum+'/15', sum<=8 ? '🚨 Glasgow ≤ 8: Coma / indicação de proteção de via aérea (IOT)!' : (sum<=12 ? 'TCE / Rebaixamento moderado (9–12).' : 'Leve / preservado (13–15).'), sum<=8?'high':(sum<=12?'mod':'low'));
  else if (id === 'heart') setR(sum+'/10 pts', sum>=7 ? 'Alto risco (~50–65% MACE) — internação e estratificação invasiva.' : (sum>=4 ? 'Risco moderado — observação + troponina seriada.' : 'Baixo risco (0–3) — considerar alta se troponina seriada negativa.'), sum>=7?'high':(sum>=4?'mod':'low'));
  else if (id === 'cha2ds2') setR(sum+' pts (CHA₂DS₂-VA)', sum>=2 ? '≥ 2 pts: Anticoagulação oral recomendada (DOAC preferencial ou Varfarina).' : (sum===1 ? '1 pt: Considerar anticoagulação oral individualizando risco/benefício.' : '0 pts: Baixo risco — sem indicação de anticoagulação crônica.'), sum>=2?'high':(sum===1?'mod':'low'));
  else if (id === 'hasbled') setR(sum+' pts', sum>=3 ? '≥ 3 pts: Maior risco hemorrágico — corrigir fatores modificáveis e acompanhar de perto.' : 'Risco hemorrágico baixo/moderado.', sum>=3?'high':'low');
  else if (id === 'wells_tep') setR(sum+' pts', sum>6 ? 'Alta probabilidade — AngioTC de tórax direta.' : (sum>=2 ? 'Probabilidade intermediária — D-dímero ajustado ou AngioTC.' : 'Baixa probabilidade — PERC / D-dímero.'), sum>6?'high':(sum>=2?'mod':'low'));
  else if (id === 'wells_tvp') setR(sum+' pts', sum>=2 ? 'TVP Provável (≥2) — USG Doppler venoso MMII.' : 'TVP Improvável (<2) — solicitar D-dímero.', sum>=2?'high':'low');
  else if (id === 'padua') setR(sum+' pts', sum>=4 ? '≥ 4 pts: Alto risco de TEV — indicar profilaxia farmacológica (Enoxaparina 40mg/d ou HNF se ClCr<30).' : '< 4 pts: Baixo risco — deambulação precoce.', sum>=4?'high':'low');
  else if (id === 'alvarado') setR(sum+'/10 pts', sum>=7 ? 'Alta probabilidade de apendicite — avaliação cirúrgica.' : (sum>=5 ? 'Intermediária — solicitar USG / TC abdome.' : 'Baixa probabilidade (0–4).'), sum>=7?'high':(sum>=5?'mod':'low'));
  else if (id === 'child') {
    const cls = sum<=6 ? ['Child A (5–6 pts — Compensada)','low'] : (sum<=9 ? ['Child B (7–9 pts — Moderada)','mod'] : ['Child C (10–15 pts — Descompensada)','high']);
    setR(cls[0], `Escore total: ${sum} pontos.`, cls[1]);
  }
}

// ===== 5. DILUIÇÕES EV & COMPATIBILIDADE EM Y =====
function renderDiluicoes(ctx){
  const list = window.DILUICOES_DB || [];
  const cat = ctx.subTab.u6_dil || 'all';
  const q = (ctx.STATE.dilFilter || '').toLowerCase();
  const P = ctx.getPed();
  const filtered = list.filter(d => (cat === 'all' || d.cat === cat) && (!q || JSON.stringify(d).toLowerCase().includes(q)));

  return `
    ${ctx.renderPedBar(true)}
    <div class="subtabs">
      <button class="subtab ${cat==='all'?'active':''}" data-subtab="u6_dil:all">Todas (${list.length})</button>
      <button class="subtab ${cat==='ele'?'active':''}" data-subtab="u6_dil:ele">Eletrólitos &amp; Alta Vigilância</button>
      <button class="subtab ${cat==='dva'?'active':''}" data-subtab="u6_dil:dva">DVAs &amp; Antiarrítmicos</button>
      <button class="subtab ${cat==='atb'?'active':''}" data-subtab="u6_dil:atb">Antibióticos EV</button>
      <button class="subtab ${cat==='emerg'?'active':''}" data-subtab="u6_dil:emerg">Emergência Geral</button>
    </div>
    <div class="filter-bar">
      <input type="search" id="u6_dil_q" value="${ctx.esc(ctx.STATE.dilFilter)}" placeholder="Buscar droga ou incompatibilidade (ex.: ceftriaxona, cálcio, bicarbonato, fenitoína, vanco)...">
    </div>
    ${filtered.length ? filtered.map((d, idx) => {
      const pedTxt = d.ped_fn ? (P.hasKg ? d.ped_fn(P) : 'Informe o peso na barra pediátrica acima para calcular a diluição/dose pediátrica.') : '';
      const copyStr = `${d.nome}\nAdulto: ${d.dil_ad}\nTempo: ${d.tempo}${P.hasKg ? `\nPediatria (${ctx.F(P.kg,1)} kg): ${pedTxt}` : ''}\nCompatível: ${d.usar}\nINCOMPATÍVEL: ${d.nao_usar}`;
      return `<div class="dil-card ${d.cat}" id="u6-dil-${idx}">
        <div class="dil-head">
          <div>
            <div class="dil-title">${ctx.esc(d.nome)} <span class="dil-cat">${ctx.esc(d.catLbl)}</span></div>
            <div class="muted"><b>Apresentação:</b> ${ctx.esc(d.apres)}</div>
          </div>
          <button class="btn-copy" onclick="doCopy(${ctx.regCopy(copyStr, d.nome + ' copiado!')})">Copiar</button>
        </div>
        <div class="kv-row kv-grid"><span class="kv-lbl">Indicações:</span><span class="kv-val">${ctx.esc(d.indic)}</span></div>
        <div class="kv-row kv-grid"><span class="kv-lbl">Diluição Adulto:</span><span class="kv-val">${ctx.esc(d.dil_ad)}</span></div>
        <div class="kv-row kv-grid"><span class="kv-lbl">Tempo / Bolus:</span><span class="kv-val"><b>${ctx.esc(d.bolus)}</b> — ${ctx.esc(d.tempo)}</span></div>
        <div class="dil-row">
          <div class="dil-box live"><b class="db-t">Ajuste Ped/Neo${P.hasKg ? ` (${ctx.F(P.kg, P.kg<5?2:1)} kg • ${P.faixa})` : ""}</b>${ctx.esc(pedTxt)}</div>
          <div class="dil-box ok"><b class="db-t">✅ Diluentes Compatíveis</b>${ctx.esc(d.usar)}</div>
          <div class="dil-box no"><b class="db-t">🚫 Incompatibilidades / Proibido</b>${ctx.esc(d.nao_usar)}</div>
        </div>
      </div>`;
    }).join('') : '<div class="card">Nenhuma substância encontrada.</div>'}`;
}

// ===== 6. CENTRAL DE PRESCRIÇÕES PRONTAS (AUDITADAS) =====
function renderPrescricoes(ctx){
  const K = window.KIT || {};
  const validTabs = ['all', 'ped', 'resp', 'clin', 'ist', 'verm'];
  const rawS = ctx.subTab.u6_rx || 'all';
  const s = validTabs.includes(rawS) ? rawS : 'all';
  const P = ctx.getPed();
  const pedList = P.hasKg ? buildAuditedPedRxTemplates(P) : [];
  const susList = K.g1_rx_adulto || [];
  const q = (ctx.STATE.filterText || '').toLowerCase();

  const catLabel = {
    resp: 'Adulto • Resp / ORL / PAC',
    clin: 'Adulto • Clínica / ITU / Dor',
    ist:  'Adulto • ISTs & PEP (PCDT)',
    verm: 'Adulto • Parasitoses (MS)'
  };

  const combined = [];
  if (s === 'all' || s === 'ped') {
    pedList.forEach((x, i) => combined.push({ title: x.title, text: x.text, nota: '', src: 'Pediatria SUS • Ao Vivo', cat: 'ped', id: 'u6-rx-ped-' + i }));
  }
  if (s !== 'ped') {
    susList.forEach((x, i) => {
      const c = x.cat || 'clin';
      if (s === 'all' || s === c) {
        combined.push({ title: x.title, text: x.text, nota: x.nota || '', src: catLabel[c] || 'Adulto SUS / RENAME', cat: 'sus', id: 'u6-rx-sus-' + i });
      }
    });
  }
  const list = combined.filter(x => !q || x.title.toLowerCase().includes(q) || x.text.toLowerCase().includes(q) || (x.nota && x.nota.toLowerCase().includes(q)));

  return `
    <div class="subtabs">
      <button class="subtab ${s==='all'?'active':''}" data-subtab="u6_rx:all">Todas (${pedList.length + susList.length})</button>
      <button class="subtab ${s==='ped'?'active':''}" data-subtab="u6_rx:ped">🧸 Pediatria Ao Vivo (${pedList.length})</button>
      <button class="subtab ${s==='resp'?'active':''}" data-subtab="u6_rx:resp">🫁 Adulto: Resp &amp; PAC (${susList.filter(x=>x.cat==='resp').length})</button>
      <button class="subtab ${s==='clin'?'active':''}" data-subtab="u6_rx:clin">🩺 Adulto: Clínica &amp; ITU (${susList.filter(x=>(x.cat||'clin')==='clin').length})</button>
      <button class="subtab ${s==='ist'?'active':''}" data-subtab="u6_rx:ist">🛡️ Adulto: ISTs &amp; PEP (${susList.filter(x=>x.cat==='ist').length})</button>
      <button class="subtab ${s==='verm'?'active':''}" data-subtab="u6_rx:verm">🔬 Adulto: Parasitoses (${susList.filter(x=>x.cat==='verm').length})</button>
    </div>
    ${(s === 'all' || s === 'ped') ? (ctx.renderPedBar(true) + (!P.hasKg ? `<div class="alert amber" style="margin-top:0;"><strong>🧸 Receitas Pediátricas Ao Vivo:</strong> Informe o <b>Peso</b> e a <b>Idade</b> da criança na barra acima para liberar as 11 receitas pediátricas calculadas em gotas/mL.</div>` : '')) : ''}
    <div class="filter-bar">
      <input type="search" id="u6_rx_q" value="${ctx.esc(ctx.STATE.filterText)}" placeholder="Filtrar receita auditada por condição ou fármaco (ex.: oma, asma, pac, itu, dengue, sífilis, gonorreia, pep, esquistossomose)...">
    </div>
    <div class="rx-grid">
      ${list.length ? list.map(x => `
        <div class="tpl-box" id="${x.id}">
          <div class="tpl-head" style="flex-wrap:wrap;">
            <b>${ctx.esc(x.title)} <span class="tag-sus">${ctx.esc(x.src)}</span></b>
            <div class="tpl-acts">
              <button class="btn-copy" onclick="doCopy(${ctx.regCopy(x.text, x.title + ' copiada!')})">Copiar</button>
              <button class="btn-copy" onclick="doPrintRx(${ctx.regPrint('RECEITUÁRIO MÉDICO', x.text)})">Imprimir</button>
              <button class="btn-outline btn-sm" data-action="send-rx-json" data-src="${ctx.esc(x.title)}" data-items="${ctx.esc(JSON.stringify([x.text]))}">+ Ficha</button>
            </div>
          </div>
          ${x.nota ? `<div class="muted" style="background:var(--zebra);border-left:3px solid var(--banner-bd);padding:6px 9px;border-radius:6px;margin-bottom:8px;font-size:12px;"><strong>💡 Nota Clínica (não sai na impressão):</strong> ${ctx.esc(x.nota)}</div>` : ''}
          <div class="tpl-pre">${ctx.badgeText(x.text)}</div>
        </div>`).join('') : '<div class="card">Nenhuma prescrição encontrada para este filtro.</div>'}
    </div>`;
}

// ===== 7. ATALHOS CRUZADOS & SYNC GOOGLE DRIVE =====
function renderAtalhos(ctx){
  const pending = (ctx.state.patients || []).filter(p => !p.synced).length;
  return `
    <div class="card">
      <h3>☁️ Status Rápido de Prontuários &amp; Google Drive</h3>
      <div class="alert ${pending ? 'amber' : 'green'}">
        <strong>Fichas locais:</strong> ${ctx.state.patients.length} • <strong>Pendentes de envio:</strong> ${pending} • <strong>Último Sync:</strong> ${ctx.esc(ctx.state.sync.lastSync || 'Ainda não sincronizado nesta sessão')}
      </div>
      <div class="btn-row">
        <button class="btn-primary btn-sm" data-action="go-sync">☁️ Abrir Painel Google Drive</button>
        <button class="btn-outline btn-sm" data-action="go-prontuario">📋 Abrir Prontuário / Evolução</button>
        <button class="btn-danger btn-sm" data-action="open-logout-pc">🚪 Encerrar Sessão neste PC</button>
      </div>
    </div>
    <div class="block-title">ATALHOS RÁPIDOS ENTRE UNIDADES</div>
    <div class="grid-2">
      <button class="mod-card red" data-action="u6-jump" data-unit="u4" data-mod="u4_iot_sri"><div class="mod-t">Sala Vermelha: IOT &amp; DVA</div><div class="mod-s">Sequência rápida de intubação e bombas</div></button>
      <button class="mod-card red" data-action="u6-jump" data-unit="u4" data-mod="u4_intox"><div class="mod-t">Intoxicações &amp; Carvão Ativado</div><div class="mod-s">Antídotos Adulto/Ped e semáforo do carvão</div></button>
      <button class="mod-card blue" data-action="u6-jump" data-unit="u2" data-mod="u2_fluido"><div class="mod-t">Fluidoterapia Ped/Neo + VIG</div><div class="mod-s">Holliday isotônico vs trava neonatal SG 10%</div></button>
      <button class="mod-card amber" data-action="u6-jump" data-unit="u3" data-mod="u3_atb_renal"><div class="mod-t">ATB Ajuste Renal (ClCr) &amp; Switch</div><div class="mod-s">Cálculo Cockcroft-Gault ao vivo</div></button>
      <button class="mod-card purple" data-action="u6-jump" data-unit="u3" data-mod="u3_go_calc"><div class="mod-t">Submódulo GO &amp; Pré-Natal</div><div class="mod-s">IG/DPP DUM vs USG, Cartão Gestante e Protocolos</div></button>
      <button class="mod-card green" data-action="u6-jump" data-unit="u5" data-mod="bib_exames"><div class="mod-t">Devolutiva Visual de Exames</div><div class="mod-s">Linhas elásticas com impressão A4 multipágina</div></button>
    </div>`;
}

// ===== ANALISADORES LOCAIS MRPA & HGT =====
function runMrpaAnalysis(ctx){
  const out = document.getElementById('u6_out_mrpa');
  if (!out) return;
  const txt = ctx.STATE.ocrText.mrpa || '';
  const pairs = [];
  const re = /(\d{2,3})\s*[xX\/]\s*(\d{2,3})/g;
  let m;
  while ((m = re.exec(txt)) !== null) {
    const s = parseInt(m[1],10), d = parseInt(m[2],10);
    if (s >= 50 && s <= 270 && d >= 25 && d <= 170) pairs.push([s, d]);
  }
  if (!pairs.length) { out.innerHTML = '<span class="muted">Nenhuma medida válida reconhecida.</span>'; return; }
  const avgS = pairs.reduce((a,b)=>a+b[0],0)/pairs.length;
  const avgD = pairs.reduce((a,b)=>a+b[1],0)/pairs.length;
  const maxS = Math.max(...pairs.map(p=>p[0])), maxD = Math.max(...pairs.map(p=>p[1]));
  const cls = (avgS >= 130 || avgD >= 80) ? 'crit' : ((avgS >= 125 || avgD >= 78) ? 'warn' : 'ok');
  const status = (avgS >= 130 || avgD >= 80) ? 'Acima da meta MRPA (≥130×80 mmHg — Diretriz Brasileira HAS)' : 'Dentro da meta MRPA (<130×80 mmHg)';
  const summary = `MRPA (${pairs.length} medidas): Média ${ctx.R(avgS,0)}×${ctx.R(avgD,0)} mmHg (Pico ${maxS}×${maxD} mmHg) — ${status}.`;
  out.innerHTML = `<div class="lab-pill ${cls}">${ctx.esc(summary)}</div>
    <div class="btn-row"><button class="btn-copy" onclick="doCopy(${ctx.regCopy(summary,'MRPA copiada!')})">📋 Copiar Resumo</button></div>`;
}

function runHgtAnalysis(ctx){
  const out = document.getElementById('u6_out_hgt');
  if (!out) return;
  const nums = ((ctx.STATE.ocrText.hgt || '').match(/\d{2,3}/g) || []).map(Number).filter(n => n >= 20 && n <= 750);
  if (!nums.length) { out.innerHTML = '<span class="muted">Informe os valores de glicemia.</span>'; return; }
  const avg = nums.reduce((a,b)=>a+b,0)/nums.length;
  const hipo = nums.filter(n => n < 70).length;
  const hipoGrave = nums.filter(n => n < 54).length;
  const inRange = nums.filter(n => n >= 70 && n <= 180).length;
  const hiper = nums.filter(n => n > 180).length;
  const tir = ctx.R((inRange / nums.length) * 100, 0);
  const gmi = ctx.F(3.31 + 0.02392 * avg, 1);
  const summary = `Mapa HGT (${nums.length} medidas): Média ${ctx.R(avg,0)} mg/dL (GMI/eA1c ~${gmi}%) | No alvo 70–180: ${tir}% | Hipos (<70): ${hipo}${hipoGrave?` (${hipoGrave} <54!)`:''} | Hipers (>180): ${hiper} | Mín–Máx: ${Math.min(...nums)}–${Math.max(...nums)} mg/dL.`;
  out.innerHTML = `
    <span class="lab-pill ${avg>180||avg<70?'crit':'ok'}">Média: ${ctx.R(avg,0)} mg/dL (eA1c ~${gmi}%)</span>
    <span class="lab-pill ${tir>=70?'ok':'warn'}">No alvo (70–180): ${tir}%</span>
    <span class="lab-pill ${hipo>0?'crit':'ok'}">Hipoglicemias (&lt;70): ${hipo}</span>
    <span class="lab-pill ${hiper>0?'warn':'ok'}">Hiperglicemias (&gt;180): ${hiper}</span>
    <div class="btn-row"><button class="btn-copy" onclick="doCopy(${ctx.regCopy(summary,'Resumo HGT copiado!')})">📋 Copiar Resumo</button></div>`;
}

// ===== HOOKS DO MÓDULO =====
function render(modId, ctx){
  if (modId === 'u6_auditor') return renderAuditor(ctx);
  if (modId === 'u6_leitor_ia') return renderLeitorHub(ctx);
  if (modId === 'u6_catalogo_ex') return renderCatalogoExames(ctx);
  if (modId === 'u6_escores') return renderEscores(ctx);
  if (modId === 'u6_diluicoes') return renderDiluicoes(ctx);
  if (modId === 'u6_prescricoes') return renderPrescricoes(ctx);
  if (modId === 'u6_atalhos') return renderAtalhos(ctx);
  return null;
}

function postRender(modId, ctx){
  if (modId === 'u6_auditor') {
    const sel = document.getElementById('aud_vo_drug');
    if (sel) sel.onchange = () => {
      const box = document.getElementById('aud_vo_custom');
      if (box) box.style.display = sel.value === 'custom' ? 'grid' : 'none';
    };
  }
  if (modId === 'u6_leitor_ia') {
    const mrpaTa = document.getElementById('u6_ta_mrpa');
    if (mrpaTa) { mrpaTa.oninput = () => { ctx.STATE.ocrText.mrpa = mrpaTa.value; runMrpaAnalysis(ctx); }; runMrpaAnalysis(ctx); }
    const hgtTa = document.getElementById('u6_ta_hgt');
    if (hgtTa) { hgtTa.oninput = () => { ctx.STATE.ocrText.hgt = hgtTa.value; runHgtAnalysis(ctx); }; runHgtAnalysis(ctx); }
  }
  if (modId === 'u6_catalogo_ex') {
    const qInp = document.getElementById('u6_cat_q');
    if (qInp) qInp.oninput = () => { ctx.STATE.filterText = qInp.value; ctx.refreshDynamic(); };
  }
  if (modId === 'u6_escores') {
    const cur = ctx.subTab.u6_escores || 'news2';
    document.querySelectorAll('.u6-sc-sel, .u6-sc-chk').forEach(el => {
      el.onchange = () => recalcActiveScore(el.dataset.sc || cur);
    });
    recalcActiveScore(cur);
  }
  if (modId === 'u6_diluicoes') {
    const dq = document.getElementById('u6_dil_q');
    if (dq) dq.oninput = () => { ctx.STATE.dilFilter = dq.value; ctx.refreshDynamic(); };
  }
  if (modId === 'u6_prescricoes') {
    const rq = document.getElementById('u6_rx_q');
    if (rq) rq.oninput = () => { ctx.STATE.filterText = rq.value; ctx.refreshDynamic(); };
  }
}

function handleAction(action, target, ctx){
  const { valN, valS, fmtNum, F, R, esc } = ctx;

  // --- AUDITOR REVERSO: 1. VO ---
  if (action === 'u6-run-audit-vo') {
    const gIn = valN('aud_g'), kgIn = valN('aud_kg');
    if (gIn <= 0 && kgIn <= 0) { ctx.toast('Informe o Peso do paciente (kg ou gramas) no topo do Auditor.'); return true; }
    const kg = gIn > 0 ? gIn / 1000 : kgIn;
    const faixa = valS('aud_faixa');
    const ageMonthsMap = { rn7:0.1, rn28:0.5, lact2:1.5, lact5:4, lact23:12, pre4:36, cri12:96, adol:180 };
    const ageM = ageMonthsMap[faixa] ?? 24;
    const isRN = faixa === 'rn7' || faixa === 'rn28';

    const drugId = valS('aud_vo_drug');
    const qty = valN('aud_vo_qty');
    const intRaw = valS('aud_vo_int');
    const dosesPerDay = intRaw === 'du' ? 1 : (24 / Number(intRaw || 6));

    let d = REV_VO_DB.find(x => x.id === drugId);
    if (drugId === 'custom') {
      d = { id:'custom', nome:'Medicação VO Personalizada', concMgMl: Math.max(0.01, valN('aud_vo_cmgml')), unit:'mL', minDose:valN('aud_vo_cmin'), maxDose:valN('aud_vo_cmax'), nota:'Faixa personalizada informada pelo usuário.' };
    }
    if (!d || qty <= 0) { ctx.toast('Informe uma quantidade válida.'); return true; }

    let unitUsed = valS('aud_vo_unit');
    if (unitUsed === 'auto') unitUsed = d.unit;

    let mgDose = 0;
    if (unitUsed === 'mg') mgDose = qty;
    else if (unitUsed === 'gotas') mgDose = qty * (d.mgPorGota || ((d.concMgMl || 20) / 20));
    else if (unitUsed === 'comp') mgDose = qty * (d.mgPorUnid || 1);
    else mgDose = qty * (d.concMgMl || 1);

    const mgDia = mgDose * dosesPerDay;
    const mgKgDose = mgDose / kg;
    const mgKgDia = mgDia / kg;

    const minD = d.minDose || 0;
    const maxD = (isRN && d.rnMaxDose) ? d.rnMaxDose : (d.maxDose || 9999);
    const maxDay = (isRN && d.rnMaxDia) ? d.rnMaxDia : (d.maxDia || 9999);

    const flags = [];
    let sev = 'green', verdict = '🟢 DOSE ADEQUADA PARA O PESO E IDADE';

    if (d.minMonths && ageM < d.minMonths) {
      sev = 'red';
      flags.push(`🚫 CONTRAINDICADO / EVITAR NESTA IDADE (exige ≥ ${d.minMonths} meses).`);
    }
    if (d.minKg && kg < d.minKg) {
      sev = 'red';
      flags.push(`🚫 CONTRAINDICADO PARA O PESO ATUAL (${F(kg,2)} kg < mínimo ${d.minKg} kg).`);
    }
    if (d.tetoDoseMg && mgDose > d.tetoDoseMg * 1.05) {
      sev = 'red';
      flags.push(`🚨 ESTOUROU O TETO ADULTO POR DOSE (${F(mgDose,0)} mg > máx ${d.tetoDoseMg} mg/dose)!`);
    }
    if (d.tetoDiaMg && mgDia > d.tetoDiaMg * 1.05) {
      sev = 'red';
      flags.push(`🚨 ESTOUROU A DOSE MÁXIMA DIÁRIA (${F(mgDia,0)} mg/dia > teto ${d.tetoDiaMg} mg/dia)!`);
    }
    if (mgKgDose > maxD * 1.08 && (!d.tetoDoseMg || mgDose > d.tetoDoseMg * 0.5)) {
      sev = 'red';
      flags.push(`🚨 SOBREDOSE POR PESO: ${F(mgKgDose,1)} mg/kg/dose (máximo recomendado: ${F(maxD,1)} mg/kg/dose).`);
    } else if (d.maxDia && mgKgDia > maxDay * 1.1) {
      sev = 'red';
      flags.push(`🚨 SOBREDOSE DIÁRIA ACUMULADA: ${F(mgKgDia,1)} mg/kg/dia (máx ${F(maxDay,1)} mg/kg/dia).`);
    } else if (minD && mgKgDose < minD * 0.85 && (!d.tetoDoseMg || mgDose < d.tetoDoseMg * 0.9)) {
      if (sev !== 'red') sev = 'amber';
      flags.push(`⚠️ SUBDOSE POR DOSE: ${F(mgKgDose,1)} mg/kg/dose (mínimo habitual: ${F(minD,1)} mg/kg/dose).`);
    } else if (d.minDia && mgKgDia < d.minDia * 0.85 && (!d.tetoDiaMg || mgDia < d.tetoDiaMg * 0.9)) {
      if (sev !== 'red') sev = 'amber';
      flags.push(`⚠️ SUBDOSE DIÁRIA: ${F(mgKgDia,1)} mg/kg/dia (mínimo habitual: ${F(d.minDia,1)} mg/kg/dia — conferir frequência).`);
    }

    if (sev === 'red') verdict = '🔴 ALERTA DE ERRO / RISCO NA PRESCRIÇÃO';
    else if (sev === 'amber') verdict = '🟡 ATENÇÃO — SUBDOSE OU AJUSTE NECESSÁRIO';

    // Sugestão ideal calculada para o peso
    const idealMidMg = Math.min(d.tetoDoseMg || 99999, kg * ((minD + maxD) / 2));
    let idealStr = `${F(idealMidMg, 1)} mg/dose`;
    if (d.mgPorGota) idealStr += ` (≈ ${R(idealMidMg / d.mgPorGota, 0)} gotas)`;
    else if (d.concMgMl) idealStr += ` (≈ ${F(idealMidMg / d.concMgMl, 1)} mL)`;
    else if (d.mgPorUnid) idealStr += ` (≈ ${F(idealMidMg / d.mgPorUnid, 1)} comp)`;

    document.getElementById('aud_out').innerHTML = `
      <div class="alert ${sev}" style="margin-top:12px;">
        <div style="font-size:16px;font-weight:800;margin-bottom:4px;">${verdict}</div>
        <div><strong>Dose entregue:</strong> <strong>${F(mgKgDose,2)} mg/kg/dose</strong> (${F(mgDose,1)} mg/dose) • <strong>No dia:</strong> <strong>${F(mgKgDia,1)} mg/kg/dia</strong> (${F(mgDia,0)} mg/24h)</div>
        ${flags.length ? `<ul class="tight" style="margin-top:6px;">${flags.map(f=>`<li><strong>${esc(f)}</strong></li>`).join('')}</ul>` : '<div style="margin-top:4px;">✅ Dentro da faixa terapêutica segura e abaixo do teto máximo.</div>'}
        <div style="margin-top:8px;padding-top:8px;border-top:1px solid rgba(0,0,0,.1);font-size:13px;">
          <strong>Referência p/ ${F(kg,2)} kg:</strong> Faixa ${F(minD,1)}–${F(maxD,1)} mg/kg/dose (alvo médio sugerido: <strong>${idealStr}</strong>).<br>
          <span class="muted">${esc(d.nota || '')}</span>
        </div>
      </div>`;
    return true;
  }

  // --- AUDITOR REVERSO: 2. EV / IM ---
  if (action === 'u6-run-audit-ev') {
    const gIn = valN('aud_g'), kgIn = valN('aud_kg');
    if (gIn <= 0 && kgIn <= 0) { ctx.toast('Informe o Peso do paciente (kg ou gramas) no topo do Auditor.'); return true; }
    const kg = gIn > 0 ? gIn / 1000 : kgIn;
    const faixa = valS('aud_faixa');
    const isRN7 = faixa === 'rn7';
    const isRN = isRN7 || faixa === 'rn28';
    const ageMonthsMap = { rn7:0.1, rn28:0.5, lact2:1.5, lact5:4, lact23:12, pre4:36, cri12:96, adol:180 };
    const ageM = ageMonthsMap[faixa] ?? 24;

    const d = REV_EV_DB.find(x => x.id === valS('aud_ev_drug'));
    const qty = valN('aud_ev_qty');
    const unit = valS('aud_ev_unit');
    const intRaw = valS('aud_ev_int');
    const dilMl = valN('aud_ev_dilml');
    if (!d || qty <= 0) { ctx.toast('Informe o valor prescrito.'); return true; }

    const mgDose = unit === 'mL' ? qty * d.concMgMl : qty;
    const intH = intRaw === 'du' ? 24 : Number(intRaw);
    const dosesPerDay = intRaw === 'du' ? 1 : (24 / intH);
    const mgDia = mgDose * dosesPerDay;
    const mgKgDose = mgDose / kg;
    const mgKgDia = mgDia / kg;

    const flags = [];
    let sev = 'green';
    if (d.blockRN && isRN) { sev = 'red'; flags.push('🚫 CONTRAINDICADA NO PERÍODO NEONATAL (≤28 dias)!'); }
    if (d.minMonths && ageM < d.minMonths) { sev = 'red'; flags.push(`🚫 Evitar em < ${d.minMonths} meses.`); }
    if (d.minKg && kg < d.minKg) { sev = 'red'; flags.push(`🚫 Evitar em < ${d.minKg} kg.`); }
    if (isRN7 && d.rnD7MinIntH && intRaw !== 'du' && intH < d.rnD7MinIntH) {
      sev = 'red';
      flags.push(`🚨 INTERVALO CURTO DEMAIS PARA RN ≤7 DIAS: prescrito de ${intH}/${intH}h, mínimo seguro é ${d.rnD7MinIntH}/${d.rnD7MinIntH}h!`);
    } else if (isRN && d.rnMinIntH && intRaw !== 'du' && intH < d.rnMinIntH) {
      sev = 'red';
      flags.push(`🚨 INTERVALO INADEQUADO NO NEONATO: prescrito de ${intH}/${intH}h, recomendado ≥ ${d.rnMinIntH}/${d.rnMinIntH}h!`);
    }
    if (d.tetoDoseMg && mgDose > d.tetoDoseMg * 1.05) {
      sev = 'red';
      flags.push(`🚨 ACIMA DO TETO MÁXIMO POR DOSE (${F(mgDose,1)} mg > máx ${d.tetoDoseMg} mg)!`);
    }
    if (mgKgDose > d.maxDose * 1.1) {
      sev = 'red';
      flags.push(`🚨 SOBREDOSE POR PESO: ${F(mgKgDose,3)} mg/kg/dose (máx ${d.maxDose} mg/kg/dose).`);
    } else if (mgKgDose < d.minDose * 0.85 && (!d.tetoDoseMg || mgDose < d.tetoDoseMg * 0.9)) {
      if (sev !== 'red') sev = 'amber';
      flags.push(`⚠️ SUBDOSE POR PESO: ${F(mgKgDose,3)} mg/kg/dose (mínimo ${d.minDose} mg/kg/dose).`);
    }
    let concStr = '';
    if (dilMl > 0) {
      const finalConc = mgDose / dilMl;
      concStr = ` • <strong>Conc. diluída:</strong> ${F(finalConc,2)} mg/mL`;
      if (d.maxConcMgMl && finalConc > d.maxConcMgMl * 1.05) {
        sev = 'red';
        flags.push(`🚨 DILUIÇÃO MUITO CONCENTRADA: ${F(finalConc,2)} mg/mL (máximo permitido p/ infusão segura: ≤ ${d.maxConcMgMl} mg/mL — diluir em pelo menos ${R(mgDose/d.maxConcMgMl,0)} mL!).`);
      }
    }

    const verdict = sev === 'red' ? '🔴 ERRO / ALERTA CRÍTICO NA PRESCRIÇÃO EV/IM' : (sev === 'amber' ? '🟡 SUBDOSE OU AJUSTE RECOMENDADO' : '🟢 DOSE E INTERVALO ADEQUADOS');
    const idealMinMg = Math.min(d.tetoDoseMg||99999, kg * d.minDose);
    const idealMaxMg = Math.min(d.tetoDoseMg||99999, kg * d.maxDose);

    document.getElementById('aud_out').innerHTML = `
      <div class="alert ${sev}" style="margin-top:12px;">
        <div style="font-size:16px;font-weight:800;margin-bottom:4px;">${verdict}</div>
        <div><strong>Entregue:</strong> <strong>${F(mgKgDose,3)} mg/kg/dose</strong> (${F(mgDose,2)} mg = ${F(mgDose/d.concMgMl,2)} mL da apres.)${intRaw!=='du'?` • <strong>24h:</strong> ${F(mgKgDia,1)} mg/kg/dia`:''}${concStr}</div>
        ${flags.length ? `<ul class="tight" style="margin-top:6px;">${flags.map(f=>`<li><strong>${esc(f)}</strong></li>`).join('')}</ul>` : '<div style="margin-top:4px;">✅ Dose, teto e intervalo compatíveis com o peso e faixa etária.</div>'}
        <div style="margin-top:8px;padding-top:8px;border-top:1px solid rgba(0,0,0,.1);font-size:13px;">
          <strong>Faixa esperada p/ ${F(kg,2)} kg:</strong> ${F(idealMinMg,2)} a ${F(idealMaxMg,2)} mg/dose (${F(idealMinMg/d.concMgMl,2)} a ${F(idealMaxMg/d.concMgMl,2)} mL).<br>
          <span class="muted">${esc(d.nota)}</span>
        </div>
      </div>`;
    return true;
  }

  // --- AUDITOR REVERSO: 3. BOMBAS DE INFUSÃO (BIC) ---
  if (action === 'u6-run-audit-bic') {
    const gIn = valN('aud_g'), kgIn = valN('aud_kg');
    if (gIn <= 0 && kgIn <= 0) { ctx.toast('Informe o Peso do paciente (kg ou gramas) no topo do Auditor.'); return true; }
    const kg = gIn > 0 ? gIn / 1000 : kgIn;
    const d = REV_BIC_DB.find(x => x.id === valS('aud_bic_drug'));
    const amt = valN('aud_bic_amt');
    const vol = Math.max(1, valN('aud_bic_vol'));
    const mlh = valN('aud_bic_mlh');
    if (!d || amt <= 0) { ctx.toast('Preencha a quantidade na bolsa e a vazão.'); return true; }

    let doseVal = 0, concLbl = '', oneMlhVal = 0;
    const flags = [];
    let sev = 'green';

    if (d.factor === 'tig') {
      // amt = % glicose
      doseVal = (mlh * amt) / (6 * kg);
      oneMlhVal = amt / (6 * kg);
      concLbl = `Glicose ${F(amt,1)}% (${F(amt*10,0)} mg/mL)`;
      if (amt > 12.5) flags.push(`⚠️ CONCENTRAÇÃO DE GLICOSE > 12,5% (${F(amt,1)}%): OBRIGATÓRIO ACESSO VENOSO CENTRAL!`);
    } else if (d.factor === 'mcg_kg_min') {
      const concMcgMl = (amt * 1000) / vol;
      doseVal = (concMcgMl * mlh) / (60 * kg);
      oneMlhVal = concMcgMl / (60 * kg);
      concLbl = `${F(concMcgMl,1)} mcg/mL (${F(amt/vol,3)} mg/mL)`;
      if (d.maxPeriphMcgMl && concMcgMl > d.maxPeriphMcgMl * 1.05) {
        flags.push(`⚠️ CONCENTRAÇÃO ELEVADA (${F(concMcgMl,0)} mcg/mL > ${d.maxPeriphMcgMl} mcg/mL): EXIGE ACESSO VENOSO CENTRAL!`);
      }
    } else if (d.factor === 'mcg_direct_kg_min') {
      const concMcgMl = amt / vol;
      doseVal = (concMcgMl * mlh) / (60 * kg);
      oneMlhVal = concMcgMl / (60 * kg);
      concLbl = `${F(concMcgMl,2)} mcg/mL`;
    } else if (d.factor === 'mg_kg_h' || d.factor === 'mcg_kg_h' || d.factor === 'ui_kg_h') {
      const conc = amt / vol;
      doseVal = (conc * mlh) / kg;
      oneMlhVal = conc / kg;
      concLbl = `${F(conc,2)} ${d.unitBolsa}/mL`;
    }

    if (doseVal > d.maxAlert) {
      sev = 'red';
      flags.unshift(`🚨 DOSE ACIMA DO LIMITE DE SEGURANÇA: ${F(doseVal,3)} ${d.outUnit} (teto de alerta: ${d.maxAlert} ${d.outUnit}) — conferir erro de decimal ou diluição!`);
    } else if (doseVal > d.max) {
      sev = 'amber';
      flags.unshift(`⚠️ Acima da faixa habitual (${F(doseVal,3)} > ${d.max} ${d.outUnit}) — confirmar se titulação alta intencional.`);
    } else if (doseVal < d.min * 0.9) {
      sev = 'amber';
      flags.unshift(`⚠️ Abaixo da dose mínima habitual (${F(doseVal,3)} < ${d.min} ${d.outUnit} — subdose ou fase de desmame).`);
    }
    if (sev === 'green' && flags.length) sev = 'amber';

    const mlhMin = oneMlhVal > 0 ? d.min / oneMlhVal : 0;
    const mlhMax = oneMlhVal > 0 ? d.max / oneMlhVal : 0;
    const verdict = sev === 'red' ? '🔴 SOBREDOSE CRÍTICA NA BOMBA DE INFUSÃO' : (sev === 'amber' ? '🟡 ATENÇÃO À FAIXA / VIA DE ACESSO' : '🟢 INFUSÃO DENTRO DA FAIXA TERAPÊUTICA');

    document.getElementById('aud_out').innerHTML = `
      <div class="alert ${sev}" style="margin-top:12px;">
        <div style="font-size:16px;font-weight:800;margin-bottom:4px;">${verdict}</div>
        <div style="font-size:17px;font-weight:800;color:var(--heading);">Dose real: ${F(doseVal,3)} ${d.outUnit}</div>
        <div><strong>Concentração da solução:</strong> ${concLbl} • <strong>Cada 1 mL/h entrega:</strong> ${F(oneMlhVal,3)} ${d.outUnit}</div>
        ${flags.length ? `<ul class="tight" style="margin-top:6px;">${flags.map(f=>`<li><strong>${esc(f)}</strong></li>`).join('')}</ul>` : ''}
        <div style="margin-top:8px;padding-top:8px;border-top:1px solid rgba(0,0,0,.1);font-size:13px;">
          <strong>Vazões equivalentes nesta bolsa p/ ${F(kg,2)} kg:</strong> Faixa ${d.min} a ${d.max} ${d.outUnit} = <strong>${F(mlhMin,2)} mL/h a ${F(mlhMax,2)} mL/h</strong>.<br>
          <span class="muted">${esc(d.nota)}</span>
        </div>
      </div>`;
    return true;
  }

  // --- LEITOR UNIVERSAL & GASOMETRIA NA UNIDADE 6 ---
  function getU6ManualDate(){
    const el = document.getElementById('u6_ex_dt');
    return (el && el.dataset.manual === '1') ? el.value.trim() : '';
  }
  function applyU6Exam(parsed){
    window._lastParsedExam = parsed;
    const dtEl = document.getElementById('u6_ex_dt');
    if (dtEl && parsed && parsed.data && dtEl.dataset.manual !== '1') {
      dtEl.value = parsed.data;
    }
    const fmt = window.EXAM_READER.formatForProntuario(parsed);
    const alerts = window.EXAM_READER.generateAlerts(parsed, ctx);
    window._lastExamAlerts = alerts;
    document.getElementById('u6_ex_wrap').style.display = 'block';
    document.getElementById('u6_ex_out').value = fmt || 'Nenhum exame reconhecido.';
    document.getElementById('u6_ex_alerts').innerHTML = alerts.length
      ? alerts.map(a => `<div class="alert ${a.sev||'amber'}"><strong>${esc(a.title)}</strong>: ${esc(a.msg)}</div>`).join('')
      : '<div class="alert green">✅ Sem pendências ou alertas críticos detectados.</div>';
  }
  if (action === 'u6-parse-raw') {
    const raw = valS('u6_ex_raw');
    if (!raw) { ctx.toast('Cole o texto do exame primeiro.'); return true; }
    applyU6Exam(window.EXAM_READER.parseRawText(raw, getU6ManualDate()));
    ctx.toast('Exames formatados offline!');
    return true;
  }
  if (action === 'u6-ocr-ia') {
    const file = document.getElementById('u6_ex_file')?.files?.[0];
    if (!file) { ctx.toast('Selecione uma foto ou PDF primeiro.'); return true; }
    ctx.toast('Lendo com IA Gemini...');
    window.EXAM_READER.readFileWithGemini(file, ctx.state.sync.apiKey, ctx.CFG.PIN_CODE, getU6ManualDate(), m => ctx.toast(m)).then(obj => {
      applyU6Exam(obj); ctx.toast('Leitura IA concluída!');
    }).catch(e => ctx.toast(e.message));
    return true;
  }
  if (action === 'u6-ocr-local') {
    const file = document.getElementById('u6_ex_file')?.files?.[0];
    if (!file) { ctx.toast('Selecione uma foto ou PDF primeiro.'); return true; }
    window.EXAM_READER.readFileOfflineOCR(file, getU6ManualDate(), m => ctx.toast(m)).then(obj => {
      applyU6Exam(obj); ctx.toast('OCR Local concluído!');
    }).catch(e => ctx.toast(e.message));
    return true;
  }
  if (action === 'u6-copy-ex') { ctx.copyText(valS('u6_ex_out'), 'Exames copiados!'); return true; }
  if (action === 'u6-save-ex') {
    const txt = valS('u6_ex_out');
    if (txt) ctx.addTimeline('Exames Formatados', txt, (window._lastExamAlerts||[]).length ? 'Alerta' : 'Exame');
    return true;
  }
  if (action === 'u6-devol-ex') {
    if (!window._lastParsedExam) { ctx.toast('Formate um exame primeiro.'); return true; }
    window._devolRows = window.EXAM_READER.buildDevolutivaItems(window._lastParsedExam);
    ctx.openModule('u5', 'bib_exames', 'devol');
    return true;
  }

  if (action === 'u6-calc-gaso') {
    if (!valN('u6_g_ph') || !valN('u6_g_pco2') || !valN('u6_g_bic')) { ctx.toast('Informe pH, pCO₂ e HCO₃⁻ para interpretar a gasometria.'); return true; }
    const ph = valN('u6_g_ph'), pco2 = valN('u6_g_pco2'), bic = valN('u6_g_bic');
    const na = valN('u6_g_na'), cl = valN('u6_g_cl'), lac = valN('u6_g_lac'), alb = valN('u6_g_alb') || 4.0;
    const ca = valN('u6_g_ca'), pfRaw = valS('u6_g_pf');

    let prim = 'Equilíbrio ácido-base normal / compensado';
    if (ph < 7.35) prim = (bic < 22 && pco2 > 45) ? 'Acidose Mista (Metabólica + Respiratória)' : (bic < 22 ? 'Acidose Metabólica' : 'Acidose Respiratória');
    else if (ph > 7.45) prim = (bic > 26 && pco2 < 35) ? 'Alcalose Mista (Metabólica + Respiratória)' : (bic > 26 ? 'Alcalose Metabólica' : 'Alcalose Respiratória');

    const ag = na - (cl + bic);
    const agCorr = ag + 2.5 * (4.0 - alb);
    let winterTxt = '';
    if (bic < 22) {
      const wMin = 1.5 * bic + 6, wMax = 1.5 * bic + 10;
      const comp = pco2 < wMin ? 'Alcalose respiratória associada (hiperventilação além do esperado)' : (pco2 > wMax ? 'Acidose respiratória associada (fadiga/retenção de CO₂!)' : 'Compensação respiratória adequada');
      winterTxt = `Winter pCO₂ esperado: ${F(wMin,1)} a ${F(wMax,1)} mmHg → ${comp}.`;
    }
    let deltaRatioTxt = '';
    if (agCorr > 12 && bic < 24) {
      const dr = (agCorr - 12) / Math.max(1, (24 - bic));
      deltaRatioTxt = `Delta/Delta Ratio: ${F(dr,2)} (${dr < 1 ? '<1: Acidose hiperclorêmica associada' : (dr > 2 ? '>2: Alcalose metabólica associada ou retenção prévia de HCO₃' : '1–2: Acidose metabólica de AG elevado pura')}).`;
    }
    const caTxt = ca > 0 ? `Cálcio corrigido p/ Albumina (${alb}): ${F(ca + 0.8*(4.0 - alb), 2)} mg/dL.` : '';
    let pfTxt = '';
    if (pfRaw.includes('/')) {
      const [po, fi] = pfRaw.split('/').map(s => parseFloat(s));
      if (po > 0 && fi > 0) {
        const fioFrac = fi > 1 ? fi / 100 : fi;
        const rel = R(po / fioFrac, 0);
        pfTxt = `Relação PaO₂/FiO₂: ${rel} (${rel < 100 ? 'SDRA Grave' : (rel < 200 ? 'SDRA Moderada' : (rel < 300 ? 'SDRA Leve' : 'Sem hipoxemia tipo SDRA'))}).`;
      }
    }
    const summary = `GASO: pH ${ph} | pCO₂ ${pco2} | HCO₃ ${bic} | Lactato ${lac} → ${prim}. AG: ${F(ag,1)} (corr. Alb: ${F(agCorr,1)} — ${agCorr>12?'ELEVADO':'normal'}). ${winterTxt} ${deltaRatioTxt} ${caTxt} ${pfTxt}`.replace(/\s+/g,' ').trim();

    document.getElementById('u6_out_gaso').innerHTML = `
      <div class="res-box">
        <div class="res-big">${esc(prim)}</div>
        <div><strong>Ânion Gap:</strong> ${F(ag,1)} mEq/L • <strong>AG Corrigido p/ Albumina:</strong> <strong>${F(agCorr,1)} mEq/L</strong> (${agCorr>12?'⚠️ Elevado':'Normal 8–12'})</div>
        ${winterTxt ? `<div><strong>Compensação (Winter):</strong> ${esc(winterTxt)}</div>` : ''}
        ${deltaRatioTxt ? `<div>${esc(deltaRatioTxt)}</div>` : ''}
        ${lac >= 2 ? `<div class="alert ${lac>=4?'red':'amber'}"><strong>Hiperlactatemia (${lac} mmol/L):</strong> avaliar perfusão tecidual / choque / sepse.</div>` : ''}
        ${caTxt ? `<div><strong>${esc(caTxt)}</strong></div>` : ''}
        ${pfTxt ? `<div><strong>${esc(pfTxt)}</strong></div>` : ''}
        <div class="btn-row"><button class="btn-copy" onclick="doCopy(${ctx.regCopy(summary,'Gasometria copiada!')})">📋 Copiar Interpretação</button></div>
      </div>`;
    return true;
  }

  if (action === 'u6-call-ia') {
    const out = document.getElementById('u6_ia_out');
    if (!navigator.onLine) { out.innerHTML = '<div class="alert red">Sem conexão — use as subabas offline ao lado.</div>'; return true; }
    const file = document.getElementById('u6_ia_file')?.files?.[0];
    const tipo = valS('u6_ia_tipo');
    const texto = valS('u6_ia_txt');
    if (!file && !texto) { ctx.toast('Anexe um arquivo ou digite um texto.'); return true; }
    out.innerHTML = '<div class="alert blue">⏳ Consultando IA Gemini via Netlify...</div>';
    const sendReq = async (dataUrl) => {
      try {
        const resp = await fetch('/.netlify/functions/analisar', {
          method:'POST',
          headers:{'Content-Type':'application/json'},
          body: JSON.stringify({ pin: ctx.CFG.PIN_CODE, tipo, texto, arquivo: dataUrl || '', imagem: dataUrl || '' })
        });
        const rawTxt = await resp.text();
        let j = {}; try { j = JSON.parse(rawTxt); } catch(e){}
        if (!resp.ok) {
          const msg = j.erro || (resp.status === 504 ? 'Tempo limite excedido no Netlify (HTTP 504).' : `Falha HTTP ${resp.status} na função do Netlify.`);
          out.innerHTML = `<div class="alert amber">${esc(msg)}</div>`;
          return;
        }
        out.innerHTML = `<div class="ai-resp">${esc(j.resultado || '')}</div>`;
      } catch(e) {
        out.innerHTML = `<div class="alert amber">Função /.netlify/functions/analisar indisponível neste ambiente.</div>`;
      }
    };
    if (file) {
      const r = new FileReader();
      r.onload = () => sendReq(String(r.result));
      r.readAsDataURL(file);
    } else sendReq('');
    return true;
  }

  // --- SACOLA DE PEDIDO DE EXAMES ---
  if (action === 'u6-bag-add') {
    window._examBag = window._examBag || [];
    const nm = target.dataset.name;
    if (nm && !window._examBag.includes(nm)) window._examBag.push(nm);
    ctx.rerender();
    ctx.toast('Adicionado ao pedido!');
    return true;
  }
  if (action === 'u6-bag-clear') { window._examBag = []; ctx.rerender(); return true; }
  if (action === 'u6-bag-copy' || action === 'u6-bag-print') {
    const list = (window._examBag || []).map(x => '• ' + x).join('\n');
    const body = `Solicito a realização dos seguintes exames complementares:\n\n${list}\n\nIndicação clínica: Investigação / acompanhamento clínico.`;
    if (action === 'u6-bag-copy') ctx.copyText(body, 'Pedido copiado!');
    else ctx.printDocument('SOLICITAÇÃO DE EXAMES', body, target.dataset.mode === 'timbrado');
    return true;
  }

  // --- ESCORES ---
  if (action === 'u6-copy-score' || action === 'u6-save-score') {
    const res = document.getElementById('res-' + target.dataset.sc);
    if (!res) return true;
    const txt = `${target.dataset.title}: ${res.innerText.replace(/\n+/g, ' — ').trim()}`;
    if (action === 'u6-copy-score') ctx.copyText(txt, 'Escore copiado!');
    else ctx.addTimeline(target.dataset.title, txt, 'Escore');
    return true;
  }

  // --- ATALHOS ENTRE UNIDADES ---
  if (action === 'u6-jump') {
    ctx.openModule(target.dataset.unit, target.dataset.mod);
    return true;
  }

  return false;
}

function searchItems(){
  const items = [];
  (window.CALC_DEFS || []).forEach(c => {
    items.push({
      kind:'mod', modId:'u6_escores',
      title:`Escore ${c.label} (${c.grp})`,
      snip:'Calculadora clínica MDCalc 100% offline',
      kw:`escore calculadora mdcalc ${c.label} ${c.grp}`.toLowerCase(),
      onSelect(ctx){ ctx.subTab.u6_escores = c.id; ctx.openModule('u6', 'u6_escores'); }
    });
  });
  (window.DILUICOES_DB || []).forEach((d, i) => {
    items.push({
      kind:'mod', modId:'u6_diluicoes', anchor:'u6-dil-'+i,
      title:`Diluição EV — ${d.nome}`,
      snip:d.apres,
      kw:`diluicao compatibilidade y ${d.nome} ${d.indic}`.toLowerCase(),
      onSelect(ctx){ ctx.subTab.u6_dil = 'all'; ctx.STATE.dilFilter = ''; ctx.openModule('u6', 'u6_diluicoes'); }
    });
  });
  return items;
}

if (window.MB_REGISTER) {
  window.MB_REGISTER('u6', { blocks: BLOCKS, render, postRender, handleAction, searchItems });
}
})();
