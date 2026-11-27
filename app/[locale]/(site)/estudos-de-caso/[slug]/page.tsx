import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { CaseStudyView } from "@/components/case-studies/case-study-view";
import { findLeader } from "@/content/leaders";
import { brand, getSite } from "@/content/site";
import { localizePath } from "@/i18n/href";
import { locales, resolveLocale } from "@/i18n/routing";
import { localizeCaseStudy } from "@/lib/case-studies/localize";
import { getCaseStudy, listCaseStudies } from "@/lib/case-studies/source";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

type PageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

// Pré-renderiza os estudos publicados até o build. Os publicados depois abrem pela
// página única /estudos-de-caso/estudo/ (o .htaccess manda para ela quando não há HTML).
export const dynamicParams = false;

/**
 * O export estático não aceita rota dinâmica sem nenhum parâmetro: sem estudo
 * publicado, gera só esta página vazia (404), que nenhum link usa.
 */
const emptyPlaceholder = "_sem-estudo";

export async function generateStaticParams() {
  const studies = await listCaseStudies();
  const slugs = studies.length ? studies.map((study) => study.slug) : [emptyPlaceholder];
  return locales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: PageProps) {
  const { locale: raw, slug } = await params;
  const locale = resolveLocale(raw);
  const found = await getCaseStudy(slug);
  if (!found) return {};
  const study = localizeCaseStudy(found, locale);
  return buildMetadata({
    title: study.seoTitle ?? study.title,
    description: study.seoDescription ?? study.description,
    locale,
    // Sem tradução, o canonical aponta para a versão pt-BR (a /en mostra o português).
    contentLocale: found.en ? undefined : "pt-BR",
    path: `/estudos-de-caso/${study.slug}`,
    type: "article",
    article: {
      publishedTime: study.publishedAt,
      modifiedTime: study.updatedAt ?? study.publishedAt,
      authors: [findLeader(study.respondentName)?.name ?? brand.name],
    },
    // Capa do idioma da página (a em inglês, se houver) na prévia do WhatsApp e do LinkedIn.
    image: study.coverUrl ? { url: study.coverUrl, alt: study.coverAlt || study.title } : undefined,
  });
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { locale: requested, slug } = await params;
  const locale = resolveLocale(requested);
  setRequestLocale(locale);
  const found = await getCaseStudy(slug);
  if (!found) notFound();
  const study = localizeCaseStudy(found, locale);
  const { caseStudies, ui } = getSite(locale);
  const url = new URL(localizePath(`/estudos-de-caso/${study.slug}`, study.contentLocale), brand.url).toString();
  // Só líderes atuais assinam (content/leaders.ts); senão, a autoria é da Vispe.
  const leader = findLeader(study.respondentName);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: study.title,
            description: study.description,
            datePublished: study.publishedAt,
            dateModified: study.updatedAt ?? study.publishedAt,
            inLanguage: study.contentLocale,
            mainEntityOfPage: url,
            author: leader
              ? {
                  "@type": "Person",
                  name: leader.name,
                  jobTitle: study.respondentRole || undefined,
                  sameAs: [leader.linkedin],
                  worksFor: { "@type": "Organization", name: brand.name, url: brand.url },
                }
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
              { name: caseStudies.title, path: localizePath("/estudos-de-caso", locale) },
              { name: study.title, path: localizePath(`/estudos-de-caso/${study.slug}`, study.contentLocale) },
            ]),
          ),
        }}
      />
      <CaseStudyView study={study} locale={locale} />
    </>
  );
}
