import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { CeoPostView } from "@/components/ceo-column/post-view";
import { brand, getSite } from "@/content/site";
import { localizePath } from "@/i18n/href";
import { locales, resolveLocale } from "@/i18n/routing";
import { localizeCeoPost } from "@/lib/ceo-column/localize";
import { getCeoPost, listCeoPosts } from "@/lib/ceo-column/source";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

type PageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

// Pré-renderiza os textos publicados até o build. Os publicados depois abrem pela
// página única /coluna-do-ceo/texto/ (o .htaccess manda para ela quando não há HTML).
export const dynamicParams = false;

/**
 * O export estático não aceita rota dinâmica sem nenhum parâmetro: sem texto
 * publicado, gera só esta página vazia (404), que nenhum link usa.
 */
const emptyPlaceholder = "_sem-texto";

export async function generateStaticParams() {
  const posts = await listCeoPosts();
  const slugs = posts.length ? posts.map((post) => post.slug) : [emptyPlaceholder];
  return locales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: PageProps) {
  const { locale: raw, slug } = await params;
  const locale = resolveLocale(raw);
  const found = await getCeoPost(slug);
  if (!found) return {};
  const post = localizeCeoPost(found, locale);
  return buildMetadata({
    title: post.seoTitle ?? post.title,
    description: post.seoDescription ?? post.description,
    locale,
    // Sem tradução, o canonical aponta para a versão pt-BR (a /en mostra o português).
    contentLocale: found.en ? undefined : "pt-BR",
    path: `/coluna-do-ceo/${post.slug}`,
    type: "article",
    article: {
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt ?? post.publishedAt,
      authors: post.author ? [post.author] : [brand.name],
    },
  });
}

export default async function CeoPostPage({ params }: PageProps) {
  const { locale: requested, slug } = await params;
  const locale = resolveLocale(requested);
  setRequestLocale(locale);
  const found = await getCeoPost(slug);
  if (!found) notFound();
  const post = localizeCeoPost(found, locale);
  const { ceoColumn, ui } = getSite(locale);
  const related = (await listCeoPosts())
    .filter((item) => item.slug !== post.slug)
    .slice(0, 3)
    .map((item) => localizeCeoPost(item, locale));
  const url = new URL(localizePath(`/coluna-do-ceo/${post.slug}`, post.contentLocale), brand.url).toString();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: post.title,
            description: post.description,
            datePublished: post.publishedAt,
            dateModified: post.updatedAt ?? post.publishedAt,
            inLanguage: post.contentLocale,
            mainEntityOfPage: url,
            author: post.author
              ? { "@type": "Person", name: post.author }
              : { "@type": "Organization", name: brand.name, url: brand.url },
            publisher: { "@type": "Organization", name: brand.name, url: brand.url },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: ui.home, path: localizePath("/", locale) },
              { name: ceoColumn.title, path: localizePath("/coluna-do-ceo", locale) },
              { name: post.title, path: localizePath(`/coluna-do-ceo/${post.slug}`, post.contentLocale) },
            ]),
          ),
        }}
      />
      <CeoPostView post={post} locale={locale} related={related} />
    </>
  );
}
