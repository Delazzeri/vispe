"use client";

import { useEffect, useState } from "react";
import { LocaleLink as Link } from "@/components/ui/locale-link";
import { brand } from "@/content/brand";
import { getSite } from "@/content/site";
import { localizePath } from "@/i18n/href";
import type { Locale } from "@/i18n/routing";
import { localizeCaseStudy, type LocalizedCaseStudy } from "@/lib/case-studies/localize";
import { caseStudyColumns, rowToCaseStudy } from "@/lib/case-studies/rows";
import { getSupabase } from "@/lib/supabase/client";
import { CaseStudyView } from "./case-study-view";

type LoadState = { status: "loading" } | { status: "missing" } | { status: "ready"; study: LocalizedCaseStudy };

/** Slug da URL atual: /estudos-de-caso/<slug>/ ou /en/case-studies/<slug>/. */
function slugFromLocation(): string | undefined {
  const match = window.location.pathname.match(/\/(?:estudos-de-caso|case-studies)\/([^/]+)\/?$/);
  const slug = match?.[1] ? decodeURIComponent(match[1]) : undefined;
  return slug && slug !== "estudo" ? slug : undefined;
}

function setMeta(selector: string, attr: "name" | "property", key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attr, key);
    document.head.append(element);
  }
  element.content = content;
}

/** Título, descrição e canonical do estudo (o HTML estático é o da página única). */
function applyHead(study: LocalizedCaseStudy) {
  const title = `${study.seoTitle ?? study.title} | ${brand.name}`;
  const description = study.seoDescription ?? study.description;
  document.title = title;
  setMeta('meta[name="description"]', "name", "description", description);
  setMeta('meta[property="og:title"]', "property", "og:title", title);
  setMeta('meta[property="og:description"]', "property", "og:description", description);
  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.rel = "canonical";
    document.head.append(canonical);
  }
  canonical.href = new URL(localizePath(`/estudos-de-caso/${study.slug}`, study.contentLocale), brand.url).toString();
}

async function loadStudy(locale: Locale): Promise<LoadState> {
  const slug = slugFromLocation();
  const supabase = getSupabase();
  if (!slug || !supabase) return { status: "missing" };
  const { data } = await supabase
    .from("case_studies")
    .select(caseStudyColumns)
    .eq("slug", slug)
    .in("status", ["published", "scheduled"])
    .lte("published_at", new Date().toISOString())
    .maybeSingle();
  return data ? { status: "ready", study: localizeCaseStudy(rowToCaseStudy(data), locale) } : { status: "missing" };
}

/**
 * Estudo publicado depois do último build: o .htaccess serve esta página para
 * /estudos-de-caso/<slug>/ quando não existe HTML pré-renderizado, e o estudo é
 * buscado no Supabase pelo navegador. No próximo build ele vira página estática.
 */
export function CaseStudyLoader({ locale }: { locale: Locale }) {
  const [state, setState] = useState<LoadState>({ status: "loading" });
  const { caseStudies } = getSite(locale);

  useEffect(() => {
    let active = true;
    loadStudy(locale).then((next) => {
      if (!active) return;
      if (next.status === "ready") applyHead(next.study);
      setState(next);
    });
    return () => {
      active = false;
    };
  }, [locale]);

  if (state.status === "ready") return <CaseStudyView study={state.study} locale={locale} />;

  return (
    <section aria-live="polite" className="mx-auto flex min-h-[60vh] max-w-3xl flex-col justify-center px-6 py-24">
      {state.status === "loading" ? (
        <p className="text-base text-fg-muted">{caseStudies.loading}</p>
      ) : (
        <>
          <h1 className="text-4xl font-bold tracking-tight text-ink">{caseStudies.notFoundTitle}</h1>
          <p className="mt-4 text-lg text-fg-muted">{caseStudies.notFoundText}</p>
          <Link
            href="/estudos-de-caso"
            className="mt-8 inline-flex self-start rounded-xl bg-ink px-6 py-3.5 text-sm font-semibold text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark"
          >
            {caseStudies.back}
          </Link>
        </>
      )}
    </section>
  );
}
