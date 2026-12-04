# Como escrever no blog da SOMMAR

Cada artigo é um arquivo de texto na pasta `src/content/blog/`. Você não precisa instalar nada: dá para fazer tudo pelo site do GitHub.

## Criar um artigo novo

1. No GitHub, abra a pasta `src/content/blog/`.
2. Clique em **Add file** e depois em **Create new file**.
3. Dê um nome curto, sem acentos e com hífens, terminando em `.md`. Exemplo: `varanda-oeste-recife.md`. Esse nome vira o endereço: `sommar.eco.br/blog/varanda-oeste-recife`.
4. Cole o modelo abaixo e escreva o texto.
5. Clique em **Commit changes**. Em poucos minutos o artigo aparece no site.

```
---
titulo: "Título do artigo"
resumo: "Uma ou duas frases que aparecem na lista do blog e no Google."
data: 2026-12-10
autora: "Catarina"
categoria: "Residências"
capa: "/midia/blog/minha-foto.jpg"
---

Primeiro parágrafo do texto.

## Um subtítulo

Mais texto. **Negrito** com dois asteriscos. [Um link](https://wa.me/558130403895).

> Uma frase de destaque.
```

- **categoria**: use uma destas: Residências, Comércio, Empresas, Tecnologia, Sustentabilidade.
- **capa** é opcional. Para usar uma foto, envie a imagem para a pasta `public/midia/blog/` (Add file e depois Upload files) e escreva o caminho como no exemplo.
- **rascunho: true** (uma linha a mais no topo) esconde o artigo do site até você apagar essa linha.

O arquivo `rascunho-modelo.md` já está pronto para copiar.

## Dicas para o Google

- Use no título as palavras que o cliente digitaria, como "película para varanda" ou "vidro esquentando".
- Escreva pelo menos 500 palavras e termine convidando para a avaliação gratuita no WhatsApp.
