import Image from "next/image";
import { LocaleLink as Link } from "@/components/ui/locale-link";
import { useSite } from "@/content/site";
import type { Locale } from "@/i18n/routing";
import type { LocalizedCaseStudy } from "@/lib/case-studies/localize";
import { CaseStudyTags } from "./case-study-tags";

/** Data curta, como "10 nov". */
function formatShortDate(isoDate: string, locale: string): string {
  const parts = new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", timeZone: "UTC" }).formatToParts(new Date(isoDate));
  const day = parts.find((part) => part.type === "day")?.value ?? "";
  const month = parts.find((part) => part.type === "month")?.value.replace(/\.$/, "") ?? "";
  return `${day} ${month}`.trim();
}

/** Começo do texto do estudo (até o primeiro subtítulo), sem Markdown: completa o resumo nos cartões com mais espaço. */
function introText(bodyMd: string): string {
  return (bodyMd.split(/\n#{2,3} /)[0] ?? "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[*_`>#]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 900);
}

/** Cartão de um estudo de caso: usado na lista e na página do estudo. */
export function CaseStudyCard({ study, locale, heading = "h2" }: { study: LocalizedCaseStudy; locale: Locale; heading?: "h2" | "h3" }) {
  const { caseStudies } = useSite();
  const Heading = heading;
  const intro = introText(study.bodyMd);

  return (
    <article
      lang={study.contentLocale}
      className="group relative flex h-full w-full flex-col overflow-hidden rounded-3xl bg-fg/10 p-7 transition-colors duration-300 hover:bg-ink md:p-8"
    >
      {study.coverUrl && (
        <Image
          src={study.coverUrl}
          alt={study.coverAlt ?? ""}
          width={640}
          height={360}
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="-mx-7 -mt-7 mb-6 aspect-video w-[calc(100%+3.5rem)] max-w-none object-cover md:-mx-8 md:-mt-8 md:w-[calc(100%+4rem)]"
        />
      )}
      <time
        dateTime={study.publishedAt}
        lang={locale}
        className="inline-flex w-fit rounded-xl bg-paper px-4 py-2 text-sm font-medium text-fg transition-colors duration-300 group-hover:bg-accent-soft"
      >
        {formatShortDate(study.publishedAt, locale)}
      </time>
      <Heading className="mt-6 text-2xl font-bold leading-tight tracking-tight text-ink transition-colors duration-300 group-hover:text-paper">
        <Link
          href={`/estudos-de-caso/${study.slug}`}
          className="after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-brand-dark"
        >
          {study.title}
        </Link>
      </Heading>
      <CaseStudyTags study={study} labels={caseStudies.tags} tone="light" className="mt-4" />
      {/* O resumo ocupa todo o espaço livre até o botão (mais texto nos cartões com mais espaço) e não define a altura
          do cartão: quem define é o cartão mais alto da linha. O fim some num degradê, sem cortar linha no meio à vista. */}
      {/* pointer-events-none: o clique passa para o link do título, que cobre o cartão inteiro. */}
      <div className="pointer-events-none relative mt-4 min-h-20 flex-1">
        <div className="absolute inset-0 overflow-hidden text-base leading-relaxed text-fg-muted transition-colors duration-300 mask-b-from-80% group-hover:text-paper/80">
          <p>{study.description}</p>
          {intro && <p className="mt-3">{intro}</p>}
        </div>
      </div>
      {/* O botão já tem o seu espaço e só aparece (fade) no mouse ou no foco: o cartão não muda de tamanho. */}
      {/* mt-auto: o botão fica no pé do cartão, alinhado entre os cartões da mesma linha. */}
      <div className="pointer-events-none mt-auto pt-6">
        <span
          aria-hidden
          className="inline-flex w-fit translate-y-1 rounded-full bg-paper px-6 py-3 text-sm font-semibold text-ink opacity-0 transition duration-300 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:translate-y-0 motion-reduce:transition-none"
        >
          {caseStudies.readMore}
        </span>
      </div>
    </article>
  );
}
