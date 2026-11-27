<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0f172a,50:6366f1,100:06b6d4&height=190&section=header&text=Vispe%20Capital&fontSize=48&fontColor=ffffff&fontAlignY=38&desc=Site%20institucional%20bilingue%20com%20blog%2C%20admin%20e%20landing%20pages&descSize=17&descAlignY=60" alt="Vispe Capital" />

<img src="https://skillicons.dev/icons?i=nextjs,ts,tailwind,react,vercel&theme=dark" height="42" alt="Stack" />

</div>

<br/>

## Sobre

Versão de **demonstração para portfólio** do site institucional da **Vispe Capital**, empresa de organização financeira e aumento de lucro para negócios. Além das páginas da marca, o projeto tem blog, materiais gratuitos, estudos de caso, coluna do CEO, landing pages, pop-ups e um **painel administrativo próprio**, para o time de marketing publicar sem depender de desenvolvimento.

O site em produção usa Supabase (Auth, Postgres com RLS, Storage e Edge Functions), Google Sheets e ferramentas de anúncio. **Esta demonstração não tem nada disso:** não há banco, API, funções nem envio de dados. O conteúdo é uma cópia do que está publicado no site oficial e fica em arquivos do repositório.

## Como a demonstração funciona

- **Banco de demonstração no navegador.** [`lib/demo/database.ts`](./lib/demo/database.ts) implementa a parte da API do `supabase-js` que o site usa (consultas, inserção, edição, exclusão, upload, login), sobre os dados de [`content/demo/`](./content/demo). O resto do código continua igual ao de produção.
- **Admin aberto.** Em `/admin/` entra-se com qualquer e-mail e senha. O que for criado ou editado fica só no `localStorage` de quem testa e aparece no site para essa pessoa. O botão "Restaurar dados da demo" desfaz tudo.
- **Formulários.** A validação funciona normalmente. No envio, nada sai do navegador e aparece um aviso de demonstração.
- **Sem integrações.** Pixels de anúncio, estatísticas (Umami), assistente de SEO com IA e envio de materiais por e-mail ficam desligados. O painel de métricas mostra números fictícios.
- **Fora dos buscadores.** Todas as páginas têm `noindex` (meta e cabeçalho `X-Robots-Tag`) para não competir com o site oficial.

## Funcionalidades

| Área | O que tem |
| --- | --- |
| **Site institucional** | Home com cena animada em camadas, serviços, sobre, franquia, contato, trabalhe conosco e política de privacidade |
| **Bilíngue** | Português na raiz e inglês em `/en`, com caminhos traduzidos (`/sobre` e `/en/about`) e seletor de idioma por bandeira |
| **Blog** | Artigos com editor rich text, agendamento de publicação e versão em inglês |
| **Materiais gratuitos** | Catálogo com filtro por formato e página de cada material |
| **Estudos de caso** | Respostas de líderes, com capa, número e tags de localização, faturamento e solução |
| **Coluna do CEO** | Seção separada do blog, com aba lateral no desktop |
| **Landing pages** | Montadas no admin a partir de uma biblioteca de seções (hero, benefícios, agenda, depoimentos, oferta, FAQ, contagem regressiva e outras) |
| **Pop-ups** | Regras por página, idioma, aparelho, período e prioridade, com contagem de exibição, clique e fechamento |
| **Painel admin** | Artigos, materiais, landing pages, pop-ups, estudos de caso, coluna do CEO, métricas e registro de atividades |

## Decisões de arquitetura

- **Páginas pré-renderizadas.** O build gera todas as páginas com SEO completo (metadata, Open Graph, JSON-LD). Um item criado depois no admin abre por uma página única da seção (por exemplo `/blog/post/`), que lê o conteúdo no navegador. O `proxy.ts` manda os slugs novos para ela.
- **Idiomas no proxy do next-intl.** As URLs públicas (`/sobre/`, `/en/about/`) saem de `i18n/routing.ts`.
- **Landing pages por dados.** Cada seção declara seus campos em um schema, e dele saem o editor do admin e a estrutura de tradução.
- **Design system com tokens.** Cores, tipografia e raios vivem em `@theme` (Tailwind v4), com tema claro fixo; os componentes usam só tokens semânticos.
- **Movimento com responsabilidade.** Só `transform` e `opacity` são animados, e `prefers-reduced-motion` é respeitado em todo o site.

## Stack

| Camada | Escolha |
| --- | --- |
| Framework | Next.js 16 (App Router) e React 19 |
| Linguagem | TypeScript em modo `strict` |
| Estilo | Tailwind CSS v4 |
| Animação | Motion |
| Internacionalização | next-intl |
| Editor do admin | Tiptap, com Markdown e sanitização via DOMPurify |
| Gerenciador de pacotes | pnpm |
| Hospedagem | Vercel |

## Estrutura

```
app/
  [locale]/(site)/         # páginas institucionais, blog, materiais, coluna, estudos de caso
  [locale]/(lp)/lp/        # landing pages, sem cabeçalho e rodapé
  admin/                   # painel administrativo (noindex)
components/
  sections/ · ui/ · motion/ · showcase/   # home, primitivos, animações e mockups em HTML
  lp/ · blog/ · materials/ · popups/ …    # componentes de cada área
  admin/                                  # editores e listas do painel
content/                   # textos e dados tipados, em pt-BR e en-US
  demo/                    # conteúdo do banco de demonstração (JSON)
i18n/ · messages/          # rotas traduzidas e mensagens
lib/                       # SEO, formulários, fontes de dados por área
  demo/                    # banco de demonstração (substitui o Supabase)
proxy.ts                   # URLs de idioma e páginas únicas dos itens novos
public/media/demo/         # imagens do conteúdo copiado
```

## Como rodar

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

Nenhuma variável de ambiente é obrigatória. `NEXT_PUBLIC_SITE_URL` é opcional (domínio próprio para canonical e Open Graph); na Vercel, o domínio de produção do projeto é usado sozinho.

| Comando | Ação |
| --- | --- |
| `pnpm dev` | desenvolvimento |
| `pnpm build` | build de produção |
| `pnpm start` | serve o build, como na Vercel |
| `pnpm lint` | ESLint |
| `pnpm typecheck` | verificação de tipos com `tsc` |

## Publicar na Vercel

1. Importe o repositório na Vercel (**Add New → Project**). O framework é detectado como Next.js e o pnpm pelo `pnpm-lock.yaml`.
2. Deixe os comandos e a pasta de saída no padrão e clique em **Deploy**.

## Documentação

- [`CLAUDE.md`](./CLAUDE.md): contrato de arquitetura, stack e regras do projeto.
- [`docs/design-system.md`](./docs/design-system.md): tokens, tipografia e motion.
