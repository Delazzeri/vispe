import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { CaseStudyLoader } from "@/components/case-studies/case-study-loader";
import { brand, getSite } from "@/content/site";
import { resolveLocale } from "@/i18n/routing";

type PageProps = { params: Promise<{ locale: string }> };

// Sem canonical aqui: esta página é servida em /estudos-de-caso/<slug>/ (estudos
// publicados depois do build) e o canonical certo é colocado pelo CaseStudyLoader.
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  // alternates: null zera o canonical da home herdado do layout.
  return { title: `${getSite(locale).caseStudies.title} | ${brand.name}`, alternates: null };
}

export default async function CaseStudyFallbackPage({ params }: PageProps) {
  const locale = resolveLocale((await params).locale);
  setRequestLocale(locale);
  return <CaseStudyLoader locale={locale} />;
}
