"use client";

import type { Locale } from "@/i18n/routing";
import type { LocalizedArticle } from "@/lib/blog/localize";
import { useLiveArticles } from "@/lib/blog/live";
import { FooterColumn } from "./footer-column";

type FooterPostsLabels = {
  title: string;
  postsLimit: number;
  moreLabel: string;
  moreHref: string;
  caseStudiesLabel: string;
  caseStudiesHref: string;
};

/** Coluna "Conteúdos": posts do build e, depois do mount, os mais recentes do Supabase. */
export function FooterPosts({
  initial,
  locale,
  labels,
}: {
  initial: readonly LocalizedArticle[];
  locale: Locale;
  labels: FooterPostsLabels;
}) {
  const posts = useLiveArticles(initial, locale);

  return (
    <FooterColumn
      title={labels.title}
      links={[
        ...posts
          .slice(0, labels.postsLimit)
          .map((post) => ({ label: post.title, href: `/blog/${post.slug}`, lang: post.contentLocale, clamp: true })),
        { label: labels.moreLabel, href: labels.moreHref },
        { label: labels.caseStudiesLabel, href: labels.caseStudiesHref },
      ]}
    />
  );
}
