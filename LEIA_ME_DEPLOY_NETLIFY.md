# MaluBook Unificado v8 (Plantão + Consultório • PWA Offline + Sync Google Drive)

Pacote completo unificado (`v8`) pronto para publicação no **Netlify** (via GitHub ou upload direto).

## Novidades da Versão v8
1. **Visual Limpo, Contraste & Padronização de Arquivos A4/PDF (`index.html`, `mod_guias_a4.js`):**
   - Títulos e faixas de cartões/alertas com estética limpa e bordas de alto contraste em Modo Claro e Modo Escuro (`--banner-bd`).
   - Nome automático padronizado ao imprimir/exportar PDF, `.doc` ou `.txt`: `ANO.MES.DIA. NOME DO PACIENTE_REGISTRO_TIPO DE DOCUMENTO`.
   - **IMC & Classificação Automáticos no Prontuário:** cálculo em tempo real e salvamento junto das infos da ficha (OMS LMS 0–19a com Z-score, Adulto OMS, Idoso ≥60a MS/Lipschitz e Gestante IOM/MS).
   - **Aba `🔁 Uso Contínuo (MUC)`:** preenchimento manual (individual ou em lote), por Foto/PDF da receita do paciente (IA Gemini / OCR Offline) ou extração automática ao salvar evolução com seção `MUC:`.
   - Preenchimento automático da **Idade** a partir da Data de Nascimento no cadastro e avisos/alertas clicáveis com botão **`✓ OK, ciente`** (`dismissedAlerts`).
2. **Central Global de 3 Cronômetros & Modo Líder Dinâmico de RCP (`index.html`, `mod_neonatologia.js`, `mod_sala_vermelha_1.js`):**
   - **Avulso (FC / FR):** marcas de 15s, 30s e 60s + contador de frequência por toque.
   - **Reanimação Neonatal (PRN-SBP Junho/2026):** embutido direto nas abas de Sala de Parto e fixável no topo, com metas minuto a minuto de SpO₂ pré-ductal no MSD.
   - **RCP (Metrônomo 110 bpm + Alarme 2 min):** *Web Audio API* offline com tic-tic a 110 bpm, pré-aviso em `01:45`, alarme em `02:00` e **Modo Líder Dinâmico ACLS & PALS** guiado pelos ritmos do monitor + **Causas Reversíveis clicáveis 5H/5T e 6H/5T (com Hipoglicemia)** + Folha Cronometrada Automática.
3. **Checklist de Sala Vermelha & Carrinho de Parada (`mod_sala_vermelha_2.js`):**
   - Conferência rápida de início de plantão em 5 estações físicas (Gases/Vácuo/AMBU, Via Aérea/Laringo, Desfibrilador/MPTC/VM, Acessos/IO/Drenos e Drogas Críticas/SRI) com filtros Geral, Só Adulto e Só Pediatria + **Termo Formal de Assunção de Plantão (Res. CFM nº 2.077/2014)**.
4. **Protocolos Dinâmicos Guiados por Tempo: Código AVC & Código Dor Torácica / SCA (`mod_sala_vermelha_2.js`, `mod_adulto.js`):**
   - **Código AVC:** cronômetros Porta-TC/Porta-Agulha, janela ΔT / *Wake-Up Stroke*, trava pressórica, escolha entre Alteplase e Tenecteplase (`0,25 mg/kg`, teto `25 mg`), NIHSS e ABCD² integrados, vigilância 24h, reversão de sangramento e receitas de alta.
   - **Código Dor Torácica / SCA:** cronômetros Porta-ECG/Agulha/Balão, escolha do fibrinolítico do serviço (Tenecteplase c/ ajuste STREAM ≥75a, Alteplase 90m ou Estreptoquinase), **GRACE + TIMI + HEART** definindo a janela exata para o CATE (`<2h`, `<24h`, `<72h`), cuidados de UCO e receita completa de alta pós-IAM.
5. **xABCDE Interativo do Trauma (`mod_sala_vermelha_1.js`):**
   - Avaliação primária interativa Adulto e Pediátrica: basta ticar qualquer achado em `X`, `A`, `B`, `C`, `D` ou `E` para abrir na hora o algoritmo salvador, materiais/marcos anatômicos e doses calculadas por peso, gerando a **Evolução Estruturada Automática do Politrauma**.
6. **Leitor de Exames Offline (até 40 págs escaneadas) & Ponte IA Netlify Otimizada (`dicionario_exames.js`, `leitor_exames.js`, `netlify/functions/analisar.js`):**
   - Calibração para laudos multipágina (incluindo Sírio-Libanês, Fleury, Dasa e SUS), fatiamento automático de PDFs grandes em lotes leves para evitar timeout `504` no Netlify, modelos `gemini-2.5-flash` prioritários e botão **`🤖 Testar IA Netlify`** na aba `Sync/Drive`.

---
## Estrutura da Pasta
- `index.html` — Casca principal, Busca Global única (`Ctrl+K`), bloqueio por PIN (`0400`), chave `🏥 SUS` vs. `💼 Consultório`, prontuários e Auto-Sync com Google Drive.
- `kit_data.js` — Banco clínico unificado (protocolos, prescrições, diluições EV, escores, ventilação e 24 folhas A4).
- `dicionario_exames.js` + `leitor_exames.js` — Dicionário laboratorial expandido (+360 exames), OCR offline (Tesseract.js + PDF.js), ponte com IA Gemini e Devolutiva Visual elástica.
- `mod_neonatologia.js` — Unidade 1: Neonatologia (26 módulos auditados com PRN-SBP Junho/2026 e PCDT-HIV MS).
- `mod_pediatria_1.js` + `mod_pediatria_2.js` — Unidade 2: PS, Enfermaria & UTI Pediátrica.
- `mod_adulto.js` + `mod_go.js` — Unidade 3: PS, Enfermaria & UTI Adulto + Submódulo Completo de GO & Obstetrícia.
- `mod_sala_vermelha_1.js` + `mod_sala_vermelha_2.js` — Unidade 4: Sala Vermelha (SRI/IOT, ACLS, PALS/Broselow, Reanimação Neo 2026, ATLS/Parkland, Sepse, DVAs em BIC, VM, Anafilaxia, Toxicologia e Eletrólitos).
- `mod_puericultura.js` + `mod_consultorio.js` — Unidade 5: Puericultura & Consultório (Curvas OMS LMS/Prematuro/Down SVG, PA AAP 2017, Caderneta Vacinal, Triagens c/ EPDS corrigida, Altas ROP/Pezinho, Suplementações, DM1, Fórmulas/APLV, Devolutiva Multipágina e Atestados A4).
- `mod_ferramentas.js` — Unidade 6: Ferramentas (Leitor OCR+IA, Auditor Reverso de Dose, Escores c/ CHA₂DS₂-VA auditado, Diluições EV, Prescrições e Sync).
- `mod_guias_a4.js` — Unidade 7: Guias, 24 Folhas A4 do Kit, 22 Planos para Famílias, 8 Infográficos e Sistematização.
- `netlify/functions/analisar.js` — Função serverless atualizada para a API Gemini (`gemini-helium` -> `gemini-3.8-flash` -> `gemini-3.5-flash-lite`) com suporte a imagens e PDFs.
- `icon-192.png`, `icon-512.png`, `timbrado.jpg`, `manifest.json`, `sw.js`, `_headers`, `netlify.toml`, `robots.txt`.
- `apps_script_bidirecional.gs` — Código opcional para atualizar no painel do Google Apps Script caso deseje sincronização bidirecional automática ao abrir um computador novo.

## Como Fazer o Deploy no Netlify (Mantendo Mesmas Rotas e Variáveis)
1. Substitua os arquivos do seu repositório GitHub vinculado ao Netlify pelos arquivos desta pasta (mantendo a subpasta `netlify/functions/analisar.js`).
2. No painel do Netlify (`Site configuration -> Environment variables`), mantenha as mesmas variáveis já cadastradas:
   - `GEMINI_API_KEY`: sua chave do Google AI Studio
   - `APP_PIN`: `0400`
3. Em `Deploys -> Trigger deploy`, clique em **Clear cache and deploy site**.
4. Ao abrir no navegador ou app instalado, o Service Worker (`malubook-unificado-v2026-12-31`) atualizará o cache offline automaticamente.
