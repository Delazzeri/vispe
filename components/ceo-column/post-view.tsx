import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { BrandPattern } from "@/components/ui/brand-pattern";
import { LocaleLink as Link } from "@/components/ui/locale-link";
import { getSite } from "@/content/site";
import { format } from "@/content/types";
import type { Locale } from "@/i18n/routing";
import { formatArticleDate, readingMinutes, renderMarkdown } from "@/lib/blog/markdown";
import type { LocalizedCeoPost } from "@/lib/ceo-column/localize";
import { CeoSocialCta } from "./ceo-social-cta";
import { CeoPostCard } from "./post-list";
import { ReadingProgress } from "./reading-progress";

/** Texto da coluna, igual na página do build e na página única lida no navegador. */
export function CeoPostView({
  post,
  locale,
  related,
}: {
  post: LocalizedCeoPost;
  locale: Locale;
  /** Outros textos para o fim da página (vazio: a seção some). */
  related: readonly LocalizedCeoPost[];
}) {
  const { ceoColumn, ui } = getSite(locale);

  return (
    <>
      <ReadingProgress />
      <article lang={post.contentLocale} aria-labelledby="ceo-post-heading" className="mx-auto max-w-5xl px-6 pt-24 pb-12 md:pt-32 md:pb-16">
        <Link
          href="/coluna-do-ceo"
          lang={locale}
          className="inline-flex items-center gap-2 rounded-sm text-sm font-medium text-fg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          {ceoColumn.back}
        </Link>

        {ui.portugueseOnly && post.contentLocale !== locale && (
          <p lang={locale} className="mt-6 rounded-xl bg-accent-soft/40 px-4 py-3 text-sm text-fg">
            {ui.portugueseOnly}
          </p>
        )}

        <header className="mt-8 rounded-3xl bg-ink p-8 text-paper md:p-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:gap-8">
            {post.author && (
              <Image
                src="/media/ceo/ceo-profile-160.webp"
                alt={post.author}
                width={112}
                height={112}
                className="h-24 w-24 shrink-0 rounded-full object-cover md:h-28 md:w-28"
              />
            )}
            <div>
              <p lang={locale} className="text-xs font-semibold uppercase tracking-wide text-brand">
                {ceoColumn.title}
              </p>
              <h1 id="ceo-post-heading" className="mt-3 text-balance text-4xl font-bold tracking-tight text-paper md:text-5xl">
                {post.title}
              </h1>
            </div>
          </div>
          <p className="mt-6 text-lg leading-relaxed text-paper/80">{post.description}</p>
          <p lang={locale} className="mt-6 text-sm text-paper/60">
            {post.author && (
              <>
                <span className="font-medium text-paper">{format(ui.byAuthor, { name: post.author })}</span> ·{" "}
              </>
            )}
            <time dateTime={post.publishedAt}>{formatArticleDate(post.publishedAt, locale)}</time> ·{" "}
            {format(ui.readingTime, { minutes: readingMinutes(post) })}
          </p>
        </header>

        <div className="relative mt-12 h-16 overflow-hidden" aria-hidden>
          <BrandPattern className="absolute inset-0 text-ink opacity-[0.08]" />
        </div>

        <div className="article-body ceo-body mt-8" dangerouslySetInnerHTML={{ __html: renderMarkdown(post.bodyMd, locale) }} />

        <CeoSocialCta title={ceoColumn.followTitle} text={ceoColumn.followText} />
      </article>

      {related.length > 0 && (
        <section aria-labelledby="ceo-related-heading" className="mx-auto max-w-5xl px-6 pb-24 md:pb-32">
          <h2 id="ceo-related-heading" className="text-3xl font-bold tracking-tight text-ink md:text-4xl">
            {ceoColumn.more}
          </h2>
          <ul className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug} className="flex">
                <CeoPostCard post={item} locale={locale} heading="h3" />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
