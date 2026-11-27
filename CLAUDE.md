# CLAUDE.md — Site institucional Vispe Capital

> Contrato entre planejamento e implementação. Regras aqui são obrigatórias.
> Em caso de conflito entre um pedido pontual e este arquivo, pergunte antes de agir.

@docs/reference-analysis.md
@docs/design-system.md

## 1. Contexto

- **Empresa:** Vispe Capital — ORGANIZAMOS O SEU FINANCEIRO E AUMENTAMOS O SEU LUCRO
- **Objetivo:** site institucional com foco em (1) modernidade visual e motion, (2) SEO técnico impecável, (3) base reutilizável para landing pages de produtos futuros.
- **Referência visual:** estrutura, ritmo e motion de https://cooldock.app — ver `docs/reference-analysis.md`.
- **Regra de originalidade:** replicamos *padrões* (layout, hierarquia, tipo de animação). NUNCA copiar textos, imagens, ícones, nomes ou assets do CoolDock. Todo conteúdo é da marca Vispe Capital.
- **Idioma do conteúdo:** pt-BR. Código, nomes de arquivos e commits em inglês.

## 2. Stack (não trocar sem aprovação)

- Next.js (App Router, versão estável mais recente) + React Server Components por padrão
- TypeScript `strict: true` — proibido `any`; use `unknown` + narrowing
- Tailwind CSS v4 (config CSS-first com `@theme` em `app/globals.css`)
- Motion (`motion/react`) para animações; CSS puro para loops simples (marquee)
- Ícones: `lucide-react`
- Conteúdo das LPs: arquivos tipados em `content/` (TS ou MDX) — sem CMS por enquanto
- {{i18n: next-intl, se bilíngue}}
- Deploy: Vercel (Next.js nativo, páginas pré-renderizadas + `proxy.ts` do next-intl) — **versão de demonstração para portfólio**; regras na seção 12
- Dados: banco de demonstração local (`lib/demo/database.ts` + `content/demo/*.json`), com a interface do supabase-js. Sem Supabase, API, funções, Apps Script, pixels ou analytics
- Gerenciador: pnpm

## 3. Comandos

```bash
pnpm dev          # desenvolvimento em :3000 com as URLs públicas (/sobre/, /en/about/)
pnpm build        # manifesto de imagens + build de produção — deve passar sem warnings
pnpm start        # serve o build (mesmo modo da Vercel)
pnpm lint         # ESLint
pnpm typecheck    # next typegen + tsc --noEmit
```

Antes de declarar qualquer tarefa concluída: `pnpm typecheck && pnpm lint && pnpm build`.

## 4. Estrutura de pastas

```
app/
  (site)/                  # páginas institucionais
    page.tsx               # home
    sobre/  contato/  ...
  [locale]/(lp)/lp/[slug]/ # landing pages do admin (sem cabeçalho/rodapé; ver seção 12)
  sitemap.ts  robots.ts  opengraph-image.tsx  layout.tsx  globals.css
components/
  sections/                # seções de página (Hero, FeatureGrid, Pricing, FAQ...)
  ui/                      # primitivos (Button, Card, Badge, Container...)
  motion/                  # wrappers de animação reutilizáveis (Reveal, Parallax, Marquee)
  showcase/                # mockups HTML vivos do produto (equivalente ao "dock" do hero)
content/
  site.ts                  # dados globais (nome, redes, contatos)
  products/<slug>.ts       # dados de cada LP
lib/
  seo.ts                   # helpers de metadata e JSON-LD
public/media/              # imagens otimizadas (ver regras de mídia)
docs/                      # documentação de referência (importada acima)
```

**Princípio das LPs:** as landing pages são montadas no admin (tabela `landing_pages`) a partir de seções de `components/lp/`, que recebem todo o conteúdo por props. Seções novas: tipo em `lib/lp/types.ts`, campos em `lib/lp/schema.ts` (o editor e a tradução saem daí) e componente em `components/lp/` ligado em `lp-page.tsx`. Os arquivos da home (`components/sections/`, `content/*/site.ts`) não são usados nem alterados pelas LPs.

## 5. Regras de componentes

- Server Component por padrão. `"use client"` só no menor componente que precisa de interatividade ou motion.
- Uma seção por arquivo, exportação nomeada, props tipadas com `type` (não `interface`, salvo extensão).
- Todo componente de seção aceita `id` (para âncoras da nav) e usa `<section aria-labelledby>`.
- Composição > configuração: prefira `children` e slots a dezenas de props booleanas.
- Classes Tailwind: use `cn()` (clsx + tailwind-merge). Sem valores arbitrários (`[#123456]`) — use tokens do design system.

## 6. SEO (requisito, não extra)

- Cada rota exporta `metadata` ou `generateMetadata` via helper `lib/seo.ts`: title, description, canonical, openGraph (imagem 1200×630 + alt), twitter `summary_large_image`, `robots` com `max-image-preview:large`.
- `sitemap.ts` e `robots.ts` gerados a partir de `content/` (LPs novas entram automaticamente).
- JSON-LD: `Organization` + `WebSite` no layout raiz; `Product`/`SoftwareApplication` nas LPs; `FAQPage` onde houver FAQ; `BreadcrumbList` nas páginas internas.
- Exatamente um `<h1>` por página; hierarquia de headings sem pular níveis.
- HTML semântico: `header`, `nav`, `main#main-content`, `footer`, skip link "Pular para o conteúdo".
- Toda imagem com `alt` descritivo (decorativas: `alt=""`). Mídias relevantes com `<figcaption>`.
- Links internos com `next/link`; externos com `rel="noopener"`.
- Metas de Core Web Vitals (mobile): LCP < 2.5s, CLS < 0.1, INP < 200ms. Lighthouse ≥ 95 em Performance, SEO, Acessibilidade e Boas Práticas.

## 7. Mídia

- Sempre `next/image` com `width`/`height` ou `fill` + `sizes`. Hero: `priority`.
- Formatos: AVIF/WebP. Nomear arquivo com a largura: `hero-scene-1600.webp`.
- Vídeos: nunca autoplay com som; `muted playsInline loop`, `poster` obrigatório, `preload="none"` fora da primeira dobra. Vídeos longos → embed lazy (thumbnail + clique carrega o player).
- Mockups de produto preferencialmente em **HTML/CSS vivo** (`components/showcase/`), não em vídeo — mais leve, nítido e indexável.

## 8. Motion (regras duras)

- Animar apenas `transform` e `opacity` (e `filter` com parcimônia). Nunca `width`, `height`, `top`, `left`.
- Springs como padrão (ver presets em `docs/design-system.md`). Durações fixas só para fades.
- Reveal no scroll: `whileInView` com `viewport={{ once: true, amount: 0.3 }}`.
- Respeitar `prefers-reduced-motion`: usar `useReducedMotion()` e degradar para fade simples ou nenhum movimento.
- Sem scroll-jacking. Sem animação que bloqueie leitura ou atrase o LCP (o `<h1>` do hero aparece imediatamente).
- Nada de animação de entrada no conteúdo acima da dobra que cause CLS.
- Dados "vivos" no mockup (relógio etc.): renderizar valor estático no servidor e atualizar só após o mount, para evitar hydration mismatch.

## 9. Acessibilidade

- Contraste AA mínimo, inclusive texto sobre vidro/blur.
- Foco visível em todo elemento interativo (`focus-visible:ring`).
- Navegação completa por teclado (menu mobile, FAQ, seletores de plano).
- FAQ com `<details>/<summary>` ou padrão disclosure acessível.

## 10. Fluxo de trabalho

1. **Planejar antes de codar:** para cada tarefa, use plan mode, liste arquivos a criar/alterar e aguarde aprovação.
2. **Uma seção por vez**, na ordem de `docs/reference-analysis.md`. Não avance sem validação visual.
3. Ao terminar uma seção: rodar checks (seção 3), descrever o que foi feito e o que falta em até 5 linhas.
4. Commits pequenos, Conventional Commits em inglês (`feat(hero): add parallax scene layers`).
5. Não instalar dependências novas sem justificar e pedir aprovação.
6. Placeholders `{{...}}` e textos provisórios marcados com `// TODO(content):` — nunca inventar dados da empresa (números, clientes, depoimentos, prêmios).

## 11. Não fazer

- Não copiar assets, textos ou marca do CoolDock.
- Não usar `localStorage` para nada essencial ao conteúdo (exceção: o banco de demonstração guarda nele as edições do admin de cada visitante; o conteúdo público vem sempre de `content/demo`).
- Não adicionar bibliotecas de animação além de Motion sem aprovação (GSAP só se um caso concreto exigir).
- Não criar páginas sem metadata.
- Não usar `"use client"` em layouts ou páginas inteiras.

## 12. Demonstração na Vercel — regras do projeto

Este repositório é a **versão de demonstração para portfólio** do site (o oficial roda na Hostinger com Supabase). Não há banco, API, Edge Functions, Apps Script, pixels nem analytics: nada sai do navegador do visitante.

- Hospedagem: Vercel, Next.js nativo. Páginas pré-renderizadas (`generateStaticParams` + `dynamicParams = false`); `trailingSlash: true`; imagens com o loader de `lib/image-loader.ts` (versões por largura já geradas em `public/`, manifesto de `scripts/image-manifest.mjs`). Imagem nova grande → gerar as larguras com sharp, nomes `-<largura>`.
- **Proibido:** Server Actions, Route Handlers que não sejam `GET` com `dynamic = "force-static"` (OG, sitemap, robots), ISR/`revalidate`, qualquer chamada de rede para serviço externo (dados, formulários, rastreamento).
- Idiomas: `proxy.ts` com o middleware do next-intl a partir de `i18n/routing.ts` (pt na raiz, inglês em `/en` com caminhos traduzidos). Página nova: só registrar em `routing.pathnames`.
- Dados: `getSupabase()` (`lib/supabase/client.ts`) devolve o banco de demonstração (`lib/demo/database.ts`), que implementa a parte da API do supabase-js usada no site (select com apelidos, `col->>chave` e o embed de `material_formats`; `eq/neq/in/lt/lte/gt/gte/contains/order/limit/single/maybeSingle`; insert/update/delete com retorno; storage; auth; `rpc("track_popup")`). Consulta nova que use outro recurso do PostgREST → implementar lá primeiro. Tipos continuam os de `lib/supabase/types.ts` (`@supabase/supabase-js` só como tipo, em devDependencies).
- Seed: `content/demo/<tabela>.json` — cópia do conteúdo **publicado** do site oficial (sem rascunhos, e-mails ou arquivos privados), com as imagens em `public/media/demo/<bucket>/`. Cada tabela é carregada com `import()` sob demanda. Episódios do YouTube: `content/demo/episodes.json` e `playlists.json` (thumbnails do `i.ytimg.com`).
- No build, o banco só lê o seed. No navegador, cada tabela alterada vai para o `localStorage` (prefixo `vispe-demo:`); uploads viram data URL. "Restaurar dados da demo" no admin chama `resetDemoData()`.
- Item criado no admin depois do build: `proxy.ts` manda o slug desconhecido para a página única da seção, que lê no navegador (`/blog/post/`, `/materiais/item/`, `/coluna-do-ceo/texto/`, `/estudos-de-caso/estudo/`, `/lp/pagina/`; esses slugs são reservados). LP editada: `components/lp/lp-live.tsx` troca pelo conteúdo atual.
- Admin em `/admin` (fora de `[locale]`, root layout próprio, `noindex`): login com qualquer e-mail e senha (usuário da demo em `content/demo/profiles.json`); ids por query string (`/admin/editor/?id=`). Assistente de SEO/tradução com IA: desligado (aviso). Métricas: números fictícios de `lib/analytics/demo-data.ts`. Registro de atividades: gravado pelo próprio banco de demo nas tabelas editadas.
- Formulários: `lib/forms/*` validam no navegador; `submitToSheet` não envia nada e devolve `"unavailable"`, que mostra o aviso de demonstração (textos `unavailable` em `content/`).
- Sem dados pessoais: e-mails de contato em `@example.com`, WhatsApp sem número (`https://wa.me/?text=`), sem telefone no JSON-LD.
- SEO: canonical/OG pelo domínio de `NEXT_PUBLIC_SITE_URL` ou, na Vercel, `NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL`. Tudo `noindex` (meta em `lib/seo.ts` + `X-Robots-Tag` em `next.config.ts`), com `robots.txt` liberado para os robôs lerem o noindex: a demo não pode competir com o site oficial.
- Episódios do Equity Talks: a faixa só aparece no site em pt-BR (os episódios são em português).
