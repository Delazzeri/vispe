"use client";

import { useEffect, useState, type ReactNode } from "react";
import type { Locale } from "@/i18n/routing";
import { localizeLandingPage } from "@/lib/lp/localize";
import { publicLandingPageColumns, rowToLandingPage } from "@/lib/lp/rows";
import type { LandingPage } from "@/lib/lp/types";
import { getSupabase } from "@/lib/supabase/client";
import { applyHead, LpMissing } from "./lp-loader";

type LiveState = { status: "build" } | { status: "missing" } | { status: "fresh"; page: LandingPage; view: ReactNode };

/**
 * LP pré-renderizada no build: mostra o HTML do build e, depois do mount,
 * confere a versão publicada no Supabase. Se ela foi editada depois do build
 * (updated_at diferente), troca pelo conteúdo atual; se foi despublicada, mostra
 * o aviso de página indisponível. Sem resposta do Supabase, fica o build.
 * O próximo build volta a gravar o conteúdo atual no HTML (SEO e prévias de link).
 */
export function LpLive({
  slug,
  updatedAt,
  locale,
  children,
}: {
  slug: string;
  updatedAt?: string;
  locale: Locale;
  children: ReactNode;
}) {
  const [state, setState] = useState<LiveState>({ status: "build" });

  useEffect(() => {
    const supabase = getSupabase();
    if (!supabase) return;
    let active = true;
    supabase
      .from("landing_pages")
      .select(publicLandingPageColumns)
      .eq("slug", slug)
      .eq("status", "published")
      .maybeSingle()
      .then(async ({ data, error }) => {
        if (!active || error) return;
        if (!data) {
          setState({ status: "missing" });
          return;
        }
        const page = rowToLandingPage(data);
        if (page.updatedAt === updatedAt) return;
        // O montador das seções só é baixado quando a LP mudou.
        const { LpPage } = await import("./lp-page");
        if (!active) return;
        applyHead(page, locale);
        setState({
          status: "fresh",
          page,
          view: <LpPage page={localizeLandingPage(page, locale)} source={page} locale={locale} />,
        });
      });
    return () => {
      active = false;
    };
  }, [slug, updatedAt, locale]);

  if (state.status === "missing") return <LpMissing locale={locale} />;
  if (state.status === "fresh") return state.view;
  return children;
}
