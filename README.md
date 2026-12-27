# Site institucional — NEXA Intelligence (v1)

Site estático (HTML + CSS + JavaScript puro). Sem backend, sem banco de dados, sem dependências para instalar.

## Estrutura

```
nexa-site/
├── index.html          → página única com as 10 seções
├── css/
│   ├── tokens.css      → paleta oficial, tipografia, espaçamentos
│   ├── base.css        → reset, tipografia e layout
│   ├── components.css  → botões, cards, menu, seções, rodapé
│   ├── enhance.css     → camada visual (vidro, animações, brilhos)
│   └── areas.css       → seção Áreas de atuação
├── js/
│   ├── config.js       → ÚNICO ponto de configuração dos links
│   └── main.js         → aplica os links, menu mobile, seção ativa, ano
├── assets/favicon.svg
├── robots.txt
└── sitemap.xml
```

## Como visualizar

Abra o `index.html` no navegador (duplo clique). Não precisa de servidor.

## Como configurar os botões

Edite apenas `js/config.js`:

| Campo | O que colocar | Botões afetados |
|---|---|---|
| `diagnostico` | Link público do formulário de diagnóstico (Apps Script, Google Forms ou outro) | Menu, hero, Áreas, Como funciona, seção Diagnóstico, FAQ, chamada final e rodapé |
| `whatsapp` | Número com DDI + DDD (ex.: `5511999999999`) | Contato comercial |
| `whatsappExibicao` | Número como deve aparecer escrito | Contato comercial |
| `email` | E-mail comercial | Contato e rodapé |
| `linkedin` / `instagram` | URL completa (`https://...`) | Contato e rodapé |

Enquanto um campo estiver vazio, o botão aparece desabilitado com o aviso "Destino em configuração". Ao preencher, ele passa a funcionar automaticamente (links externos abrem em nova aba).

## Antes de publicar

1. Preencher `js/config.js`.
2. Trocar `SEU-DOMINIO.com.br` em `robots.txt`, `sitemap.xml` e descomentar o bloco `canonical`/`og:url` no `<head>` do `index.html`.
3. (Opcional) Criar `assets/og-image.png` (1200×630) para compartilhamento em redes.
4. Publicar a pasta em uma hospedagem estática (ex.: Netlify, Vercel, GitHub Pages, Cloudflare Pages).

## Observações

- Fontes: Sora (títulos) e Inter (texto), via Google Fonts, com fonte do sistema como alternativa.
- Os botões dependem de JavaScript para receber os destinos. Sem JS, todo o conteúdo continua visível.
