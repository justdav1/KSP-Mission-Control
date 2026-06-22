# KSP Mission Control Offline

Este é o KSP Mission Control refeito como app offline de `index.html`.

## Como abrir

Abra:

```txt
index.html
```

Pode abrir dando dois cliques. Não precisa de Flask, Python, internet ou servidor.

## Onde salva os dados

Este app salva tudo no `localStorage` do navegador:

- agência
- missões
- veículos
- astronautas
- idioma
- tema
- imagens pequenas em base64

## Backup

Use:

```txt
Configurações > Exportar dados
```

Isso baixa um JSON com o banco inteiro.

Para restaurar:

```txt
Configurações > Importar dados
```

## Estrutura

```txt
KSPMissionControl_Offline_IndexApp/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
├── assets/
│   ├── icons/
│   └── uploads/
└── data/
```

## Observações

- Totalmente offline.
- Sem Flask.
- Sem Babel.
- Sem banco externo.
- Sem dependências.
- Se trocar de navegador, exporte o backup antes.
