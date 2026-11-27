import type { Locale } from "@/i18n/routing";
import type { CaseStudy } from "./types";

/** Estudo no idioma da página + em qual idioma o conteúdo de fato está. */
export type LocalizedCaseStudy = CaseStudy & { contentLocale: Locale };

/** Em /en, usa a tradução; sem ela, devolve o português (a página mostra o aviso e o canonical aponta para o pt). */
export function localizeCaseStudy(study: CaseStudy, locale: Locale): LocalizedCaseStudy {
  const en = study.en;
  if (locale !== "en-US" || !en) return { ...study, contentLocale: "pt-BR" };
  return {
    ...study,
    title: en.title,
    description: en.excerpt || study.description,
    seoTitle: en.metaTitle,
    seoDescription: en.metaDescription,
    bodyMd: en.bodyMd,
    coverAlt: en.coverAlt || study.coverAlt,
    respondentRole: en.respondentRole || study.respondentRole,
    sector: en.sector || study.sector,
    location: en.location || study.location,
    revenue: en.revenue || study.revenue,
    solution: en.solution || study.solution,
    contentLocale: "en-US",
  };
}
