# DrumScore (v15.2)

Aplicativo web/PWA independente para montagem, estudo e visualização isométrica de músicas e padrões de bateria.

## Estrutura
- `index.html` — Página principal do DrumScore
- `config.js` — URL da API JSON do Google Apps Script (`/exec`) e versão (`v15.2`)
- `manifest.json` e `sw.js` — Configuração PWA e cache offline
- `css/score.css` — Visual monocromático reto + grade com cores calibradas
- `css/kit.css` — Estilos do kit isométrico 3/4 blueprint
- `js/gas-bridge.js` — Ponte HTTP `fetch()` para a API JSON do Google Apps Script
- `js/kit-visualizer.js` — Visualizador isométrico interativo sincronizado à reprodução
- `js/score.js` — Motor principal do DrumScore (ES5 compatível)
- `assets/` — Ícones PWA (`icon-192.png`, `icon-512.png`)
- `apps-script/Código.gs` — Backend Google Apps Script (`DrumScore API v15.2`)
- `apps-script/Index.html` — Fallback HTML do Apps Script

## Atualização do Apps Script
1. No Google Apps Script, substitua o conteúdo de `Código.gs` pelo arquivo `apps-script/Código.gs`.
2. Clique em **Implantar > Gerenciar implantações > Editar > Nova versão > Implantar** (mantém a mesma URL `/exec`).

## Arquivos antigos para remover do repositório GitHub
Caso este repositório ainda tenha arquivos da antiga versão unificada, delete:
- `css/shell.css`
- `css/tuner.css`
- `js/app.js`
- `js/tuner.js`
- `assets/icon-maskable-512.png`
