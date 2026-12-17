# DrumSuite v2.0

Aplicativo PWA unificado (**sem iframe**, navegação nativa por barra inferior) reunindo **TuningNow** e **DrumScore** no mesmo DOM, com visual monocromático (`#09090b` / zinc) e grade de peças colorida calibrada.

## Estrutura do repositório

```text
.
├── .nojekyll
├── README.md
├── config.js               # URL /exec da API do Apps Script e versão (v2.0)
├── index.html              # SPA única (Afinador + DrumScore + Ajustes)
├── manifest.json           # PWA unificado com atalhos diretos
├── sw.js                   # Service Worker único (offline para shell e TuningNow)
├── assets/
│   ├── icon-192.png
│   ├── icon-512.png
│   └── icon-maskable-512.png
├── css/
│   ├── shell.css           # Design system global e barra inferior
│   ├── tuner.css           # Estilos escopados do TuningNow (#view-tuner)
│   └── score.css           # Estilos escopados do DrumScore (#view-score)
├── js/
│   ├── gas-bridge.js       # Ponte transparente google.script.run -> fetch() JSON
│   ├── app.js              # Roteador SPA e tela de Ajustes
│   ├── tuner.js            # Lógica do TuningNow
│   └── score.js            # Lógica do DrumScore V14.5 (ES5 preservado)
└── apps-script/
    ├── Código.gs           # Backend atualizado com API JSON (doGet ?action= + doPost)
    └── Index.html          # Fallback legado caso o link /exec seja aberto direto
```

## Passo 1 — Atualizar o Google Apps Script (obrigatório para v2.0)

Para o DrumScore funcionar **sem iframe** direto do GitHub Pages:

1. Abra seu projeto do DrumScore no Google Apps Script.
2. Substitua o conteúdo de `Código.gs` pelo arquivo `apps-script/Código.gs` deste pacote.
3. Salve (**Ctrl + S**).
4. Clique em **Implantar → Gerenciar implantações → editar (ícone de lápis)**.
5. Em **Versão**, selecione **Nova versão** e clique em **Implantar**.
   - Isso mantém exatamente a mesma URL `/exec` já configurada em `config.js`.
   - Em *Quem pode acessar*, mantenha **Qualquer pessoa** (como já está no app).

## Passo 2 — Publicar no GitHub Pages

1. Envie todo o conteúdo desta pasta para a raiz do seu repositório no GitHub.
2. Vá em **Settings → Pages**.
3. Em **Build and deployment**, selecione **Deploy from a branch**, branch `main`, pasta `/ (root)` e clique em **Save**.
4. Abra o link do GitHub Pages no celular e toque em **Instalar aplicativo**.
5. Vá na aba **Ajustes → Testar conexão** para confirmar que a API v2.0 respondeu `Conectado`.
