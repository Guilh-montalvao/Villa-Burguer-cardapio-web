# Villa Burguer | Site e cardápio

Projeto em Next.js, React, TypeScript, Tailwind CSS e Motion. As imagens e os vídeos utilizados pelo site estão em `public`.

## Abrir na IDE

Extraia o ZIP e abra a pasta que contém `package.json` no Antigravity ou na sua IDE. Com Node.js 24 e npm instalados, execute no terminal dessa pasta os comandos abaixo. A primeira instalação precisa de conexão à internet.

```sh
npm ci
npm run dev
```

Acesse [localhost na porta 3000](http://localhost:3000) ou o endereço indicado pelo terminal. Para encerrar o servidor, pressione Ctrl+C.

## Conferir o site

Na abertura, escolha o Bravo, a picanha ou o petit gâteau. Role a página até o cardápio e volte ao topo. Em uma coluna, o prato selecionado aparece primeiro. O movimento acompanha a rolagem e respeita a preferência de redução de movimento do dispositivo.

```sh
npm run check
node --experimental-strip-types --test scripts/menu.test.mjs
npm run build
```

O último comando gera a pasta `out` para hospedagem estática na raiz do domínio. Se usar a Vercel, importe a pasta do projeto como Next.js.

## Onde editar

- `app/menu.ts` reúne os produtos, valores, adicionais e links de contato.
- `app/page.tsx` contém a abertura, a transição, a busca e a sacola.
- `app/tour.tsx` e `app/reviews.tsx` contêm os vídeos e os depoimentos.
- `app/style.css` e `app/community.css` controlam o visual e a responsividade.
- `BRIEF.md` registra as decisões do projeto e os pontos a validar antes da divulgação pública.
