import { setRequestLocale } from "next-intl/server";
import { CeoPostList } from "@/components/ceo-column/post-list";
import { getSite } from "@/content/site";
import { localizePath } from "@/i18n/href";
import { resolveLocale } from "@/i18n/routing";
import { localizeCeoPost } from "@/lib/ceo-column/localize";
import { listCeoPosts } from "@/lib/ceo-column/source";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps) {
  const locale = resolveLocale((await params).locale);
  const { ceoColumn } = getSite(locale);
  return buildMetadata({ title: ceoColumn.title, description: ceoColumn.subtitle, locale, path: "/coluna-do-ceo" });
}

/** Todos os textos da coluna (pré-renderizados no build e atualizados no navegador). */
export default async function CeoColumnPage({ params }: PageProps) {
  const locale = resolveLocale((await params).locale);
  setRequestLocale(locale);
  const { ceoColumn, ui } = getSite(locale);
  const posts = await listCeoPosts();

  return (
    <section aria-labelledby="ceo-column-index-heading" className="mx-auto max-w-6xl px-6 pt-32 pb-24 md:pt-40 md:pb-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: ui.home, path: localizePath("/", locale) },
              { name: ceoColumn.title, path: localizePath("/coluna-do-ceo", locale) },
            ]),
          ),
        }}
      />
      <div className="mx-auto max-w-3xl text-center">
        <h1
          id="ceo-column-index-heading"
          className="text-balance text-4xl font-bold tracking-tight text-ink md:text-6xl"
          style={{ letterSpacing: "-0.05em" }}
        >
          {ceoColumn.title}
        </h1>
        <p className="mt-6 text-balance text-base leading-7 text-fg-muted md:text-lg">{ceoColumn.subtitle}</p>
      </div>
      <div className="mt-14">
        <CeoPostList initial={posts.map((post) => localizeCeoPost(post, locale))} locale={locale} />
      </div>
    </section>
  );
}
