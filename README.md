# IMPACT — Streetwear & Skate

E-commerce demonstrativo em Next.js 16, React 19, TypeScript e Tailwind CSS. Inclui catálogo com 20 produtos fictícios, busca, filtros, página de produto, favoritos, carrinho persistente, checkout brasileiro demonstrativo, pedidos locais e painel administrativo local.

## Executar

```bash
npm install
npm run dev
```

Validação:

```bash
npm run lint
npm run typecheck
npm run build
```

## Limites operacionais

- Produtos, imagens, avaliações, estoque e pedidos são dados demonstrativos.
- O frete usa uma abstração local e não representa cotação de transportadora.
- Nenhum gateway de pagamento está conectado; pedidos ficam como `aguardando pagamento`.
- Carrinho, favoritos, pedidos e produtos criados no admin são salvos no `localStorage`.
- Antes da publicação, conectar autenticação, banco de dados, estoque transacional, frete, pagamento e webhooks no backend.

Cupom demonstrativo: `IMPACT10`.
