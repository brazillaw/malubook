/* =========================================================================
   MALUBOOK UNIFICADO — ETAPA 8B (UNIDADE 7: GUIAS, FOLHAS A4 & SISTEMATIZAÇÃO)
   - 24 Folhas A4 Interativas p/ Pacientes (KIT.doc4_sheets + Meta Dengue)
   - 22 Planos de Cuidados por Idade & Guias p/ Famílias (Timbrado / SUS / WhatsApp)
   - 8 Infográficos Passo a Passo Visuais (Responsivos SUS vs Consultório)
   - 9 Seções de Sistematização, Modelos de Exame Físico, SOAP, Trauma,
     Leitura Sistemática (ECG/RX/Gaso), Receituários e Notificação SINAN
   ========================================================================= */
(function(){
'use strict';

const GUIDES = [
  { id:'plano_0_1', cat:'planos', t:'Plano de Cuidados — 0 a 1 mês (RN)', body:`PLANO DE CUIDADOS EM CASA — 0 A 1 MÊS (RECÉM-NASCIDO)
ALIMENTAÇÃO:
• Aleitamento materno exclusivo em livre demanda (8–12 mamadas/dia). Não oferecer água, chás, sucos ou mel.
• Se em fórmula: seguir estritamente diluição (1 medida rasa p/ 30 mL) e volume orientados.
• A partir do 5º dia: esperar ≥ 6 fraldas molhadas de urina clara/dia.

SONO SEGURO:
• SEMPRE de barriga para cima (decúbito dorsal), colchão firme e berço vazio (sem travesseiros, protetores, mantas soltas ou ninhos).
• Compartilhar o quarto (berço ao lado da cama), NÃO a cama.

ROTINA E PREVENÇÃO:
• Coto umbilical limpo e seco (fralda dobrada abaixo). Banho morno (36–37°C) com sabonete neutro.
• Tummy time (barriga para baixo) breve apenas acordado e supervisionado.
• Confirmar BCG, Hep B, Pezinho (3º–5º dia), Coraçãozinho, Olhinho, Orelhinha e Linguinha.

SINAIS DE ALERTA (PS IMEDIATO):
• Febre (≥ 37,8°C) em < 3 meses, esforço respiratório, lábios arroxeados, recusa alimentar, prostração, icterícia em pernas/pés ou pus/vermelhidão no umbigo.` },
  { id:'plano_1_3', cat:'planos', t:'Plano de Cuidados — 1 a 3 meses', body:`PLANO DE CUIDADOS EM CASA — 1 A 3 MESES
ALIMENTAÇÃO:
• Aleitamento materno exclusivo em livre demanda (ou fórmula prescrita). Manter bebê vertical 15–20 min após mamar.
• Sem água, chás ou outros alimentos.

SONO E ROTINA:
• Berço seguro de barriga para cima. Começar a diferenciar dia (luz natural/ativo) de noite (calmo/luz baixa).
• Retirar charutinho (swaddle) ao primeiro sinal de tentativa de rolar.

ESTÍMULOS E VACINAS:
• Tummy time diário progressivo; sorriso social, conversar olhando nos olhos, objetos de alto contraste.
• Vacinas: 2 meses (Penta/Hexa, VIP, Pneumo, Rotavírus) e 3 meses (Meningo C/ACWY e Meningo B).

SINAIS DE ALERTA:
• Febre ≥ 37,8°C, cansaço para mamar, queda de fraldas molhadas, esforço respiratório, vômitos em jato repetidos ou sangue nas fezes.` },
  { id:'plano_3_6', cat:'planos', t:'Plano de Cuidados — 3 a 6 meses', body:`PLANO DE CUIDADOS EM CASA — 3 A 6 MESES
ALIMENTAÇÃO:
• Aleitamento materno exclusivo até 6 meses completos. Observar sinais de prontidão próximos aos 6 meses (sentar com mínimo apoio, firmeza cervical, interesse alimentar).

SONO E SEGURANÇA:
• Berço vazio de barriga para cima (se rolar sozinho, não precisa acordar para desvirar). Ritual noturno previsível.
• Nunca deixar sozinho em trocador, cama ou sofá (fase de começar a rolar).

ESTÍMULOS E VACINAS:
• Chão firme para rolar e alcançar objetos (atenção a peças pequenas).
• Vacinas: 4 meses e 5 meses (Meningo C/ACWY e B).

SINAIS DE ALERTA:
• Febre > 48–72h ou com prostração, esforço respiratório, desidratação (> 6–8h sem urinar), quedas com batida na cabeça.` },
  { id:'plano_6_12', cat:'planos', t:'Plano de Cuidados — 6 a 12 meses', body:`PLANO DE CUIDADOS EM CASA — 6 A 12 MESES
ALIMENTAÇÃO (INTRODUÇÃO ALIMENTAR):
• Manter leite materno/fórmula. Alimentos in natura amassados no garfo ou cortes seguros (nunca liquidificar/peneirar).
• Prato: cereal/raiz + leguminosa + proteína animal/ovo + legumes/verduras. Água em copo aberto/canudo.
• PROIBIDO: mel (< 1 ano), açúcar e ultraprocessados (< 2 anos).

SONO, HIGIENE E SEGURANÇA:
• Rotina noturna consistente + 2 sonecas diurnas.
• 1º dente: escovar 2x/dia com pasta com flúor (≥1000 ppm, meio grão de arroz cru).
• Protetores de tomada, travas em armários/remédios, portões em escadas.
• Vacinas: 6m, 9m (Febre Amarela) e 12m (Tríplice Viral, Pneumo, MenACWY).` },
  { id:'plano_1_5', cat:'planos', t:'Plano de Cuidados — 1 a 5 anos (Pré-escolar)', body:`PLANO DE CUIDADOS EM CASA — 1 A 5 ANOS
ALIMENTAÇÃO:
• Comida da família à mesa, sem telas. Divisão de responsabilidade (pais oferecem variedade, criança decide quanto comer). Água como bebida principal.

SONO E TELAS:
• Meta: 10–13h/dia. Desligar telas ≥ 1h antes de dormir.
• Telas: evitar < 2 anos; entre 2–5 anos máximo 1h/dia supervisionado.
• Atividade física: ≥ 3 horas/dia de movimento livre.

SAÚDE BUCAL E VACINAS:
• Escovação supervisionada 2x/dia (1 grão de ervilha após 3 anos).
• Vacinas: reforços de 15 meses e 4 anos. Triagem TEA (M-CHAT-R/F) aos 18 e 24 meses.` },
  { id:'plano_6_10', cat:'planos', t:'Plano de Cuidados — Escolares (6 a 10 anos)', body:`PLANO DE CUIDADOS EM CASA — ESCOLARES (6 A 10 ANOS)
ALIMENTAÇÃO E SONO:
• Café da manhã nutritivo + lancheira saudável (fruta + proteína/cereal integral + água).
• Sono: 9–12h/noite. Celulares/tablets fora do quarto à noite.

ROTINA E PREVENÇÃO:
• Atividade física: ≥ 60 min/dia moderada a vigorosa. Telas de lazer: limite claro (1–2h/dia).
• Mochila ≤ 10% do peso corporal. Revisão visual, odontológica, PA anual e vacina HPV a partir dos 9 anos.` },
  { id:'plano_pub_adol', cat:'planos', t:'Plano de Cuidados — Puberdade & Adolescência', body:`PLANO DE CUIDADOS EM CASA — PUBERDADE & ADOLESCÊNCIA (10 A 18 ANOS)
ALIMENTAÇÃO E SONO:
• Fase de estirão: reforçar proteínas, cálcio, ferro e zinco. Evitar pular café da manhã e energéticos/cafeína excessiva.
• Sono: 8–10h/noite; reduzir telas noturnas.

SAÚDE FÍSICA, MENTAL E AUTONOMIA:
• Atividade física ≥ 60 min/dia + fortalecimento 3x/sem.
• Conversas abertas sobre mudanças corporais, saúde mental, redes sociais, consentimento e prevenção de ISTs/gravidez (sigilo médico garantido).
• Vacinas: HPV (9–14a), MenACWY (11–14a), dTpa, Hep B, Tríplice Viral e Influenza.
• Sinais de alerta: puberdade precoce (<8a M / <9a H), atraso (>13a M / >14a H), isolamento, queda escolar ou sinais de autolesão (CVV 188).` },
  { id:'guia_puerperio', cat:'rn', t:'Cuidados com a Mamãe no Puerpério', body:`CUIDADOS COM A MAMÃE NO PÓS-PARTO (PUERPÉRIO)
• Mamas/Mamilos: lavar só com água no banho; passar gota do próprio leite após mamar. Procurar avaliação se mama vermelha/quente + febre (mastite).
• Lóquios e Higiene: absorventes externos (não usar interno/coletor). Alerta se encharcar 1 absorvente/hora, coágulos grandes, mau cheiro ou febre.
• Cesárea: água e sabonete neutro, secar sem esfregar, não passar pomadas caseiras. Alerta se pus, abertura ou febre.
• Saúde Mental: Baby blues (3º–14º dia) é comum; se tristeza/ansiedade/insônia persistirem > 2 semanas, pedir ajuda médica (tratamento seguro mesmo amamentando!).` },
  { id:'guia_colica', cat:'rn', t:'Cólica do Lactente & Acolhimento', body:`CÓLICA DO LACTENTE: O QUE É, MANEJO E ALARME
• Episódios de choro intenso no fim da tarde/noite em bebês saudáveis (pico ~6 semanas, melhora aos 3–4 meses). Reflete imaturidade neurológica/digestiva.
• Manejo: reduzir estímulos (luz baixa/silêncio), pele-a-pele, embalar suave, ruído branco moderado, massagem abdominal horária, revisar pega/arroto. Evitar chás/automedicação.
• Cuidador exausto: coloque o bebê em segurança (berço vazio, de barriga para cima) por 1–2 min e peça apoio.
• Sinais de Alarme: febre (< 3m), prostração, vômitos em jato/esverdeados/com sangue, sangue nas fezes ou abdome endurecido.` },
  { id:'guia_smsl', cat:'rn', t:'Prevenção de Morte Súbita (SMSL) & Sono', body:`PREVENÇÃO DA MORTE SÚBITA DO LACTENTE (SMSL) & ROTINA DO SONO
• Sempre de barriga para cima em colchão firme e berço vazio (sem travesseiros, protetores, mantas soltas ou ninhos).
• Compartilhar o quarto (berço ao lado da cama nos primeiros 6 meses), NÃO a cama.
• Protegem: aleitamento materno, vacinas em dia, ambiente 100% livre de fumaça e evitar superaquecimento.
• Ritual noturno simples (banho morno, luz baixa, mamada/história, berço) observando sinais precoces de sono (bocejo, olhar distante) antes da exaustão.` },
  { id:'guia_leite', cat:'alim', t:'Armazenamento do Leite Materno & Bicos', body:`ARMAZENAMENTO DO LEITE MATERNO E OFERTA RESPONSIVA
• Frasco de vidro com tampa plástica esterilizado ou bolsas próprias (etiquetar data/hora).
• Validade: Temp. ambiente até 2h | Geladeira (prateleira interna) até 12h | Congelador/Freezer até 15 dias.
• Descongelar na geladeira na véspera ou banho-maria morno (fogo desligado). NUNCA ferver ou usar micro-ondas. Não recongelar sobras.
• Oferta responsiva (evitando confusão de bicos): copinho, colher dosadora ou bico de fluxo lento com bebê semissentado e pausas.` },
  { id:'guia_blw', cat:'alim', t:'BLW na Introdução Alimentar & Gag Reflex', body:`BLW NA INTRODUÇÃO ALIMENTAR E GAG REFLEX
• Abordagem mista (amassado no garfo + cortes seguros em tiras/bastões) garante autonomia e aporte adequado de ferro/energia.
• Gag Reflex (protetor): careta/ânsia/tosse leve para empurrar alimento grande — o ar passa e o bebê resolve sozinho.
• Engasgo real: silencioso, dificuldade grave de respirar, lábios arroxeados — exige manobra de desengasgo e SAMU 192.
• Segurança: cozinhar alimentos duros até amassar entre os dedos; cortar uvas/tomate-cereja em 4 no comprimento; proibido pipoca/castanhas inteiras; bebê sempre sentado ereto e supervisionado.` },
  { id:'guia_formulas', cat:'alim', t:'Fórmulas Infantis, APLV & Acesso no SUS', body:`FÓRMULAS INFANTIS: TIPOS, CUIDADOS E ACESSO NO SUS
• Partida (0–6m): Aptamil Pro Futura 1, Nan Supreme 1, Nestogeno 1, Enfamil 1. Seguimento (6–12m): Fase 2.
• Especiais: AR (refluxo), Sem Lactose (intolerância transitória pós-GECA), Soja (NÃO é 1ª escolha na APLV < 6m).
• APLV: Extensamente Hidrolisadas (Pregomin Pepti, Alfaré, Aptamil Pepti) ou Aminoácidos Livres (Neocate, Alfamino — APLV grave/anafilaxia).
• Preparo: 1 medida rasa para cada 30 mL de água fervida/filtrada (primeiro água, depois pó). Descartar sobras após 1h.
• Acesso no SUS: fórmulas hidrolisadas e de aminoácidos podem ser fornecidas via protocolo estadual/municipal (UBS/Alto Custo) com laudo médico detalhado e receita.` },
  { id:'guia_desfralde', cat:'desenv', t:'Desfralde, Enurese & Retenção Fecal', body:`MICÇÃO, DEFECAÇÃO E DESFRALDE
• Prontidão (18–36m): fica seco ≥ 2h, avisa xixi/cocô, interesse pelo vaso. Começar pelo diurno; noturno vem depois. Sem punições!
• Postura: pés apoiados em banquinho firme (joelhos acima do quadril).
• Xixi na cama (enurese): esperado até 5 anos completos. Reduzir líquidos 2h antes de dormir e ir ao banheiro antes de deitar.
• Retenção / Escape fecal (encoprese): fezes líquidas escapando ao redor de bolo endurecido não é "pirraça"! Aumentar água, mamão, ameixa, pera, aveia e procurar avaliação médica.` },
  { id:'guia_birras', cat:'desenv', t:'Terrible Twos (Birras & Limites)', body:`TERRIBLE TWOS: BIRRAS, AUTONOMIA E LIMITES (18m–3a)
• Birras refletem imaturidade cerebral para regular frustrações diante de limites (não é manipulação).
• Manejo: limites curtos e calmos ("Não deixo bater; estou aqui para te ajudar a acalmar"), escolhas limitadas (2 opções aceitáveis) e antecipar transições (avisar 5 min antes).
• Evitar: ceder para encerrar a birra, sermões longos no pico da crise ou punições físicas.
• Sinais de alerta: perda de fala/habilidades, ausência de contato visual ou autoagressão grave.` },
  { id:'guia_pele', cat:'cronicas', t:'Pele Atópica & Diferenciar Lesões de Pele', body:`PELE ATÓPICA E ROTEIRO DE LESÕES DE PELE
• Pele Atópica: hidratante sem perfume 2x/dia em todo corpo (Regra dos 3 minutos pós-banho), banho morno rápido (5–10 min) com sabonete syndet, roupas 100% algodão, unhas curtas.
• Diferenciar Lesões:
  1) Assadura comum: poupa dobras | Candidíase: vermelho vivo NAS dobras + lesões satélites.
  2) Brotoeja: pontinhos/bolhinhas em áreas de calor/suor.
  3) Escabiose: coceira noturna intensa em vãos dos dedos/punhos/axilas (família também coça).
  4) Molusco contagioso: bolinhas brilhantes com furinho central (NÃO espremer!).
• Alerta: febre, pus/crostas melicéricas, vermelhidão se espalhando ou manchas roxas que não somem ao apertar.` },
  { id:'guia_asma', cat:'cronicas', t:'Asma, Rinite & Controle Ambiental', body:`ASMA, RINITE E CONTROLE AMBIENTAL
• Bombinha NÃO vicia nem faz mal ao coração! Usar a medicação de controle diariamente (mesmo sem sintomas) com espaçador adequado.
• Controle ambiental: capas antiácaros, lavar roupa de cama 1x/sem em água quente, pano úmido (sem vassoura), zero fumaça/vape/sprays fortes, lavagem nasal diária com SF 0,9%.
• Atividade física é recomendada com a asma controlada! Vacina Influenza anual.
• Emergência: dificuldade para falar, lábios arroxeados, costelas afundando ou sem melhora após resgate.` },
  { id:'guia_aplv_cel', cat:'cronicas', t:'APLV & Doença Celíaca', body:`APLV E DOENÇA CELÍACA — CUIDADOS ESSENCIAIS
• APLV: exclusão total de leite de vaca e derivados (caseína, soro, lactoalbumina). Produtos "sem lactose" e leite de cabra/ovelha NÃO podem ser usados! Atenção a sinais de anafilaxia (inchaço lábios/olhos, chiado, vômitos).
• Doença Celíaca: dieta 100% sem glúten (trigo, centeio, cevada) por toda a vida, evitando contaminação cruzada (torradeira, tábuas, óleo). NUNCA retirar o glúten antes de colher os exames diagnósticos (causa falso-negativo!).` },
  { id:'guia_neuro', cat:'cronicas', t:'TEA, TDAH & Direitos (BPC/LOAS)', body:`NEURODESENVOLVIMENTO (TEA, TDAH) & DIREITOS (BPC/LOAS)
• TEA: antecipar mudanças de rotina (agendas visuais), respeitar sensibilidade sensorial, terapias baseadas em evidência (fono, TO, psicologia) e PEI escolar. Vacinas NÃO causam autismo.
• TDAH: rotina estruturada, listas visuais curtas, um comando por vez, atividade física regular, sono adequado e acompanhamento de peso/altura/PA se em medicação.
• Direitos (BPC/LOAS): 1 salário mínimo/mês para deficiência de longo prazo com CadÚnico atualizado no CRAS e critérios de renda vigentes (solicitar pelo Meu INSS / 135 com laudo médico com CID e relatório funcional). Direito a PEI e atendimento prioritário.` },
  { id:'guia_acidentes', cat:'desenv', t:'Prevenção de Acidentes Domésticos', body:`PREVENÇÃO DE ACIDENTES DOMÉSTICOS POR IDADE
• 0–6m: nunca deixar sozinho em trocador/cama; berço vazio de barriga para cima; bebê-conforto de costas no banco traseiro; testar água do banho (36–37°C).
• 6–12m: protetores de tomada/quinas, fixar móveis/TVs, portões em escadas, redes em janelas, zero acesso a baldes/banheiras, moedas e PILHA BOTÃO (emergência!).
• 1–5a: cabos de panela para dentro, produtos de limpeza/remédios trancados no alto (nunca em garrafa PET), cercar piscinas, cadeirinha adequada e capacete.` },
  { id:'guia_sex_6_12', cat:'sexual', t:'Saúde Sexual — Escolares (6–12 anos)', body:`CONVERSANDO SOBRE CORPO, LIMITES E PUBERDADE (6 A 12 ANOS)
• 6–9 anos: usar nomes corretos das partes do corpo (pênis, vulva, vagina, ânus); ninguém toca nas áreas cobertas por roupa de banho; respeitar o "não" em carinhos; diferenciar segredos bons de segredos ruins.
• 10–12 anos: conversar antes das mudanças da puberdade (mamas, pelos, menarca, polução noturna), privacidade, consentimento no mundo real e digital (nunca enviar fotos íntimas) e vacina HPV (9–14 anos).` },
  { id:'guia_sex_13_18', cat:'sexual', t:'Saúde Sexual — Adolescentes (13–18 anos)', body:`SAÚDE SEXUAL E AUTONOMIA — ADOLESCENTES (13 A 18 ANOS)
• Dupla proteção: preservativo em todas as relações (previne ISTs + gravidez) + método contraceptivo de escolha (DIU, implante, pílula, injetável). Sigilo médico garantido na consulta!
• Consentimento: "sim" livre, claro e consciente (pode ser retirado a qualquer momento). Alerta para ciúme excessivo/controle.
• ISTs e Prevenção: testagem rápida, vacinas (HPV/Hep B) e PEP gratuita no SUS até 72h após exposição de risco.` }
];

const INFOGRAPHICS = [
  {
    id:'inf_lav_bebe', kicker:'GUIA PRÁTICO DE HIGIENE', t:'Lavagem Nasal: Bebê e Criança',
    sub:'Passo a passo seguro para alívio e conforto no dia a dia',
    steps:[
      ['1','Posição sentada ou inclinada','Mantenha o bebê ou a criança sentada ou levemente inclinada para a frente. Nunca deite de barriga para cima para realizar a lavagem.'],
      ['2','Seringa com soro 0,9%','Use soro fisiológico 0,9% em temperatura ambiente ou morno. Aspire o volume adequado com seringa sem agulha ou bico anatômico.'],
      ['3','Aplicação suave por narina','Encoste na entrada da narina direcionando para a lateral externa (não para o septo). Injete o soro de forma contínua e suave.'],
      ['4','Secar e limpar','Acolha e limpe o excesso de soro e secreção com lenço macio ou gaze. Repita o processo na outra narina.']
    ],
    note:'Volumes recomendados: Bebês 1–3 mL (ou 3–5 mL) | Crianças 3–5 mL (até 10 mL) por narina.'
  },
  {
    id:'inf_lav_adol', kicker:'GUIA PASSO A PASSO', t:'Autolavagem Nasal (Maiores e Adolescentes)',
    sub:'Técnica segura para crianças maiores e adolescentes sobre a pia',
    steps:[
      ['1','Inclinar tronco à frente sobre a pia','Manter o corpo inclinado para frente em direção à pia, facilitando o escoamento natural.'],
      ['2','Cabeça levemente virada','Inclinar a cabeça sutilmente para o lado oposto à narina que receberá o soro.'],
      ['3','Jato suave com soro 0,9%','Aplicar com pressão constante e leve, mantendo a boca entreaberta para respirar pela boca.'],
      ['4','Assoar sem força','Remover o excesso de secreção com lenço de forma suave, uma narina de cada vez, sem pressionar as duas juntas.']
    ],
    note:'Volume recomendado: 5–10 mL (até 20 mL em adolescentes/adultos) por narina com SF 0,9%.'
  },
  {
    id:'inf_formula', kicker:'SEGURANÇA ALIMENTAR', t:'Preparo de Fórmula Infantil',
    sub:'Passo a passo para higiene e diluição exata',
    steps:[
      ['1','Lavar mãos e higienizar','Higienize bem as mãos com água e sabão. Ferva e esterilize mamadeiras, bicos e utensílios antes do uso.'],
      ['2','Água filtrada e fervida morna','Ferva a água por 5 min e deixe amornar (~70°C). Coloque PRIMEIRO a quantidade exata de água na mamadeira.'],
      ['3','Medida rasa com colher própria','Use apenas a colher-medida da lata, nivelada com a borda (rasa, sem compactar). Nunca coloque o pó antes da água.'],
      ['4','Misturar sem agitar muito','Misture suavemente e resfrie sob água corrente até ficar morna. Teste a temperatura no punho antes de oferecer.']
    ],
    note:'Diluição padrão: 1 medida rasa para cada 30 mL de água (conferir rótulo). Descartar sobras após 1 hora.'
  },
  {
    id:'inf_leite', kicker:'GUIA PRÁTICO • AMAMENTAÇÃO', t:'Leite Materno: Conservar e Oferecer',
    sub:'Do armazenamento seguro à oferta responsiva sem confusão de bicos',
    steps:[
      ['1','Armazenar','Frasco de vidro esterilizado com tampa plástica, etiquetado com data e hora. Geladeira (prateleira interna): 12h | Freezer/Congelador: 15 dias.'],
      ['2','Descongelar e aquecer','Descongelar na geladeira ou em banho-maria morno (fogo desligado). NUNCA usar micro-ondas nem ferver. Não recongelar.'],
      ['3','Oferta responsiva','Preferir copinho, colher dosadora ou seringa. Bebê semissentado, ritmo calmo, com pausas e respeitando sinais de saciedade.']
    ],
    note:'Agitar suavemente antes de oferecer para homogeneizar a gordura. Descartar sobras aquecidas após a mamada.'
  },
  {
    id:'inf_inal', kicker:'TÉCNICA INALATÓRIA', t:'Dispositivos Inalatórios (Bombinhas)',
    sub:'Como usar corretamente para o remédio chegar ao pulmão',
    steps:[
      ['A','Com Espaçador (Preferencial)','Agitar o inalador, acoplar ao espaçador, vedar máscara/bocal no rosto, disparar 1 jato por vez e respirar calmo 5–10 vezes. Aguardar 30–60s para o 2º jato.'],
      ['B','Sem Espaçador (Adultos/Adolesc.)','Soltar todo o ar dos pulmões, vedar lábios no bocal, acionar o jato ao iniciar inspiração LENTA e profunda e segurar o ar por 10 segundos.'],
      ['C','Pó Seco / Cápsula','Encaixar a cápsula, apertar os botões laterais 1 vez para furar, expirar fora do bocal e inspirar RÁPIDO e forte. Conferir se a cápsula esvaziou.']
    ],
    note:'Após corticoide inalatório (Beclometasona/Budesonida): lavar a boca/escovar os dentes e limpar o rosto!'
  },
  {
    id:'inf_espac', kicker:'CUIDADOS COM EQUIPAMENTOS', t:'Limpeza do Espaçador e Máscara',
    sub:'Higienização semanal para manter a eficácia da medicação',
    steps:[
      ['1','Desmontar peças','Separe máscara, corpo do espaçador e anel de silicone. Nunca lave com o frasco do inalador acoplado.'],
      ['2','Lavar com água e detergente neutro','Mergulhe em água morna com 2–3 gotas de detergente neutro por 15 min e enxágue suavemente.'],
      ['3','Secar ao ar sem pano','Deixe secar naturalmente sobre papel-toalha. NÃO passe pano ou toalha (gera estática que retém o remédio na parede!).'],
      ['4','Evitar água fervente e álcool','Não ferva, não use escovas ásperas, água fervente ou álcool (danificam o plástico e as válvulas).']
    ],
    note:'Recomendação: realizar a limpeza completa 1 vez por semana.'
  },
  {
    id:'inf_prato', kicker:'INTRODUÇÃO ALIMENTAR', t:'Prato Saudável e Consistência',
    sub:'Proporções do prato e evolução das texturas',
    steps:[
      ['50%','Vegetais e Frutas','Metade do prato com legumes, verduras e frutas frescas variadas.'],
      ['25%','Cereais e Raízes','Um quarto com arroz, batata, mandioca, inhame, milho ou macarrão simples.'],
      ['25%','Proteínas','Um quarto com feijão/lentilha + carne, frango, peixe (sem espinhas) ou ovo bem cozido.'],
      ['→','Evolução da Textura','6m: amassado no garfo (sem liquidificar/peneirar) • 9m+: pequenos pedaços macios (pinça) • 12m+: comida da família em cortes seguros.']
    ],
    note:'Proibido: mel (<1 ano), açúcar e ultraprocessados (<2 anos). Oferecer água potável nos intervalos.'
  },
  {
    id:'inf_pele', kicker:'DIAGNÓSTICO E CUIDADOS', t:'Assadura, Candidíase ou Brotoeja?',
    sub:'Como diferenciar as principais lesões de pele na infância',
    steps:[
      ['1','Assadura Comum (Dermatite de Fralda)','Vermelhidão nas áreas convexas de contato com a fralda, POUPANDO o fundo das dobras. Cuidados: trocas frequentes, água morna, secar bem e creme de barreira.'],
      ['2','Candidíase (Infecção Fúngica)','Vermelho vivo intenso que ATINGE o fundo das dobras, com "lesões satélites" (pápulas/bolinhas ao redor). Exige avaliação médica para antifúngico tópico.'],
      ['3','Brotoeja (Miliária)','Pontinhos vermelhos ou microbolhas transparentes em pescoço, tronco e dobras após calor/suor. Cuidados: roupas leves 100% algodão e ambiente fresco.']
    ],
    note:'Procurar avaliação médica se houver febre, pus/crostas cor de mel ou piora rápida.'
  }
];

// Modelos extras de Exame Físico (RN & Gestante) somados aos 3 modelos originais (Adulto M, Adulto F, Pediátrico)
const EXTRA_EF_TEMPLATES = [
  {
    title: 'EXAME FÍSICO — RECÉM-NASCIDO / ALOJAMENTO CONJUNTO (NORMAL)',
    body: 'GERAL: RN em BEG, ativo e reativo ao manuseio, corado, hidratado, acianótico, anictérico (ou Zona I de Kramer), eupneico em AA, afebril. CABEÇA/CP: fontanela anterior normotensa, suturas justapostas, reflexo vermelho presente bilateralmente, palato íntegro, clavículas íntegras. AR: MVBD sem RA, sem tiragens, BAN ou gemência. ACV: RCR em 2T, BNF, sem sopros audíveis, pulsos femorais palpáveis e simétricos. ABD: globoso, flácido, indolor, sem visceromegalias; coto umbilical limpo, seco e sem sinais flogísticos na base. GENITÁLIA/ÂNUS: típica para o sexo [testículos tópicos / sem alterações], ânus pérvio. OSTEO/NEURO: Ortolani e Barlow negativos bilateralmente; tônus em flexão fisiológica, reflexos primitivos (Moro, sucção, preensão palmar/plantar) presentes e simétricos.'
  },
  {
    title: 'EXAME FÍSICO — GESTANTE / OBSTÉTRICO (PRÉ-NATAL & PORTA)',
    body: 'GERAL: Gestante em BEG, LOTE, corada, hidratada, anictérica, acianótica, afebril, eupneica em AA. ACV/AR: RCR 2T BNF s/ sopros; MVBD s/ RA. MAMAS: simétricas, sem sinais flogísticos ou nódulos palpáveis. ABDOME GRAVÍDICO: tônus uterino fisiológico (ausência de hipertonia), dinâmica uterina [ausente / __ contrações em 10 min], Altura Uterina (AU): __ cm, feto único em situação longitudinal, apresentação [cefálica], dorso à [esquerda/direita]. BCF: __ bpm, rítmico, sem desacelerações à ausculta. EXAME ESPECULAR (se queixa): conteúdo vaginal fisiológico, ausência de sangramento ativo ou perda de líquido amniótico pelo OE. EXTREMIDADES: bem perfundidas, edema [ausente / +/4+ maleolar fisiológico], panturrilhas livres e indolores, reflexos patelares normoativos.'
  }
];

window.MB_GUIAS_DATA = { GUIDES, INFOGRAPHICS, EXTRA_EF_TEMPLATES };

const BLOCKS = [
  {
    title: '📄 FOLHAS A4 INTERATIVAS, PLANOS PARA FAMÍLIAS & INFOGRÁFICOS',
    mods: [
      { id:'u7_folhas24', ico:'📄', t:'1. Orientações ao Paciente (24 Folhas A4)', s:'Folhas A4 interativas com seletores de medicação SUS/$ e meta de Dengue', c:'green', kw:'folhas a4 orientacoes alta dengue soro lavagem nasal bombinha asma amamentacao formula introducao alimentar mrpa diario glicemia febre sutura escabiose insulina gesso sonda' },
      { id:'u7_guias_fam', ico:'📖', t:'2. Planos por Idade & Guias p/ Famílias (22)', s:'7 Planos de puericultura (0m a 18a) + 15 Guias prontos p/ Timbrado e WhatsApp', c:'blue', kw:'planos cuidados puerperio colica smsl sono leite materno blw gag desfralde enurese birras terrible twos pele atopica aplv celiaca tea tdah bpc loas acidentes saude sexual' },
      { id:'u7_infog', ico:'🖼️', t:'3. Infográficos Passo a Passo Visuais (8)', s:'Cartões ilustrados passo a passo (100% limpos no SUS / Personalizados no Consultório)', c:'purple', kw:'infograficos visual passo a passo lavagem nasal autolavagem formula leite materno bombinha espacador prato saudavel assadura candidiase brotoeja' },
      { id:'u7_sist', ico:'🩺', t:'4. Sistematização, Exame Físico, Receitas & SINAN', s:'Modelos copia-e-cola de Exame Físico (RN/Ped/Adulto/GO), SOAP, XABCDE, ECG/RX e Burocracia', c:'amber', kw:'exame fisico normal copia e cola sistematizacao porta trauma xabcde atls soap enfermaria cirurgica leitura ecg rx gasometria receituario azul amarelo especial notificacao compulsoria sinan atestado' }
    ]
  }
];

function renderConsultorioFooterHtml(ctx, extraStyle=''){
  const d = (ctx && ctx.CFG && ctx.CFG.DOCTOR) || {};
  const rqeStr = d.rqe ? (/^rqe/i.test(String(d.rqe).trim()) ? String(d.rqe).trim() : 'RQE ' + String(d.rqe).trim()) : '';
  const left = [d.name ? `<strong>${ctx.esc(d.name)}</strong>` : '', d.role ? ctx.esc(d.role) : '', d.crm ? ctx.esc(d.crm) : '', rqeStr ? ctx.esc(rqeStr) : ''].filter(Boolean).join(' • ');
  const right = [d.address ? ctx.esc(d.address) : '', d.contact ? ctx.esc(d.contact) : ''].filter(Boolean).join(' • ');
  if (!left && !right) return '';
  return `<div class="infog-ft"${extraStyle ? ` style="${extraStyle}"` : ''}><span>${left}</span><span>${right}</span></div>`;
}

// Converte uma Folha A4 estruturada em texto limpo para WhatsApp / Copiar / Timbrado
function sheetToPlainText(sheet, ctx){
  const ST = ctx.STATE;
  const lines = [];
  lines.push(sheet.title.toUpperCase());
  if (sheet.subtitle) lines.push(sheet.subtitle);
  const pac = ST.doc4Patient || (ctx.activePt() && ctx.activePt().name) || '';
  if (pac) lines.push(`Paciente: ${pac} • Data: ${ST.doc4Date || new Date().toLocaleDateString('pt-BR')}`);
  lines.push('');

  (sheet.blocks || []).forEach(b => {
    if (b.type === 'heading') lines.push(`\n■ ${b.text}`);
    else if (b.type === 'para') lines.push((b.runs || []).map(r => r.t).join(''));
    else if (b.type === 'dropdown_bar') {
      (b.items || []).forEach(it => {
        const val = ST.doc4Selections[it.sdt.tag];
        if (val) lines.push(`• ${it.label} ${val}`);
      });
    } else if (b.type === 'box') {
      lines.push(`\n[${b.title}]`);
      if (ST.doc4Idx === 5 && b.title.includes('META DIÁRIA') && ST.doc4Selections['dengue_meta']) {
        lines.push('• ' + ST.doc4Selections['dengue_meta']);
      }
      (b.lines || []).forEach(ln => lines.push((ln || []).map(r => r.t).join('')));
    } else if (b.type === 'table') {
      (b.rows || []).forEach(r => {
        const cols = r.map(cell => {
          if (cell && typeof cell === 'object' && cell.type === 'dropdown') {
            return ST.doc4Selections[cell.sdt.tag] || 'Conforme prescrição';
          }
          return String(cell || '').replace(/\n/g, ' ');
        });
        lines.push('• ' + cols.join(' — '));
      });
    }
  });
  return lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

function renderFolhas24(ctx){
  const sheets = (window.KIT && window.KIT.doc4_sheets) || [];
  if (!sheets.length) return '<div class="card">Banco de Folhas A4 (kit_data.js) não encontrado.</div>';
  const ST = ctx.STATE;
  const p = ctx.activePt();
  if (p && !ST.doc4Patient) ST.doc4Patient = p.name;
  if (p && ST.doc4Idx === 5 && !ST.doc4DengueKg) ST.doc4DengueKg = ctx.R(ctx.ptWeightKg(), 1);

  const q = (ctx.subTab.u7_doc4_q || '').toLowerCase();
  const cur = sheets[ST.doc4Idx] || sheets[0];
  const sus = ctx.isSusMode();
  const bannerBg = sus ? ('#' + (cur.bg || '1B365D')) : 'var(--primary)';

  const renderDD = (sdt) => {
    const val = ST.doc4Selections[sdt.tag] ?? '';
    return `<div class="dd-combo">
      <select data-doc4-sel="${ctx.esc(sdt.tag)}">
        <option value="">${ctx.esc(sdt.placeholder)}</option>
        ${(sdt.options || []).map(o => `<option value="${ctx.esc(o)}" ${val===o?'selected':''}>${ctx.esc(o)}</option>`).join('')}
      </select>
      <input class="dd-edit" id="inp-${ctx.esc(sdt.tag)}" data-doc4-inp="${ctx.esc(sdt.tag)}" type="text" placeholder="Ajuste gotas, mL ou dias antes de imprimir..." value="${ctx.esc(val)}">
      <div class="dd-print-text" id="prt-${ctx.esc(sdt.tag)}">${ctx.esc(val || '— Conforme receita médica —')}</div>
    </div>`;
  };

  const blocksHtml = (cur.blocks || []).map(b => {
    if (b.type === 'heading') return `<div class="sheet-h">${ctx.esc(b.text)}</div>`;
    if (b.type === 'para') return `<div class="sheet-p">${ctx.renderRichRuns(b.runs)}</div>`;
    if (b.type === 'dropdown_bar') {
      return `<div class="tbl-wrap keep-table" style="margin:8px 0;"><table class="med-tbl"><tbody>
        ${b.items.map(it => `<tr><td style="width:28%;background:var(--primary-soft);font-weight:800;color:var(--navy);">${ctx.esc(it.label)}</td><td style="background:var(--zebra);">${renderDD(it.sdt)}</td></tr>`).join('')}
      </tbody></table></div>`;
    }
    if (b.type === 'box') {
      let linesHtml = (b.lines || []).map(ln => '<li>' + ctx.renderRichRuns(ln) + '</li>').join('');
      if (ST.doc4Idx === 5 && b.title.includes('META DIÁRIA') && ST.doc4Selections['dengue_meta']) {
        linesHtml = `<li><b style="color:var(--primary)">${ctx.esc(ST.doc4Selections['dengue_meta'])}</b></li>` + (b.lines || []).slice(1).map(ln => '<li>' + ctx.renderRichRuns(ln) + '</li>').join('');
      }
      return `<div class="alert-box ${b.kind}"><div class="ab-t">${ctx.esc(b.title)}</div><ul>${linesHtml}</ul></div>`;
    }
    if (b.type === 'table') {
      return `<div class="tbl-wrap keep-table" style="margin:6px 0 9px;"><table class="med-tbl">
        <thead><tr>${b.headers.map(h => `<th style="background:${sus?'#1B365D':'var(--navy)'};color:#fff;">${ctx.esc(h).replace(/\n/g,'<br>')}</th>`).join('')}</tr></thead>
        <tbody>${b.rows.map(r => `<tr>${r.map((cell, ci) => {
          if (cell && typeof cell === 'object' && cell.type === 'dropdown') return `<td style="background:var(--zebra);">${renderDD(cell.sdt)}</td>`;
          return `<td${ci===0?' style="font-weight:800;color:#1E293B;"':''}>${ctx.esc(cell).replace(/\n/g,'<br>')}</td>`;
        }).join('')}</tr>`).join('')}</tbody>
      </table></div>`;
    }
    return '';
  }).join('');

  return `
  <div class="doc4-layout">
    <aside class="doc4-list no-print">
      <div style="padding:8px;border-bottom:1px solid var(--line);position:sticky;top:0;background:var(--card);z-index:2;">
        <input type="search" id="u7_doc4_filter" value="${ctx.esc(ctx.subTab.u7_doc4_q||'')}" placeholder="Filtrar folha (1 a 24)..." style="width:100%;height:34px;padding:0 9px;border:1px solid var(--border);border-radius:7px;background:var(--bg);color:var(--text);">
      </div>
      ${sheets.map((s, i) => {
        if (q && !(s.title + ' ' + s.subtitle).toLowerCase().includes(q)) return '';
        return `<div class="doc4-item ${i===ST.doc4Idx?'active':''}" data-action="u7-pick-doc4" data-idx="${i}">
          <span class="doc4-num">${String(i+1).padStart(2,'0')}</span>
          <span>${ctx.esc(s.title)}</span>
        </div>`;
      }).join('')}
    </aside>
    <div>
      <div class="doc4-controls no-print">
        <div class="field-box" style="flex:1;min-width:160px;"><label>Paciente (opcional)</label><input type="text" id="u7_d4_pac" placeholder="Vazio = preencher à mão" value="${ctx.esc(ST.doc4Patient)}"></div>
        <div class="field-box" style="width:120px;"><label>Data</label><input type="text" id="u7_d4_dat" value="${ctx.esc(ST.doc4Date)}"></div>
        <div class="field-box" style="flex:1;min-width:140px;"><label>${sus ? 'Unidade SUS / UPA / UBS' : 'Unidade / Consultório'}</label><input type="text" id="u7_d4_uni" placeholder="${sus?'Ex.: UPA / UBS...':(ctx.CFG.DOCTOR.name ? 'Consultório ' + ctx.CFG.DOCTOR.name : 'Ex.: Nome da Clínica / Consultório')}" value="${ctx.esc(ST.doc4Unit)}"></div>
        ${ST.doc4Idx === 5 ? `
          <div class="field-box" style="width:125px;"><label>Peso Dengue (kg)</label><input type="number" step="0.5" id="u7_d4_dkg" placeholder="Ex: 24" value="${ctx.esc(ST.doc4DengueKg)}"></div>
          <button class="btn-outline btn-sm" data-action="u7-calc-dengue">💧 Calcular Meta</button>
        ` : ''}
        <div style="display:flex;gap:6px;flex-wrap:wrap;width:100%;padding-top:4px;border-top:1px dashed var(--line);">
          <button class="btn-print" data-action="u7-print-doc4-card">🖨️ Imprimir Folha A4 (1 Página)</button>
          ${!sus ? `<button class="btn-outline btn-sm" data-action="u7-print-doc4-timb">🖨️ Imprimir Texto no Timbrado</button>` : ''}
          <button class="btn-outline btn-sm" data-action="u7-copy-doc4">📋 Copiar Texto</button>
          <button class="btn-outline btn-sm" data-action="u7-wa-doc4">💬 WhatsApp</button>
          <button class="btn-outline btn-sm" data-action="u7-save-doc4">💾 Salvar no Prontuário</button>
        </div>
      </div>

      <article class="sheet-paper">
        <div class="sheet-banner" style="background:${bannerBg};">
          <div class="sb-tag">${ctx.esc(sus ? cur.badge : cur.badge.replace('SUS / RENAME / REMUME-SP', 'ORIENTAÇÃO MÉDICA • CONSULTÓRIO'))}</div>
          <div class="sb-title">${ctx.esc(cur.title)}</div>
          <div class="sb-sub">${ctx.esc(cur.subtitle)}</div>
        </div>
        <div class="sheet-pid">
          <span><b>Paciente:</b> <span id="sp-pac">${ctx.esc(ST.doc4Patient) || '___________________________________'}</span></span>
          <span><b>Data:</b> <span id="sp-dat">${ctx.esc(ST.doc4Date)}</span></span>
          <span><b>${sus ? 'Unidade:' : 'Serviço:'}</b> <span id="sp-uni">${ctx.esc(ST.doc4Unit) || (sus ? '_______________________' : ([ctx.CFG.DOCTOR.name, ctx.CFG.DOCTOR.crm].filter(Boolean).map(x=>ctx.esc(x)).join(' • ') || '_______________________'))}</span></span>
        </div>
        ${blocksHtml}
        ${!sus ? renderConsultorioFooterHtml(ctx, 'margin-top:10px;border-radius:6px;') : ''}
      </article>
    </div>
  </div>`;
}

function renderGuiasFamilias(ctx){
  const p = ctx.activePt();
  const ptName = p ? p.name : '[Nome do Paciente]';
  const cat = ctx.subTab.u7_guias_cat || 'all';
  const list = GUIDES.filter(g => cat === 'all' || g.cat === cat);
  const selId = ctx.subTab.u7_guias_sel && list.some(g => g.id === ctx.subTab.u7_guias_sel)
    ? ctx.subTab.u7_guias_sel
    : (list[0] ? list[0].id : GUIDES[0].id);
  const cur = GUIDES.find(g => g.id === selId) || GUIDES[0];
  const bodyFilled = `Paciente: ${ptName} | Data: ${new Date().toLocaleDateString('pt-BR')}\n\n` + cur.body;

  return `
    <div class="pills">
      <button class="pill ${cat==='all'?'active':''}" data-action="u7-guia-cat" data-cat="all">Todos (${GUIDES.length})</button>
      <button class="pill ${cat==='planos'?'active':''}" data-action="u7-guia-cat" data-cat="planos">📅 Planos por Idade (7)</button>
      <button class="pill ${cat==='rn'?'active':''}" data-action="u7-guia-cat" data-cat="rn">👶 RN, Puerpério &amp; Sono</button>
      <button class="pill ${cat==='alim'?'active':''}" data-action="u7-guia-cat" data-cat="alim">🍼 Leite, BLW &amp; Fórmulas</button>
      <button class="pill ${cat==='desenv'?'active':''}" data-action="u7-guia-cat" data-cat="desenv">🌱 Desfralde, Birras &amp; Acidentes</button>
      <button class="pill ${cat==='cronicas'?'active':''}" data-action="u7-guia-cat" data-cat="cronicas">🩺 Pele, Asma, APLV &amp; TEA/TDAH</button>
      <button class="pill ${cat==='sexual'?'active':''}" data-action="u7-guia-cat" data-cat="sexual">💬 Saúde Sexual</button>
    </div>
    <div class="card">
      <div class="field"><label>Selecionar Guia / Plano de Cuidados (${list.length})</label>
        <select id="u7_guia_sel">
          ${list.map(g => `<option value="${g.id}" ${g.id===cur.id?'selected':''}>${ctx.esc(g.t)}</option>`).join('')}
        </select>
      </div>
      <div class="field"><label>Texto editável (pronto para A4 com paginação automática ou WhatsApp)</label>
        <textarea id="u7_guia_txt" style="min-height:260px;line-height:1.52;">${ctx.esc(bodyFilled)}</textarea>
      </div>
      <div class="btn-row">
        <button class="btn-primary btn-sm" data-action="u7-print-guia" data-mode="timbrado" data-title="${ctx.esc(cur.t)}">🖨️ Imprimir no Timbrado A4</button>
        <button class="btn-outline btn-sm" data-action="u7-print-guia" data-mode="limpo" data-title="${ctx.esc(cur.t)}">📄 Imprimir Limpo (SUS)</button>
        <button class="btn-outline btn-sm" data-action="u7-wa-guia">💬 WhatsApp</button>
        <button class="btn-outline btn-sm" data-action="u7-copy-guia">📋 Copiar</button>
        <button class="btn-outline btn-sm" data-action="u7-save-guia" data-title="${ctx.esc(cur.t)}">💾 Salvar no Prontuário</button>
      </div>
    </div>`;
}

function renderInfograficos(ctx){
  const sel = ctx.subTab.u7_infog || INFOGRAPHICS[0].id;
  const cur = INFOGRAPHICS.find(x => x.id === sel) || INFOGRAPHICS[0];
  const sus = ctx.isSusMode();
  const plainTxt = `${cur.t.toUpperCase()}\n${cur.sub}\n\n` + cur.steps.map(s => `${s[0]}. ${s[1]}: ${s[2]}`).join('\n\n') + `\n\nImportante: ${cur.note}`;

  return `
    <div class="alert ${sus?'green':'blue'} no-print" style="margin-top:0;">
      ${sus ? '<strong>🏥 Modo SUS ativo:</strong> cartão exibido e impresso <strong>100% LIMPO (sem logo, nome ou contato particular)</strong>.' : '<strong>💼 Modo Consultório ativo:</strong> cartão exibido na paleta escolhida com rodapé profissional (se preenchido em ⚙️ Personalizar) e pronto para o <strong>Timbrado A4</strong>.'}
    </div>
    <div class="pills no-print">
      ${INFOGRAPHICS.map(g => `<button class="pill ${g.id===cur.id?'active':''}" data-subtab="u7_infog:${g.id}">${ctx.esc(g.t.split(':')[0].split('(')[0].trim())}</button>`).join('')}
    </div>
    <div class="sheet-paper" style="padding:0;border:none;box-shadow:none;background:transparent;">
      <div class="infog-card ${sus?'mode-sus':'mode-part'}">
        <div class="infog-hd">
          <div class="infog-kicker">${ctx.esc(cur.kicker)}</div>
          <div class="infog-title">${ctx.esc(cur.t)}</div>
          <div class="infog-sub">${ctx.esc(cur.sub)}</div>
        </div>
        <div class="infog-body">
          ${cur.steps.map(s => `<div class="infog-step"><div class="infog-num">${ctx.esc(s[0])}</div><div><div class="infog-st-t">${ctx.esc(s[1])}</div><div class="infog-st-d">${ctx.esc(s[2])}</div></div></div>`).join('')}
          <div class="infog-note">${ctx.esc(cur.note)}</div>
        </div>
        ${sus ? '' : renderConsultorioFooterHtml(ctx)}
      </div>
    </div>
    <div class="btn-row no-print">
      <button class="btn-primary btn-sm" data-action="u7-print-infog-card">🖨️ Imprimir Cartão Visual A4</button>
      <button class="btn-outline btn-sm" data-action="u7-print-infog-txt" data-title="${ctx.esc(cur.t)}" data-body="${ctx.esc(plainTxt)}">${sus ? '📄 Imprimir Texto Limpo' : '🖨️ Imprimir Texto no Timbrado'}</button>
      <button class="btn-outline btn-sm" data-action="u7-copy-infog" data-body="${ctx.esc(plainTxt)}">📋 Copiar Texto</button>
      <button class="btn-outline btn-sm" data-action="u7-wa-infog" data-body="${ctx.esc(plainTxt)}">💬 WhatsApp</button>
    </div>`;
}

const STANDARD_EVO_TEMPLATES = {
  "2": [
    {
      "title": "MODELO PRONTO — PRONTUÁRIO DE PORTA / PS / UPA (ADULTO & GERAL)",
      "body": "QP / HDA: Paciente [nome], [idade], relata início há [X] dias/horas de [sintomas], evoluindo com [piora/melhora]. Nega [sintomas de alarme: febre persistente, dispneia, dor torácica, síncope, vômitos incoercíveis, sangramentos, déficit focal].\nHPP / ALERGIAS: [Nega comorbidades / HAS / DM / ...]. Alergias: [Nega alergias medicamentosas conhecidas].\nMUC: [Nega / listar medicamento + dose + posologia]\nSSVV / ANTROPOMETRIA: PA __x__ mmHg | FC __ bpm | FR __ irpm | SatO2 __% AA | Tax __°C | HGT __ mg/dL | Peso __ kg | Estatura __ cm | IMC __\nEF: [Colar Exame Físico Padrão da Seção 7].\nHD: [Hipótese diagnóstica principal + CID-10].\nCD: Medicação na unidade [se feita] / Reavaliação com melhora clínica / Receita para uso domiciliar + orientações gerais / Atestado médico [X] dias / Oriento retorno IMEDIATO se persistência, piora ou sinais de alarme (dispneia, dor torácica, vômitos incoercíveis, síncope, sangramentos, febre persistente). Oriento seguimento na UBS/ambulatório. Alta após orientações e paciente sem dúvidas."
    },
    {
      "title": "MODELO PRONTO — PRONTUÁRIO DE PORTA / PS PEDIÁTRICO",
      "body": "QP / HDA: [nome], [idade], acompanhado(a) por [mãe/pai/responsável]. Início há [X] dias/horas de [febre / tosse / vômitos / ...]. Aceitação oral/líquidos: [preservada / reduzida]. Diurese: [preservada, __ fraldas/24h]. Evacuações: [habituais].\nHPP / VACINAS / ALERGIAS: [Hígido(a) prévio(a) / sibilância / ...]. Vacinas: [atualizadas]. Alergias: [Nega].\nMUC: [Nega / Vitamina D / Ferro / profilaxias em uso]\nTAP & ANTROPOMETRIA: Peso __ kg | Estatura __ cm | IMC __ | Tax __°C | FC __ bpm | FR __ irpm | SatO2 __% AA. Triângulo de Avaliação Pediátrica: estável (aparência, respiração e circulação preservadas).\nEF: [Colar Exame Físico Pediátrico da Seção 7].\nHD: [Hipótese diagnóstica].\nCD: Sintomáticos ajustados ao peso / Teste de tolerância oral na unidade [se feito] / Receita explicada + folha de orientações / Orientados sinais de alarme para retorno imediato (esforço respiratório/tiragens, prostração/irritabilidade intensa, recusa de líquidos, >6–8h sem urinar, vômitos incoercíveis, manchas roxas ou febre persistente >72h). Responsável ciente e sem dúvidas."
    }
  ],
  "4": [
    {
      "title": "MODELO PRONTO — CONSULTA AMBULATORIAL / UBS (MÉTODO SOAP — ADULTO & GERAL)",
      "body": "S (SUBJETIVO): Paciente [nome], [idade], comparece para [consulta de rotina / retorno / demanda espontânea]. Relata [evolução desde a última consulta, sintomas atuais e adesão ao tratamento]. Nega sinais de alarme.\nHPP / ALERGIAS: [Comorbidades ativas] | Alergias: [Nega alergias medicamentosas].\nMUC: [Nega / listar medicamento + dose + posologia]\nO (OBJETIVO): Peso __ kg | Estatura __ cm | IMC __ | PA __x__ mmHg | FC __ bpm | FR __ irpm | SatO2 __% AA.\nEF: [Colar Exame Físico Padrão da Seção 7].\nEXAMES COMPLEMENTARES: [Colar linha formatada do Leitor de Exames].\nA (AVALIAÇÃO / PROBLEMAS):\n1) [Condição 1 — compensada / em ajuste]\n2) [Rastreios oportunos / saúde preventiva]\nP (PLANO / CONDUTA):\n1) [Manutenção / ajuste / renovação de receita de uso contínuo];\n2) [Solicitação de exames / vacinas / encaminhamentos];\n3) Orientações de MEV, sinais de alarme e retorno em [prazo]."
    },
    {
      "title": "MODELO PRONTO — CONSULTÓRIO PEDIÁTRICO & PUERICULTURA (0 A 18 ANOS)",
      "body": "IDENTIFICAÇÃO: [nome], [idade], acompanhado(a) por [mãe/pai/responsável].\nQD / HDA: Consulta de puericultura / seguimento pediátrico. [Evolução e intercorrências desde a última consulta].\nANTECEDENTES & ALERGIAS: IG [__s__d], PN [____ g], parto [normal/cesárea], triagens neonatais [normais]. Alergias: [Nega].\nMUC: [Vitamina D / Ferro profilático / medicações em uso contínuo]\nALIMENTAÇÃO, SONO & HÁBITOS: [AME / Fórmula / Alimentação da família] | Diurese e evacuações: [fisiológicas] | Sono: [adequado, berço seguro] | Telas: [zero / tempo/dia].\nVACINAS & DNPM: Caderneta vacinal [atualizada p/ idade]. Marcos do desenvolvimento [adequados para a faixa etária].\nANTROPOMETRIA: Peso __ kg | Estatura __ cm | PC __ cm | IMC __\nEF: [Colar Exame Físico Pediátrico ou RN da Seção 7].\nAVALIAÇÃO: Puericultura — crescimento e desenvolvimento neuropsicomotor [adequados].\nCONDUTA / PLANO:\n1) Orientações de alimentação, sono seguro, estímulos do desenvolvimento e prevenção de acidentes para a idade;\n2) Suplementação profilática: [manter/ajustar Vitamina D e Ferro conforme SBP];\n3) Entregue guia de cuidados + sinais de alarme. Retorno programado em [prazo]."
    }
  ],
  "5": [
    {
      "title": "MODELO — EVOLUÇÃO DIÁRIA DE ENFERMARIA (CLÍNICA & HOSPITALISTA ADULTO / PED)",
      "body": "IDENTIFICAÇÃO: Paciente [nome], [idade], [X]º DIH por [diagnóstico principal].\nHPP / ALERGIAS: Comorbidades: [...]. Alergias: [Nega].\nMUC: [Nega / listar medicações habituais pré-internação e reconciliação]\nEVOLUÇÃO 24H: Evolui [estável / em melhora / piora], sem uso de DVA, [afebril nas últimas 24h / Tax máx __°C], em [AA / O2 __ L/min]. Aceitando dieta [oral / enteral / zero]. Diurese presente ([espontânea / SVD], BH [+/- __ mL]). Evacuações [presentes / ausentes]. Sono e controle álgico adequados.\nSSVV / ANTROPOMETRIA: Peso __ kg | Estatura __ cm | IMC __ | PA __x__ mmHg | FC __ bpm | FR __ irpm | SatO2 __% | Tax __°C | HGT __ mg/dL.\nEF: REG/BEG, corado(a), hidratado(a), anictérico(a), acianótico(a), eupneico(a). AR: MVBD s/ RA, sem esforço. ACV: RCR 2T BNF s/ sopros. ABD: flácido, RHA+, indolor, sem visceromegalias ou sinais de IP. EXT: bem perfundidas, TEC < 3s, sem edemas.\nDISPOSITIVOS & ATB: Dispositivos: [AVP / CVC D? / SVD D? / SNE D?]. ATB: [nome — D?/previsto].\nEXAMES COMPLEMENTARES: [Colar linha formatada do Leitor de Exames].\nIMPRESSÃO / AVALIAÇÃO: [Síntese clínica + critérios pendentes para alta].\nCONDUTA / PLANO:\n1) Dieta: [manter / progredir];\n2) Antimicrobiano: [manter / desescalonar / suspender];\n3) Desinvasão & Profilaxias: [revisar dispositivos, profilaxia TEV / úlcera de estresse];\n4) Pendências & Planejamento de alta: [exames / pareceres / critérios de alta segura]."
    },
    {
      "title": "MODELO — EVOLUÇÃO DIÁRIA CIRÚRGICA (SUCINTA)",
      "body": "IDENTIFICAÇÃO: [nome], [idade], [X]º DPO de [cirurgia realizada] por [diagnóstico].\nHPP / ALERGIAS: [...]. Alergias: [Nega].\nMUC: [Nega / listar medicações de uso contínuo]\nEVOLUÇÃO 24H: Sinais vitais estáveis, afebril, dor controlada. Dieta [boa aceitação / náuseas], flatus e evacuações [presentes / ausentes], diurese [espontânea / SVD].\nEF & FERIDA OPERATÓRIA: Peso __ kg | Estatura __ cm | IMC __. BEG, corado(a), hidratado(a), eupneico(a) em AA. AR/ACV sem alterações. ABD: [flácido, RHA+, sem sinais de IP]. FO: [limpa, seca, bem coaptada, sem sinais flogísticos]. Dreno [local/tipo]: débito [__] mL/24h, aspecto [seroso / sero-hemático / bilioso / purulento].\nCONDUTA:\n1) Dieta: [progredir / manter];\n2) Cuidados com FO e dispositivos: [programar retirada de dreno / SVD / pontos];\n3) Profilaxia TEV + analgesia + reconciliação de MUC;\n4) Previsão e orientações de alta."
    }
  ]
};

function renderTplCardHtml(title, body, ctx){
  return `<div class="tpl-box">
    <div class="tpl-head" style="flex-wrap:wrap;">
      <b>${ctx.esc(title)}</b>
      <div class="tpl-acts" style="flex-wrap:wrap;">
        <button class="btn-copy" onclick="doCopy(${ctx.regCopy(body, title + ' copiado!')})">📋 Copiar Modelo</button>
        <button class="btn-primary btn-sm" data-action="open-in-evo" data-title="${ctx.esc(title)}" data-body="${ctx.esc(body)}" title="Abre na aba Evolução já preenchendo Peso/IMC e MUC da ficha ativa">📝 Abrir na Evolução</button>
      </div>
    </div>
    <div class="tpl-pre">${ctx.esc(body)}</div>
  </div>`;
}

function renderSistematizacao(ctx){
  const secs = (window.KIT && window.KIT.sist_sections) || [];
  const sel = ctx.subTab.u7_sist || 'all';
  const filtered = sel === 'all' ? secs : secs.filter(s => String(s.num) === sel);

  return `
    <div class="subtabs">
      <button class="subtab ${sel==='all'?'active':''}" data-subtab="u7_sist:all">Ver Tudo (9 Seções)</button>
      <button class="subtab ${sel==='7'?'active':''}" data-subtab="u7_sist:7">🩺 Modelos Exame Físico (5 Perfis)</button>
      <button class="subtab ${sel==='2'?'active':''}" data-subtab="u7_sist:2">Porta PS / UPA (Adulto &amp; Ped)</button>
      <button class="subtab ${sel==='4'?'active':''}" data-subtab="u7_sist:4">SOAP / Consultório &amp; Puer</button>
      <button class="subtab ${sel==='5'?'active':''}" data-subtab="u7_sist:5">Enfermaria &amp; Cirúrgica</button>
      <button class="subtab ${sel==='3'?'active':''}" data-subtab="u7_sist:3">Trauma XABCDE</button>
      <button class="subtab ${sel==='8'?'active':''}" data-subtab="u7_sist:8">Leitura ECG / RX / Gaso</button>
      <button class="subtab ${sel==='9'?'active':''}" data-subtab="u7_sist:9">Receituários &amp; SINAN</button>
    </div>
    <div class="alert blue" style="margin-top:0;">
      <strong>💡 Integração c/ Prontuário, IMC &amp; MUC:</strong> Todos os modelos de evolução abaixo já trazem <strong><code>MUC:</code> em linha própria</strong> e campos de <strong>Peso / Estatura / IMC</strong>. Clique em <strong>📋 Copiar Modelo</strong> para colar no prontuário do hospital, ou em <strong>📝 Abrir na Evolução</strong> para abrir direto na ficha ativa já preenchido com IMC e MUC (se você já estiver com uma evolução aberta e clicar em um <em>Exame Físico</em> da Seção 7, ele encaixa automaticamente no campo <code>EF:</code>!).
    </div>
    ${filtered.map(s => {
      const secKey = String(s.num);
      const overrideTpls = STANDARD_EVO_TEMPLATES[secKey] || null;
      const extraEf = (s.num === 7) ? EXTRA_EF_TEMPLATES.map(tp => renderTplCardHtml(tp.title, tp.body, ctx)).join('') : '';
      const stdEvoHtml = overrideTpls ? overrideTpls.map(tp => renderTplCardHtml(tp.title, tp.body, ctx)).join('') : '';

      return `<div class="card" id="sist-sec-${s.num}">
        <h3>${ctx.esc(s.title)}</h3>
        ${(s.blocks || []).map(b => {
          if (b.type === 'para') return `<div class="kv-row">${ctx.renderRichRuns(b.runs)}</div>`;
          if (b.type === 'template') {
            if (overrideTpls) return '';
            return renderTplCardHtml(b.title, b.body, ctx);
          }
          if (b.type === 'table') return `<div class="tbl-wrap"><table class="med-tbl">
            <thead><tr>${b.headers.map(h => `<th>${ctx.esc(h)}</th>`).join('')}</tr></thead>
            <tbody>${b.rows.map(r => `<tr>${r.map((c, ci) => `<td>${ci===0 ? '<b>'+ctx.esc(c)+'</b>' : ctx.esc(c)}</td>`).join('')}</tr>`).join('')}</tbody>
          </table></div>`;
          return '';
        }).join('')}
        ${stdEvoHtml}
        ${extraEf}
      </div>`;
    }).join('')}`;
}

function render(modId, ctx){
  if (modId === 'u7_folhas24') return renderFolhas24(ctx);
  if (modId === 'u7_guias_fam') return renderGuiasFamilias(ctx);
  if (modId === 'u7_infog') return renderInfograficos(ctx);
  if (modId === 'u7_sist') return renderSistematizacao(ctx);
  return null;
}

function postRender(modId, ctx){
  if (modId === 'u7_guias_fam') {
    const sel = document.getElementById('u7_guia_sel');
    if (sel) {
      sel.onchange = () => {
        ctx.subTab.u7_guias_sel = sel.value;
        ctx.rerender();
      };
    }
  }
  if (modId === 'u7_folhas24') {
    const ST = ctx.STATE;
    const fInp = document.getElementById('u7_doc4_filter');
    if (fInp) {
      fInp.oninput = () => {
        ctx.subTab.u7_doc4_q = fInp.value;
        ctx.refreshDynamic();
      };
    }
    const pacEl = document.getElementById('u7_d4_pac');
    if (pacEl) pacEl.oninput = () => {
      ST.doc4Patient = pacEl.value;
      const sp = document.getElementById('sp-pac');
      if (sp) sp.textContent = pacEl.value || '___________________________________';
    };
    const datEl = document.getElementById('u7_d4_dat');
    if (datEl) datEl.oninput = () => {
      ST.doc4Date = datEl.value;
      const sp = document.getElementById('sp-dat');
      if (sp) sp.textContent = datEl.value;
    };
    const uniEl = document.getElementById('u7_d4_uni');
    if (uniEl) uniEl.oninput = () => {
      ST.doc4Unit = uniEl.value;
      try { localStorage.setItem('kit_unit', uniEl.value); } catch(e){}
      const sp = document.getElementById('sp-uni');
      if (sp) sp.textContent = uniEl.value || '_______________________';
    };
    const dkgEl = document.getElementById('u7_d4_dkg');
    if (dkgEl) dkgEl.oninput = () => { ST.doc4DengueKg = dkgEl.value; };

    document.querySelectorAll('[data-doc4-sel]').forEach(sel => {
      sel.onchange = () => {
        const tag = sel.dataset.doc4Sel;
        ST.doc4Selections[tag] = sel.value;
        const inp = document.getElementById('inp-' + tag);
        const prt = document.getElementById('prt-' + tag);
        if (inp) inp.value = sel.value;
        if (prt) prt.textContent = sel.value || '— Conforme receita médica —';
      };
    });
    document.querySelectorAll('[data-doc4-inp]').forEach(inp => {
      inp.oninput = () => {
        const tag = inp.dataset.doc4Inp;
        ST.doc4Selections[tag] = inp.value;
        const prt = document.getElementById('prt-' + tag);
        if (prt) prt.textContent = inp.value || '— Conforme receita médica —';
      };
    });
  }
}

function handleAction(action, target, ctx){
  const ST = ctx.STATE;

  // Folhas A4 (24)
  if (action === 'u7-pick-doc4') {
    ST.doc4Idx = Number(target.dataset.idx) || 0;
    ctx.rerender();
    return true;
  }
  if (action === 'u7-calc-dengue') {
    const kg = parseFloat(String(ST.doc4DengueKg || '').replace(',','.'));
    if (!kg || kg <= 0) { ctx.toast('Informe o peso em kg para calcular a meta de hidratação.'); return true; }
    let tot = 0;
    if (kg <= 10) tot = ctx.R(kg * 130, 0);
    else if (kg <= 20) tot = ctx.R(kg * 100, 0);
    else if (kg < 40) tot = ctx.R(kg * 80, 0);
    else tot = ctx.R(kg * 60, 0);
    const sro = ctx.R(tot / 3, 0), out = tot - sro;
    ST.doc4Selections['dengue_meta'] = `Meta total hoje (${ctx.F(kg,1)} kg): ${tot} mL/dia ➜ Sendo 1/3 de SRO (SUS): ${sro} mL + 2/3 de outros líquidos (água, suco, água de coco, chá): ${out} mL.`;
    ctx.rerender();
    ctx.toast(`Meta Dengue calculada: ${tot} mL/dia!`);
    return true;
  }
  if (action === 'u7-print-doc4-card') {
    const sheets = (window.KIT && window.KIT.doc4_sheets) || [];
    const cur = sheets[ST.doc4Idx] || sheets[0];
    const tName = cur ? cur.title : 'ORIENTAÇÃO MÉDICA A4';
    if (ctx.printNativeA4) ctx.printNativeA4(tName, { dateStr: ST.doc4Date });
    else window.print();
    return true;
  }
  if (action === 'u7-print-infog-card') {
    const sel = ctx.subTab.u7_infog || INFOGRAPHICS[0].id;
    const cur = INFOGRAPHICS.find(x => x.id === sel) || INFOGRAPHICS[0];
    const tName = cur ? cur.t : 'GUIA PASSO A PASSO';
    if (ctx.printNativeA4) ctx.printNativeA4(tName);
    else window.print();
    return true;
  }
  if (action === 'u7-print-doc4-timb' || action === 'u7-copy-doc4' || action === 'u7-wa-doc4' || action === 'u7-save-doc4') {
    const sheets = (window.KIT && window.KIT.doc4_sheets) || [];
    const cur = sheets[ST.doc4Idx] || sheets[0];
    if (!cur) return true;
    const txt = sheetToPlainText(cur, ctx);
    if (action === 'u7-copy-doc4') ctx.copyText(txt, 'Folha copiada!');
    else if (action === 'u7-wa-doc4') window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank');
    else if (action === 'u7-save-doc4') ctx.addTimeline('Folha A4 entregue: ' + cur.title, txt, 'Orientação');
    else ctx.printDocument(cur.title, txt, true);
    return true;
  }

  // 22 Guias & Planos p/ Famílias
  if (action === 'u7-guia-cat') {
    ctx.subTab.u7_guias_cat = target.dataset.cat || 'all';
    const first = GUIDES.find(g => ctx.subTab.u7_guias_cat === 'all' || g.cat === ctx.subTab.u7_guias_cat);
    if (first) ctx.subTab.u7_guias_sel = first.id;
    ctx.rerender();
    return true;
  }
  if (action === 'u7-print-guia') {
    ctx.printDocument(target.dataset.title || 'Plano de Cuidados', ctx.valS('u7_guia_txt'), target.dataset.mode === 'timbrado');
    return true;
  }
  if (action === 'u7-copy-guia') {
    ctx.copyText(ctx.valS('u7_guia_txt'), 'Guia copiado!');
    return true;
  }
  if (action === 'u7-wa-guia') {
    window.open('https://wa.me/?text=' + encodeURIComponent(ctx.valS('u7_guia_txt')), '_blank');
    return true;
  }
  if (action === 'u7-save-guia') {
    ctx.addTimeline('Guia entregue: ' + (target.dataset.title||''), ctx.valS('u7_guia_txt'), 'Orientação');
    return true;
  }

  // 8 Infográficos
  if (action === 'u7-print-infog-txt') {
    ctx.printDocument(target.dataset.title || 'Guia Passo a Passo', target.dataset.body || '', !ctx.isSusMode());
    return true;
  }
  if (action === 'u7-copy-infog') {
    ctx.copyText(target.dataset.body || '', 'Infográfico copiado!');
    return true;
  }
  if (action === 'u7-wa-infog') {
    window.open('https://wa.me/?text=' + encodeURIComponent(target.dataset.body || ''), '_blank');
    return true;
  }

  return false;
}

function searchItems(){
  const items = [];
  const sheets = (window.KIT && window.KIT.doc4_sheets) || [];
  sheets.forEach((s, i) => {
    items.push({
      kind: 'mod',
      modId: 'u7_folhas24',
      title: `Folha A4 ${String(i+1).padStart(2,'0')}/24 — ${s.title}`,
      snip: s.subtitle || '',
      kw: `folha a4 orientacao paciente ${s.title} ${s.subtitle||''}`.toLowerCase(),
      onSelect(c){ c.STATE.doc4Idx = i; c.openModule('u7', 'u7_folhas24'); }
    });
  });

  GUIDES.forEach(g => {
    items.push({
      kind: 'mod',
      modId: 'u7_guias_fam',
      title: g.t,
      snip: 'Plano de cuidados / guia editável p/ Timbrado A4 e WhatsApp',
      kw: `guia plano familia ${g.t} ${g.body.slice(0, 260)}`.toLowerCase(),
      onSelect(c){ c.subTab.u7_guias_cat = 'all'; c.subTab.u7_guias_sel = g.id; c.openModule('u7', 'u7_guias_fam'); }
    });
  });

  INFOGRAPHICS.forEach(inf => {
    items.push({
      kind: 'mod',
      modId: 'u7_infog',
      title: `Infográfico — ${inf.t}`,
      snip: inf.sub,
      kw: `infografico passo a passo ${inf.t} ${inf.sub}`.toLowerCase(),
      onSelect(c){ c.subTab.u7_infog = inf.id; c.openModule('u7', 'u7_infog'); }
    });
  });

  const secs = (window.KIT && window.KIT.sist_sections) || [];
  secs.forEach(s => {
    items.push({
      kind: 'mod',
      modId: 'u7_sist',
      sub: String(s.num),
      title: s.title,
      snip: 'Sistematização, modelos prontos c/ MUC + IMC e roteiros clínicos',
      kw: `sistematizacao modelo evolucao muc imc ${s.title} ${JSON.stringify(s.blocks).slice(0, 300)}`.toLowerCase(),
      onSelect(c){ c.subTab.u7_sist = String(s.num); c.openModule('u7', 'u7_sist'); }
    });
  });

  Object.keys(STANDARD_EVO_TEMPLATES).forEach(secNum => {
    (STANDARD_EVO_TEMPLATES[secNum] || []).forEach(tp => {
      items.push({
        kind: 'mod',
        modId: 'u7_sist',
        sub: secNum,
        title: tp.title,
        snip: 'Modelo copia-e-cola padronizado com MUC: e Peso/Estatura/IMC',
        kw: `modelo evolucao prontuario copia e cola muc imc ${tp.title} ${tp.body.slice(0, 220)}`.toLowerCase(),
        onSelect(c){ c.subTab.u7_sist = secNum; c.openModule('u7', 'u7_sist'); }
      });
    });
  });

  return items;
}

if (window.MB_REGISTER) {
  window.MB_REGISTER('u7', { blocks: BLOCKS, render, postRender, handleAction, searchItems });
}
})();
