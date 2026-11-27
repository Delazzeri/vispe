"use client";

import { useEffect, useState } from "react";
import { LocaleLink as Link } from "@/components/ui/locale-link";
import { brand } from "@/content/brand";
import { getSite } from "@/content/site";
import { localizePath } from "@/i18n/href";
import type { Locale } from "@/i18n/routing";
import { localizeCeoPost, type LocalizedCeoPost } from "@/lib/ceo-column/localize";
import { ceoPostColumns, rowToCeoPost } from "@/lib/ceo-column/rows";
import { getSupabase } from "@/lib/supabase/client";
import { CeoPostView } from "./post-view";

type LoadState =
  | { status: "loading" }
  | { status: "missing" }
  | { status: "ready"; post: LocalizedCeoPost; related: LocalizedCeoPost[] };

/** Slug da URL atual: /coluna-do-ceo/<slug>/ ou /en/ceo-column/<slug>/. */
function slugFromLocation(): string | undefined {
  const match = window.location.pathname.match(/\/(?:coluna-do-ceo|ceo-column)\/([^/]+)\/?$/);
  const slug = match?.[1] ? decodeURIComponent(match[1]) : undefined;
  return slug && slug !== "texto" ? slug : undefined;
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

/** Título, descrição e canonical do texto (o HTML estático é o da página única). */
function applyHead(post: LocalizedCeoPost) {
  const title = `${post.seoTitle ?? post.title} | ${brand.name}`;
  const description = post.seoDescription ?? post.description;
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
  canonical.href = new URL(localizePath(`/coluna-do-ceo/${post.slug}`, post.contentLocale), brand.url).toString();
}

async function loadPost(locale: Locale): Promise<LoadState> {
  const slug = slugFromLocation();
  const supabase = getSupabase();
  if (!slug || !supabase) return { status: "missing" };
  const now = new Date().toISOString();
  const { data } = await supabase
    .from("ceo_column_posts")
    .select(ceoPostColumns)
    .eq("slug", slug)
    .eq("status", "published")
    .lte("published_at", now)
    .maybeSingle();
  if (!data) return { status: "missing" };
  const { data: others } = await supabase
    .from("ceo_column_posts")
    .select(ceoPostColumns)
    .eq("status", "published")
    .neq("slug", slug)
    .lte("published_at", now)
    .order("published_at", { ascending: false })
    .limit(3);
  return {
    status: "ready",
    post: localizeCeoPost(rowToCeoPost(data), locale),
    related: (others ?? []).map((row) => localizeCeoPost(rowToCeoPost(row), locale)),
  };
}

/**
 * Texto publicado depois do último build: o .htaccess serve esta página para
 * /coluna-do-ceo/<slug>/ quando não existe HTML pré-renderizado, e o texto é
 * buscado no Supabase pelo navegador. No próximo build ele vira página estática.
 */
export function CeoPostLoader({ locale }: { locale: Locale }) {
  const [state, setState] = useState<LoadState>({ status: "loading" });
  const { ceoColumn } = getSite(locale);

  useEffect(() => {
    let active = true;
    loadPost(locale).then((next) => {
      if (!active) return;
      if (next.status === "ready") applyHead(next.post);
      setState(next);
    });
    return () => {
      active = false;
    };
  }, [locale]);

  if (state.status === "ready") return <CeoPostView post={state.post} locale={locale} related={state.related} />;

  return (
    <section aria-live="polite" className="mx-auto flex min-h-[60vh] max-w-3xl flex-col justify-center px-6 py-24">
      {state.status === "loading" ? (
        <p className="text-base text-fg-muted">{ceoColumn.loading}</p>
      ) : (
        <>
          <h1 className="text-4xl font-bold tracking-tight text-ink">{ceoColumn.notFoundTitle}</h1>
          <p className="mt-4 text-lg text-fg-muted">{ceoColumn.notFoundText}</p>
          <Link
            href="/coluna-do-ceo"
            className="mt-8 inline-flex self-start rounded-xl bg-ink px-6 py-3.5 text-sm font-semibold text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark"
          >
            {ceoColumn.back}
          </Link>
        </>
      )}
    </section>
  );
}
