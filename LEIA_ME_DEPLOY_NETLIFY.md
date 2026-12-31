# MaluBook Unificado (Plantão + Consultório • PWA Offline + Sync Google Drive)

Pacote completo unificado pronto para publicação no **Netlify** (via GitHub ou upload direto).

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
