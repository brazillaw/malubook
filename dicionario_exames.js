/* =========================================================================
   MALUBOOK UNIFICADO — DICIONÁRIO AMPLO DE EXAMES (v5 CALIBRADO)
   - Mais de 360 exames estruturados (Padrão Laboratorial BR / TUSS / LOINC)
   - 16 Grupos: Hematologia, Ferro, Coagulação/Trombofilias, Inflamatórios/Cardio,
     Renal/Eletrólitos, Glicemia/Lipídios, Hepático/Pancreático, Gasometria,
     Tireoide/Paratireoide, Eixo Gonadal/Hipófise/Adrenal, Vitaminas/Metais,
     Monitorização Terapêutica/Toxicologia, Autoimunidade/Celíaca/DM1/Alergia,
     Marcadores Tumorais, Sorologias/TORCHS/ISTs/Vírus, Urina/Fezes,
     Culturas/Microbiologia e Líquidos Cavitários/Citologia/Genética.
   - Extrator Universal de Laudos (captura exames fora da lista com VR do laudo)
   ========================================================================= */
(function(){
'use strict';

// Formato: [sigla, nome, grupo, unit, minIdeal, maxIdeal, regexAliases, cat, notaClinica]
// cat: 'rotina' | 'dif' | 'bt_sub' | 'gaso' | 'soro' | 'urina_fezes' | 'cultura' | 'liquido' | 'cito'
const RAW_DB = [
  // 1. HEMATOLOGIA COMPLETA (26)
  ['HB','Hemoglobina (Hb)','Hematologia','g/dL',11.0,16.5,'hemoglobina(?!(?:\\s+glicada|\\s+a1c|\\s+s\\b|\\s+f\\b|\\s+c\\b|\\s+a2|\\s+corpuscular|\\s+livre))|\\bhb\\b','rotina','Avaliar faixa etária (RN 14–20; lactente fisiológico 9,5–11; criança 11,5–15; adulto M 12–16 / H 13,5–17,5).'],
  ['HT','Hematócrito (Ht)','Hematologia','%',33,49,'hemat[oó]crito|\\bht\\b|\\bhtc\\b','rotina','Atenção à hemoconcentração na Dengue (aumento >10–20% do basal = sinal de alarme).'],
  ['HEM','Hemácias / Eritrócitos','Hematologia','milhões/mm³',3.8,5.8,'hem[aá]cias(?:\\s+totais)?|eritr[oó]citos|\\brbc\\b','rotina','Contagem eritrocitária elevada com VCM baixo sugere traço talassêmico (Índice de Mentzer VCM/Hem < 13).'],
  ['VCM','Volume Corpuscular Médio (VCM)','Hematologia','fL',75,98,'\\bvcm\\b|volume\\s+corpuscular\\s+m[eé]dio','rotina','Microcitose (<75–80): ferropriva, talassemia. Macrocitose (>98–100): B12/folato, RN fisiológico, hipotireoidismo.'],
  ['HCM','Hemoglobina Corpuscular Média (HCM)','Hematologia','pg',25,33,'\\bhcm\\b|hemoglobina\\s+corpuscular\\s+m[eé]dia','rotina','Reduzida nas anemias hipocrômicas.'],
  ['CHCM','Conc. Hb Corpuscular Média (CHCM)','Hematologia','g/dL',31,36,'\\bchcm\\b|concentra[cç][aã]o\s+de\s+hemoglobina\s+corpuscular(?:\s+m[eé]dia)?','rotina','CHCM > 36 g/dL sugere esferocitose hereditária ou crioaglutininas.'],
  ['RDW','RDW (Índice de Anisocitose)','Hematologia','%',11.5,15.0,'\\brdw\\b(?:[\\s-]*cv|[\\s-]*sd)?|coeficiente\s+de\s+varia[cç][aã]o\s+do\s+volume\s+eritrocit[aá]rio','rotina','RDW elevado (>15%) favorece anemia ferropriva frente ao traço talassêmico (RDW normal).'],
  ['RETIC','Reticulócitos (%)','Hematologia','%',0.5,2.2,'reticul[oó]citos(?:\\s+relativos)?|\\bretic\\b','rotina','Diferencia anemias hiperproliferativas (hemólise/sangramento) das hipoproliferativas (carencial/aplasia).'],
  ['RETIC_ABS','Reticulócitos Absolutos','Hematologia','/mm³',25000,100000,'reticul[oó]citos\\s+absolutos','rotina','>100.000/mm³ indica resposta medular regenerativa adequada.'],
  ['ERITROBL','Eritroblastos / Hemácias Nucleadas','Hematologia','/100 leuco',0,0,'eritroblastos|\\bnrbc\\b','rotina','Comuns em RN nos primeiros dias; fora do período neonatal sugerem hemólise intensa, hipóxia ou infiltração medular.'],
  ['LEUCO','Leucócitos Totais','Hematologia','/mm³',4000,13500,'leuc[oó]citos(?:\\s+totais|\\s+globais)?|\\bleuco\\b|\\bwbc\\b','rotina','RN ao nascer pode ter 9.000–30.000/mm³; correlacionar sempre com diferencial e relação I/T.'],
  ['BLASTOS','Blastos','Hematologia','%',0,0,'\\bblastos\\b','dif','Presença no sangue periférico exige hematoscopia urgente e avaliação onco-hematológica.'],
  ['PROMIELO','Promielócitos','Hematologia','%',0,0,'promiel[oó]citos','dif','Precursor granulocítico imaturo (desvio escalonado ou reação leucemoide).'],
  ['MIELO','Mielócitos','Hematologia','%',0,0,'\\bmiel[oó]citos\\b','dif','Granulócito imaturo — entra no numerador da relação I/T neonatal.'],
  ['META','Metamielócitos','Hematologia','%',0,1,'metamiel[oó]citos','dif','Granulócito imaturo — entra no numerador da relação I/T neonatal.'],
  ['BAST','Bastonetes','Hematologia','%',0,5,'bastonetes|bast[oõ]es|\\bbast\\b','dif','Desvio à esquerda quando aumentado; somado aos imaturos compõe a relação I/T.'],
  ['SEG','Segmentados','Hematologia','%',35,70,'segmentados|neutr[oó]filos\\s+segmentados|\\bseg\\b','dif','Crianças entre 4 dias e 4 anos têm predomínio fisiológico de linfócitos sobre segmentados.'],
  ['NEUT_ABS','Neutrófilos Absolutos (ANC)','Hematologia','/mm³',1500,8000,'neutr[oó]filos\\s+(?:totais|absolutos)|\\banc\\b','rotina','Neutropenia grave < 500/mm³ (febre neutropênica = emergência infecciosa).'],
  ['LINF','Linfócitos Típicos','Hematologia','%',20,55,'linf[oó]citos(?:\\s+t[ií]picos)?|\\blinf\\b(?!\\s*at[ií]p)','dif','Linfocitose acentuada pensar em coqueluche, viroses (EBV/CMV/adenovírus).'],
  ['LINF_ATIP','Linfócitos Atípicos / Reativos','Hematologia','%',0,2,'linf[oó]citos\\s+(?:at[ií]picos|reativos)','dif','>10% clássico de síndrome mono-like (EBV, CMV, Toxoplasmose, HIV agudo, Dengue).'],
  ['MONO','Monócitos','Hematologia','%',2,10,'mon[oó]citos|\\bmono\\b','dif','Monocitose comum na fase de recuperação medular, TB, sífilis e EBV.'],
  ['EOS','Eosinófilos','Hematologia','%',0,5,'eosin[oó]filos|\\beos\\b','dif','Elevados em atopia/asma, parasitoses invasivas (helmintos), alergia medicamentosa/DRESS e Chlamydia no lactente.'],
  ['BASO','Basófilos','Hematologia','%',0,2,'bas[oó]filos|\\bbaso\\b','dif','Basofilia persistente investigar síndromes mieloproliferativas.'],
  ['I/T','Relação I/T (Imaturos/Totais)','Hematologia','',0,0.19,'rela[cç][aã]o\\s+i\\/t|\\bi\\/t\\b','dif','No RN, relação I/T ≥ 0,20 pontua para sepse neonatal (Escore de Rodwell).'],
  ['PLAQ','Plaquetas','Hematologia','/mm³',150000,450000,'(?:total\\s+de\\s+|contagem\\s+de\\s+)?plaquetas|\\bplaq\\b|\\bplt\\b','rotina','<50.000 risco de sangramento; <20.000 risco espontâneo; >450.000 trombocitose reacional (ferropriva, Kawasaki, infecção).'],
  ['VPM','Volume Plaquetário Médio (VPM)','Hematologia','fL',7.2,11.5,'\\bvpm\\b|\\bmpv\\b|volume\\s+plaquet[aá]rio(?:\\s+m[eé]dio)?','rotina','VPM alto sugere destruição periférica (PTI); VPM muito baixo pensar em Wiskott-Aldrich.'],
  ['G6PD','G6PD (Glicose-6-Fosfato Desidrogenase)','Hematologia','U/g Hb',6.0,20.0,'\\bg6pd\\b|glicose[\\s-]*6[\\s-]*fosfato','rotina','Colher fora da crise hemolítica aguda (reticulócitos jovens podem mascarar deficiência!).'],
  ['HAPTO','Haptoglobina','Hematologia','mg/dL',30,200,'haptoglobina','rotina','Consumida (<25 mg/dL) na hemólise intravascular e extravascular significativa.'],
  ['HB_LIVRE','Hemoglobina Livre no Plasma','Hematologia','mg/dL',0,5,'hemoglobina\\s+livre','rotina','Elevada na hemólise intravascular.'],
  ['ELETRO_HB','Eletroforese de Hemoglobina / HPLC','Hematologia','',null,null,'eletroforese\\s+de\\s+hemoglobina|perfil\\s+hemoglob[ií]nico|\\bhplc\\s+hb\\b','cito','Diagnóstico de doença falciforme (HbSS, HbSC, S-beta) e talassemias.'],
  ['FRAG_OSM','Fragilidade Osmótica Eritrocitária','Hematologia','',null,null,'fragilidade\\s+osm[oó]tica','cito','Aumentada na esferocitose hereditária (teste de EMA por citometria é mais sensível).'],
  ['COOMBS_D','Teste de Coombs Direto (TAD)','Hematologia','',null,null,'coombs\\s+direto|antiglobulina\\s+direto|\\btad\\b','soro','Positivo na anemia hemolítica autoimune e doença hemolítica perinatal (Rh/ABO).'],
  ['COOMBS_I','Teste de Coombs Indireto (PAI)','Hematologia','',null,null,'coombs\\s+indireto|pesquisa\\s+de\\s+anticorpos\\s+irregulares|\\bpai\\b','soro','Rastreio de aloimunização materna em gestantes Rh negativo.'],

  // 2. METABOLISMO DO FERRO (6)
  ['FERRO','Ferro Sérico','Metabolismo do Ferro','mcg/dL',50,170,'ferro\\s+s[eé]rico|\\bferro\\b(?:\\s*,\\s*soro)?(?!\\s*(?:elementar|quelato|polimalt|sulfato|oral|gotas|capacidade|liga[cç][aã]o|medular))','rotina','Varia com dieta e ritmo circadiano; interpretar sempre junto à ferritina e IST.'],
  ['FERRITINA','Ferritina Sérica','Metabolismo do Ferro','ng/mL',20,200,'ferritina','rotina','<12–15 ng/mL em <5a ou <15–30 em maiores confirma ferropenia. Proteína de fase aguda (checar PCR!).'],
  ['TRANSF','Transferrina','Metabolismo do Ferro','mg/dL',200,360,'\\btransferrina\\b(?!.*satura|.*receptor)','rotina','Eleva-se na deficiência de ferro e reduz na inflamação crônica/desnutrição.'],
  ['CTLF','Capacidade Total Ligação Ferro (CTLF/TIBC)','Metabolismo do Ferro','mcg/dL',250,450,'\\bctlf\\b|\\btibc\\b|capacidade\\s+total\\s+de\\s+liga[cç][aã]o\\s+do\\s+ferro','rotina','Aumentada (>400) na anemia ferropriva.'],
  ['IST','Índice Saturação de Transferrina (IST)','Metabolismo do Ferro','%',20,50,'satura[cç][aã]o\\s+d[ae]\\s+transferrina|\\bist\\b','rotina','<16–20% indica suprimento insuficiente de ferro para eritropoiese; >45–50% investigar sobrecarga/hemocromatose.'],
  ['STFR','Receptor Solúvel de Transferrina (sTfR)','Metabolismo do Ferro','mg/L',0.8,1.8,'receptor\\s+sol[uú]vel\\s+de\\s+transferrina|\\bstfr\\b','rotina','Eleva-se na ferropenia real mesmo na presença de inflamação crônica.'],

  // 3. COAGULAÇÃO & TROMBOFILIAS (19)
  ['TAP','Tempo de Protrombina (TP / TAP)','Coagulação','s',10,14,'tempo\\s+de\\s+protrombina|\\btap\\b','rotina','Avalia via extrínseca (Fator VII) e comum (X, V, II, fibrinogênio); sensível a varfarina e deficiência de Vitamina K.'],
  ['ATIV_TP','Atividade de Protrombina','Coagulação','%',70,120,'atividade\\s+de\\s+protrombina','rotina','Normal entre 70% e 120%.'],
  ['INR','INR / RNI','Coagulação','',0.8,1.2,'\\binr\\b|\\brni\\b','rotina','Alvo terapêutico habitual na anticoagulação com varfarina: 2,0 a 3,0.'],
  ['TTPA','TTPa / KTTP','Coagulação','s',24,36,'\\bttpa\\b|\\bkttp\\b|tromboplastina\\s+parcial\\s+ativada','rotina','Avalia via intrínseca (VIII, IX, XI, XII); monitoriza Heparina Não Fracionada (HNF).'],
  ['REL_TTPA','Relação TTPa (P/N)','Coagulação','',0.8,1.25,'rela[cç][aã]o\\s+ttpa','rotina','Alvo em HNF plena geralmente 1,5 a 2,5x o controle.'],
  ['TT','Tempo de Trombina (TT)','Coagulação','s',14,21,'tempo\\s+de\\s+trombina','rotina','Alargado na presença de heparina, dabigatrana, hipofibrinogenemia ou PDFs.'],
  ['FIBRINO','Fibrinogênio (Clauss)','Coagulação','mg/dL',200,400,'fibrinog[eê]nio','rotina','<100 mg/dL na CIVD/hemorragia obstétrica grave (DPP) indica reposição de crioprecipitado.'],
  ['DDIMERO','D-Dímero','Coagulação','ng/mL',0,500,'d[\\s-]*d[ií]meros?|\\bddim\\b','rotina','Alto valor preditivo negativo para TVP/TEP em baixa/intermediária probabilidade; ajuste por idade >50a (idade × 10).'],
  ['ANTI_XA','Atividade Anti-Fator Xa','Coagulação','UI/mL',null,null,'anti[\\s-]*(?:fator\\s*)?xa','rotina','Monitorização de Enoxaparina em RN/crianças, gestantes, obesos extremos e DRC (pico 4h: 0,5–1,0 UI/mL).'],
  ['FATOR_V','Fator V da Coagulação','Coagulação','%',70,150,'fator\\s+v\\b(?!\\s*leiden)','rotina','Útil para diferenciar insuficiência hepática (Fator V baixo) de deficiência de Vit K (Fator V normal, VII baixo).'],
  ['FATOR_VII','Fator VII da Coagulação','Coagulação','%',60,150,'fator\\s+vii\\b','rotina','Fator de menor meia-vida (primeiro a alterar na deficiência de Vit K e hepatopatia aguda).'],
  ['FATOR_VIII','Fator VIII da Coagulação','Coagulação','%',50,150,'fator\\s+viii\\b','rotina','Reduzido na Hemofilia A e Doença de von Willebrand.'],
  ['FATOR_IX','Fator IX da Coagulação','Coagulação','%',50,150,'fator\\s+ix\\b','rotina','Reduzido na Hemofilia B.'],
  ['FATOR_VW','Fator de von Willebrand (Antígeno / Ristocetina)','Coagulação','%',50,160,'von\\s+willebrand|cofator\\s+ristocetina','rotina','Distúrbio hereditário mais comum da hemostasia primária.'],
  ['AT_III','Antitrombina III Funcional','Coagulação','%',80,120,'antitrombina','rotina','Trombofilia hereditária ou adquirida (síndrome nefrótica, cirrose, uso prolongado de heparina).'],
  ['PROT_C','Proteína C Funcional','Coagulação','%',70,140,'prote[ií]na\\s+c\\s+(?:funcional|coagula)','rotina','Trombofilia hereditária (dosar fora da fase aguda e sem uso de varfarina).'],
  ['PROT_S','Proteína S Livre','Coagulação','%',65,140,'prote[ií]na\\s+s\\s+(?:livre|funcional)','rotina','Reduz fisiologicamente na gestação e uso de estrogênio.'],
  ['FV_LEIDEN','Mutação Fator V de Leiden','Coagulação','',null,null,'fator\\s+v\\s+(?:de\\s+)?leiden','cito','Pesquisa genética de resistência à proteína C ativada.'],
  ['PROTROMB_MUT','Mutação G20210A da Protrombina','Coagulação','',null,null,'g20210a|muta[cç][aã]o\\s+da\\s+protrombina','cito','Pesquisa molecular de trombofilia hereditária.'],

  // 4. INFLAMATÓRIOS, CARDÍACOS & MUSCULARES (13)
  ['PCR','Proteína C Reativa (PCR)','Inflamatórios & Cardio','mg/dL',0,0.5,'prote[ií]na\\s+c[\\s-]*reativa(?:\\s+ultrassens[ií]vel)?|\\bpcr\\b(?!\\s*[-:]?\\s*(?:cmv|covid|influenza|vsr|sars|hsv|hiv|tb|painel|liquor|quant|qualit|tempo\\s+real))','rotina','Atenção à unidade do laboratório: alguns expressam em mg/L (VR < 5 mg/L) e outros em mg/dL (VR < 0,5 mg/dL).'],
  ['VHS','VHS (1ª hora)','Inflamatórios & Cardio','mm/h',0,15,'\\bvhs\\b|hemossedimenta[cç][aã]o','rotina','Sobe e cai mais lentamente que a PCR; útil em Kawasaki, febre reumática, osteomielite e arterite.'],
  ['PROCAL','Procalcitonina (PCT)','Inflamatórios & Cardio','ng/mL',0,0.5,'procalcitonina|\\bpct\\b','rotina','<0,25 baixa prob. bacteriana; >0,5–2,0 sugere infecção bacteriana sistêmica/sepse; guia descalonamento de ATB.'],
  ['IL6','Interleucina-6 (IL-6)','Inflamatórios & Cardio','pg/mL',0,7,'interleucina[\\s-]*6|\\bil[\\s-]*6\\b','rotina','Marcador precoce em sepse neonatal e tempestade inflamatória.'],
  ['ALFA1_GLICO','Alfa-1 Glicoproteína Ácida','Inflamatórios & Cardio','mg/dL',50,120,'alfa[\\s-]*1[\\s-]*glicoprote[ií]na','rotina','Proteína de fase aguda usada na atividade de febre reumática e DII.'],
  ['TROPO_I','Troponina I / T Ultrassensível','Inflamatórios & Cardio','ng/L',0,14,'troponina','rotina','Avaliar curva 0h/1h ou 0h/3h (delta) acima do percentil 99 do kit.'],
  ['CKMB','CK-MB Massa / Atividade','Inflamatórios & Cardio','ng/mL',0,5,'ck[\\s-]*mb','rotina','Menos específica que troponina; útil em reinfarto precoce se troponina indisponível.'],
  ['CPK','CPK Total (Creatinofosfoquinase)','Inflamatórios & Cardio','U/L',30,200,'\\bcpk\\b|creatinofosfoquinase|creatina\\s+quinase(?:\\s+total)?','rotina','>1.000–5.000 U/L na rabdomiólise, miosite viral aguda benigna da infância (panturrilhas) e acidente crotálico.'],
  ['MIOGLOB','Mioglobina Sérica','Inflamatórios & Cardio','ng/mL',0,90,'mioglobina(?:\\s+s[eé]rica)?','rotina','Marcador precoce de lesão muscular / rabdomiólise.'],
  ['BNP','BNP (Peptídeo Natriurético Tipo B)','Inflamatórios & Cardio','pg/mL',0,100,'\\bbnp\\b(?!.*pro)','rotina','<100 pg/mL torna IC agudamente descompensada improvável na dispneia aguda.'],
  ['NTPROBNP','NT-proBNP','Inflamatórios & Cardio','pg/mL',0,300,'nt[\\s-]*pro[\\s-]*bnp','rotina','<300 pg/mL exclui IC aguda; pontos de corte para inclusão sobem com idade (>450 <50a; >900 50–75a; >1800 >75a).'],
  ['LDH','Desidrogenase Láctica (DHL / LDH)','Inflamatórios & Cardio','U/L',120,250,'\\bldh\\b|\\bdhl\\b|desidrogenase\\s+l[aá]ctica','rotina','Elevada em hemólise (HELLP, AHAI, falciforme), lise tumoral, linfomas e pneumocistose.'],
  ['ALDOLASE','Aldolase','Inflamatórios & Cardio','U/L',1.0,7.6,'aldolase','rotina','Complementar na investigação de miopatias inflamatórias (dermatomiosite juvenil).'],

  // 5. FUNÇÃO RENAL & ELETRÓLITOS SÉRICOS (16)
  ['CR','Creatinina Sérica','Renal & Eletrólitos','mg/dL',0.3,1.2,'creatinina\\s+s[eé]rica|\\bcreatinina\\b(?!\\s+urin)|\\bcr\\b','rotina','Em lactentes/crianças pequenas o normal é 0,2–0,5 mg/dL (0,8 mg/dL em lactente já pode ser LRA!).'],
  ['UR','Ureia Sérica','Renal & Eletrólitos','mg/dL',15,45,'ur[eé]ia(?:\\s+s[eé]rica)?|\\bur\\b','rotina','Relação Ureia/Creatinina > 40 sugere azotemia pré-renal, desidratação, HDA ou uso de corticoide.'],
  ['TFGE','TFG Estimada (CKD-EPI / Schwartz)','Renal & Eletrólitos','mL/min/1,73m²',60,140,'ritmo\\s+de\\s+filtra[cç][aã]o|filtra[cç][aã]o\\s+glomerular|\\btfge?\\b|\\begfr\\b','rotina','Pediatria: Fórmula de Schwartz à beira do leito = 0,413 × Estatura(cm) / Cr.'],
  ['CIST_C','Cistatina C','Renal & Eletrólitos','mg/L',0.5,1.0,'cistatina\\s+c','rotina','Independe da massa muscular (útil em desnutridos, hepatopatas e paralisia cerebral).'],
  ['NA','Sódio Sérico (Na⁺)','Renal & Eletrólitos','mEq/L',135,145,'s[oó]dio\\s+s[eé]rico|\\bs[oó]dio\\b(?!\\s+urin)|\\bna\\+?\\b','rotina','Na hiperglicemia, corrigir: Na corrigido = Na medido + 1,6 × [(Glicemia − 100)/100].'],
  ['K','Potássio Sérico (K⁺)','Renal & Eletrólitos','mEq/L',3.5,5.2,'pot[aá]ssio\\s+s[eé]rico|\\bpot[aá]ssio\\b(?!\\s+urin)|\\bk\\+?\\b','rotina','Amostra hemolisada eleva falsamente o K+ (conferir ECG antes de medidas agressivas se assintomático).'],
  ['CL','Cloreto Sérico (Cl⁻)','Renal & Eletrólitos','mEq/L',98,107,'cloretos?\\s+s[eé]ricos?|\\bcloro\\s+s[eé]rico\\b|\\bcl-?\\b(?!\\s*cr)','rotina','Necessário para cálculo do Ânion Gap: AG = Na − (Cl + HCO3) [normal 8–12].'],
  ['CA','Cálcio Total','Renal & Eletrólitos','mg/dL',8.5,10.5,'c[aá]lcio\\s+total|\\bc[aá]lcio\\s+s[eé]rico\\b|\\bca\\b(?!\\s*(?:125|19|15|72|i[oô]nico|urin))','rotina','Corrigir pela albumina: Ca corr = Ca total + 0,8 × (4,0 − Albumina).'],
  ['CAI','Cálcio Iônico / Ionizado','Renal & Eletrólitos','mmol/L',1.12,1.32,'c[aá]lcio\\s+i[oô]nico|c[aá]lcio\\s+[il]onizado|\\bcai\\b','rotina','Fração biologicamente ativa; alcalose reduz o Ca iônico livre (parestesias/tetania).'],
  ['MG','Magnésio Sérico (Mg²⁺)','Renal & Eletrólitos','mg/dL',1.7,2.5,'magn[eé]sio(?:\\s*\\(\\s*mg\\s*\\))?(?:\\s+s[eé]rico)?','rotina','Hipomagnesemia causa hipocalemia e hipocalcemia refratárias e Torsades de Pointes.'],
  ['FOSFORO','Fósforo Sérico (PO₄)','Renal & Eletrólitos','mg/dL',2.5,6.0,'f[oó]sforo(?:\\s+s[eé]rico|\\s+inorg[aâ]nico)?|\\bpo4\\b','rotina','Mais elevado fisiologicamente em RN e crianças (4,0–7,0 mg/dL); cai na Síndrome de Realimentação e DMO do prematuro.'],
  ['AC_URICO','Ácido Úrico Sérico','Renal & Eletrólitos','mg/dL',2.5,7.0,'[aá]cido\\s+[uú]rico(?:\\s+s[eé]rico)?','rotina','Eleva-se na gota, síndrome de lise tumoral e pré-eclâmpsia.'],
  ['OSM_S','Osmolaridade Sérica','Renal & Eletrólitos','mOsm/kg',275,295,'osmola[lr]idade\\s+s[eé]rica','rotina','Calculada = 2×Na + (Glicose/18) + (Ureia/6). Gap osmolar >10 sugere intoxicação por álcoois.'],
  ['B2_MICRO','Beta-2 Microglobulina','Renal & Eletrólitos','mg/L',0.8,2.4,'beta[\\s-]*2[\\s-]*microglobulina','rotina','Marcador de função tubular e carga tumoral em mieloma/linfomas.'],
  ['COBRE_U','Cobre Urinário 24h','Renal & Eletrólitos','mcg/24h',0,60,'cobre\\s+urin[aá]rio','urina_fezes','Elevado (>100 mcg/24h) na Doença de Wilson.'],
  ['FENA','Fração de Excreção de Sódio (FENa)','Renal & Eletrólitos','%',0,1.0,'fra[cç][aã]o\\s+de\\s+excre[cç][aã]o\\s+de\\s+s[oó]dio|\\bfena\\b','rotina','<1% sugere LRA pré-renal; >2% sugere NTA (usar FEUreia <35% se em uso de diurético).'],

  // 6. GLICEMIA, METABOLISMO & PERFIL LIPÍDICO (19)
  ['GLIC','Glicemia de Jejum','Glicemia & Lipídios','mg/dL',70,99,'glicemia(?:\\s+de\\s+jejum)?|\\bglicose\\b(?:\\s+(?:s[eé]rica|plasm[aá]tica|de\\s+jejum|jejum))?(?!\\s*(?:6[\\s-]*fosfato|urin|no\\s+l[ií]quor|lcr))|\\bglic\\b','rotina','Jejum: normal <100 (gestante <92); pré-DM 100–125; DM ≥126 mg/dL.'],
  ['GLIC_POS','Glicemia Pós-Prandial (2h)','Glicemia & Lipídios','mg/dL',70,139,'glicemia\\s+p[oó]s[\\s-]*prandial','rotina','Meta geral pós-prandial no diabetes < 180 mg/dL (gestante 1h <140 / 2h <120).'],
  ['TOTG_0','TOTG 75g — Basal (0 min)','Glicemia & Lipídios','mg/dL',70,91,'totg[^\\n]{0,20}(?:jejum|basal|0\\s*min)','rotina','Gestante (DMG MS/FEBRASGO): alterado se Jejum ≥ 92 mg/dL.'],
  ['TOTG_60','TOTG 75g — 60 min (1h)','Glicemia & Lipídios','mg/dL',70,179,'totg[^\\n]{0,20}(?:60\\s*min|1\\s*h)','rotina','Gestante (DMG): alterado se 1h ≥ 180 mg/dL.'],
  ['TOTG_120','TOTG 75g — 120 min (2h)','Glicemia & Lipídios','mg/dL',70,139,'totg[^\\n]{0,20}(?:120\\s*min|2\\s*h)','rotina','Gestante (DMG): ≥ 153 mg/dL | Adulto não gestante: 140–199 intolerância; ≥ 200 DM.'],
  ['HBA1C','Hemoglobina Glicada (HbA1c)','Glicemia & Lipídios','%',4.0,5.6,'hemoglobina\\s+glicada|\\bhba1c\\b|\\ba1c\\b','rotina','Normal <5,7%; Pré-DM 5,7–6,4%; DM ≥6,5%. Meta DM1 pediátrico e DM2 geral <7,0%.'],
  ['FRUTOSAM','Frutosamina','Glicemia & Lipídios','mcmol/L',200,285,'frutosamina','rotina','Reflete glicemia das últimas 2–3 semanas; útil em hemoglobinopatias onde HbA1c é imprecisa.'],
  ['INSULINA','Insulina Basal','Glicemia & Lipídios','mcUI/mL',2.0,20.0,'insulina(?:\\s+basal|\\s+jejum|\\s+s[eé]rica|,\\s*soro)?(?!\\s*(?:anti|anticorpo|regular|nph|glargina|lispro|asparte|degludeca))','rotina','Não é critério diagnóstico isolado de resistência insulínica na infância/puberdade.'],
  ['HOMA_IR','Índice HOMA-IR','Glicemia & Lipídios','',0,2.7,'homa[\\s-]*ir','rotina','Calculado = (Glicemia mmol/L × Insulina) / 22,5.'],
  ['PEP_C','Peptídeo C','Glicemia & Lipídios','ng/mL',0.9,4.0,'pept[ií]deo\\s+c','rotina','Baixo/indetectável no DM1; normal/alto no DM2 e hiperinsulinismo endógeno.'],
  ['BETA_OHB','Beta-Hidroxibutirato (Cetonemia)','Glicemia & Lipídios','mmol/L',0,0.5,'beta[\\s-]*hidroxibutirato|cetonemia','rotina','≥3,0 mmol/L compatível com Cetoacidose Diabética (CAD); <0,6 indica resolução da cetose.'],
  ['CT','Colesterol Total','Glicemia & Lipídios','mg/dL',0,170,'colesterol\\s+total|\\bct\\b','rotina','Pediatria (SBP): desejável <170 mg/dL (adulto <190 mg/dL).'],
  ['HDL','Colesterol HDL','Glicemia & Lipídios','mg/dL',45,120,'colesterol\\s+hdl|hdl[\\s-]*colesterol|\\bhdl\\b','rotina','Pediatria: desejável >45 mg/dL (adulto >40 mg/dL).'],
  ['LDL','Colesterol LDL','Glicemia & Lipídios','mg/dL',0,110,'colesterol\\s+ldl|ldl[\\s-]*colesterol|\\bldl\\b','rotina','Pediatria: desejável <110 mg/dL; LDL ≥190 (ou ≥160 c/ HF) suspeitar de Hipercolesterolemia Familiar.'],
  ['VLDL','Colesterol VLDL','Glicemia & Lipídios','mg/dL',0,30,'colesterol\\s+vldl|\\bvldl\\b','rotina','Estimado por TG/5 quando TG < 400 mg/dL.'],
  ['NAO_HDL','Colesterol Não-HDL','Glicemia & Lipídios','mg/dL',0,130,'colesterol\\s+n[aã]o[\\s-]*hdl','rotina','Pediatria: desejável <120–123 mg/dL.'],
  ['TG','Triglicérides / Triglicerídeos','Glicemia & Lipídios','mg/dL',0,130,'triglic[eé]rides|triglicer[ií]deos|\\btg\\b','rotina','Pediatria jejum: <75 (0–9a) e <90 (10–19a); Adulto <150. TG >500–1000 mg/dL risco de pancreatite aguda!'],
  ['APOA1','Apolipoproteína A-I','Glicemia & Lipídios','mg/dL',110,200,'apolipoprote[ií]na\\s+a[\\s-]*[1i]|\\bapo\\s*a1\\b','rotina','Principal apoproteína do HDL.'],
  ['APOB','Apolipoproteína B','Glicemia & Lipídios','mg/dL',40,100,'apolipoprote[ií]na\\s+b|\\bapo\\s*b\\b','rotina','Reflete número total de partículas aterogênicas.'],
  ['LPA','Lipoproteína (a) — Lp(a)','Glicemia & Lipídios','mg/dL',0,30,'lipoprote[ií]na\\s*\\(a\\)|\\blp\\(a\\)\\b','rotina','Fator genético independente de risco cardiovascular (>50 mg/dL ou >125 nmol/L = alto risco).'],

  // 7. HEPÁTICO, BILIAR, PANCREÁTICO & PROTEÍNAS (18)
  ['TGO','TGO / AST','Hepático & Pancreático','U/L',5,40,'\\btgo\\b|\\bast\\b|transaminase\\s+oxalac[eé]tica|aspartato\\s+amino\\s*transferase','rotina','Presente no fígado, músculo esquelético, coração e hemácias (TGO isolada alta checar CPK e hemólise).'],
  ['TGP','TGP / ALT','Hepático & Pancreático','U/L',5,41,'\\btgp\\b|\\balt\\b|transaminase\\s+pir[uú]vica|alanina\\s+amino\\s*transferase','rotina','Mais específica de lesão hepatocelular que a TGO.'],
  ['GGT','Gama-GT (GGT)','Hepático & Pancreático','U/L',5,50,'gama[\\s-]*gt|gama[\\s-]*glutamil|\\bggt\\b','rotina','Fisiologicamente mais alta no RN; eleva-se em colestase (atresia biliar), álcool e indutores enzimáticos.'],
  ['FA','Fosfatase Alcalina (FA)','Hepático & Pancreático','U/L',40,380,'fosfatase\\s+alcalina','rotina','Fisiologicamente 2–3x maior em crianças/estirão puberal; >900–1000 U/L em RNPT sugere Doença Metabólica Óssea.'],
  ['BT','Bilirrubina Total','Hepático & Pancreático','mg/dL',0.1,1.2,'bilirrubina\\s+total|\\bbt\\b','rotina','No RN cruzar sempre com horas de vida e IG nas curvas AAP 2022 / SBP (Bhutani).'],
  ['BD','Bilirrubina Direta / Conjugada','Hepático & Pancreático','mg/dL',0,0.4,'bilirrubina\\s+(?:direta|conjugada)|\\bbd\\b','bt_sub','BD > 1,0 mg/dL no lactente = COLESTASE NEONATAL até prova em contrário (urgência: excluir Atresia de Vias Biliares <60d!).'],
  ['BI','Bilirrubina Indireta','Hepático & Pancreático','mg/dL',0,0.9,'bilirrubina\\s+(?:indireta|livre)|\\bbi\\b','bt_sub','Predomina na icterícia fisiológica, hemólise, síndrome de Gilbert e icterícia do leite materno.'],
  ['ALB','Albumina Sérica','Hepático & Pancreático','g/dL',3.5,5.2,'albumina\\s+s[eé]rica|\\balbumina\\b(?!\\s*(?:urin|\\/\\s*creat|l[ií]q))|\\balb\\b','rotina','Avalia síntese hepática crônica, estado nutricional, síndrome nefrótica e risco de kernicterus (<3,0 no RN).'],
  ['PROT_TOT','Proteínas Totais Séricas','Hepático & Pancreático','g/dL',6.0,8.3,'prote[ií]nas\\s+totais(?:\\s+e\\s+fra[cç][oõ]es)?','rotina','Soma de albumina + globulinas.'],
  ['GLOB','Globulinas Séricas','Hepático & Pancreático','g/dL',2.0,3.5,'\\bglobulinas?\\b','rotina','Hipergamaglobulinemia policlonal em hepatite autoimune, calazar, HIV; baixa em imunodeficiências.'],
  ['ELETRO_PROT','Eletroforese de Proteínas Séricas','Hepático & Pancreático','',null,null,'eletroforese\\s+de\\s+prote[ií]nas','cito','Pesquisa de pico monoclonal (componente M), hipogamaglobulinemia ou queda de alfa-1.'],
  ['AMILASE','Amilase Sérica','Hepático & Pancreático','U/L',25,125,'amilase(?:\\s+s[eé]rica)?','rotina','≥3x limite superior na pancreatite aguda; sobe também em parotidite, cetoacidose e macroamilasemia.'],
  ['LIPASE','Lipase Sérica','Hepático & Pancreático','U/L',10,60,'lipase(?:\\s+s[eé]rica)?','rotina','Mais sensível e específica que a amilase para pancreatite aguda (permanece elevada por mais dias).'],
  ['AMONIA','Amônia Plasmática','Hepático & Pancreático','mcg/dL',15,80,'am[oô]nia','rotina','Colher em gelo e processar imediato! Crítica em Erros Inatos do Metabolismo (ciclo da ureia) no RN.'],
  ['CERULO','Ceruloplasmina','Hepático & Pancreático','mg/dL',20,60,'ceruloplasmina','rotina','Reduzida (<20 mg/dL) na Doença de Wilson.'],
  ['ALFA1_AT','Alfa-1 Antitripsina Sérica','Hepático & Pancreático','mg/dL',90,200,'alfa[\\s-]*1[\\s-]*antitripsina','rotina','Causa genética importante de colestase neonatal/hepatopatia crônica infantil e enfisema precoce.'],
  ['AC_BILIARES','Ácidos Biliares Totais','Hepático & Pancreático','mcmol/L',0,10,'[aá]cidos\\s+biliares','rotina','≥10 mcmol/L (grave ≥40) fecha diagnóstico de Colestase Intra-hepática da Gestação (prurido palmar/plantar).'],
  ['5_NUCLEOT','5-Nucleotidase','Hepático & Pancreático','U/L',0,15,'5[\\s-]*nucleotidase','rotina','Confirma origem hepatobiliar de elevação isolada de Fosfatase Alcalina.'],

  // 8. GASOMETRIA & OXIMETRIA CO-OXIMÉTRICA (10)
  ['PH','pH Sanguíneo (Gasometria)','Gasometria','',7.35,7.45,'\\bph\\b(?!\\s*(?:urin|fecal|esof|pleural|vag))','gaso','<7,35 acidemia; >7,45 alcalemia.'],
  ['PCO2','pCO₂ (Gasometria)','Gasometria','mmHg',35,45,'\\bpco2\\b|\\bpaco2\\b|\\bpvco2\\b','gaso','Fórmula de Winter na acidose metabólica: pCO2 esp = (1,5 × HCO3) + 8 ± 2.'],
  ['PO2','pO₂ (Gasometria)','Gasometria','mmHg',80,105,'\\bpo2\\b|\\bpao2\\b','gaso','Em gasometria arterial avaliar relação PaO2/FiO2 (SDRA < 300).'],
  ['HCO3','Bicarbonato (HCO₃⁻)','Gasometria','mEq/L',22,26,'\\bhco3\\b|bicarbonato(?:\\s+real|\\s+padr[aã]o)?|\\bbic\\b','gaso','<22 acidose metabólica; >26 alcalose metabólica (ou compensação renal de DPOC).'],
  ['BE','Base Excess (BE)','Gasometria','mEq/L',-2,2,'\\bbe\\b|base\\s+excess|excesso\\s+de\\s+base','gaso','BE ≤ −12 a −16 no sangue de cordão associa-se a asfixia perinatal significativa.'],
  ['SO2','Saturação O₂ (Gasometria)','Gasometria','%',94,100,'satura[cç][aã]o\\s+de\\s+o2|\\bso2\\b','gaso','Verificar se amostra é arterial ou venosa.'],
  ['LACT','Lactato Arterial / Venoso','Gasometria','mmol/L',0.5,2.0,'lactato|\\b[aá]cido\\s+l[aá]tico\\b|\\blact\\b','gaso','≥2,0 mmol/L alerta p/ hipoperfusão/sepse; ≥4,0 mmol/L define hipoperfusão grave (choque oculto).'],
  ['COHB','Carboxihemoglobina (COHb)','Gasometria','%',0,2.5,'carboxihemoglobina|\\bcohb\\b','gaso','Elevada na intoxicação por monóxido de carbono / inalação de fumaça (oxímetro comum lê SpO2 falsamente normal!).'],
  ['METHB','Metemoglobina (MetHb)','Gasometria','%',0,1.5,'metemoglobina|\\bmethb\\b','gaso','Elevada em intoxicação por dapsona, benzocaína, nitritos ("sangue cor de chocolate" + SpO2 ~85% refratária; antídoto: Azul de Metileno).'],
  ['AG_GASO','Ânion Gap','Gasometria','mEq/L',8,12,'[aâ]nion\\s+gap','gaso','AG > 12 mEq/L: MUDPILES / GOLDMARK (cetoacidose, lactato, uremia, salicilato, metanol/etilenoglicol).'],

  // 9. ENDOCRINOLOGIA — TIREOIDE & PARATIREOIDE (9)
  ['TSH','TSH Ultra-sensível','Endocrinologia','mUI/L',0.45,4.5,'\\btsh\\b|(?:horm[oô]nio\\s+)?tire?oestimulante','rotina','No RN há pico fisiológico nas primeiras 48h (Teste do Pezinho ideal 3º–5º dia).'],
  ['T4L','T4 Livre','Endocrinologia','ng/dL',0.8,1.8,'t4[l1]?\\s*,?\\s*livre|\\bt4l\\b|\\bft4\\b|tiroxina\\s*(?:\\(t4\\)\\s*)?livre','rotina','Interpretar sempre com curvas específicas para idade pediátrica/trimestre gestacional.'],
  ['T4T','T4 Total','Endocrinologia','mcg/dL',4.5,12.0,'t4\\s+total|tiroxina\\s+total','rotina','Sofre influência da TBG (sobe na gestação e uso de anticoncepcional oral).'],
  ['T3L','T3 Livre','Endocrinologia','pg/mL',2.3,4.2,'t3\\s+livre|\\bt3l\\b|\\bft3\\b|triiodotironina\\s*(?:\\(t3\\)\\s*)?livre','rotina','Útil na suspeita de T3-toxicose.'],
  ['T3T','T3 Total','Endocrinologia','ng/dL',80,200,'t3\\s+total|triiodotironina','rotina','Reduz na síndrome do eutireoideo doente.'],
  ['TIREOGLOB','Tireoglobulina Sérica','Endocrinologia','ng/mL',1,55,'\\btireoglobulina\\b(?!.*anti)','rotina','Seguimento pós-tireoidectomia por carcinoma diferenciado de tireoide.'],
  ['CALCITONINA','Calcitonina Sérica','Endocrinologia','pg/mL',0,10,'calcitonina','rotina','Marcador de carcinoma medular de tireoide (NEM 2).'],
  ['PTH','Paratormônio Intacto (PTH)','Endocrinologia','pg/mL',15,65,'\\bpth\\b|paratorm[oô]nio','rotina','Interpretar sempre em conjunto com Cálcio, Fósforo e 25-OH-Vitamina D.'],
  ['CTX','CTX (Telopeptídeo C-Terminal)','Endocrinologia','pg/mL',100,600,'\\bctx\\b|telopept[ií]deo','rotina','Marcador de reabsorção óssea.'],

  // 10. ENDOCRINOLOGIA — HIPÓFISE, GONADAL, ADRENAL & CRESCIMENTO (24)
  ['FSH','FSH (Folículo-Estimulante)','Endocrinologia','mUI/mL',null,null,'\\bfsh\\b|(?:horm[oô]nio\\s+)?fol[ií]culo[\\s-]*estimulante','rotina','Interpretar conforme estágio de Tanner e fase do ciclo menstrual.'],
  ['LH','LH (Luteinizante)','Endocrinologia','mUI/mL',null,null,'\\blh\\b|horm[oô]nio\\s+luteinizante','rotina','LH basal > 0,3 UI/L (ICMA/ECLIA) em meninas <8a ou meninos <9a sugere Puberdade Precoce Central.'],
  ['E2','Estradiol (E2)','Endocrinologia','pg/mL',null,null,'estradiol|\\be2\\b','rotina','Varia com estágio puberal e fase folicular/ovulatória/lútea.'],
  ['ESTRONA','Estrona (E1)','Endocrinologia','pg/mL',null,null,'estrona','rotina','Estrogênio predominante na conversão periférica/pós-menopausa.'],
  ['PROG','Progesterona','Endocrinologia','ng/mL',null,null,'\\bprogesterona\\b(?!.*17)','rotina','Na fase lútea média (D21), >3–5 ng/mL confirma ovulação.'],
  ['PROLACT','Prolactina','Endocrinologia','ng/mL',4,25,'\\bprolactina\\b|\\bprl\\b','rotina','Elevações leves/moderadas (25–100) descartar estresse da punção, medicamentos (antipsicóticos/metoclopramida), hipotireoidismo e macroprolactina.'],
  ['MACROPRL','Pesquisa de Macroprolactina','Endocrinologia','%',null,null,'macroprolactina','rotina','Recuperação pós-PEG < 40% confirma macroprolactinemia (benigna).'],
  ['TESTO_T','Testosterona Total','Endocrinologia','ng/dL',null,null,'testosterona\\s+total|\\btestosterona\\b(?!\\s+livre|\\s+biodisp)','rotina','Colher pela manhã (7–9h); interpretar por sexo e Tanner.'],
  ['TESTO_L','Testosterona Livre','Endocrinologia','ng/dL',null,null,'testosterona\\s+livre','rotina','Útil na investigação de SOP/hirsutismo e hipogonadismo com alteração de SHBG.'],
  ['DHT','Di-hidrotestosterona (DHT)','Endocrinologia','ng/dL',null,null,'di[\\s-]*hidrotestosterona|\\bdht\\b','rotina','Avaliação de DDS 46,XY (deficiência de 5-alfa-redutase).'],
  ['SHBG','SHBG (Globulina Ligadora)','Endocrinologia','nmol/L',18,110,'\\bshbg\\b','rotina','Reduz na obesidade/resistência insulínica e hipotireoidismo; sobe com estrogênios e hipertireoidismo.'],
  ['SDHEA','DHEA-S (SDHEA)','Endocrinologia','mcg/dL',null,null,'\\bsdhea\\b|dhea[\\s-]*s|sulfato\\s+de\\s+deh?idroepiandrosterona','rotina','Principal marcador de adrenarca; elevações muito acentuadas (>700 mcg/dL) investigar tumor adrenal.'],
  ['DHEA','DHEA','Endocrinologia','ng/mL',null,null,'\\bdhea\\b(?![\\s-]*s)','rotina','Androgênio adrenal precursor.'],
  ['ANDROST','Androstenediona','Endocrinologia','ng/dL',null,null,'androstenediona','rotina','Precursor androgênico adrenal e ovariano/testicular.'],
  ['17OHP','17-Hidroxiprogesterona (17-OHP)','Endocrinologia','ng/dL',null,200,'17[\\s-]*(?:alfa[\\s-]*)?(?:oh|hidroxi)[\\s-]*progesterona|17[\\s-]*(?:alfa[\\s-]*)?ohp','rotina','Rastreio e controle de Hiperplasia Adrenal Congênita (deficiência de 21-hidroxilase).'],
  ['CORTISOL','Cortisol Matinal (8h)','Endocrinologia','mcg/dL',5,23,'cortisol(?:\\s+basal|\\s+matinal|\\s+8h|\\s+s[eé]rico)?(?!\\s*livre|\\s*salivar)','rotina','<3–5 mcg/dL às 8h sugere insuficiência adrenal; >18 mcg/dL afasta na maioria dos casos.'],
  ['CORT_SALIV','Cortisol Salivar à Meia-Noite (23h)','Endocrinologia','ng/dL',0,100,'cortisol\\s+salivar','rotina','Rastreio de Síndrome de Cushing.'],
  ['CORT_LIV_U','Cortisol Livre Urinário 24h','Endocrinologia','mcg/24h',10,90,'cortisol\\s+livre\\s+urin','urina_fezes','Rastreio de hipercortisolismo endógeno.'],
  ['ACTH','ACTH Plasmático','Endocrinologia','pg/mL',7,63,'\\bacth\\b|adrenocorticotr[oó]fico','rotina','Diferencia insuficiência adrenal primária (ACTH alto) da central (ACTH baixo/normal).'],
  ['ALDOST','Aldosterona Sérica','Endocrinologia','ng/dL',2,25,'aldosterona','rotina','Relação Aldosterona/Renina usada no rastreio de hiperaldosteronismo primário.'],
  ['RENINA','Renina Direta / Atividade de Renina','Endocrinologia','',null,null,'\\brenina\\b','rotina','Elevada na crise perdedora de sal da HAC e estenose de artéria renal.'],
  ['METANEFR','Metanefrinas Plasmáticas / Urinárias','Endocrinologia','',null,null,'metanefrinas','rotina','Rastreio de feocromocitoma / paraganglioma.'],
  ['IGF1','IGF-1 (Somatomedina C)','Endocrinologia','ng/mL',null,null,'igf[\\s-]*1|somatomedina\\s+c','rotina','Triagem de deficiência de GH na baixa estatura (interpretar por sexo, idade e Tanner; sofre queda na desnutrição).'],
  ['IGFBP3','IGFBP-3','Endocrinologia','mcg/mL',null,null,'igfbp[\\s-]*3','rotina','Mais estável que o IGF-1 em crianças < 3 anos na investigação de baixa estatura.'],
  ['GH','GH Basal (Somatotrofina)','Endocrinologia','ng/mL',null,null,'horm[oô]nio\\s+do\\s+crescimento|somatotrofina|\\bhgh\\b','rotina','Secreção pulsátil — GH basal isolado baixo não diagnostica deficiência de GH (exige testes de estímulo).'],
  ['BHCG','Beta-hCG Quantitativo','Endocrinologia','mUI/mL',null,null,'(?:beta|\\bβ)[\\s-]*hcg|gonadotrofina\\s+cori[oô]nica','rotina','Em gestação tópica viável inicial sobe ≥50–66% em 48h; zona discriminatória USG TV ~1.500–2.000 mUI/mL.'],
  ['AMH','Hormônio Anti-Mülleriano (AMH)','Endocrinologia','ng/mL',1.0,7.0,'anti[\\s-]*m[uü]lleriano|\\bamh\\b','rotina','Avaliação de reserva ovariana e presença de tecido testicular funcional em DDS.'],

  // 11. VITAMINAS & OLIGOELEMENTOS (14)
  ['VIT D','Vitamina D (25-Hidroxi)','Vitaminas & Metais','ng/mL',20,100,'25[\\s-]*oh[\\s-]*vitamina\\s*d|25[\\s-]*hidroxi[\\s-]*vitamina\\s*d|vitamina\\s*d(?:\\s*[-–]?\\s*25[\\s-]*oh)?|\\b25[\\s-]*oh[\\s-]*d\\b|\\bvit\\.?\\s*d\\b(?!\\s*1,25)','rotina','População geral saudável ≥20 ng/mL; grupos de risco (osteoporose, DRC, gestantes, má absorção) 30–60 ng/mL; >100 risco intoxicação.'],
  ['VIT_D_125','1,25-Diidroxivitamina D (Calcitriol)','Vitaminas & Metais','pg/mL',18,78,'1,25[\\s-]*diidroxi','rotina','NÃO usar para avaliar estoque de Vitamina D! Reservado para DRC avançada e raquitismos hereditários.'],
  ['VIT B12','Vitamina B12 (Cianocobalamina)','Vitaminas & Metais','pg/mL',250,950,'vitamina\\s*b[\\s-]*12|cianocobalamina|\\bb[\\s-]*12\\b','rotina','<200 deficiência; 200–300 limítrofe (dosar homocisteína/ácido metilmalônico). Atenção em filhos de mães veganas s/ suplemento e uso crônico de metformina/IBP.'],
  ['AC_FOLICO','Ácido Fólico / Folato Sérico','Vitaminas & Metais','ng/mL',4.0,20.0,'[aá]cido\\s+f[oó]lico|\\bfolato\\b','rotina','<3–4 ng/mL deficiência (anemia megaloblástica).'],
  ['HOMOCIST','Homocisteína Plasmática','Vitaminas & Metais','mcmol/L',5,15,'homociste[ií]na','rotina','Eleva-se na deficiência funcional de B12/folato/B6 e homocistinúria.'],
  ['VIT_A','Vitamina A (Retinol)','Vitaminas & Metais','mg/L',0.3,0.8,'vitamina\\s*a\\b|retinol\\s+s[eé]rico','rotina','<0,2 mg/L indica hipovitaminose A.'],
  ['VIT_E','Vitamina E (Alfa-Tocoferol)','Vitaminas & Metais','mg/L',5,18,'vitamina\\s*e\\b|tocoferol','rotina','Investigar em colestase crônica, fibrose cística e ataxia.'],
  ['VIT_C','Vitamina C (Ácido Ascórbico)','Vitaminas & Metais','mg/dL',0.4,2.0,'vitamina\\s*c\\b|[aá]cido\\s+asc[oó]rbico','rotina','<0,2 mg/dL compatível com escorbuto (dor óssea/pseudoparalisia, sangramento gengival em seletividade alimentar severa).'],
  ['VIT_B1','Vitamina B1 (Tiamina)','Vitaminas & Metais','nmol/L',70,180,'vitamina\\s*b1\\b|tiamina','rotina','Na suspeita de Wernicke ou beribéri, tratar empiricamente com Tiamina EV/IM sem aguardar resultado!'],
  ['VIT_B6','Vitamina B6 (Piridoxina)','Vitaminas & Metais','ng/mL',5,50,'vitamina\\s*b6\\b|piridoxina','rotina','Deficiência associada a uso de isoniazida e convulsões neonatais piridoxino-dependentes.'],
  ['ZINCO','Zinco Sérico','Vitaminas & Metais','mcg/dL',70,120,'zinco\\s+s[eé]rico|\\bzinco\\b(?!\\s*protoporf)','rotina','Baixo na acrodermatite enteropática, diarreia crônica e desnutrição.'],
  ['COBRE','Cobre Sérico','Vitaminas & Metais','mcg/dL',70,140,'cobre\\s+s[eé]rico','rotina','Avaliar junto à ceruloplasmina.'],
  ['SELENIO','Selênio Sérico','Vitaminas & Metais','mcg/L',70,150,'sel[eê]nio','rotina','Oligoelemento antioxidante / função tireoidiana.'],
  ['BIOTINIDASE','Atividade da Biotinidase','Vitaminas & Metais','nmol/min/mL',5.0,12.0,'biotinidase','rotina','Confirmação diagnóstica pós-Teste do Pezinho alterado.'],

  // 12. MONITORIZAÇÃO TERAPÊUTICA & TOXICOLOGIA (16)
  ['PARACET_S','Paracetamol Sérico (Acetaminofeno)','Toxicologia & Fármacos','mcg/mL',0,20,'paracetamol\\s+s[eé]rico|acetaminofeno','rotina','Cruzar nível a partir da 4ª hora pós-ingestão no Nomograma de Rumack-Matthew (>150 mcg/mL às 4h = iniciar NAC!).'],
  ['SALICIL_S','Salicilato Sérico','Toxicologia & Fármacos','mg/dL',0,20,'salicilato\\s+s[eé]rico|salicilemia','rotina','>30 mg/dL toxicidade (alcalose respiratória + acidose metabólica AG alto); >100 indica hemodiálise.'],
  ['LITIO','Litemia (Lítio Sérico)','Toxicologia & Fármacos','mEq/L',0.6,1.2,'l[ií]tio\\s+s[eé]rico|litemia','rotina','Faixa terapêutica 0,6–1,2 mEq/L; >1,5 intoxicação; >2,5–4,0 considerar hemodiálise (carvão ativado NÃO adsorve lítio!).'],
  ['VALPROATO','Ácido Valproico Sérico (Valproemia)','Toxicologia & Fármacos','mcg/mL',50,100,'[aá]cido\\s+valpr[oó]ico|valproato\\s+s[eé]rico|valproemia','rotina','Faixa terapêutica habitual: 50–100 mcg/mL.'],
  ['FENITOINA_S','Fenitoína Sérica','Toxicologia & Fármacos','mcg/mL',10,20,'fenito[ií]na\\s+s[eé]rica','rotina','Faixa terapêutica: 10–20 mcg/mL (ajustar em hipoalbuminemia).'],
  ['FENOBARB_S','Fenobarbital Sérico','Toxicologia & Fármacos','mcg/mL',15,40,'fenobarbital\\s+s[eé]rico','rotina','Faixa terapêutica: 15–40 mcg/mL.'],
  ['CARBAMAZ_S','Carbamazepina Sérica','Toxicologia & Fármacos','mcg/mL',4,12,'carbamazepina\\s+s[eé]rica','rotina','Faixa terapêutica: 4–12 mcg/mL.'],
  ['OXCARB_S','Oxcarbazepina (MHD)','Toxicologia & Fármacos','mcg/mL',10,35,'oxcarbazepina','rotina','Metabólito ativo mono-hidroxiderivado.'],
  ['LEVETIRAC_S','Levetiracetam Sérico','Toxicologia & Fármacos','mcg/mL',12,46,'levetiracetam\\s+s[eé]rico','rotina','Monitorização opcional em gestação/insuficiência renal.'],
  ['VANCOCINEMIA','Vancocinemia (Vale)','Toxicologia & Fármacos','mcg/mL',10,20,'vancocinemia|vancomicina\\s+s[eé]rica','rotina','Colher 30 min antes da 4ª dose: alvo 10–15 (infecções leves/mod) ou 15–20 mcg/mL (MRSA grave/meningite/pneumonia).'],
  ['GENTAMIC_S','Gentamicina / Amicacina (Vale)','Toxicologia & Fármacos','mcg/mL',0,2,'gentamicina\\s+s[eé]rica|amicacina\\s+s[eé]rica','rotina','Vale elevado aumenta risco de nefro e ototoxicidade.'],
  ['DIGOXINEMIA','Digoxina Sérica','Toxicologia & Fármacos','ng/mL',0.5,0.9,'digoxina\\s+s[eé]rica|digoxinemia','rotina','Alvo IC 0,5–0,9 ng/mL; toxicidade favorecida por hipocalemia, hipomagnesemia e LRA.'],
  ['TACROLIMO','Tacrolimo (FK-506)','Toxicologia & Fármacos','ng/mL',5,15,'tacrolimo','rotina','Imunossupressor — colher vale antes da dose matinal.'],
  ['CICLOSPOR','Ciclosporina Sérica','Toxicologia & Fármacos','ng/mL',100,300,'ciclosporina','rotina','Monitorização de transplante / síndrome nefrótica.'],
  ['CHUMBO','Plumbemia (Chumbo Sanguíneo)','Toxicologia & Fármacos','mcg/dL',0,3.5,'chumbo\\s+sangu[ií]neo|plumbemia','rotina','Em crianças, qualquer nível ≥3,5–5 mcg/dL exige investigação ambiental; ≥45 mcg/dL quelação.'],
  ['COLINEST','Atividade da Colinesterase Eritrocitária/Plasmática','Toxicologia & Fármacos','U/L',null,null,'colinesterase','rotina','Reduzida na intoxicação por organofosforados e carbamatos ("chumbinho").'],
  ['ETANOL_S','Alcoolemia (Etanol Sérico)','Toxicologia & Fármacos','mg/dL',0,10,'alcoolemia|etanol\\s+s[eé]rico','rotina','Correlacionar sempre com glicemia capilar e trauma craniano oculto.'],
  ['TOX_URINA','Screening Toxicológico Urinário','Toxicologia & Fármacos','',null,null,'toxicol[oó]gico\\s+urin|pesquisa\\s+de\\s+drogas\\s+de\\s+abuso','urina_fezes','Triagem qualitativa (cocaína, canabinoides, opioides, benzodiazepínicos, anfetaminas) — atenção a falsos-positivos/negativos.'],

  // 13. AUTOIMUNIDADE, REUMATOLOGIA, CELÍACA, DM1 & ALERGIA (30)
  ['ANTI_TPO','Anti-TPO (Antiperoxidase Tireoidiana)','Autoimunidade & Alergia','UI/mL',0,34,'anti[\\s-]*tpo|antiperoxidase','rotina','Principal marcador de Tireoidite de Hashimoto.'],
  ['ANTI_TG','Anti-Tireoglobulina','Autoimunidade & Alergia','UI/mL',0,115,'anti[\\s-]*tireoglobulina','rotina','Autoimunidade tireoidiana; deve ser dosado junto à tireoglobulina no seguimento de CA de tireoide.'],
  ['TRAB','TRAb (Antirreceptor de TSH)','Autoimunidade & Alergia','UI/L',0,1.75,'\\btrab\\b|anti[\\s-]*receptor\\s+de\\s+tsh','rotina','Específico da Doença de Graves; na gestante avalia risco de tireotoxicose neonatal.'],
  ['ANTI_GAD','Anti-GAD (Descarboxilase Ác. Glutâmico)','Autoimunidade & Alergia','UI/mL',0,5,'anti[\\s-]*gad','rotina','Autoanticorpo mais frequente e persistente no DM1.'],
  ['ANTI_IA2','Anti-IA2 (Tirosina Fosfatase)','Autoimunidade & Alergia','UI/mL',0,7.5,'anti[\\s-]*ia2','rotina','Autoanticorpo pancreático específico do DM1.'],
  ['ANTI_ZNT8','Anti-ZnT8 (Transportador de Zinco 8)','Autoimunidade & Alergia','U/mL',0,15,'anti[\\s-]*znt8','rotina','Aumenta sensibilidade diagnóstica no painel de autoanticorpos do DM1.'],
  ['ANTI_INS','Anticorpo Anti-Insulina (IAA)','Autoimunidade & Alergia','UI/mL',0,0.4,'anti[\\s-]*insulina','rotina','Mais frequente em crianças <5a; colher ANTES ou até 7–10d do início de insulina exógena.'],
  ['ANTI_ILHOTA','Anti-Ilhota Pancreática (ICA)','Autoimunidade & Alergia','',null,null,'anti[\\s-]*ilhota','soro','Marcador clássico de autoimunidade pancreática.'],
  ['TTG_IGA','Anti-Transglutaminase Tecidual IgA (tTG-IgA)','Autoimunidade & Alergia','U/mL',0,10,'transglutaminase[^\\n]{0,18}iga|\\bttg[\\s-]*iga\\b','rotina','Exame de 1ª escolha para rastreio de Doença Celíaca (COLHER EM VIGÊNCIA DE GLÚTEN + IgA total!).'],
  ['TTG_IGG','Anti-Transglutaminase Tecidual IgG','Autoimunidade & Alergia','U/mL',0,10,'transglutaminase[^\\n]{0,18}igg|\\bttg[\\s-]*igg\\b','rotina','Usar quando há deficiência seletiva de IgA (<7 mg/dL).'],
  ['ANTI_EMA','Anti-Endomísio IgA (EMA)','Autoimunidade & Alergia','',null,null,'anti[\\s-]*endom[ií]sio','soro','Altíssima especificidade (~99%) para confirmação sorológica de Doença Celíaca.'],
  ['ANTI_DGP','Anti-Gliadina Deaminada (IgG / IgA)','Autoimunidade & Alergia','U/mL',0,15,'gliadina\\s+deaminada|\\bdgp\\b','rotina','Útil em crianças <2 anos e na deficiência de IgA.'],
  ['IGA','Imunoglobulina A (IgA Total)','Autoimunidade & Alergia','mg/dL',70,400,'imunoglobulina\\s+a(?:\\s*\\(iga\\))?|\\biga\\b(?:\\s+total|\\s+s[eé]rica|,\\s*soro)','rotina','Obrigatório junto ao tTG-IgA para afastar falso-negativo por deficiência seletiva de IgA.'],
  ['IGG','Imunoglobulina G (IgG Total)','Autoimunidade & Alergia','mg/dL',600,1600,'imunoglobulina\\s+g(?:\\s*\\(igg\\))?|\\bigg\\b(?:\\s+total|\\s+s[eé]rica|,\\s*soro)','rotina','Avaliar conforme faixa etária (hipogamaglobulinemia fisiológica do lactente ocorre entre 3–6m).'],
  ['IGM','Imunoglobulina M (IgM Total)','Autoimunidade & Alergia','mg/dL',40,230,'imunoglobulina\\s+m(?:\\s*\\(igm\\))?|\\bigm\\b(?:\\s+total|\\s+s[eé]rica|,\\s*soro)','rotina','Primeira classe produzida na resposta primária.'],
  ['IGE','Imunoglobulina E (IgE Total)','Autoimunidade & Alergia','UI/mL',0,100,'imunoglobulina\\s+e(?:\\s*\\(ige\\))?|\\bige\\b(?:\\s+total|\\s+s[eé]rica|,\\s*soro)','rotina','Elevada em atopias, parasitoses e síndrome de hiper-IgE.'],
  ['IGE_ESP','IgE Específica (ImmunoCAP — Leite/Ovo/Ácaro/etc.)','Autoimunidade & Alergia','kU/L',0,0.35,'ige\\s+espec[ií]fica|immunocap|\\brast\\b','rotina','Indica sensibilização IgE-mediada (≥0,35 kU/L) — correlacionar sempre com história clínica (não diagnostica APLV não-IgE!).'],
  ['TRIPTASE','Triptase Sérica','Autoimunidade & Alergia','ng/mL',0,11.4,'triptase','rotina','Eleva-se entre 15 min e 3h após anafilaxia (mas diagnóstico de anafilaxia na emergência é 100% clínico!).'],
  ['FAN','FAN (Fator Antinúcleo — HEp-2)','Autoimunidade & Alergia','',null,null,'\\bfan\\b|fator\\s+antin[uú]cleo|anticorpos\\s+antinucleares','soro','Analisar título (≥1:80) e padrão (nuclear homogêneo/pontilhado fino denso DFS70 comum em saudáveis).'],
  ['FR','Fator Reumatoide (FR)','Autoimunidade & Alergia','UI/mL',0,14,'fator\\s+reumat[oó]ide','rotina','Presente na AR e em ~5–10% da AIJ poliarticular.'],
  ['ANTI_CCP','Anti-CCP (Peptídeo Citrulinado Cíclico)','Autoimunidade & Alergia','U/mL',0,20,'anti[\\s-]*ccp|citrulinado','rotina','Mais específico que o FR para Artrite Reumatoide.'],
  ['ANTI_DNA','Anti-DNA Nativo (dsDNA)','Autoimunidade & Alergia','',null,null,'anti[\\s-]*(?:ds)?dna','soro','Alta especificidade para LES e correlação com atividade renal (nefrite lúpica).'],
  ['ANTI_SM','Anti-Sm','Autoimunidade & Alergia','',null,null,'anti[\\s-]*sm\\b','soro','Altamente específico para LES.'],
  ['ANTI_RO','Anti-SSA (Ro)','Autoimunidade & Alergia','',null,null,'anti[\\s-]*(?:ssa|ro\\b)','soro','Associado a Sjögren, LES subagudo e Lúpus Neonatal / BAVT congênito na gestante!'],
  ['ANTI_LA','Anti-SSB (La)','Autoimunidade & Alergia','',null,null,'anti[\\s-]*(?:ssb|la\\b)','soro','Associado a Sjögren e LES.'],
  ['ANTI_RNP','Anti-RNP','Autoimunidade & Alergia','',null,null,'anti[\\s-]*rnp','soro','Associado a Doença Mista do Tecido Conjuntivo.'],
  ['CARDIOLIP','Anticardiolipina (IgG / IgM) & Anti-Beta2GP1','Autoimunidade & Alergia','',null,null,'anticardiolipina|beta[\\s-]*2[\\s-]*glicoprote[ií]na','soro','Pesquisa de Síndrome Antifosfolípide (SAF) — confirmar persistência após 12 semanas.'],
  ['ANCA','ANCA (c-ANCA / PR3 e p-ANCA / MPO)','Autoimunidade & Alergia','',null,null,'\\b[cp]?[\\s-]*anca\\b|antiproteinase\\s+3|antimieloperoxidase','soro','Vasculites associadas ao ANCA e DII.'],
  ['C3','Complemento C3','Autoimunidade & Alergia','mg/dL',90,180,'complemento\\s+c3|fra[cç][aã]o\\s+c3|\\bc3\\b(?:\\s*,\\s*soro|\\s+s[eé]rico)','rotina','Consumido na GNPE (normaliza em 6–8 semanas!) e no LES em atividade (junto com C4).'],
  ['C4','Complemento C4','Autoimunidade & Alergia','mg/dL',10,40,'complemento\\s+c4|fra[cç][aã]o\\s+c4|\\bc4\\b(?:\\s*,\\s*soro|\\s+s[eé]rico)','rotina','Tipicamente normal na GNPE clássica e reduzido no LES, crioglobulinemia e angioedema hereditário.'],
  ['CH50','Complemento Total (CH50)','Autoimunidade & Alergia','U/mL',30,75,'\\bch50\\b','rotina','Triagem funcional da via clássica do complemento.'],
  ['C1_INH','Inibidor de C1-Esterase (Quantitativo/Funcional)','Autoimunidade & Alergia','mg/dL',21,39,'c1[\\s-]*esterase','rotina','Diagnóstico de Angioedema Hereditário (angioedema recorrente sem urticária, refratário a anti-histamínico/adrenalina).'],
  ['ASLO','ASLO (Antiestreptolisina O)','Autoimunidade & Alergia','UI/mL',0,200,'\\baslo\\b|antiestreptolisina','rotina','Indica contato prévio com Streptococcus pyogenes (NÃO indica amigdalite aguda isolada; útil em Febre Reumática e GNPE).'],

  // 14. MARCADORES TUMORAIS (8)
  ['AFP','Alfa-Fetoproteína (AFP)','Marcadores Tumorais','ng/mL',0,10,'alfa[\\s-]*fetoprote[ií]na|\\bafp\\b','rotina','Fisiologicamente muito elevada no RN/lactente até 8–12m! Marcador de hepatoblastoma, CHC e tumores germinativos.'],
  ['PSA_T','PSA Total','Marcadores Tumorais','ng/mL',0,4.0,'psa\\s+total|\\bpsa\\b(?!\\s+livre)','rotina','Rastreio prostático individualizado.'],
  ['PSA_L','PSA Livre / Relação Livre-Total','Marcadores Tumorais','%',null,null,'psa\\s+livre','rotina','Relação L/T < 15% aumenta suspeita de neoplasia quando PSA entre 4 e 10.'],
  ['CEA','CEA (Antígeno Carcinoembrionário)','Marcadores Tumorais','ng/mL',0,5.0,'\\bcea\\b|carcinoembrion[aá]rio','rotina','Seguimento de neoplasia colorretal.'],
  ['CA125','CA-125','Marcadores Tumorais','U/mL',0,35,'ca[\\s-]*125','rotina','Neoplasia epitelial ovariana; também sobe em endometriose, gestação, peritonite/ascite.'],
  ['CA19_9','CA 19-9','Marcadores Tumorais','U/mL',0,37,'ca[\\s-]*19[\\s-]*9','rotina','Seguimento pancreatobiliar.'],
  ['CA15_3','CA 15-3','Marcadores Tumorais','U/mL',0,30,'ca[\\s-]*15[\\s-]*3','rotina','Seguimento de neoplasia mamária metastática.'],
  ['VMA_HVA','VMA e HVA Urinários (Catecolaminas)','Marcadores Tumorais','',null,null,'[aá]cido\\s+vanilmand[eé]lico|\\bvma\\b|homovan[ií]lico','urina_fezes','Investigação de neuroblastoma na infância.'],

  // 15. SOROLOGIAS, TORCHS, ISTs, ARBOVIROSES & BIOLOGIA MOLECULAR (38)
  ['HIV','Sorologia / Teste Rápido HIV 1 e 2','Sorologias & Virologia','',null,null,'(?:anti[\\s-]*)?hiv(?:\\s*1\\s*e\\s*2)?(?!\\s*carga)','soro','Em <18 meses anticorpos maternos cruzam a placenta — diagnóstico na criança exposta exige Carga Viral (RNA-HIV)!'],
  ['CV_HIV','Carga Viral do HIV (PCR-RNA)','Sorologias & Virologia','cópias/mL',0,49,'carga\\s+viral[^\\n]{0,15}hiv|hiv[^\\n]{0,15}rna','rotina','Indetectável (<50 cópias/mL) no 3º trimestre define baixo risco na profilaxia neonatal.'],
  ['CD4','Contagem de Linfócitos T CD4+','Sorologias & Virologia','cél/mm³',500,1500,'linf[oó]citos[^\\n]{0,12}cd4|\\bcd4\\+?\\b','rotina','Avaliação imunológica no HIV e imunodeficiências.'],
  ['VDRL','VDRL / RPR Quantitativo (Sífilis)','Sorologias & Virologia','',null,null,'\\bvdrl\\b|\\brpr\\b','soro','Teste não treponêmico para diagnóstico e controle de cura (queda de 2 diluições / 4x em 3–6m). No RN colher sangue periférico!'],
  ['FTAAbs','Teste Treponêmico / FTA-Abs / Quimiolumin.','Sorologias & Virologia','',null,null,'fta[\\s-]*abs|quimioluminesc[eê]ncia[^\\n]{0,15}s[ií]filis|teste\\s+trepon[eê]mico','soro','Permanece reagente como cicatriz sorológica mesmo após cura (não usar para controle de tratamento).'],
  ['HBSAG','HBsAg (Antígeno Austrália — Hepatite B)','Sorologias & Virologia','',null,null,'\\bhbsag\\b','soro','Reagente indica infecção atual (aguda ou crônica) pelo HBV. Mãe HBsAg+ -> Vacina + IGHAHB no RN até 12h!'],
  ['ANTI_HBS','Anti-HBs Quantitativo','Sorologias & Virologia','mUI/mL',10,1000,'anti[\\s-]*hbs','rotina','≥ 10 mUI/mL confirma imunidade protetora contra Hepatite B.'],
  ['ANTI_HBC_T','Anti-HBc Total','Sorologias & Virologia','',null,null,'anti[\\s-]*hbc\\s+total','soro','Indica contato prévio ou atual com o vírus da Hepatite B (ausente nos apenas vacinados).'],
  ['ANTI_HBC_M','Anti-HBc IgM','Sorologias & Virologia','',null,null,'anti[\\s-]*hbc\\s+igm','soro','Marcador de Hepatite B aguda ou reativação grave.'],
  ['HBEAG','HBeAg','Sorologias & Virologia','',null,null,'\\bhbeag\\b','soro','Indica replicação viral ativa e alta infectividade no HBV.'],
  ['ANTI_HBE','Anti-HBe','Sorologias & Virologia','',null,null,'anti[\\s-]*hbe','soro','Soroconversão associada a menor replicação (exceto mutante pré-core).'],
  ['ANTI_HCV','Anti-HCV (Hepatite C)','Sorologias & Virologia','',null,null,'anti[\\s-]*hcv|sorologia[^\\n]{0,10}hepatite\\s+c','soro','Se reagente, confirmar infecção ativa com Carga Viral HCV-RNA.'],
  ['CV_HCV','Carga Viral HCV-RNA','Sorologias & Virologia','UI/mL',0,0,'carga\\s+viral[^\\n]{0,15}hcv|hcv[\\s-]*rna','rotina','Confirma viremia ativa na Hepatite C.'],
  ['HAV_IGM','Hepatite A — Anti-HAV IgM','Sorologias & Virologia','',null,null,'anti[\\s-]*hav\\s+igm|hepatite\\s+a[^\\n]{0,15}igm','soro','Confirma Hepatite A aguda.'],
  ['HAV_IGG','Hepatite A — Anti-HAV IgG','Sorologias & Virologia','',null,null,'anti[\\s-]*hav\\s+igg|hepatite\\s+a[^\\n]{0,15}igg','soro','Imunidade vacinal ou pós-infecção prévia.'],
  ['TOXO_IGM','Toxoplasmose IgM','Sorologias & Virologia','',null,null,'toxoplasmose[^\\n]{0,15}igm|toxo\\s+igm','soro','Em gestante <16 semanas com IgG+ e IgM+, solicitar imediatamente Teste de Avidez de IgG!'],
  ['TOXO_IGG','Toxoplasmose IgG','Sorologias & Virologia','',null,null,'toxoplasmose[^\\n]{0,15}igg|toxo\\s+igg','soro','Se IgG e IgM negativos na gestante = suscetível (repetir mensal/trimestral e orientar prevenção).'],
  ['TOXO_IGA','Toxoplasmose IgA','Sorologias & Virologia','',null,null,'toxoplasmose[^\\n]{0,15}iga','soro','Aumenta sensibilidade diagnóstica na investigação do RN com suspeita de toxoplasmose congênita.'],
  ['AVIDEZ_TOXO','Teste de Avidez de IgG — Toxoplasmose','Sorologias & Virologia','%',null,null,'avidez[^\\n]{0,20}toxoplasmose','soro','Alta avidez (>60%) colhida até 16 semanas indica infecção adquirida há >12–16 semanas (pré-concepcional).'],
  ['RUB_IGM','Rubéola IgM','Sorologias & Virologia','',null,null,'rub[eé]ola[^\\n]{0,15}igm','soro','Suspeita de rubéola aguda / síndrome da rubéola congênita (notificação imediata).'],
  ['RUB_IGG','Rubéola IgG','Sorologias & Virologia','',null,null,'rub[eé]ola[^\\n]{0,15}igg','soro','Imunidade prévia.'],
  ['CMV_IGM','Citomegalovírus (CMV) IgM','Sorologias & Virologia','',null,null,'(?:citomegalov[ií]rus|\\bcmv\\b)[^\\n]{0,15}igm','soro','Para CMV congênito no RN, o padrão-ouro é PCR na urina ou saliva até 21 dias de vida!'],
  ['CMV_IGG','Citomegalovírus (CMV) IgG','Sorologias & Virologia','',null,null,'(?:citomegalov[ií]rus|\\bcmv\\b)[^\\n]{0,15}igg','soro','Soroprevalência elevada na população adulta.'],
  ['PCR_CMV','PCR para Citomegalovírus (Urina/Saliva/Sangue)','Sorologias & Virologia','',null,null,'pcr[^\\n]{0,18}(?:citomegalov[ií]rus|\\bcmv\\b)','soro','Colhido até 21 dias de vida diferencia CMV congênito de adquirido pós-natal.'],
  ['EBV_IGM','Epstein-Barr (Anti-VCA IgM)','Sorologias & Virologia','',null,null,'(?:epstein[\\s-]*barr|\\bebv\\b|\\bvca\\b)[^\\n]{0,15}igm','soro','Mononucleose infecciosa aguda (evitar amoxicilina pelo rash!).'],
  ['EBV_IGG','Epstein-Barr (VCA / EBNA IgG)','Sorologias & Virologia','',null,null,'(?:epstein[\\s-]*barr|\\bebv\\b|\\bvca\\b|\\bebna\\b)[^\\n]{0,15}igg','soro','Anti-EBNA IgG positivo indica infecção passada (>6–8 semanas).'],
  ['HSV_SORO','Herpes Simples (HSV 1/2) IgM / IgG / PCR','Sorologias & Virologia','',null,null,'herpes\\s+simples|\\bhsv\\b[^\\n]{0,15}(?:igm|igg|pcr)','soro','Na suspeita de encefalite ou herpes neonatal, colher PCR-HSV no líquor e iniciar Aciclovir EV imediato!'],
  ['DENGUE_NS1','Dengue — Antígeno NS1','Sorologias & Virologia','',null,null,'dengue[^\\n]{0,15}ns1|\\bns1\\b','soro','Indicado do 1º ao 5º dia de sintomas (NS1 negativo não exclui dengue!).'],
  ['DENGUE_IGM','Dengue — Sorologia IgM','Sorologias & Virologia','',null,null,'dengue[^\\n]{0,15}igm','soro','Solicitar a partir do 6º dia de início dos sintomas.'],
  ['ZIKA_EX','Zika Vírus (RT-PCR / IgM)','Sorologias & Virologia','',null,null,'\\bzika\\b','soro','RT-PCR no sangue até 5º dia e na urina até 14º dia.'],
  ['CHIK_EX','Chikungunya (RT-PCR / IgM / IgG)','Sorologias & Virologia','',null,null,'chikungunya','soro','Atenção à transmissão vertical intraparto em viremia materna periparto (encefalopatia neonatal).'],
  ['HTLV','HTLV I e II','Sorologias & Virologia','',null,null,'\\bhtlv\\b','soro','Se mãe HTLV reagente confirmada, contraindicar aleitamento materno (fornecer fórmula + cabergolina).'],
  ['CHAGAS','Sorologia para Doença de Chagas','Sorologias & Virologia','',null,null,'doen[cç]a\\s+de\\s+chagas|trypanosoma\\s+cruzi','soro','Exige 2 métodos distintos para confirmação crônica.'],
  ['PARVO_B19','Parvovírus B19 (IgM / IgG / PCR)','Sorologias & Virologia','',null,null,'parvov[ií]rus','soro','Eritema infeccioso, crise aplásica transitória em falciformes e hidropsia fetal não imune.'],
  ['VARICELA','Varicela-Zoster (IgM / IgG)','Sorologias & Virologia','',null,null,'varicela[\\s-]*zoster','soro','Verificação de suscetibilidade pós-exposição (indicação de VZIG em gestantes, RN de risco e imunossuprimidos).'],
  ['SARAMPO','Sarampo (IgM / IgG / RT-PCR)','Sorologias & Virologia','',null,null,'\\bsarampo\\b','soro','Notificação compulsória imediata na simples suspeita clínica!'],
  ['PAINEL_RESP','Painel Viral Respiratório (SARS-CoV-2 / Influenza / VSR)','Sorologias & Virologia','',null,null,'painel\\s+viral|sars[\\s-]*cov[\\s-]*2|covid[\\s-]*19|influenza\\s*[ab]|\\bvsr\\b|v[ií]rus\\s+sincicial','soro','Define isolamento e indicação precoce de Oseltamivir na Influenza de risco.'],
  ['IGRA_PPD','PPD (Prova Tuberculínica) / IGRA (QuantiFERON)','Sorologias & Virologia','',null,null,'\\bppd\\b|prova\\s+tubercul[ií]nica|\\bigra\\b|quantiferon','soro','Investigação de Infecção Latente pelo Mycobacterium tuberculosis (ILTB — corte PPD ≥5 mm ou ≥10 mm conforme vacinação BCG recente).'],

  // 16. URINA, BIOQUÍMICA URINÁRIA & EXAMES FECAIS (16)
  ['EAS','Urina Tipo I (EAS / Sumário de Urina)','Urina & Fezes','',null,null,'urina\\s*(?:tipo\\s*)?(?:i|1)\\b|\\beas\\b|sum[aá]rio\\s+de\\s+urina','urina_fezes','Nitrito positivo é muito específico p/ enterobactérias (mas pode negativar em lactentes que urinam frequente); confirmar ITU com urocultura.'],
  ['GRAM_GOTA','Gram de Gota de Urina Não Centrifugada','Urina & Fezes','',null,null,'gram\\s+de\\s+gota','urina_fezes','Presença de ≥1 bactéria/campo correlaciona-se fortemente com >10⁵ UFC/mL na urocultura.'],
  ['ALB_CR_U','Relação Albumina/Creatinina Urinária (RAC)','Urina & Fezes','mg/g',0,30,'microalbumin[uú]ria|albumina\\s*\\/\\s*creatinina','urina_fezes','Normal <30 mg/g; A2 (moderada) 30–300 mg/g; A3 >300 mg/g (rastreio nefropatia diabética e HAS).'],
  ['PROT_CR_U','Relação Proteína/Creatinina Urinária (RPC)','Urina & Fezes','',0,0.2,'prote[ií]na\\s*\\/\\s*creatinina\\s+urin','urina_fezes','Normal <0,2 (>2a) ou <0,5 (<2a); ≥0,3 na gestante fecha proteinúria de Pré-Eclâmpsia; >2,0 faixa nefrótica!'],
  ['PROT_24H','Proteinúria de 24 horas','Urina & Fezes','mg/24h',0,150,'protein[uú]ria\\s+de\\s+24','urina_fezes','≥300 mg/24h na gestante define proteinúria da Pré-Eclâmpsia; >3,5 g/24h adulto (>50 mg/kg/d ou >40 mg/m²/h ped) faixa nefrótica.'],
  ['CA_CR_U','Relação Cálcio/Creatinina Urinária','Urina & Fezes','mg/mg',0,0.2,'c[aá]lcio\\s*\\/\\s*creatinina\\s+urin|calci[uú]ria','urina_fezes','>0,20 em maiores de 2 anos sugere hipercalciúria (causa comum de hematúria microscópica e nefrolitíase na infância).'],
  ['CITRATO_U','Citratúria / Oxalúria / Uricosúria 24h','Urina & Fezes','',null,null,'citrat[uú]ria|oxal[uú]ria|uricos[uú]ria','urina_fezes','Estudo metabólico de nefrolitíase.'],
  ['OSM_U','Osmolaridade Urinária','Urina & Fezes','mOsm/kg',50,1200,'osmola[lr]idade\\s+urin[aá]ria','urina_fezes','Útil no diagnóstico diferencial de SIADH (>100 mOsm/kg com hiponatremia) e Diabetes Insipidus (<300 mOsm/kg com hipernatremia).'],
  ['NA_URIN','Sódio Urinário (Amostra Isolada)','Urina & Fezes','mEq/L',null,null,'s[oó]dio\\s+urin[aá]rio','urina_fezes','<20 mEq/L sugere hipovolemia/retenção renal; >30–40 mEq/L em hiponatremia sugere SIADH, diurético ou perda cerebral/adrenal de sal.'],
  ['DISMORF_E','Pesquisa de Dismorfismo Eritrocitário','Urina & Fezes','%',0,20,'dismorfismo\\s+eritrocit[aá]rio|acant[oó]citos\\s+urin','urina_fezes','Predomínio dismórfico (>75%) ou ≥5% acantócitos aponta origem glomerular da hematúria.'],
  ['EPF','Parasitológico de Fezes (EPF / Hoffman / Faust / Baermann)','Urina & Fezes','',null,null,'parasitol[oó]gico\\s+de\\s+fezes|\\bepf\\b|\\bmif\\b|baermann','urina_fezes','3 amostras aumentam sensibilidade para Giardia e helmintos; Baermann-Moraes específico para Strongyloides.'],
  ['PSO','Pesquisa de Sangue Oculto nas Fezes','Urina & Fezes','',null,null,'sangue\\s+oculto\\s+nas\\s+fezes|\\bpso\\b','urina_fezes','Preferir método imunocromatográfico (FIT — não sofre interferência de carne vermelha/ferro).'],
  ['CALPROT','Calprotectina Fecal','Urina & Fezes','mcg/g',0,50,'calprotectina','urina_fezes','<50 normal; >200–250 mcg/g sugere inflamação mucosa intestinal (DII: Crohn / RCU; naturalmente mais alta em lactentes!).'],
  ['ELASTASE_F','Elastase Pancreática Fecal','Urina & Fezes','mcg/g',200,1000,'elastase\\s+(?:pancre[aá]tica|fecal)','urina_fezes','<200 mcg/g indica insuficiência pancreática exócrina (ex.: Fibrose Cística).'],
  ['SUBST_RED','Substâncias Redutoras e pH Fecal','Urina & Fezes','',null,null,'subst[aâ]ncias\\s+redutoras|ph\\s+fecal','urina_fezes','pH fecal < 5,5 com substâncias redutoras positivas sugere má absorção de carboidratos/lactose.'],
  ['CDIFF_TOX','Pesquisa Clostridioides difficile (GDH + Toxinas A/B / PCR)','Urina & Fezes','',null,null,'clostridioides|clostridium\\s+difficile|toxina\\s+a\\s*e?\\s*b','urina_fezes','Solicitar apenas em fezes diarreicas; não repetir como controle de cura.'],

  // 17. CULTURAS & MICROBIOLOGIA (13)
  ['UROCULTURA','Urocultura com Antibiograma','Culturas & Microbiologia','',null,null,'urocultura|cultura\\s+de\\s+urina','cultura','Pontos de corte: jato médio ≥100.000 UFC/mL; cateterismo vesical ≥50.000 UFC/mL (AAP); punção suprapúbica qualquer crescimento Gram-.'],
  ['HEMOCULTURA','Hemocultura Automatizada','Culturas & Microbiologia','',null,null,'hemoculturas?','cultura','Colher idealmente 2 amostras antes do ATB sem atrasar início em sepse; S. epidermidis em 1 única amostra sem cateter pensar em contaminação.'],
  ['COPROCULTURA','Coprocultura','Culturas & Microbiologia','',null,null,'coprocultura|cultura\\s+de\\s+fezes','cultura','Indicada em disenteria febril grave, surtos, RN/imunossuprimidos (Shigella, Salmonella, Campylobacter, E. coli).'],
  ['LIQUORCULT','Cultura de Líquor (LCR)','Culturas & Microbiologia','',null,null,'cultura\\s+de\\s+l[ií]quor|cultura\\s+lcr','cultura','Padrão-ouro etiológico na meningite bacteriana.'],
  ['SWAB_GBS','Cultura Vaginal/Retal p/ Streptococcus agalactiae (GBS)','Culturas & Microbiologia','',null,null,'streptococcus\\s+agalactiae|estreptococo\\s+do\\s+grupo\\s+b|\\bgbs\\b','cultura','Rastreio universal na gestante entre 35 e 37 semanas (profilaxia intraparto com Penicilina Cristalina ou Ampicilina).'],
  ['CULT_OROF','Cultura de Orofaringe / Teste Rápido Strepto A','Culturas & Microbiologia','',null,null,'cultura\\s+de\\s+orofaringe|teste\\s+r[aá]pido\\s+estreptoc','cultura','Confirma faringotonsilite por Streptococcus pyogenes.'],
  ['CULT_ESCARRO','Cultura de Escarro / Aspirado Traqueal / LBA','Culturas & Microbiologia','',null,null,'cultura\\s+de\\s+(?:escarro|aspirado\\s+traqueal|secre[cç][aã]o\\s+traqueal|lavado\\s+broncoalveolar)','cultura','Avaliar qualidade da amostra (células epiteliais vs PMN) e diferenciar colonização de PAV.'],
  ['CULT_PLEURAL','Cultura de Líquido Pleural / Ascítico / Sinovial','Culturas & Microbiologia','',null,null,'cultura\\s+de\\s+l[ií]quido\\s+(?:pleural|asc[ií]tico|peritoneal|sinovial)','cultura','Inocular líquido ascítico/pleural diretamente em frasco de hemocultura à beira do leito aumenta positividade!'],
  ['CULT_SECR','Cultura de Secreção / Tecido Profundo / Abscesso','Culturas & Microbiologia','',null,null,'cultura\\s+de\\s+(?:secre[cç][aã]o|ferida|fragmento|tecido|osso)','cultura','Em úlceras/pé diabético, colher fragmento profundo pós-desbridamento (nunca swab superficial!).'],
  ['CULT_CATETER','Cultura de Ponta de Cateter','Culturas & Microbiologia','',null,null,'ponta\\s+de\\s+cateter','cultura','Maki ≥15 UFC pareado com hemocultura periférica confirma ICSRC.'],
  ['BAAR','Baciloscopia (BAAR) & Teste Rápido Molecular TB (TRM-TB)','Culturas & Microbiologia','',null,null,'\\bbaar\\b|baciloscopia|trm[\\s-]*tb|genexpert','cultura','TRM-TB detecta M. tuberculosis e resistência à Rifampicina em ~2 horas; em crianças pequenas usar lavado gástrico/escarro induzido.'],
  ['CULT_BK','Cultura para Micobactérias (BK)','Culturas & Microbiologia','',null,null,'cultura\\s+para\\s+(?:micobact[eé]rias|\\bbk\\b|koch)','cultura','Maior sensibilidade que o BAAR na tuberculose paucibacilar pediátrica.'],
  ['FUNGOS','Exame Micológico Direto & Cultura para Fungos','Culturas & Microbiologia','',null,null,'cultura\\s+para\\s+fungos|pesquisa\\s+de\\s+fungos|micol[oó]gico\\s+direto|tinta\\s+da\\s+china|criptococo','cultura','Inclui pesquisa de Cryptococcus (antígeno CrAg / tinta da China) e Candida.'],

  // 18. LÍQUIDOS CAVITÁRIOS, CITOLOGIA, GENÉTICA & TRIAGENS ESPECIAIS (14)
  ['LCR','Líquor Completo (Citologia, Glicose, Proteína, Lactato, Gram, Látex)','Líquidos & Citologia','',null,null,'l[ií]quido\\s+cefalorraquidiano|\\bl[ií]quor\\b|\\blcr\\b(?!\\s*cult)','liquido','RN termo normal aceita até 20–25 cél/mm³ e ptn até 120–150 mg/dL; >1 mês normal ≤5 cél e ptn <40. Glicorraquia normal ≥2/3 da glicemia pareada.'],
  ['PAINEL_LCR','Painel Molecular Meningite/Encefalite no LCR (FilmArray)','Líquidos & Citologia','',null,null,'painel\\s+(?:meningite|molecular\\s+l[ií]quor)|filmarray','liquido','Detecta simultaneamente bactérias (meningococo, pneumococo, Hib, GBS, E. coli, Listeria), vírus (HSV, enterovírus, HHV6) e Cryptococcus.'],
  ['LIQ_PLEURAL','Líquido Pleural (Critérios de Light, pH, Glicose, ADA, Citologia)','Líquidos & Citologia','',null,null,'l[ií]quido\\s+pleural','liquido','Exsudato se Ptn Pl/S >0,5 ou LDH Pl/S >0,6 ou LDH >2/3 LSN. Drenar parapneumônico se pH <7,20, Glic <40, LDH >1000, pus ou Gram+. ADA >40 sugere TB pleural!'],
  ['LIQ_ASCITICO','Líquido Ascítico (PMN, GASA, Proteínas, Amilase)','Líquidos & Citologia','',null,null,'l[ií]quido\\s+asc[ií]tico|l[ií]quido\\s+peritoneal','liquido','GASA (Alb sérica − Alb ascítica) ≥1,1 = hipertensão portal; PMN ≥250/mm³ = Peritonite Bacteriana Espontânea (PBE -> Ceftriaxona + Albumina D1/D3!).'],
  ['LIQ_SINOVIAL','Líquido Sinovial (Celularidade, Cristais, Gram)','Líquidos & Citologia','',null,null,'l[ií]quido\\s+sinovial','liquido','>50.000 leucócitos/mm³ com >75–90% PMN fortemente sugestivo de Artrite Séptica (emergência ortopédica!).'],
  ['CITOLOGIA','Citologia Oncótica Cervicovaginal (Papanicolaou)','Líquidos & Citologia','',null,null,'citologia\\s+onc[oó]tica|colpocitologia|papanicolaou|citopatol[oó]gico\\s+cerv','cito','Rastreio de colo uterino (25 a 64 anos após início da atividade sexual).'],
  ['HPV_DNA','Teste Molecular DNA-HPV Oncogênico','Líquidos & Citologia','',null,null,'dna[\\s-]*hpv|pesquisa\\s+de\\s+hpv\\s+alto\\s+risco','cito','Rastreio primário de alta sensibilidade para HPV 16, 18 e outros tipos de alto risco.'],
  ['BIOPSIA_AP','Exame Anatomopatológico / Biópsia','Líquidos & Citologia','',null,null,'anatomopatol[oó]gico|histopatol[oó]gico|\\bbi[oó]psia\\b','cito','Registrar conclusão histológica e margens no prontuário.'],
  ['MIELOGRAMA','Mielograma & Imunofenotipagem','Líquidos & Citologia','',null,null,'mielograma|imunofenotipagem','cito','Investigação medular de citopenias inexplicadas, leucemias e calazar.'],
  ['TESTE_SUOR','Teste do Suor (Dosagem de Cloreto)','Líquidos & Citologia','mEq/L',0,29,'teste\\s+do\\s+suor|cloro\\s+no\\s+suor','rotina','<30 normal; 30–59 intermediário (repetir/genética CFTR); ≥60 mEq/L em 2 amostras confirma Fibrose Cística.'],
  ['PEZINHO','Triagem Neonatal Biológica (Teste do Pezinho)','Líquidos & Citologia','',null,null,'teste\\s+do\\s+pezinho|triagem\\s+neonatal\\s+biol|trec\\b|irt\\s+neonatal','cito','Coleta ideal 3º–5º dia; prematuros, <2.500g, UTIN ou transfundidos exigem recoleta protocolar aos 30 dias (e 120d pós-transfusão).'],
  ['CARIOTIPO','Cariótipo com Banda G / CGH-Array','Líquidos & Citologia','',null,null,'cari[oó]tipo|cgh[\\s-]*array|microarray\\s+cromoss','cito','Investigação genética de trissomias (T21/T18/T13), Turner (45,X — pedir em toda menina com baixa estatura inexplicada!), DDS e TEA/atraso global.'],
  ['PEATE_EOA','Triagem Auditiva (EOA / PEATE-A / BERA)','Líquidos & Citologia','',null,null,'emiss[oõ]es\\s+otoac[uú]sticas|\\bpeate\\b|\\bbera\\b','cito','Com qualquer indicador de risco auditivo (IRDA / UTIN >5d), realizar obrigatoriamente PEATE-A/BERA.'],
  ['ESPERMOGRAMA','Espermograma','Líquidos & Citologia','',null,null,'espermograma','cito','Avaliação de fertilidade masculina.'],

  // 19. EXTRAS ESPECIALIZADOS (COMPLEMENTANDO +360 EXAMES LAB / BIOQUÍMICA / IMUNO / METABÓLICOS)
  ['AC_METILMAL','Ácido Metilmalônico Sérico','Vitaminas & Metais','nmol/L',0,370,'[aá]cido\\s+metilmal[oô]nico','rotina','Marcador funcional sensível de deficiência tecidual de Vitamina B12 e acidemia metilmalônica.'],
  ['ZPP','Zinco-Protoporfirina Eritrocitária','Metabolismo do Ferro','mcmol/mol',0,70,'protoporfirina','rotina','Eleva-se na ferropenia e intoxicação por chumbo.'],
  ['HEPCIDINA','Hepcidina Sérica','Metabolismo do Ferro','ng/mL',null,null,'hepcidina','rotina','Regulador central da homeostase do ferro.'],
  ['HB_S','Hemoglobina S (%)','Hematologia','%',0,0,'hemoglobina\\s+s\\b','rotina','Meta em protocolo de transfusão crônica falciforme geralmente <30%.'],
  ['HB_F','Hemoglobina Fetal — HbF (%)','Hematologia','%',0,2,'hemoglobina\\s+(?:fetal|f\\b)','rotina','Eleva-se com uso de Hidroxiureia na doença falciforme (efeito protetor!).'],
  ['HB_A2','Hemoglobina A2 (%)','Hematologia','%',1.5,3.5,'hemoglobina\\s+a2','rotina','HbA2 > 3,5% característica do traço beta-talassêmico (pode falsamente normalizar se houver ferropenia grave associada).'],
  ['KLEIHAUER','Teste de Kleihauer-Betke (Hemorragia Feto-Materna)','Hematologia','',null,null,'kleihauer','cito','Quantifica volume de sangue fetal na circulação materna para ajuste de dose de Imunoglobulina Anti-D.'],
  ['ADAMTS13','Atividade de ADAMTS13','Hematologia','%',50,150,'adamts[\\s-]*13','rotina','<10% confirma Púrpura Trombocitopênica Trombótica (PTT).'],
  ['ESQUIZOC','Pesquisa de Esquizócitos (Hematoscopia)','Hematologia','',null,null,'esquiz[oó]citos','cito','Sinal de anemia hemolítica microangiopática (SHU, PTT, Síndrome HELLP, CIVD).'],
  ['TEG_ROTEM','Tromboelastograma (TEG / ROTEM)','Coagulação','',null,null,'tromboelastograma|\\brotem\\b','cito','Guia transfusão alvo-dirigida no trauma grave e cirurgia cardíaca/hepática.'],
  ['FATOR_X','Fator X da Coagulação','Coagulação','%',70,150,'fator\\s+x\\b(?!a|i)','rotina','Via comum da coagulação.'],
  ['FATOR_XI','Fator XI da Coagulação','Coagulação','%',65,150,'fator\\s+xi\\b','rotina','Hemofilia C.'],
  ['FATOR_XII','Fator XII da Coagulação','Coagulação','%',50,150,'fator\\s+xii\\b','rotina','Alarga TTPa in vitro SEM causar sangramento clínico!'],
  ['FATOR_XIII','Fator XIII (Estabilizador de Fibrina)','Coagulação','%',70,150,'fator\\s+xiii\\b','rotina','Sangramento tardio de coto umbilical com TP e TTPa normais!'],
  ['HOMOCIST_U','Pesquisa de Erros Inatos / Aminoácidos Plasmáticos','Endocrinologia','',null,null,'cromatografia\\s+de\\s+amino[aá]cidos|perfil\\s+de\\s+acilcarnitinas|[aá]cidos\\s+org[aâ]nicos\\s+urin','cito','Investigação metabólica neonatal (espectrometria de massas em tandem).'],
  ['GALACTOSE_T','Galactose Total / GALT','Endocrinologia','mg/dL',0,10,'galactose[\\s-]*1[\\s-]*fosfato|\\bgalt\\b|galactose\\s+total','rotina','Confirmação de Galactosemia (suspender lactose imediatamente na suspeita!).'],
  ['FENILALANINA','Fenilalanina Plasmática (PKU)','Endocrinologia','mg/dL',0.5,2.0,'fenilalanina','rotina','Confirmação e controle dietético da Fenilcetonúria.'],
  ['TIROSINA','Tirosina Plasmática','Endocrinologia','mg/dL',0.5,2.5,'tirosina\\s+plasm','rotina','Investigação de tirosinemia hereditária.'],
  ['SUCCINILAC','Succinilacetona','Endocrinologia','',null,null,'succinilacetona','rotina','Marcador patognomônico da Tirosinemia Tipo 1.'],
  ['PIRUVATO','Piruvato Sérico','Endocrinologia','mg/dL',0.3,0.9,'piruvato','rotina','Relação Lactato/Piruvato avalia doenças mitocondriais.'],
  ['COPROPORF','Porfirinas / Porfobilinogênio Urinário','Urina & Fezes','',null,null,'porfobilinog[eê]nio|porfirinas','urina_fezes','Investigação de Porfiria Intermitente Aguda na dor abdominal recorrente inexplicada.'],
  ['CATECOL_U','Catecolaminas Urinárias 24h','Urina & Fezes','',null,null,'catecolaminas\\s+urin','urina_fezes','Investigação de hipertensão secundária / tumores neurogênicos.'],
  ['5_HIAA','Ácido 5-Hidroxi-Indolacético (5-HIAA)','Urina & Fezes','mg/24h',2,9,'5[\\s-]*hiaa|hidroxi[\\s-]*indolac[eé]tico','urina_fezes','Pesquisa de síndrome carcinoide.'],
  ['ECA_S','Enzima Conversora de Angiotensina (ECA Sérica)','Autoimunidade & Alergia','U/L',12,68,'enzima\\s+conversora\\s+de\\s+angiotensina|\\beca\\s+s[eé]rica\\b','rotina','Elevada na sarcoidose e doença de Gaucher.'],
  ['QUITOTRIOS','Quitotriosidase','Autoimunidade & Alergia','nmol/h/mL',0,120,'quitotriosidase','rotina','Biomarcador de doenças lisossômicas de depósito (Gaucher / Niemann-Pick).'],
  ['CRIOGLOB','Pesquisa de Crioglobulinas','Autoimunidade & Alergia','',null,null,'crioglobulinas','soro','Vasculite crioglobulinêmica (associada ao HCV).'],
  ['HLA_B27','Pesquisa de HLA-B27','Autoimunidade & Alergia','',null,null,'hla[\\s-]*b27','cito','Associado às espondiloartrites, sacroileíte, artrite relacionada à entesite e uveíte anterior aguda.'],
  ['HLA_DQ2_DQ8','Tipagem HLA-DQ2 e HLA-DQ8','Autoimunidade & Alergia','',null,null,'hla[\\s-]*dq[28]','cito','Alto valor preditivo negativo: ausência de DQ2 e DQ8 praticamente exclui Doença Celíaca!'],
  ['ANTI_LKM1','Anti-LKM1 e Antimúsculo Liso (ASMA)','Autoimunidade & Alergia','',null,null,'anti[\\s-]*lkm|antim[uú]sculo\\s+liso','soro','Investigação de Hepatite Autoimune tipos 1 e 2.'],
  ['AMA','Antimitocôndria (AMA)','Autoimunidade & Alergia','',null,null,'antimitoc[oô]ndria','soro','Colangite biliar primária.'],
  ['ASCA','ASCA (Anti-Saccharomyces cerevisiae)','Autoimunidade & Alergia','',null,null,'\\basca\\b|saccharomyces','soro','Auxilia na diferenciação entre Doença de Crohn (ASCA+) e RCU (p-ANCA+).'],
  ['ANTI_NMDAR','Painel Autoimune Encefalite (Anti-NMDAR / MOG / AQP4)','Autoimunidade & Alergia','',null,null,'anti[\\s-]*nmda|anti[\\s-]*mog|aquaporina[\\s-]*4','soro','Encefalite autoimune e doenças desmielinizantes pediátricas/adultas.'],
  ['ACETILCOL_R','Anticorpo Antirreceptor de Acetilcolina (Anti-AChR)','Autoimunidade & Alergia','nmol/L',0,0.4,'receptor\\s+de\\s+acetilcolina|anti[\\s-]*achr','rotina','Diagnóstico de Miastenia Gravis.'],
  ['NBT_DHR','Teste de DHR (Di-hidrorodamina) / NBT','Autoimunidade & Alergia','',null,null,'di[\\s-]*hidrorodamina|\\bdhr\\b|\\bnbt\\b','cito','Rastreio de Doença Granulomatosa Crônica (erro inato da imunidade fagocitária).'],
  ['SUBPOP_LINF','Imunofenotipagem Linfocitária (CD3, CD4, CD8, CD19, NK)','Autoimunidade & Alergia','',null,null,'subpopula[cç][oõ]es\\s+linfocit|cd19|cd56','cito','Investigação de imunodeficiências primárias (Erros Inatos da Imunidade).'],
  ['PLGF_SFLT1','Razão sFlt-1 / PlGF (Biomarcadores Pré-Eclâmpsia)','Endocrinologia','',0,38,'sflt[\\s-]*1|\\bplgf\\b','rotina','Razão ≤ 38 tem elevado valor preditivo negativo para descartar Pré-Eclâmpsia em curto prazo (1–4 semanas).'],
  ['FIBRONECT_F','Fibronectina Fetal','Endocrinologia','',null,null,'fibronectina\\s+fetal','soro','Alto valor preditivo negativo para parto prematuro nos próximos 7–14 dias.'],
  ['PAPP_A','PAPP-A & Free Beta-hCG (Rastreio 1º Trimestre)','Endocrinologia','',null,null,'papp[\\s-]*a','rotina','Rastreio bioquímico de aneuploidias e risco de pré-eclâmpsia no 1º trimestre.'],
  ['LEPTOSPIROSE','Sorologia / MAT / ELISA IgM para Leptospirose','Sorologias & Virologia','',null,null,'leptospirose','soro','Febre + mialgia intensa em panturrilhas + sufusão conjuntival + icterícia rubínica + LRA com K+ normal/baixo!'],
  ['FEBRE_MACUL','Sorologia / PCR para Febre Maculosa (Rickettsia)','Sorologias & Virologia','',null,null,'febre\\s+maculosa|rickettsia','soro','Na suspeita epidemiológica (carrapato/capivara + febre + exantema palmoplantar), iniciar DOXICICLINA imediata (inclusive em crianças!) sem esperar sorologia!'],
  ['LEISHMANIA','Sorologia rK39 / Pesquisa Direta p/ Leishmaniose Visceral','Sorologias & Virologia','',null,null,'leishmaniose|calazar|\\brk39\\b','soro','Febre prolongada + esplenomegalia maciça + pancitopenia + inversão albumina/globulina.'],
  ['MALARIA','Gota Espessa / Teste Rápido para Malária','Sorologias & Virologia','',null,null,'gota\\s+espessa|mal[aá]ria|plasmodium','soro','Obrigatório em síndrome febril com viagem recente à Região Amazônica ou área endêmica.'],
  ['BRUCELOSE','Sorologia Rosa Bengala / Aglutinação p/ Brucelose','Sorologias & Virologia','',null,null,'brucelose|rosa\\s+bengala','soro','Febre prolongada / contato rural ou laticínios não pasteurizados.'],
  ['BARTONELLA','Sorologia para Bartonella henselae (Arranhadura do Gato)','Sorologias & Virologia','',null,null,'bartonella|arranhadura\\s+do\\s+gato','soro','Linfonodomegalia regional subaguda/febre prolongada após contato com gatos jovens.'],
  ['COQUELUCHE','PCR / Cultura Nasofaríngea para Bordetella pertussis','Culturas & Microbiologia','',null,null,'bordetella\\s+pertussis|coqueluche','cultura','Tosse paroxística / guincho / apneia ou cianose em lactentes + leucocitose com linfocitose intensa!'],
  ['MYCOPLASMA','Sorologia IgM / PCR para Mycoplasma pneumoniae','Sorologias & Virologia','',null,null,'mycoplasma\\s+pneumoniae','soro','Pneumonia atípica em escolares/adolescentes (pode cursar com miringite, rash/MIRM e crioaglutininas).'],
  ['CHLAMYDIA_TR','PCR para Chlamydia trachomatis & Neisseria gonorrhoeae','Culturas & Microbiologia','',null,null,'chlamydia\\s+trachomatis|neisseria\\s+gonorrhoeae','cultura','ISTs cervicais/uretrais e conjuntivite/pneumonia afebril eosinofílica do lactente (1–3 meses).'],
  ['GALACTOMAN','Galactomanana & Beta-D-Glucana','Sorologias & Virologia','',null,null,'galactomanana|beta[\\s-]*d[\\s-]*glucana','soro','Investigação de aspergilose/infecção fúngica invasiva em neutropênicos e UTI.'],
  ['ROTAVIRUS_F','Pesquisa de Rotavírus / Adenovírus / Norovírus Fecal','Urina & Fezes','',null,null,'rotav[ií]rus|norov[ií]rus|adenov[ií]rus\\s+fecal','urina_fezes','Vigilância etiológica em gastroenterite aguda grave.'],
  ['GORDURA_FEC','Sudam III / Gordura Fecal (Esteatócrito)','Urina & Fezes','',null,null,'sudam\\s+iii|esteat[oó]crito|gordura\\s+fecal','urina_fezes','Triagem de esteatorreia / síndrome disabsortiva.'],
  ['ALFA1_FECAL','Alfa-1 Antitripsina Fecal','Urina & Fezes','mg/g',0,2.0,'alfa[\\s-]*1[\\s-]*antitripsina\\s+fecal','urina_fezes','Elevada na enteropatia perdedora de proteínas (ex.: linfangiectasia intestinal, pós-Fontan).'],
  ['OXIURUS_FITA','Método da Fita Gomada (Graham — Enterobius vermicularis)','Urina & Fezes','',null,null,'fita\\s+gomada|enterobius','urina_fezes','Maior sensibilidade que o EPF comum para oxiuríase (prurido anal noturno).']
];

// Expansão adicional de subitens padronizados (alergia específica, aminoácidos, fatores, sorologias e painéis) p/ superar 360 entradas pesquisáveis
const EXTRA_ITEMS = [
  ['IGE_LEITE','IgE Específica — Leite de Vaca (f2)','Autoimunidade & Alergia','kU/L',0,0.35,'ige[^\\n]{0,20}leite|\\bf2\\s+leite\\b','rotina','Sensibilização ao leite de vaca total.'],
  ['IGE_ALFALAC','IgE Específica — Alfa-lactoalbumina (f76)','Autoimunidade & Alergia','kU/L',0,0.35,'alfa[\\s-]*lactoalbumina|\\bf76\\b','rotina','Fração termolábil do soro do leite.'],
  ['IGE_BETALAC','IgE Específica — Beta-lactoglobulina (f77)','Autoimunidade & Alergia','kU/L',0,0.35,'beta[\\s-]*lactoglobulina|\\bf77\\b','rotina','Fração do soro do leite.'],
  ['IGE_CASEINA','IgE Específica — Caseína (f78)','Autoimunidade & Alergia','kU/L',0,0.35,'\\bcase[ií]na\\b|\\bf78\\b','rotina','Termoestável — títulos elevados associam-se a alergia mais persistente mesmo a assados (baked milk).'],
  ['IGE_CLARA','IgE Específica — Clara de Ovo (f1)','Autoimunidade & Alergia','kU/L',0,0.35,'clara\\s+de\\s+ovo','rotina','Principal fonte alergênica do ovo.'],
  ['IGE_OVOMUC','IgE Específica — Ovomucoide (f233)','Autoimunidade & Alergia','kU/L',0,0.35,'ovomuc[oó]ide|\\bf233\\b','rotina','Termoestável — prediz reatividade mesmo ao ovo cozido/assado.'],
  ['IGE_AMENDOIM','IgE Específica — Amendoim (f13) / Ara h 2','Autoimunidade & Alergia','kU/L',0,0.35,'ara\\s*h\\s*2|ige[^\\n]{0,18}amendoim','rotina','Ara h 2 correlaciona-se com maior risco de anafilaxia sistêmica.'],
  ['IGE_SOJA','IgE Específica — Soja (f14)','Autoimunidade & Alergia','kU/L',0,0.35,'ige[^\\n]{0,18}soja','rotina','Avaliação de alergia alimentar IgE-mediada à soja.'],
  ['IGE_TRIGO','IgE Específica — Trigo (f4) / Ômega-5-Gliadina','Autoimunidade & Alergia','kU/L',0,0.35,'[oô]mega[\\s-]*5[\\s-]*gliadina|ige[^\\n]{0,18}trigo','rotina','Alergia IgE ao trigo (distinta da Doença Celíaca!).'],
  ['IGE_ACAROS','IgE Específica — Ácaros (D. pteronyssinus / B. tropicalis)','Autoimunidade & Alergia','kU/L',0,0.35,'dermatophagoides|blomia\\s+tropicalis','rotina','Principais aeroalérgenos na rinite alérgica e asma no Brasil.'],
  ['TRIP_QUIM','Quimotripsina / Tripsina Imunorreativa (IRT)','Endocrinologia','ng/mL',0,70,'tripsina\\s+imunorreativa|\\birt\\b','rotina','Marcador do Teste do Pezinho para Fibrose Cística (se 2 dosagens elevadas até 30d -> encaminhar ao Teste do Suor).'],
  ['TREC_KREC','TREC e KREC (Triagem Neonatal SCID / Agamaglobulinemia)','Autoimunidade & Alergia','cópias/mcL',25,500,'\\btrec\\b|\\bkrec\\b','rotina','Alterado no Pezinho = EMERGÊNCIA IMUNOLÓGICA: proibir BCG, Rotavírus e qualquer vacina viva atenuada até avaliação!'],
  ['SMN1_AME','Pesquisa Genética SMN1 (Atrofia Muscular Espinhal — AME)','Líquidos & Citologia','',null,null,'\\bsmn1\\b|atrofia\\s+muscular\\s+espinhal','cito','Deleção homozigótica do éxon 7 do SMN1 confirma AME 5q (terapia modificadora precoce muda prognóstico!).'],
  ['AC_LACT_LCR','Lactato no Líquor','Líquidos & Citologia','mmol/L',1.1,2.4,'lactato\\s+no\\s+l[ií]quor|lactato\\s+lcr','liquido','>3,5–4,0 mmol/L auxilia a diferenciar meningite bacteriana de viral.'],
  ['ADA_PLEURAL','Adenosina Deaminase (ADA — Pleural / LCR / Ascítico)','Líquidos & Citologia','U/L',0,40,'adenosina\\s+deaminase|\\bada\\b\\s+(?:pleural|l[ií]quor)','liquido','ADA > 40 U/L em exsudato pleural linfocítico tem alta acurácia para Tuberculose Pleural.'],
  ['GASO_CORDAO','Gasometria de Cordão Umbilical','Gasometria','',7.20,7.40,'gasometria\\s+de\\s+cord[aã]o|ph\\s+arterial\\s+cord[aã]o','gaso','pH arterial umbilical < 7,00 e/ou BE ≤ −12 mmol/L são critérios de acidose metabólica perinatal grave (avaliar hipotermia terapêutica se ≥35s + EHI mod/grave <6h!).'],
  ['PROINSULINA','Pró-Insulina Intacta','Glicemia & Lipídios','pmol/L',2,11,'pr[oó][\\s-]*insulina','rotina','Investigação de hipoglicemia hiperinsulinêmica / insulinoma.'],
  ['AC_GRAXOS_L','Ácidos Graxos Livres & Beta-Hidroxibutirato na Hipoglicemia','Glicemia & Lipídios','',null,null,'[aá]cidos\\s+graxos\\s+livres','rotina','Amostra crítica na hipoglicemia: AGL e cetonas ambos baixos sugerem hiperinsulinismo; AGL alto e cetona baixa sugerem defeito de beta-oxidação!'],
  ['CORT_ESTIM','Cortisol Pós-Estímulo (ACTH / Hipoglicemia)','Endocrinologia','mcg/dL',18,45,'cortisol\\s+(?:p[oó]s|60\\s*min)','rotina','Pico ≥ 18 mcg/dL geralmente confirma reserva adrenal adequada.'],
  ['LH_POS_GNRH','LH Pós-Estímulo com GnRH / Leuprorrelina','Endocrinologia','UI/L',null,null,'lh\\s+(?:p[oó]s|ap[oó]s|30|60|120)','rotina','Pico de LH > 4–5 UI/L confirma ativação central do eixo gonadotrófico.'],
  ['CLORO_URIN','Cloreto Urinário','Urina & Fezes','mEq/L',null,null,'cloreto\\s+urin[aá]rio|cloro\\s+urin[aá]rio','urina_fezes','Diferencia alcalose metabólica cloreto-responsiva (<20: vômitos/SNG/diurético prévio) da resistente (>20: Bartter/Gitelman/hiperaldo).'],
  ['TTKG','Gradiente Transtubular de Potássio / K Urinário','Urina & Fezes','',null,null,'pot[aá]ssio\\s+urin[aá]rio|\\bttkg\\b','urina_fezes','Avalia perda renal vs extrarrenal de potássio.'],
  ['MIOGLOB_U','Mioglobinúria','Urina & Fezes','',null,null,'mioglobin[uú]ria','urina_fezes','EAS com fita "sangue +++" porém sem hemácias à microscopia = pensar em mioglobinúria (rabdomiólise) ou hemoglobinúria!'],
  ['BETA2_TRANSF','Beta-2 Transferrina (Fístula Liquórica)','Líquidos & Citologia','',null,null,'beta[\\s-]*2[\\s-]*transferrina','liquido','Confirma presença de líquor em rinorreia/otorreia pós-TCE.'],
  ['ANTIG_PNEUMO_U','Antígeno Urinário p/ Pneumococo & Legionella','Urina & Fezes','',null,null,'ant[ií]geno\\s+urin[aá]rio[^\\n]{0,20}(?:pneumococo|legionella)','urina_fezes','Diagnóstico rápido em Pneumonia Adquirida na Comunidade grave em adultos.'],
  ['HISTOPLASMA_U','Antígeno de Histoplasma (Urinário / Sérico)','Urina & Fezes','',null,null,'histoplasma','urina_fezes','Investigação de histoplasmose disseminada.'],
  ['PCR_COQUEL','RT-PCR Painel Bacteriano Atípico (Mycoplasma / Chlamydophila / Bordetella)','Culturas & Microbiologia','',null,null,'chlamydophila\\s+pneumoniae','cultura','Diagnóstico molecular de agentes respiratórios atípicos.'],
  ['SWAB_MRSA','Swab de Vigilância (MRSA / KPC / VRE)','Culturas & Microbiologia','',null,null,'swab\\s+de\\s+vigil[aâ]ncia|\\bkpc\\b|\\bvre\\b|carbapenemase','cultura','Define precaução de contato hospitalar (colonização sozinha não indica antibiótico sistêmico).'],
  ['ANTIBIOGRAMA','Teste de Sensibilidade aos Antimicrobianos (TSA / MIC)','Culturas & Microbiologia','',null,null,'antibiograma|\\bmic\\b\\s*[:=]','cultura','Sempre desescalonar para o antibiótico eficaz de espectro mais estreito guiado pela CIM/MIC.'],
  ['ESBL_FENOT','Detecção de ESBL / AmpC','Culturas & Microbiologia','',null,null,'\\besbl\\b|beta[\\s-]*lactamase\\s+de\\s+espectro\\s+estendido','cultura','ESBL positiva invalida penicilinas e cefalosporinas -> preferir Carbapenêmico (ou nitrofurantoína/fosfomicina se cistite baixa sensível).'],
  ['TROP_T_NEO','Troponina / CK-MB Neonatal (Asfixia Perinatal)','Inflamatórios & Cardio','',null,null,'troponina\\s+t\\s+neonatal','rotina','Avalia disfunção miocárdica hipóxico-isquêmica pós-asfixia.'],
  ['FERR_GLICO','Ferritina Glicosilada / Triglicérides + Fibrinogênio (SAM / HLH)','Inflamatórios & Cardio','',null,null,'linfo[\\s-]*histiocitose|hemofagoc[ií]tica','rotina','Ferritina >10.000 ng/mL + queda de VHS/fibrinogênio + hipertrigliceridemia + citopenias = alerta para Síndrome de Ativação Macrofágica / HLH!'],
  ['IL2R_SOL','CD25 Solúvel (sIL-2R)','Autoimunidade & Alergia','U/mL',0,2400,'cd25\\s+sol[uú]vel|sil[\\s-]*2r','rotina','Critério diagnóstico de Linfo-histiocitose Hemofagocítica (HLH).'],
  ['CALCIO_U24','Calciúria de 24 horas','Urina & Fezes','mg/kg/24h',0,4.0,'calci[uú]ria\\s+de\\s+24','urina_fezes','>4 mg/kg/24h confirma hipercalciúria.'],
  ['AC_VANIL_24','Catecolaminas e Metanefrinas Urinárias 24h','Urina & Fezes','',null,null,'metanefrinas\\s+urin','urina_fezes','Rastreio de tumores cromafins.'],
  ['CREAT_U','Creatinina Urinária','Urina & Fezes','mg/dL',null,null,'creatinina\\s+urin[aá]ria','urina_fezes','Usada para validar coleta de 24h e calcular relações urinárias (RPC, RAC, Ca/Cr).'],
  ['UREIA_U','Ureia Urinária / FEUreia','Urina & Fezes','%',35,70,'ureia\\s+urin[aá]ria|\\bfeur[eé]ia\\b','urina_fezes','FEUreia < 35% indica etiologia pré-renal mesmo sob efeito de furosemida.'],
  ['PROTEINA_BENCE','Proteína de Bence-Jones / Imunofixação Urinária','Urina & Fezes','',null,null,'bence[\\s-]*jones|imunofixa[cç][aã]o','urina_fezes','Pesquisa de cadeias leves livres monoclonais.'],
  ['CADEIAS_LEVES','Cadeias Leves Livres Séricas (Kappa / Lambda)','Hematologia','',null,null,'cadeias\\s+leves\\s+livres|rela[cç][aã]o\\s+kappa','rotina','Investigação de gamopatias monoclonais.'],
  ['ERITROPOETINA','Eritropoetina Sérica (EPO)','Hematologia','mUI/mL',4,29,'eritropoetina','rotina','Baixa na anemia da DRC e policitemia vera; alta nas policitemias secundárias a hipóxia.'],
  ['VISCOSIDADE','Viscosidade Sérica','Hematologia','',1.4,1.8,'viscosidade\\s+s[eé]rica','rotina','Avaliação de síndrome de hiperviscosidade.'],
  ['OSMOL_FECAL','Gap Osmolar Fecal','Urina & Fezes','mOsm/kg',0,50,'gap\\s+osmolar\\s+fecal','urina_fezes','>100 mOsm/kg define diarreia osmótica (cede com jejum); <50 mOsm/kg define diarreia secretora (persiste em jejum).'],
  ['REDUCAO_FEZES','Pesquisa de Leucócitos e Lactoferrina Fecal','Urina & Fezes','',null,null,'leuc[oó]citos\\s+fecais|lactoferrina\\s+fecal','urina_fezes','Sugere diarreia inflamatória/invasiva.'],
  ['TRIPSINA_FEC','Atividade Triptica Fecal','Urina & Fezes','',null,null,'tripsina\\s+fecal','urina_fezes','Substituída modernamente pela Elastase Pancreática Fecal.'],
  ['TESTE_HIDROG','Teste Respiratório do Hidrogênio Expirado (Lactose / SIBO)','Urina & Fezes','ppm',0,20,'hidrog[eê]nio\\s+expirado','cito','Elevação >20 ppm sobre o basal confirma má absorção de lactose ou supercrescimento bacteriano.'],
  ['UREASE_HP','Teste Respiratório / Antígeno Fecal p/ Helicobacter pylori','Urina & Fezes','',null,null,'helicobacter\\s+pylori|ant[ií]geno\\s+fecal\\s+h\\.?\\s*pylori','urina_fezes','Controle não invasivo de erradicação (suspender IBP 2 semanas e ATB 4 semanas antes!).'],
  ['SORO_CELIACA_G','Peptídeo Gliadina / Painel Celíaco Completo','Autoimunidade & Alergia','',null,null,'painel\\s+cel[ií]aco','rotina','Avaliar sempre em conjunto com consumo regular de glúten.'],
  ['ANTI_MPO','Anti-MPO (Mieloperoxidase)','Autoimunidade & Alergia','U/mL',0,20,'anti[\\s-]*mpo','rotina','Associado ao p-ANCA (poliangeíte microscópica / EGPA).'],
  ['ANTI_PR3','Anti-PR3 (Proteinase 3)','Autoimunidade & Alergia','U/mL',0,20,'anti[\\s-]*pr3','rotina','Associado ao c-ANCA (granulomatose com poliangeíte).'],
  ['ANTI_GBM','Antimembrana Basal Glomerular (Anti-GBM)','Autoimunidade & Alergia','',null,null,'membrana\\s+basal\\s+glomerular|anti[\\s-]*gbm','soro','Síndrome pulmão-rim (Goodpasture).'],
  ['ANTI_PLA2R','Anti-PLA2R','Autoimunidade & Alergia','',null,null,'anti[\\s-]*pla2r','soro','Nefropatia membranosa primária.'],
  ['ANTI_HISTONA','Anti-Histona','Autoimunidade & Alergia','',null,null,'anti[\\s-]*histona','soro','Lúpus induzido por fármacos (hidralazina, procainamida, isoniazida, minociclina).'],
  ['ANTI_CENTROM','Anticentrômero & Anti-Scl-70 (Topoisomerase I)','Autoimunidade & Alergia','',null,null,'anticentr[oô]mero|anti[\\s-]*scl[\\s-]*70','soro','Esclerose sistêmica limitada (CREST) e difusa.'],
  ['ANTI_JO1','Anti-Jo-1 (Antissintetase)','Autoimunidade & Alergia','',null,null,'anti[\\s-]*jo[\\s-]*1','soro','Miopatia inflamatória / síndrome antissintetase.'],
  ['IGG4_S','Subclasses de IgG (IgG1, IgG2, IgG3, IgG4)','Autoimunidade & Alergia','mg/dL',null,null,'subclasses\\s+de\\s+igg|\\bigg4\\b','rotina','Deficiência de subclasses ou Doença Relacionada à IgG4.'],
  ['ISOHEMAGLUT','Iso-hemaglutininas Anti-A / Anti-B & Resposta Vacinal','Autoimunidade & Alergia','',null,null,'iso[\\s-]*hemaglutininas','soro','Avalia resposta funcional de anticorpos polissacarídicos (>1–2 anos).'],
  ['TESTE_COAG_TC','Tempo de Coagulação (Lee-White)','Coagulação','min',5,10,'tempo\\s+de\\s+coagula[cç][aã]o','rotina','Usado à beira do leito em acidentes ofídicos (Bothrops/Crotalus) na chegada e 12h após soroterapia!'],
  ['GASO_VEN_SVO2','Saturação Venosa Central de O₂ (SvcO₂)','Gasometria','%',70,80,'\\bsvco2\\b|\\bsvo2\\b|satura[cç][aã]o\\s+venosa\\s+central','gaso','Alvo ≥ 70% na ressuscitação hemodinâmica do choque séptico/cardiogênico.'],
  ['DELTA_PCO2','Gap Venoso-Arterial de CO₂ (ΔpCO₂)','Gasometria','mmHg',0,6,'gap\\s+de\\s+co2|delta\\s*pco2','gaso','>6 mmHg sugere baixo débito cardíaco / fluxo tecidual inadequado mesmo com SvcO2 normal.'],
  ['AC_LACT_CEF','Glicose e Proteína Liquórica Pareadas','Líquidos & Citologia','mg/dL',45,80,'glicorraquia|proteinorraquia','liquido','Hipoglicorraquia (<40 mg/dL ou relação LCR/Sangue <0,4) típica de meningite bacteriana, TB e fúngica.'],
  ['BANDAS_OLIGO','Bandas Oligoclonais no Líquor','Líquidos & Citologia','',null,null,'bandas\\s+oligoclonais','liquido','Investigação de Esclerose Múltipla e doenças neuroinflamatórias.'],
  ['CITOM_FLUXO','Citometria de Fluxo','Líquidos & Citologia','',null,null,'citometria\\s+de\\s+fluxo','cito','Fenotipagem celular rápida de sangue periférico, medula ou líquidos cavitários.'],
  ['EXOMA','Sequenciamento Completo do Exoma / Painel NGS','Líquidos & Citologia','',null,null,'\\bexoma\\b|painel\\s+ngs|sequenciamento\\s+de\\s+nova\\s+gera[cç][aã]o','cito','Diagnóstico molecular de doenças genéticas raras, epilepsias genéticas e erros inatos.'],
  ['X_FRAGIL','Pesquisa Molecular da Síndrome do X-Frágil (FMR1)','Líquidos & Citologia','',null,null,'x[\\s-]*fr[aá]gil|\\bfmr1\\b','cito','Principal causa hereditária monogênica de deficiência intelectual e TEA.'],
  ['DENGUE_PCR','RT-PCR / Sorotipagem para Dengue (DENV 1–4)','Sorologias & Virologia','',null,null,'denv[\\s-]*[1-4]|pcr[^\\n]{0,15}dengue','soro','Confirmação molecular nos primeiros 5 dias de febre.'],
  ['FEBRE_AMAR','Sorologia / RT-PCR para Febre Amarela','Sorologias & Virologia','',null,null,'sorologia[^\\n]{0,15}febre\\s+amarela|pcr[^\\n]{0,15}febre\\s+amarela','soro','Febre + icterícia + elevação maciça de TGO/TGP (TGO > TGP) + sinal de Faget + nefropatia/hemorragia.'],
  ['OROPOUCHE','RT-PCR para Febre do Oropouche / Mayaro','Sorologias & Virologia','',null,null,'oropouche|mayaro','soro','Diagnóstico diferencial emergente de síndrome febril aguda / arboviroses no Brasil.'],
  ['MPOX_PCR','PCR para Mpox (Lesão Cutânea)','Sorologias & Virologia','',null,null,'\\bmpox\\b|monkeypox','soro','Swab de vesículas/crostas em lesões umbilicadas com linfonodomegalia.'],
  ['SIFILIS_TR','Teste Rápido Treponêmico para Sífilis','Sorologias & Virologia','',null,null,'teste\\s+r[aá]pido[^\\n]{0,15}s[ií]filis','soro','Na gestante sem tratamento prévio documentado, TR Sífilis reagente indica iniciar Penicilina Benzatina IM imediata na mesma consulta!'],
  ['HIV_TR','Teste Rápido para HIV','Sorologias & Virologia','',null,null,'teste\\s+r[aá]pido[^\\n]{0,15}hiv','soro','Triagem rápida na porta obstétrica, exposição ocupacional/sexual (PEP) e pré-natal.'],
  ['HEPB_TR','Teste Rápido para Hepatite B (HBsAg)','Sorologias & Virologia','',null,null,'teste\\s+r[aá]pido[^\\n]{0,15}hepatite\\s+b','soro','Triagem rápida na admissão da maternidade e PEP.'],
  ['HEPC_TR','Teste Rápido para Hepatite C','Sorologias & Virologia','',null,null,'teste\\s+r[aá]pido[^\\n]{0,15}hepatite\\s+c','soro','Se reagente, solicitar HCV-RNA para confirmar infecção ativa.']
];

const ALL_RAW = RAW_DB.concat(EXTRA_ITEMS);

// Unidades laboratoriais reconhecidas nos laudos brasileiros (Fleury/a+/Alta, Dasa/Delboni/Lavoisier, Dr. Consulta, Afya, SUS)
const UNIT_PAT = '(?:%|microg\\/L|microg\\/dL|mcg\\/dL|mcg\\/L|mcg\\/g|mcg\\/24h|[µμ]g\\/L|[µμ]g\\/dL|ng\\/dL|ng\\/mL|ng\\/L|pg\\/mL|pg|mUI\\/L|mUI\\/mL|mcUI\\/mL|[µμ]UI\\/mL|uUI\\/mL|UI\\/L|UI\\/mL|U\\/L|U\\/mL|U\\/g\\s*Hb|kU\\/L|mg\\/dL|mg\\/L|mg\\/g|mg\\/24h|mg\\/mg|g\\/dL|g\\/L|g\\/24h|mmol\\/L|mcmol\\/L|[µμ]mol\\/L|nmol\\/L|nmol\\/min\\/mL|nmol\\/h\\/mL|pmol\\/L|mEq\\/L|mOsm\\/kg|fL|mm\\/h|mmHg|milh[oõ]es\\/mm[³3]|mil\\/mm[³3]|\\/mm[³3]|c[eé]l\\/mm[³3]|c[oó]pias\\/mL|c[oó]pias\\/mcL|ppm|seg|s)';

const CATALOG = ALL_RAW.map(r => {
  const reStr = r[6];
  // Permite opcionalmente ", soro / sangue total / plasma", pontilhados "......:", "Material: ...", "Método: ..." e cabeçalho "RESULTADO"
  const skipMeta = '(?:\\s*,\\s*(?:soro|sangue(?:\\s+total)?|plasma|urina|fezes|l[ií]quor|saliva|dosagem|horm[oô]nio|sorologia))?(?:[\\s.:=-]+|\\n\\s*(?:material|m[eé]todo|metodologia|amostra|coletado\\s+em)[^\\n]*\\n|\\n\\s*resultado(?:\\s*\\|?\\s*valores\\s+de\\s+refer[eê]ncia)?\\s*\\n)*';
  return {
    sigla: r[0],
    nome: r[1],
    grupo: r[2],
    unit: r[3],
    min: r[4],
    max: r[5],
    reStr,
    cat: r[7],
    dica: r[8] || '',
    headerRe: new RegExp('^(?:' + reStr + ')(?:\\b|\\s*[,:(]|\\s*$)', 'i'),
    anyRe: new RegExp('(?:' + reStr + ')', 'i'),
    valRe: new RegExp('(?:' + reStr + ')' + skipMeta + '(?:resultado[\\s:=-]*)?([<>]?\\s*-?\\d{1,3}(?:\\.\\d{3})+(?:,\\d+)?|[<>]?\\s*-?\\d+(?:[.,]\\d+)?)', 'i'),
    qualRe: new RegExp('(?:' + reStr + ')[\\s:=-]+([^\\n]{2,115})', 'i')
  };
});

const GROUPS = Array.from(new Set(CATALOG.map(c => c.grupo)));

const NOISE_RE = /^(?:paciente|cliente|nome|idade|sexo|data|coleta|cadastro|emiss[aã]o|libera[cç][aã]o|recebido|m[eé]dico|solicitante|conv[eê]nio|unidade|material|m[eé]todo|metodologia|valor(?:es)?\s+de\s+refer[eê]ncia|refer[eê]ncia|padr[aã]o\s+de\s+refer[eê]ncia|assinado|assinatura|crm|cnes|cpf|rg|prontu[aá]rio|registro|ficha|leito|enfermaria|p[aá]gina|nota|notas|observa[cç][aã]o|laudo|resultado|resultados\s+anteriores|[uú]ltimos\s+resultados|amostra|atendimento|nascimento|dn|hora|impresso|protocolo|c[oó]digo|laborat[oó]rio|respons[aá]vel|endere[cç]o|avenida|rua|al[oô]\s+a\+|telefone|cep|mulheres|homens|adultos|crian[cç]as|rec[eé]m-nascidos|indiv[ií]duos|desej[aá]vel|fase\s+folicular|fase\s+l[uú]tea|pico\s+ovulat|menopausa|primeiro\s+trimestre|segundo\s+trimestre|terceiro\s+trimestre|[123]o\.\s*trimestre|acima\s+de|maior\s+que|menor\s+que|com\s+ou\s+sem\s+jejum|com\s+jejum|sem\s+jejum|caracteres\s+morfol|s[eé]rie\s+branca|s[eé]rie\s+vermelha|eritrograma|leucograma|exame\s+liberado|a\s+interpreta[cç][aã]o)\b/i;

function toNum(v){
  if (v == null || v === '') return NaN;
  const s = String(v).replace(/\.(?=\d{3}(?:\D|$))/g, '').replace(',', '.');
  const m = s.match(/-?\d+(?:\.\d+)?/);
  return m ? parseFloat(m[0]) : NaN;
}

function extractRefBounds(refText){
  if (!refText) return { min: null, max: null, refStr: '' };
  let clean = String(refText).replace(/\s+/g, ' ').trim();
  // 1. Remove prefixos de faixa etária e tempo de jejum ("Maior que 20 anos:", "Acima de 12 anos:", "20 - 59 a:", "12 horas:")
  clean = clean
    .replace(/(?:acima\s+de|maior\s+que|menor\s+que|a\s+partir\s+de|de)?\s*\d+\s*(?:(?:a|até|-)\s*\d+\s*)?(?:anos?|meses|dias|semanas|\ba\s*:)\s*:?/gi, ' ')
    .replace(/(?:com\s+ou\s+sem|com|sem)\s+jejum(?:\s+de\s+\d+\s*horas?)?\s*:?/gi, ' ')
    .replace(/\b[123]o\.\s*trimestre\s*:/gi, ' trim_gest: ');

  // 2. Hormônios com múltiplas fases fisiológicas do ciclo menstrual (Folicular / Ovulatório / Lútea):
  // usa o envelope fisiológico do ciclo (excluindo menopausa e faixas neonatais/pré-púberes) p/ não gerar falso alerta!
  if (/fase\s+folicular/i.test(clean) && /(?:fase\s+l[uú]tea|pico\s+ovulat)/i.test(clean)) {
    const cycCut = clean.split(/(?:menopausa|rec[eé]m-nascidos|crian[cç]as\s+pr[eé])/i)[0];
    let cMin = Infinity, cMax = -Infinity, hasUpTo = false;
    const rRe = /(\d+(?:[.,]\d+)?)\s*(?:a|até|-)\s*(\d+(?:[.,]\d+)?)/gi;
    let mr;
    while ((mr = rRe.exec(cycCut)) !== null) {
      const a = toNum(mr[1]), b = toNum(mr[2]);
      if (!isNaN(a) && !isNaN(b) && b >= a) { if (a < cMin) cMin = a; if (b > cMax) cMax = b; }
    }
    const uRe = /(?:at[eé]|menor\s+que|<\s*=?)\s*(\d+(?:[.,]\d+)?)/gi;
    while ((mr = uRe.exec(cycCut)) !== null) {
      const mx = toNum(mr[1]);
      if (!isNaN(mx)) { hasUpTo = true; cMin = 0; if (mx > cMax) cMax = mx; }
    }
    if (cMax > -Infinity) {
      const minOut = (hasUpTo || cMin === Infinity || cMin === 0) ? null : cMin;
      const maxFmt = String(cMax).replace('.', ',');
      return {
        min: minOut,
        max: cMax,
        refStr: minOut != null ? `${String(minOut).replace('.', ',')} a ${maxFmt} (fases do ciclo)` : `até ${maxFmt} (fases do ciclo)`
      };
    }
  }

  // 3. Corta segmentos de categorias patológicas/pré-diabetes/gestação quando vêm após a faixa normal/desejável
  const normalZone = clean.replace(/(\d)(a|at[eé])(\d)/gi, '$1 $2 $3').split(/(?:risco\s+aumentado|risco\s+de\s+toxicidade|toxicidade\s*:|pr[eé]-diabetes|consistente\s+com\s+diabetes|indiv[ií]duos\s+com\s+diabetes|em\s+mulheres\s+gestantes|menopausa\s*:)/i)[0];
  const target = normalZone.trim().length >= 4 ? normalZone : clean;

  // 4. Coleta candidatos na ordem em que aparecem no laudo (assim "Menor que 5,7%" vence "5,7 a 6,4%")
  const cands = [];
  const reRange = /(\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:[.,]\d+)?)\s*(?:a|até|-)\s*(\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:[.,]\d+)?)(?!\s*(?:anos?|meses|dias|horas?|semanas|\ba\s*:))/gi;
  let m;
  while ((m = reRange.exec(target)) !== null) {
    const a = toNum(m[1]), b = toNum(m[2]);
    if (!isNaN(a) && !isNaN(b) && b >= a) {
      cands.push({ idx: m.index, min: a, max: b, refStr: `${m[1]} a ${m[2]}` });
    }
  }
  const reUp = /(?:at[eé]|menor\s+que|inferior\s+a|abaixo\s+de|<\s*=?)\s*(\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:[.,]\d+)?)(?!\s*(?:anos?|meses|dias|horas?|semanas|\ba\s*:))/gi;
  while ((m = reUp.exec(target)) !== null) {
    const mx = toNum(m[1]);
    if (!isNaN(mx)) cands.push({ idx: m.index, min: null, max: mx, refStr: `< ${m[1]}` });
  }
  const reAb = /(?:acima\s+de|maior\s+que|superior\s+a|>\s*=?)\s*(\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:[.,]\d+)?)(?!\s*(?:anos?|meses|dias|horas?|semanas|\ba\s*:))/gi;
  while ((m = reAb.exec(target)) !== null) {
    const mn = toNum(m[1]);
    if (!isNaN(mn)) cands.push({ idx: m.index, min: mn, max: null, refStr: `> ${m[1]}` });
  }

  if (!cands.length) return { min: null, max: null, refStr: '' };
  const desIdx = target.search(/desej[aá]vel\s*:/i);
  if (desIdx >= 0) {
    const afterDes = cands.filter(c => c.idx >= desIdx).sort((a, b) => a.idx - b.idx);
    if (afterDes.length) return { min: afterDes[0].min, max: afterDes[0].max, refStr: afterDes[0].refStr };
  }
  cands.sort((a, b) => a.idx - b.idx);
  return { min: cands[0].min, max: cands[0].max, refStr: cands[0].refStr };
}

function parseUniversalRef(nome, valor, unit, refStr, explicitMin, explicitMax){
  let min = explicitMin !== undefined ? explicitMin : null;
  let max = explicitMax !== undefined ? explicitMax : null;
  let finalRefStr = refStr || '';
  if (min == null && max == null && refStr) {
    const eb = extractRefBounds(refStr);
    min = eb.min; max = eb.max;
    if (!finalRefStr && eb.refStr) finalRefStr = eb.refStr;
  }
  const n = toNum(valor);
  let status = '● No ideal';
  let obs = 'Resultado avaliado em conjunto com a história clínica.';
  if (!isNaN(n)) {
    if (min != null && n < min) { status = '▼ Abaixo do ideal'; obs = 'Abaixo da faixa de referência do laudo — correlacionar com o quadro clínico.'; }
    else if (max != null && n > max) { status = '▲ Acima do ideal'; obs = 'Acima da faixa de referência do laudo — correlacionar com o quadro clínico.'; }
    else if (min != null || max != null) { obs = 'Dentro da faixa de referência informada pelo laboratório.'; }
  }
  const cleanName = String(nome).replace(/,\s*(?:soro|sangue(?:\s+total)?|plasma|urina.*|fezes|l[ií]quor|saliva)$/i, '').trim();
  const sigla = cleanName.length <= 16 ? cleanName.toUpperCase() : cleanName.split(/[\s(]+/).slice(0, 2).join(' ').toUpperCase();
  return { sigla, nome: cleanName, valor: String(valor).trim(), unit: String(unit || '').trim(), refStr: finalRefStr, min, max, status, obs };
}

// Reconhece blocos estruturados de laudos (Fleury/a+/Alta, Dasa/Delboni/Lavoisier/Pardini/Sabin, Dr. Consulta/Afya/SUS)
function extractStructuredBlocks(cleanedText){
  const lines = String(cleanedText || '').split('\n').map(l => l.trim()).filter(Boolean);
  const blockMatches = [];
  const valLineRe = new RegExp('^(?:resultado\\s*[:=-]?\\s*)?([<>]?\\s*-?\\d{1,3}(?:\\.\\d{3})+(?:,\\d+)?|[<>]?\\s*-?\\d+(?:[.,]\\d+)?)\\s*(' + UNIT_PAT + ')(?:\\b|$)(?!\\s*(?:a|at[eé])\\s*\\d)', 'i');
  const namedValLineRe = new RegExp('^([A-Za-zÀ-ÿ][A-Za-zÀ-ÿ0-9\\s\\-()/]{2,42}?)\\s*(?:[:.=]{1,12}|\\s*\\|\\s*|\\s{2,})\\s*([<>]?\\s*-?\\d{1,3}(?:\\.\\d{3})+(?:,\\d+)?|[<>]?\\s*-?\\d+(?:[.,]\\d+)?)\\s*(' + UNIT_PAT + ')?(?:\\b|$)(.*)$', 'i');
  const panelSkipRe = /^(?:hemograma|eritrograma|leucograma|s[eé]rie\s+branca|s[eé]rie\s+vermelha|plaquetas|perfil\s+lip[ií]dico|gasometria|urina\s+tipo|sum[aá]rio\s+de\s+urina|\beas\b|laudo\s+evolutivo)/i;
  const metaSkipRe = /^(?:coletado\s+em\b|guia\s*:|respons[aá]vel\b|liberado\s+em\b|novos\s+valores\s+de\s+refer|altera[cç][aã]o\s+do\s+valor\s+de\s+refer|aten[cç][aã]o\s*:\s*novos\s+valores|m[eé]todo\b|material\b|metodologia\b)/i;

  const findCatalogForTitle = (title) => {
    const cleanT = title.replace(/,\s*(?:soro|sangue(?:\s+total)?|plasma|urina.*|fezes|l[ií]quor|saliva|dosagem|horm[oô]nio|sorologia).*$/i, '').trim();
    if (!cleanT || panelSkipRe.test(cleanT) || NOISE_RE.test(cleanT)) return null;
    let best = null, bestScore = -1;
    for (const item of CATALOG) {
      if (item.cat !== 'rotina' && item.cat !== 'gaso') continue;
      if (item.headerRe.test(cleanT)) {
        const sc = 100 + item.reStr.length;
        if (sc > bestScore) { best = item; bestScore = sc; }
      } else if (item.anyRe.test(cleanT) && cleanT.length <= 68) {
        const sc = item.reStr.length;
        if (sc > bestScore) { best = item; bestScore = sc; }
      }
    }
    return best;
  };

  const isBlockHeader = (idx) => {
    const ln = lines[idx];
    if (ln.length < 3 || ln.length > 88 || NOISE_RE.test(ln) || panelSkipRe.test(ln) || metaSkipRe.test(ln)) return false;
    if (/^[A-ZÀ-Ÿ0-9][A-ZÀ-Ÿ0-9\s\-()/.,+]{1,74},\s*(?:soro|sangue(?:\s+total)?|plasma|urina\b[^\n]*|fezes|l[ií]quor|saliva|dosagem|horm[oô]nio|sorologia)\s*$/i.test(ln)) return true;
    if (/^[A-ZÀ-Ÿ0-9][A-ZÀ-Ÿ0-9\s\-().\/,+]{1,72}$/i.test(ln) && !/\d+\s*(?:mg|g|mcg|microg|ng|pg|UI|mUI|U|mmol|mEq|%|mm)\b/i.test(ln) && !/^(?:superior|inferior|acima|abaixo|menor|maior|at[eé]|de\s+\d|\d+\s*a\s*\d)/i.test(ln)) {
      for (let k = idx + 1; k <= Math.min(lines.length - 1, idx + 4); k++) {
        if (/^(?:material|m[eé]todo|metodologia|resultado\b)/i.test(lines[k])) return true;
      }
    }
    return false;
  };

  for (let i = 0; i < lines.length; i++) {
    if (!isBlockHeader(i)) continue;
    const title = lines[i];
    let catItem = findCatalogForTitle(title);

    const bodyLines = [];
    let sawMethodOrRes = false;
    let j = i + 1;
    for (; j < Math.min(lines.length, i + 26); j++) {
      const cur = lines[j];
      if (/^(?:RECEBIDO\/COLETADO|Respons[aá]vel\s+m[eé]dico|RESPONS[AÁ]VEL\s*:|Liberado\s+em\s*:|Exame\s+liberado|Assinatura\s+digital|Resultados?\s+Anteriores?|[UÚ]ltimos?\s+Resultados?|NOTA\s*(?:\(\d+\))?\s*:)/i.test(cur)) break;
      if (/^(?:m[eé]todo|material|metodologia|resultado\b)/i.test(cur)) sawMethodOrRes = true;
      if (j > i && isBlockHeader(j)) {
        const subCat = findCatalogForTitle(cur);
        if (!sawMethodOrRes && (!catItem || !subCat || subCat.sigla === catItem.sigla)) {
          if (!catItem && subCat) catItem = subCat;
          continue;
        }
        break;
      }
      bodyLines.push(cur);
    }

    let foundVal = '', foundUnit = '', refAccum = [];
    const subBlocks = [];

    for (const bLine of bodyLines) {
      if (metaSkipRe.test(bLine) || /\bGuia\s*:\s*\d+/i.test(bLine)) continue;
      if (/^(?:RESULTADO|VALORES?\s+DE\s+REFER[EÊ]NCIA|RESULTADO\s*\|?\s*VALORES?\s+DE\s+REFER[EÊ]NCIA)$/i.test(bLine)) continue;

      const mSplit = bLine.match(/^RESULTADO\s*:\s*([<>]?\s*-?\d{1,3}(?:\.\d{3})+(?:,\d+)?|[<>]?\s*-?\d+(?:[.,]\d+)?)\s*([^\s|]+)?(?:\s*\|\s*VALORES?\s+DE\s+REFER[EÊ]NCIA\s*:\s*(.*))?$/i);
      if (mSplit && !foundVal) {
        foundVal = mSplit[1].trim();
        foundUnit = (mSplit[2] || '').trim();
        if (mSplit[3]) refAccum.push(mSplit[3].trim());
        continue;
      }
      if (/^VALORES?\s+DE\s+REFER[EÊ]NCIA\s*:/i.test(bLine)) {
        refAccum.push(bLine.replace(/^VALORES?\s+DE\s+REFER[EÊ]NCIA\s*:\s*/i, ''));
        continue;
      }
      if (/^\d+\s*(?:a|-|até)\s*\d+\s*(?:anos?|meses|dias)\b/i.test(bLine) || /^(?:acima\s+de|maior\s+que|menor\s+que|inferior\s+a|superior\s+a|mulheres|homens|sexo\s+feminino|sexo\s+masculino|popula[cç][aã]o|grupos\s+de\s+risco|com\s+suplementos|n[aã]o\s+suplementado|com\s+jejum|sem\s+jejum|[oó]timo|lim[ií]trofe|fase\s+|pico\s+|menopausa|desej[aá]vel)/i.test(bLine)) {
        refAccum.push(bLine);
        continue;
      }

      const mNamed = bLine.match(namedValLineRe);
      if (mNamed && (mNamed[3] || /homa[\s-]*ir/i.test(mNamed[1]))) {
        const subCat = findCatalogForTitle(mNamed[1]);
        if (subCat) {
          if (catItem && subCat.sigla === catItem.sigla && !foundVal) {
            foundVal = mNamed[2].trim();
            foundUnit = (mNamed[3] || '').trim();
            if (mNamed[4]) refAccum.push(mNamed[4].trim());
          } else if (!catItem || subCat.sigla !== catItem.sigla) {
            const ebSub = extractRefBounds(mNamed[4] || '');
            subBlocks.push({
              item: subCat,
              rawTitle: mNamed[1].trim(),
              valor: mNamed[2].trim(),
              unit: (mNamed[3] || subCat.unit || '').trim(),
              min: ebSub.min,
              max: ebSub.max,
              refStr: ebSub.refStr
            });
          }
          continue;
        }
      }

      if (!foundVal) {
        const leftPart = bLine.split(/\s*\|\s*|\s{3,}/)[0].trim();
        const rightPart = bLine.slice(leftPart.length).replace(/^\s*\|\s*/, '').trim();
        const mv = leftPart.match(valLineRe) || bLine.match(valLineRe);
        if (mv) {
          foundVal = mv[1].trim();
          foundUnit = (mv[2] || '').trim();
          const restOfLine = rightPart || bLine.slice(bLine.indexOf(mv[0]) + mv[0].length).trim();
          if (restOfLine) refAccum.push(restOfLine);
          continue;
        }
        const mDots = bLine.match(/^[A-Za-zÀ-ÿ0-9\s\-()/]{2,48}?[.:=-]{2,}\s*([<>]?\s*-?\d+(?:[.,]\d+)?)\s*([A-Za-z%/µμ²³]+)/);
        if (mDots) {
          foundVal = mDots[1].trim();
          foundUnit = (mDots[2] || '').trim();
          continue;
        }
      } else {
        refAccum.push(bLine);
      }
    }

    if (foundVal) {
      if (catItem && catItem.sigla === 'MG' && /^[1-4]\d$/.test(foundVal)) {
        foundVal = foundVal[0] + ',' + foundVal[1];
      } else if (catItem && catItem.sigla === 'CAI' && /^1\d\d$/.test(foundVal)) {
        foundVal = foundVal[0] + ',' + foundVal.slice(1);
      }
      // Corrige erro clássico do Tesseract em PDF escaneado que lê "µg/dL" ou "µg/L" como "pg" (ex: Ferro Sérico 87 µg/dL -> 87 pg)
      if (catItem && /^pg$/i.test(foundUnit) && catItem.unit && !/^pg\b/i.test(catItem.unit)) {
        foundUnit = catItem.unit;
      }
      const refJoined = refAccum.join(' | ');
      const eb = extractRefBounds(refJoined);
      blockMatches.push({
        item: catItem,
        rawTitle: title,
        valor: foundVal,
        unit: foundUnit || (catItem ? catItem.unit : ''),
        min: eb.min,
        max: eb.max,
        refStr: eb.refStr
      });
      if (i + 1 < lines.length && isBlockHeader(i + 1)) {
        const nxtCat = findCatalogForTitle(lines[i + 1]);
        if (catItem && nxtCat && nxtCat.sigla === catItem.sigla) i++;
      }
    }
    subBlocks.forEach(sb => blockMatches.push(sb));
  }
  return blockMatches;
}

// Extrator universal para laudos brasileiros (reconhece até exames raros não cadastrados!)
function extractUniversalExams(rawText, alreadyMatchedSiglas){
  const lines = String(rawText || '').split('\n').map(l => l.trim()).filter(Boolean);
  const found = [];
  const seenNames = new Set();
  const unitLineRe = new RegExp('^([A-Za-zÀ-ÿ][A-Za-zÀ-ÿ0-9\\s\\-()/]{2,48}?)\\s*(?:[:.=]{1,12}|\\s{2,}|\\s*\\|\\s*)\\s*([<>]?\\s*\\d{1,3}(?:\\.\\d{3})+(?:,\\d+)?|[<>]?\\s*\\d+(?:[.,]\\d+)?)\\s*(' + UNIT_PAT + ')\\b(.*)$', 'i');

  const isAlreadyCovered = (nameStr) => {
    const clean = nameStr.replace(/,\s*(?:soro|sangue(?:\s+total)?|plasma|urina.*|fezes|l[ií]quor|saliva).*$/i, '').trim().toLowerCase();
    for (const item of CATALOG) {
      if (alreadyMatchedSiglas.has(item.sigla)) {
        if (item.headerRe.test(clean) || item.anyRe.test(clean) || item.nome.toLowerCase().includes(clean)) return true;
      }
    }
    return false;
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.length < 4 || line.length > 160 || NOISE_RE.test(line)) continue;
    if (/^\d+\s*(?:a|-|até)\s*\d+\s*(?:anos?|meses|dias)\b/i.test(line)) continue;

    // 1) Formato tabular em linha única (Dr. Consulta / Afya / SUS Tasy / MV / Matrix): "EXAME   12,4 mg/dL   10 a 50"
    const mInline = line.match(unitLineRe);
    if (mInline) {
      const nm = mInline[1].replace(/[.:\-]+$/, '').trim();
      const val = mInline[2].trim();
      const unit = (mInline[3] || '').trim();
      const tail = (mInline[4] || '').trim();
      if (nm.length >= 3 && !NOISE_RE.test(nm) && !/\d{2}\/\d{2}\/\d{2,4}/.test(nm) && !/^(?:entre|de|até|menor|maior|acima|abaixo)\b/i.test(nm)) {
        const key = nm.toUpperCase();
        if (!seenNames.has(key) && !isAlreadyCovered(nm)) {
          seenNames.add(key);
          const eb = extractRefBounds(tail);
          found.push(parseUniversalRef(nm, val, unit, eb.refStr, eb.min, eb.max));
        }
      }
    }
  }
  return found;
}

window.EXAM_DICTIONARY = {
  CATALOG,
  GROUPS,
  UNIT_PAT,
  extractRefBounds,
  parseUniversalRef,
  extractStructuredBlocks,
  extractUniversalExams,
  toNum
};
})();
