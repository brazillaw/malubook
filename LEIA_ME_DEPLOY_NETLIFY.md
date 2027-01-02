# MaluBook Unificado v9 (Auditoria Clínica Completa + AES-256-GCM + Pesquisa Discreta + Memed Sinapse)

## Novidades da Versão v9
1. **Auditoria Clínica Completa (Etapas 1 a 4):**
   - **Calibração Anvisa de Gotas Pediátricas:** Ibuprofeno 100 mg/mL (10 mg/gota = 1 gt/kg), Ibuprofeno 50 mg/mL (opções 10 gts/mL = 5 mg/gota e 20 gts/mL = 2,5 mg/gota), Paracetamol 200 mg/mL (15 gts/mL ~ 13,3 mg/gota = 1 gt/kg) e tetos unificados de Amoxicilina.
   - **37 Receitas Prontas Adulto Auditadas (SUS / PCDT-MS):** banco antigo removido e substituído por receitas limpas prontas para impressão (um esquema por cartão + nota clínica separada que não sai no papel).
   - **Emergências Adulto & Sala Vermelha:** Tenecteplase com redução automática de 50% em >= 75 anos (STREAM/SBC), limites de KCl 19,1% por via periférica (<= 40 mEq/L e <= 10 mEq/h) vs. acesso central, Adrenalina em BIC padronizada em 60 mcg/mL (2–10 mL/h) e escore CHA2DS2-VA alinhado.
   - **Trava "Zero Dose Fantasma":** no Modo Avulso, as calculadoras abrem em branco até informar peso/idade/altura, limpando automaticamente ao desvincular paciente.
2. **Menu Interno `⚙️ Personalizar` (com seus dados e `timbrado.jpg` de fábrica preservados):**
   - Permite incluir seu futuro **RQE**, trocar logo, testar novo papel timbrado/cabeçalho/rodapé A4, subir rubrica visual PNG, trocar cores ou ajustar links rápidos sem mexer em código.
3. **Barra Discreta de Pesquisa Clínica (`🔎` no topo):**
   - Consulta IA clínica integrada dentro da interface bordô (usa sua `GEMINI_API_KEY` do Netlify sem abrir abas) + botões 1-clique em janela compacta discreta para **UpToDate**, **Pedbook**, **MDCalc** e **Gemini**.
4. **Criptografia Ponta a Ponta (`AES-256-GCM`) + `SYNC_TOKEN` no Google Drive:**
   - Prontuários cifrados no navegador e no arquivo JSON do Google Drive + proteção por token na URL `/exec`.
5. **Integração Oficial Memed Sinapse (`netlify/functions/memed.js`) + Pontes 1-Clique (Memed Web, Portal CFM e Assinador PDF Gov.br/VIDaaS/Bird ID).**

---

## Passo a Passo Rápido de Segurança e Integrações

### 1. Como ativar sua Chave de Criptografia (AES-256-GCM)
1. Abra o MaluBook -> **Prontuário** -> aba **☁️ Exportar & Drive**.
2. No cartão **🔐 Criptografia Ponta a Ponta (AES-256-GCM)**, digite uma frase-senha forte (ou clique em **🎲 Gerar Chave Aleatória Forte**) e salve-a no seu Gerenciador de Senhas.
3. Clique em **🔐 Ativar e Criptografar Agora**.
4. Para usar apenas calculadoras no plantão (Modo Avulso), basta digitar o PIN `0400`. Quando quiser abrir prontuários, informe sua chave na tela de PIN ou na aba Prontuário.

### 2. Como ativar o `SYNC_TOKEN` no Google Apps Script
1. Abra seu projeto no Google Apps Script e substitua o código pelo novo `apps_script_bidirecional.gs`.
2. Preencha `const SYNC_TOKEN = 'sua-senha-secreta-do-drive';` na linha 11.
3. Vá em **Implantar -> Gerenciar implantações -> Editar (lápis) -> Versão: Nova versão -> Implantar**.
4. Cole o mesmo token no campo **Token de Segurança (SYNC_TOKEN)** na aba **Exportar & Drive** do MaluBook.

### 3. Variáveis Opcionais da Memed Sinapse no Netlify
- Para testes em **Homologação** (seg a sex, das 06h às 23h59): a Function `netlify/functions/memed.js` já vem pré-configurada; vá em `⚙️ -> Seção 4 -> Cadastrar / Atualizar Médico na API Memed` para gerar seu cadastro de teste.
- Quando receber suas chaves de **Produção** da Memed, adicione em **Site configuration -> Environment variables** no Netlify:
  - `MEMED_ENV` = `producao`
  - `MEMED_API_KEY` = *(sua api-key de produção)*
  - `MEMED_SECRET_KEY` = *(sua secret-key de produção)*
  - `MEMED_PRESCRIBER_ID` = `295794SP`
