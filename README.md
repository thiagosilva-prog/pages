# Lex Finance BPO — Pages

Site em React (Vite + React Router) que hospeda as landing pages de produtos sob um único domínio (`lexfinancebpo.com`), cada uma numa rota própria: `/drefinanceiro`, `/lexcontrol`, `/bpo`, etc.

## Rodando localmente

```bash
npm install
npm run dev
```

Abre em `http://localhost:5173`.

## Build de produção

```bash
npm run build
npm run preview   # testa o build localmente
```

## Estrutura

- `src/styles/index.css` — reset, tokens de cor (`:root`) e tipografia globais.
- `src/styles/landing.css` — o "kit" de landing page (glass, bento grid, hero, tour, FAQ, CTAs) reaproveitado por todas as páginas de produto.
- `src/components/` — peças reutilizáveis (Topbar, Faq, Bento, Shot, TourItem, etc.).
- `src/pages/<Produto>/` — uma pasta por produto/página.
- `public/<produto>/` — imagens específicas daquele produto.

## Adicionando uma nova página de produto (ex: `/lexcontrol`)

1. Crie `src/pages/LexControl/LexControl.jsx` seguindo o padrão de `src/pages/DreFinanceiro/DreFinanceiro.jsx` (reaproveite os componentes de `src/components/`).
2. Coloque as imagens em `public/lexcontrol/`.
3. Registre a rota em `src/App.jsx`:
   ```jsx
   <Route path="/lexcontrol" element={<LexControl />} />
   ```
4. Commit e push — o deploy na Vercel é automático.

## Deploy (Vercel) e domínio próprio

1. Importe este repositório (`thiagosilva-prog/pages`) num novo projeto na Vercel (framework detectado automaticamente: Vite).
2. Em **Settings → Domains**, adicione `lexfinancebpo.com` e siga as instruções de DNS que a Vercel mostrar (geralmente um registro `A` ou `CNAME` no seu provedor de domínio).
3. O arquivo `vercel.json` já está configurado para redirecionar todas as rotas para `index.html`, então `/drefinanceiro`, `/lexcontrol` etc. funcionam mesmo em acesso direto ou refresh de página (roteamento client-side do React Router).
