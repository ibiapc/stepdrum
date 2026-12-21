# StepDrum (v1.1)

Aplicativo web/PWA independente para montagem, estudo e visualização em vista superior de músicas e padrões de bateria.

## Estrutura
- `index.html` — Página principal do StepDrum
- `config.js` — URL da API JSON do Google Apps Script (`/exec`) e versão (`v1.0`)
- `manifest.json` e `sw.js` — Configuração PWA e cache offline
- `css/score.css` — Visual monocromático reto + grade com cores calibradas
- `css/kit.css` — Estilos do kit em vista superior wireframe
- `js/gas-bridge.js` — Ponte HTTP `fetch()` para a API JSON do Google Apps Script
- `js/kit-visualizer.js` — Visualizador interativo ("Ver no kit") sincronizado à reprodução
- `js/score.js` — Motor principal do StepDrum (ES5 compatível)
- `assets/` — Novo ícone PWA do StepDrum (`icon-192.png`, `icon-512.png`)
- `apps-script/Código.gs` — Backend Google Apps Script (`StepDrum API v1.0`)
- `apps-script/Index.html` — Fallback HTML do Apps Script

## Compatibilidade de dados
As chaves internas de armazenamento no Google Drive e Script Properties (`DrumScore_Data`, `drumscore-data.json`, `DRUMSCORE_ADMIN_PASSWORD_HASH`) foram mantidas de propósito para preservar todas as suas músicas e sua senha de administrador sem precisar migrar nada.

## Atualização do Apps Script
1. No Google Apps Script, substitua o conteúdo de `Código.gs` pelo arquivo `apps-script/Código.gs`.
2. Clique em **Implantar > Gerenciar implantações > Editar > Nova versão > Implantar** (mantém a mesma URL `/exec`).
