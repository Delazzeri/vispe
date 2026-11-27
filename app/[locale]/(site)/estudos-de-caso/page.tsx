import { setRequestLocale } from "next-intl/server";
import { CaseStudyList } from "@/components/case-studies/case-study-list";
import { getSite } from "@/content/site";
import { localizePath } from "@/i18n/href";
import { resolveLocale } from "@/i18n/routing";
import { localizeCaseStudy } from "@/lib/case-studies/localize";
import { listCaseStudies } from "@/lib/case-studies/source";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps) {
  const locale = resolveLocale((await params).locale);
  const { caseStudies } = getSite(locale);
  return buildMetadata({ title: caseStudies.title, description: caseStudies.subtitle, locale, path: "/estudos-de-caso" });
}

/** Todos os estudos publicados (pré-renderizados no build e atualizados no navegador). */
export default async function CaseStudiesPage({ params }: PageProps) {
  const locale = resolveLocale((await params).locale);
  setRequestLocale(locale);
  const { caseStudies, ui } = getSite(locale);
  const studies = await listCaseStudies();

  return (
    <section aria-labelledby="case-studies-index-heading" className="mx-auto max-w-7xl px-6 pt-32 pb-24 md:pt-40 md:pb-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: ui.home, path: localizePath("/", locale) },
              { name: caseStudies.title, path: localizePath("/estudos-de-caso", locale) },
            ]),
          ),
        }}
      />
      <div className="mx-auto max-w-3xl text-center">
        <h1
          id="case-studies-index-heading"
          className="text-balance text-4xl font-bold tracking-tight text-ink md:text-6xl"
          style={{ letterSpacing: "-0.05em" }}
        >
          {caseStudies.title}
        </h1>
        <p className="mt-6 text-balance text-base leading-7 text-fg-muted md:text-lg">{caseStudies.subtitle}</p>
      </div>
      <div className="mt-14">
        <CaseStudyList initial={studies.map((study) => localizeCaseStudy(study, locale))} locale={locale} />
      </div>
    </section>
  );
}
