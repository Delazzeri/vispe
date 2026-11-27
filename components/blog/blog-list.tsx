"use client";

import { BlogCard } from "@/components/ui/blog-card";
import type { Locale } from "@/i18n/routing";
import type { LocalizedArticle } from "@/lib/blog/localize";
import { useLiveArticles } from "@/lib/blog/live";

/**
 * Lista do /blog: começa com os artigos do build (HTML pronto para o Google) e,
 * depois do mount, troca pela lista atual do Supabase (ver useLiveArticles).
 */
export function BlogList({
  initial,
  emptyLabel,
  locale,
}: {
  initial: readonly LocalizedArticle[];
  emptyLabel: string;
  locale: Locale;
}) {
  const articles = useLiveArticles(initial, locale);

  if (articles.length === 0) return <p className="text-center text-base text-fg-muted">{emptyLabel}</p>;

  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((article, index) => (
        <li key={article.slug}>
          <BlogCard post={article} priority={index === 0} />
        </li>
      ))}
    </ul>
  );
}
