import createMiddleware from "next-intl/middleware";
import { NextRequest } from "next/server";
import articles from "@/content/demo/articles.json";
import caseStudies from "@/content/demo/case_studies.json";
import ceoPosts from "@/content/demo/ceo_column_posts.json";
import landingPages from "@/content/demo/landing_pages.json";
import materials from "@/content/demo/materials.json";
import { localizePath } from "@/i18n/href";
import { locales, routing } from "@/i18n/routing";

// URLs públicas → páginas internas (o que o .htaccess fazia na Hostinger):
//   /sobre/     → /pt-BR/sobre/   (português na raiz)
//   /en/about/  → /en-US/sobre/   (inglês em /en, caminhos de i18n/routing.ts)
// e, como lá, item criado no admin da demonstração depois do build (slug sem
// página pré-renderizada) abre pela página única da seção, que lê o conteúdo
// no navegador: /blog/<novo>/ → /blog/post/, /materiais/<novo>/ → /materiais/item/...
const handleI18n = createMiddleware(routing);

type SeedRow = { slug: string; status?: string };
const slugs = (rows: readonly SeedRow[]) =>
  new Set(rows.filter((row) => row.status !== "draft").map((row) => row.slug));

const sections = [
  { internal: "/blog", page: "post", known: slugs(articles) },
  { internal: "/materiais", page: "item", known: slugs(materials) },
  { internal: "/coluna-do-ceo", page: "texto", known: slugs(ceoPosts) },
  { internal: "/estudos-de-caso", page: "estudo", known: slugs(caseStudies) },
  { internal: "/lp", page: "pagina", known: slugs(landingPages) },
].flatMap((section) => locales.map((locale) => ({ ...section, base: localizePath(section.internal, locale) })));

function fallbackPath(pathname: string): string | undefined {
  for (const { base, page, known } of sections) {
    if (!pathname.startsWith(base)) continue;
    const slug = decodeURIComponent(pathname.slice(base.length).replace(/\/$/, ""));
    if (slug && !slug.includes("/") && slug !== page && !known.has(slug)) return `${base}${page}/`;
  }
  return undefined;
}

export default function proxy(request: NextRequest) {
  const fallback = fallbackPath(request.nextUrl.pathname);
  if (!fallback) return handleI18n(request);
  const url = request.nextUrl.clone();
  url.pathname = fallback;
  return handleI18n(new NextRequest(url, request));
}

export const config = {
  // Tudo menos arquivos, internos do Next e o admin (fora do i18n); as imagens OG
  // dos posts (/blog/<slug>/og.png) passam pelo idioma como as páginas.
  matcher: ["/((?!api|_next|_vercel|admin|.*\\..*).*)", "/blog/:slug/og.png", "/en/blog/:slug/og.png"],
};
