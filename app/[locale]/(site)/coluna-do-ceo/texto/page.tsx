import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { CeoPostLoader } from "@/components/ceo-column/post-loader";
import { brand, getSite } from "@/content/site";
import { resolveLocale } from "@/i18n/routing";

type PageProps = { params: Promise<{ locale: string }> };

// Sem canonical aqui: esta página é servida em /coluna-do-ceo/<slug>/ (textos
// publicados depois do build) e o canonical certo é colocado pelo CeoPostLoader.
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  // alternates: null zera o canonical da home herdado do layout.
  return { title: `${getSite(locale).ceoColumn.title} | ${brand.name}`, alternates: null };
}

export default async function CeoPostFallbackPage({ params }: PageProps) {
  const locale = resolveLocale((await params).locale);
  setRequestLocale(locale);
  return <CeoPostLoader locale={locale} />;
}
