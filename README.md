# Site SOMMAR / Nanolux

Site institucional e blog da SOMMAR Soluções Sustentáveis, feito com [Astro](https://astro.build). Gera páginas estáticas, rápidas e boas para o Google.

## Páginas

| Endereço | Conteúdo |
| --- | --- |
| `/` | Início, com a janela interativa (vidro comum x Nanolux) |
| `/nanolux/` | O produto, dados técnicos e aplicação |
| `/residencias/` | Residências de alto padrão |
| `/comercio/` | Lojas, restaurantes e franquias |
| `/empresas/` | Empresas e instituições (case TJPE) |
| `/cases/` | Cases e clientes |
| `/blog/` | Blog: veja [COMO-ESCREVER-NO-BLOG.md](COMO-ESCREVER-NO-BLOG.md) |
| `/contato/` | Formulário que abre o WhatsApp, e parceiros |

## Onde mudar as coisas

- Telefone, WhatsApp, e-mail, endereço e redes: `src/site.ts`
- Perguntas frequentes: `src/faq.ts`
- Cores e fontes: início de `src/styles/global.css`

## Pendências

- Confirmar o endereço (o site antigo mostra Caxangá e Espinheiro).
- Fotos, vídeos, logos de clientes e o PDF do TJPE ainda são carregados de `www.sommar.eco.br/home-premium-assets/`. Antes de desligar o site antigo, copie esses arquivos para `public/midia/` e troque `midia` em `src/site.ts` para `'/midia/'`.

## Rodar no computador

```
npm install
npm run dev
```

## Publicar

Conecte este repositório a um serviço gratuito como Netlify, Vercel ou Cloudflare Pages (comando de build `npm run build`, pasta `dist`). A cada mudança no GitHub, inclusive um artigo novo no blog, o site é atualizado sozinho.
