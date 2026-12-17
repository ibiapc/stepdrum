# DrumSuite

Suíte web/PWA unificada para bateristas, pronta para publicação no **GitHub Pages**, reunindo:

- **TuningNow (`tuner/index.html`):** afinador acústico RTA por frequência (Hz), 100% offline no navegador, com gerenciamento de kits em `localStorage`.
- **DrumScore (`score/index.html`):** casca integrada que carrega o app de montagem e estudo de músicas/padrões (V14.5) hospedado no Google Apps Script.

## Estrutura do repositório

```text
.
├── .nojekyll               # Garante que o GitHub Pages sirva tudo sem processamento
├── README.md
├── config.js               # URL /exec do DrumScore, versão (badge) e aba inicial
├── index.html              # Shell unificado com barra superior (Afinador | DrumScore)
├── manifest.json           # Manifest do PWA unificado (com atalhos diretos)
├── sw.js                   # Service Worker unificado (cache offline do shell e TuningNow)
├── assets/
│   ├── icon-192.png
│   ├── icon-512.png
│   └── icon-maskable-512.png
├── tuner/
│   └── index.html          # TuningNow (isolado, intacto)
├── score/
│   └── index.html          # Wrapper do DrumScore (lê config.js ou override local)
└── apps-script/            # Backup de referência do backend/frontend no Google
    ├── Código.gs           # Cópia idêntica ao script em produção (V13)
    └── Index.html          # Frontend V14.5 — Chick Virtuosity
```

## Como publicar no GitHub Pages

1. Crie um repositório no GitHub (por exemplo, `drum-suite`) e envie o conteúdo desta pasta na raiz do repositório.
2. No GitHub, vá em **Settings → Pages**.
3. Em **Build and deployment**, selecione **Deploy from a branch**, escolha a branch `main` e a pasta `/ (root)`.
4. Salve e aguarde a URL `https://<seu-usuario>.github.io/<nome-do-repo>/`.
5. No celular (Chrome / Samsung Internet), abra o endereço e toque em **Instalar app**.

## Manutenção rápida

- **Atualizar o afinador:** substitua apenas `tuner/index.html`.
- **Trocar a URL `/exec` do DrumScore:** edite `drumScoreUrl` em `config.js` (ou clique na engrenagem no app para testar uma URL diferente só no seu aparelho).
- **Forçar atualização de cache no celular:** incremente `CACHE_NAME` em `sw.js` e `version` em `config.js`.
- **Pasta `apps-script/`:** funciona como backup versionado do código publicado no Google Apps Script — ela não é carregada diretamente pelo GitHub Pages.
