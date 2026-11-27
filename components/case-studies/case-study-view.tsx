import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { LocaleLink as Link } from "@/components/ui/locale-link";
import { getSite } from "@/content/site";
import { format } from "@/content/types";
import type { Locale } from "@/i18n/routing";
import { formatArticleDate, readingMinutes, renderMarkdown } from "@/lib/blog/markdown";
import type { LocalizedCaseStudy } from "@/lib/case-studies/localize";
import { CaseStudyTags } from "./case-study-tags";

/** Estudo de caso, igual na página do build e na página única lida no navegador. */
export function CaseStudyView({ study, locale, preview = false }: { study: LocalizedCaseStudy; locale: Locale; preview?: boolean }) {
  const { caseStudies, ui } = getSite(locale);

  return (
    <article
      lang={study.contentLocale}
      aria-labelledby="case-study-heading"
      className={preview ? "mx-auto max-w-5xl" : "mx-auto max-w-5xl px-6 pt-24 pb-12 md:pt-32 md:pb-16"}
    >
      {/* Na prévia do admin não há o link de voltar (o admin fica fora das rotas com idioma). */}
      {!preview && (
        <Link
          href="/estudos-de-caso"
          lang={locale}
          className="inline-flex items-center gap-2 rounded-sm text-sm font-medium text-fg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          {caseStudies.back}
        </Link>
      )}

      {ui.portugueseOnly && study.contentLocale !== locale && (
        <p lang={locale} className="mt-6 rounded-xl bg-accent-soft/40 px-4 py-3 text-sm text-fg">
          {ui.portugueseOnly}
        </p>
      )}

      <header className="mt-8 rounded-3xl bg-ink p-8 text-paper md:p-12">
        <p lang={locale} className="text-xs font-semibold uppercase tracking-wide text-brand">
          {caseStudies.title}
        </p>
        <h1 id="case-study-heading" className="mt-3 text-balance text-4xl font-bold tracking-tight text-paper md:text-5xl">
          {study.title}
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-paper/80">{study.description}</p>
        <CaseStudyTags study={study} labels={caseStudies.tags} tone="dark" linkRespondent className="mt-6" />
        <p lang={locale} className="mt-6 text-sm text-paper/60">
          <time dateTime={study.publishedAt}>{formatArticleDate(study.publishedAt, locale)}</time> ·{" "}
          {format(ui.readingTime, { minutes: readingMinutes({ bodyMd: study.bodyMd, faq: undefined }) })}
        </p>
      </header>

      {study.coverUrl && (
        <Image
          src={study.coverUrl}
          alt={study.coverAlt ?? ""}
          width={1280}
          height={720}
          priority
          sizes="(min-width: 1024px) 1024px, 100vw"
          className="mt-10 aspect-video w-full rounded-3xl object-cover"
        />
      )}

      <div className="article-body case-body mt-10" dangerouslySetInnerHTML={{ __html: renderMarkdown(study.bodyMd, locale) }} />
    </article>
  );
}
