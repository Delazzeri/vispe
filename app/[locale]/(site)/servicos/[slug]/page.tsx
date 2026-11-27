import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { ServicePageView } from "@/components/services/service-page-view";
import { getServicePage, getServicePageLabels, getServicePages, hasEnglishServicePage } from "@/content/service-pages";
import { brand, getSite } from "@/content/site";
import { localizePath } from "@/i18n/href";
import { locales, resolveLocale } from "@/i18n/routing";
import { localizeCaseStudy } from "@/lib/case-studies/localize";
import { listCaseStudies } from "@/lib/case-studies/source";
import { listPlaylistVideos } from "@/lib/episodes/playlist";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

type PageProps = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

/** Todas as páginas nos dois idiomas (sem tradução, a /en mostra o português). */
export function generateStaticParams() {
  return locales.flatMap((locale) => getServicePages().map((page) => ({ locale, slug: page.slug })));
}

export async function generateMetadata({ params }: PageProps) {
  const { locale: requested, slug } = await params;
  const locale = resolveLocale(requested);
  const page = getServicePage(slug, locale);
  if (!page) return {};
  return buildMetadata({
    title: page.seoTitle,
    description: page.seoDescription,
    locale,
    path: `/servicos/${slug}`,
    // Sem tradução, o canonical aponta para a versão pt (a /en mostra o português), como no blog.
    contentLocale: hasEnglishServicePage(slug) ? undefined : "pt-BR",
  });
}

export default async function ServicePageRoute({ params }: PageProps) {
  const { locale: requested, slug } = await params;
  const locale = resolveLocale(requested);
  setRequestLocale(locale);
  const page = getServicePage(slug, locale);
  if (!page) notFound();

  const site = getSite(locale);
  const service = site.services.find((item) => item.slug === slug);
  const name = service?.name ?? page.title;
  const url = new URL(localizePath(`/servicos/${slug}`, locale), brand.url).toString();
  // Estudos de caso com a mesma solução (tag em português, igual nos dois idiomas).
  const cases = (await listCaseStudies())
    .filter((study) => study.solution && page.caseSolutions.includes(study.solution))
    .slice(0, 6)
    .map((study) => localizeCaseStudy(study, locale));
  // Vídeos da playlist do serviço: só em pt-BR (são em português), como o Equity Talks da home.
  const videos =
    locale === "pt-BR" && page.playlistId
      ? { playlistId: page.playlistId, list: await listPlaylistVideos(page.playlistId) }
      : undefined;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name,
      serviceType: name,
      description: page.lead,
      url,
      provider: { "@type": "Organization", name: brand.name, url: brand.url },
      areaServed: { "@type": "Country", name: "Brasil" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
    breadcrumbJsonLd([
      { name: site.ui.home, path: localizePath("/", locale) },
      { name: name, path: localizePath(`/servicos/${slug}`, locale) },
    ]),
  ];

  return (
    <>
      {jsonLd.map((data) => (
        <script key={data["@type"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
      ))}
      <ServicePageView
        page={page}
        labels={getServicePageLabels(locale)}
        serviceName={name}
        homeLabel={site.ui.home}
        illustrativeNote={site.ui.illustrativeValues}
        cases={cases}
        videos={videos}
        locale={locale}
      />
    </>
  );
}
