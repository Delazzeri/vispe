"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { LocaleLink as Link } from "@/components/ui/locale-link";
import { useSite } from "@/content/site";
import type { Locale } from "@/i18n/routing";
import { localizeCeoPost, type LocalizedCeoPost } from "@/lib/ceo-column/localize";
import { ceoPostColumns, rowToCeoPost } from "@/lib/ceo-column/rows";
import { getSupabase } from "@/lib/supabase/client";

/** Data curta, como "10 nov". */
function formatShortDate(isoDate: string, locale: string): string {
  const parts = new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", timeZone: "UTC" }).formatToParts(new Date(isoDate));
  const day = parts.find((part) => part.type === "day")?.value ?? "";
  const month = parts.find((part) => part.type === "month")?.value.replace(/\.$/, "") ?? "";
  return `${day} ${month}`.trim();
}

/** Cartão de um texto da coluna: usado na lista e nos "mais textos" da página do texto. */
export function CeoPostCard({ post, locale, heading = "h2" }: { post: LocalizedCeoPost; locale: Locale; heading?: "h2" | "h3" }) {
  const { ceoColumn } = useSite();
  const Heading = heading;

  return (
    <article
      lang={post.contentLocale}
      className="group relative flex w-full flex-col rounded-3xl bg-fg/10 p-7 transition-colors duration-300 hover:bg-ink md:p-8"
    >
      <time
        dateTime={post.publishedAt}
        lang={locale}
        className="inline-flex w-fit rounded-xl bg-paper px-4 py-2 text-sm font-medium text-fg transition-colors duration-300 group-hover:bg-accent-soft"
      >
        {formatShortDate(post.publishedAt, locale)}
      </time>
      <Heading className="mt-6 text-2xl font-bold leading-tight tracking-tight text-ink transition-colors duration-300 group-hover:text-paper">
        <Link
          href={`/coluna-do-ceo/${post.slug}`}
          className="after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-brand-dark"
        >
          {post.title}
        </Link>
      </Heading>
      {post.author && (
        <p className="mt-4 flex items-center gap-3 text-base text-fg-muted transition-colors duration-300 group-hover:text-paper/80">
          <Image src="/media/ceo/ceo-profile-160.webp" alt="" width={40} height={40} className="h-10 w-10 shrink-0 rounded-full object-cover" />
          {post.author}
        </p>
      )}
      <p className="mt-4 line-clamp-3 text-base leading-relaxed text-fg-muted transition-colors duration-300 group-hover:text-paper/80">
        {post.description}
      </p>
      {/* O botão só ocupa espaço quando o cartão recebe o mouse ou o foco do teclado. */}
      <span className="mt-6 hidden w-fit rounded-full bg-paper px-6 py-3 text-sm font-semibold text-ink group-focus-within:inline-flex group-hover:inline-flex">
        {ceoColumn.readMore}
      </span>
    </article>
  );
}

/** Lista de /coluna-do-ceo: começa com os textos do build e, depois do mount, troca pela lista atual do Supabase. */
export function CeoPostList({ initial, locale }: { initial: readonly LocalizedCeoPost[]; locale: Locale }) {
  const { ceoColumn } = useSite();
  const [posts, setPosts] = useState(initial);

  useEffect(() => {
    const supabase = getSupabase();
    if (!supabase) return;
    let active = true;
    supabase
      .from("ceo_column_posts")
      .select(ceoPostColumns)
      .eq("status", "published")
      .lte("published_at", new Date().toISOString())
      .order("published_at", { ascending: false })
      .then(({ data, error }) => {
        if (active && !error && data) setPosts(data.map((row) => localizeCeoPost(rowToCeoPost(row), locale)));
      });
    return () => {
      active = false;
    };
  }, [locale]);

  if (posts.length === 0) return <p className="text-center text-base text-fg-muted">{ceoColumn.empty}</p>;

  return (
    <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <li key={post.slug} className="flex">
          <CeoPostCard post={post} locale={locale} />
        </li>
      ))}
    </ul>
  );
}
