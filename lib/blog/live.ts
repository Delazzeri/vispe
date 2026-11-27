"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/i18n/routing";
import { getSupabase } from "@/lib/supabase/client";
import { localizeArticle, toCard, type LocalizedArticle } from "./localize";
import { publicArticleColumns, publicStatuses, rowToArticle } from "./rows";
import type { Article } from "./types";

// Uma consulta por carregamento de página, dividida entre quem usa o hook
// (listagem do /blog, seção da home e rodapé).
let pending: Promise<readonly Article[] | undefined> | undefined;

function fetchPublished(): Promise<readonly Article[] | undefined> {
  const supabase = getSupabase();
  if (!supabase) return Promise.resolve(undefined);
  pending ??= Promise.resolve(
    supabase
      .from("articles")
      .select(publicArticleColumns)
      .in("status", publicStatuses)
      .lte("published_at", new Date().toISOString())
      .order("published_at", { ascending: false }),
  ).then(({ data, error }) => (!error && data ? data.map(rowToArticle) : undefined));
  return pending;
}

/**
 * Começa com os artigos do build (HTML pronto para o Google) e, depois do mount,
 * troca pela lista atual do Supabase: post publicado ou agendado depois do build
 * aparece na hora, e post apagado some. Se a consulta falhar, fica a do build.
 */
export function useLiveArticles(initial: readonly LocalizedArticle[], locale: Locale): readonly LocalizedArticle[] {
  const [articles, setArticles] = useState(initial);

  useEffect(() => {
    let active = true;
    fetchPublished().then((fresh) => {
      if (active && fresh) setArticles(fresh.map((article) => toCard(localizeArticle(article, locale))));
    });
    return () => {
      active = false;
    };
  }, [locale]);

  return articles;
}
