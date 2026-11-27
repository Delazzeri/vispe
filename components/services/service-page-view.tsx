import Image from "next/image";
import { ArrowRight, ChevronRight, Plus } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { CaseStudyCard } from "@/components/case-studies/case-study-card";
import { HeroIntro, HeroIntroItem } from "@/components/sections/hero-intro";
import { HeroScene } from "@/components/sections/hero-scene";
import { LeadSection } from "@/components/sections/lead-section";
import { FinWall } from "@/components/showcase/fin-wall";
import { ServiceWidgets } from "@/components/showcase/widgets/service-widgets";
import { Widget } from "@/components/showcase/widgets/widgets";
import { useFinWall } from "@/content/fin-wall";
import { LocaleLink as Link } from "@/components/ui/locale-link";
import type { LocalizedServicePage, ServicePageLabels } from "@/content/service-pages";
import type { Locale } from "@/i18n/routing";
import type { LocalizedCaseStudy } from "@/lib/case-studies/localize";
import type { PlaylistVideo } from "@/lib/episodes/playlist";
import { ServiceVideos } from "@/components/services/service-videos";
import { cn } from "@/lib/cn";
import { leadAnchor } from "@/lib/lead";

type Props = {
  /** No idioma da página ou, sem tradução, em português (contentLocale). */
  page: LocalizedServicePage;
  labels: ServicePageLabels;
  /** Nome curto do serviço (site.services) para a trilha de navegação. */
  serviceName: string;
  homeLabel: string;
  illustrativeNote: string;
  cases: readonly LocalizedCaseStudy[];
  /** Playlist do serviço lida no build; ausente em en-US ou sem playlist (a faixa some). */
  videos?: { playlistId: string; list: readonly PlaylistVideo[] };
  locale: Locale;
};

// Mesma linguagem da home: títulos centrados de 48px, cards brancos com sombra
// suave, a cena da home no topo e a parede do Fin na seção escura.
const h2Class = "text-balance text-3xl font-bold tracking-tight md:text-[48px] md:leading-[48px]";
const h2Style = { letterSpacing: "-0.05em" };
const shadow = "shadow-[0_1px_2px_rgba(38,38,38,0.04),0_4px_12px_-4px_rgba(38,38,38,0.1)]";
const card = cn("rounded-3xl bg-surface", shadow);
const linkFocus = "rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark";

/** Widgets da parede do Fin que ilustram um item incluído (decorativos), no estilo da parede escura. */
function IncludeWidgets({ ids, offset }: { ids: readonly string[]; offset: number }) {
  const finWall = useFinWall();
  const own = ids.flatMap((id) => finWall.filter((widget) => widget.id === id));
  // Completa com o resto da parede, começando em um ponto diferente em cada card.
  const rest = finWall.filter((widget) => !ids.includes(widget.id) && widget.kind !== "search");
  const filler = [...rest.slice(offset * 5), ...rest.slice(0, offset * 5)].slice(0, 14);
  const widgets = [...own, ...filler];
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute -inset-4 flex flex-wrap content-start justify-center gap-3 opacity-30 max-md:[zoom:0.8]"
    >
      {widgets.map((widget) => (
        <Widget key={widget.id} widget={widget} />
      ))}
    </div>
  );
}

/**
 * Página de um serviço, no formato de uma "home do serviço": cena com as pedras e
 * os widgets do serviço no topo, o que é, para quem é, como funciona (sobre a
 * parede do Fin), o que inclui, comparação, depoimentos, estudos de caso, FAQ e o
 * formulário de diagnóstico. Os JSON-LD ficam com a rota.
 */
export function ServicePageView({
  page,
  labels,
  serviceName,
  homeLabel,
  illustrativeNote,
  cases,
  videos,
  locale,
}: Props) {
  return (
    <>
      {/* lang do texto real: sem tradução, a /en mostra o português. */}
      <div lang={page.contentLocale}>
        {/* Topo: a cena da home (vídeo) atrás do título e do texto. */}
        <section aria-labelledby="service-heading" className="relative isolate overflow-clip bg-bg pt-28 md:pt-32">
          <HeroScene
            softFadeOnMobile
            deferOnMobile
            className="absolute inset-x-0 top-36 -z-10 h-[520px] overflow-hidden md:top-40 md:h-[700px]"
          />
          {/* Véu claro atrás do texto: a cena aparece, mas o parágrafo continua legível. */}
          <div
            aria-hidden
            className="absolute inset-x-0 top-36 -z-10 h-[420px] bg-linear-to-b from-bg/90 via-bg/60 to-transparent md:top-40 md:h-[520px]"
          />

          <HeroIntro className="relative mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
            <HeroIntroItem>
              <nav aria-label="Breadcrumb" lang={locale}>
                <ol className="flex flex-wrap items-center justify-center gap-1 text-xs text-fg-muted">
                  <li>
                    <Link href="/" className={cn(linkFocus, "hover:text-ink")}>
                      {homeLabel}
                    </Link>
                  </li>
                  <li className="flex items-center gap-1">
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden />
                    <Link href="/#servicos" className={cn(linkFocus, "hover:text-ink")}>
                      {labels.breadcrumb}
                    </Link>
                  </li>
                  <li aria-current="page" className="flex items-center gap-1 text-ink">
                    <ChevronRight className="h-3.5 w-3.5 text-fg-muted" aria-hidden />
                    {serviceName}
                  </li>
                </ol>
              </nav>
            </HeroIntroItem>

            {page.contentLocale !== locale && labels.portugueseOnly && (
              <HeroIntroItem>
                <p lang={locale} className="mt-5 rounded-xl bg-accent-soft/40 px-4 py-3 text-sm text-fg">
                  {labels.portugueseOnly}
                </p>
              </HeroIntroItem>
            )}

            <HeroIntroItem>
              <p className="mt-8 flex items-center justify-center gap-2 text-lg font-semibold text-ink md:text-xl">
                <Image src="/media/brand/simbolo-vispe-preto-326.png" alt="" width={24} height={24} className="h-6 w-6" />
                {serviceName}
              </p>
            </HeroIntroItem>

            <HeroIntroItem>
              <h1
                id="service-heading"
                className="mt-3 text-balance text-4xl font-bold tracking-tight text-fg md:text-7xl"
                style={{ letterSpacing: "-0.03em" }}
              >
                {page.title}
              </h1>
            </HeroIntroItem>

            <HeroIntroItem className="max-w-full">
              <p className="mt-5 max-w-2xl text-balance text-lg leading-relaxed text-fg md:text-xl">{page.lead}</p>
            </HeroIntroItem>

            <HeroIntroItem className="w-full sm:w-auto">
              <a
                href={`#${leadAnchor}`}
                lang={locale}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-ink px-7 py-4 text-base font-semibold text-paper transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark sm:inline-flex sm:w-auto sm:text-sm"
              >
                {labels.cta}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
            </HeroIntroItem>
          </HeroIntro>

          {/* Espaço para a cena continuar abaixo do botão; o degradê longo funde com a seção de baixo. */}
          <div aria-hidden className="h-[160px] md:h-[240px]" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-56 bg-linear-to-t from-bg via-bg/80 to-transparent md:h-72" />
        </section>

        {/* O que é: texto à esquerda, os widgets do serviço soltos à direita. */}
        <section aria-labelledby="service-what" className="bg-bg pt-8 pb-24 md:pt-12 md:pb-32">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <h2 id="service-what" className={cn(h2Class, "text-ink")} style={h2Style}>
                {page.whatIs.question}
              </h2>
              {page.whatIs.answer.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={cn(
                    "leading-relaxed",
                    index === 0 ? "mt-8 text-xl font-medium text-ink md:leading-snug" : "mt-5 text-lg text-fg-muted",
                  )}
                >
                  {paragraph}
                </p>
              ))}
            </Reveal>
            <Reveal delay={0.1}>
              <ServiceWidgets slug={page.slug} extra={page.whatIs.widgets} grid className="justify-center" />
              <p lang={locale} className="mt-4 text-center text-2xs text-fg-muted/60">
                {illustrativeNote}
              </p>
            </Reveal>
          </div>
        </section>

        {/* Para quem é: título, frase e botão à esquerda; os sinais como falas do empresário,
            em cards desencontrados (mesmo ritmo dos depoimentos da home). */}
        <section aria-labelledby="service-for-who" className="bg-bg pb-24 md:pb-32">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 px-6 lg:grid-cols-12 lg:gap-16">
            <div className="lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
              <Reveal>
                <h2 id="service-for-who" className={cn(h2Class, "text-ink")} style={h2Style}>
                  {page.forWho.title}
                </h2>
                <p className="mt-6 text-lg leading-relaxed text-fg-muted">{page.forWho.intro}</p>
                <a
                  href={`#${leadAnchor}`}
                  lang={locale}
                  className="mt-8 inline-flex items-center gap-2 rounded-xl bg-ink px-7 py-4 text-sm font-semibold text-paper transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark"
                >
                  {labels.cta}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </a>
              </Reveal>
            </div>
            <ul className="space-y-4 lg:col-span-7">
              {page.forWho.items.map((item, index) => (
                <li key={item} className={cn(index % 2 === 1 && "md:pl-16")}>
                  <Reveal delay={index * 0.06} className={cn(card, "relative p-7 pl-16 md:p-8 md:pl-20")}>
                    <span aria-hidden className="absolute top-5 left-6 text-6xl leading-none font-bold text-brand md:left-7">
                      &ldquo;
                    </span>
                    <p
                      className="text-lg font-semibold leading-snug text-ink md:text-xl"
                      style={{ letterSpacing: "-0.02em" }}
                    >
                      {item}
                    </p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Como funciona: seção escura com a parede do Fin ao fundo e as etapas em vidro. */}
        <section aria-labelledby="service-how" className="relative isolate overflow-clip bg-ink py-24 md:py-32">
          <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center opacity-35">
            <FinWall />
          </div>
          <div aria-hidden className="absolute inset-0 -z-10 bg-radial from-ink/40 via-ink/80 to-ink" />

          <div className="mx-auto max-w-6xl px-6">
            <Reveal>
              <h2 id="service-how" className={cn(h2Class, "mx-auto max-w-3xl text-center text-paper")} style={h2Style}>
                {page.howItWorks.title}
              </h2>
            </Reveal>
            {/* 4 passos em 4 colunas; 5 passos (M&A) numa linha só de 5 no desktop. */}
            <ol
              className={cn(
                "mt-14 grid gap-5 md:grid-cols-2",
                page.howItWorks.steps.length === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4",
              )}
            >
              {page.howItWorks.steps.map((step, index) => (
                <li key={step.title}>
                  <Reveal
                    delay={index * 0.08}
                    className="h-full rounded-3xl border border-paper/10 bg-paper/5 p-7 backdrop-blur-md"
                  >
                    <span
                      aria-hidden
                      className="block text-5xl font-bold text-brand tabular-nums"
                      style={{ letterSpacing: "-0.06em", lineHeight: 1 }}
                    >
                      {index + 1}
                    </span>
                    <h3 className="mt-5 text-xl font-bold text-paper" style={{ letterSpacing: "-0.03em" }}>
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-paper/70">{step.text}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Vídeos da playlist do serviço (só pt-BR), no formato do Equity Talks da home. */}
        {videos && videos.list.length > 0 && (
          <section aria-label={`${labels.videos} ${serviceName}`} className="overflow-hidden bg-bg pt-24 md:pt-32">
            <ServiceVideos videos={videos.list} />
          </section>
        )}

        {/* O que está incluído: cards pretos, cada um com os widgets que mostram o item na prática. */}
        <section aria-labelledby="service-includes" className="bg-bg py-24 md:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal>
              <h2 id="service-includes" className={cn(h2Class, "text-center text-ink")} style={h2Style}>
                {page.includes.title}
              </h2>
            </Reveal>
            <ul className="mt-14 grid gap-5 md:grid-cols-2">
              {page.includes.items.map((item, index) => (
                <li key={item.title}>
                  <Reveal
                    delay={index * 0.06}
                    className="relative isolate flex h-full min-h-72 flex-col justify-end overflow-hidden rounded-3xl bg-ink"
                  >
                    <IncludeWidgets ids={item.widgets} offset={index} />
                    {/* Degradê para o texto ler bem por cima dos widgets. */}
                    <div aria-hidden className="absolute inset-0 bg-linear-to-t from-ink via-ink/80 to-ink/20" />
                    <div className="relative p-8">
                      <h3 className="text-2xl font-bold text-paper" style={{ letterSpacing: "-0.05em" }}>
                        {item.title}
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-paper/70">{item.text}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Comparação: a coluna da Vispe destacada. No celular a tabela rola dentro do card. */}
        <section aria-labelledby="service-compare" className="bg-bg pb-24 md:pb-32">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal>
              <h2 id="service-compare" className={cn(h2Class, "text-center text-ink")} style={h2Style}>
                {page.comparison.title}
              </h2>
            </Reveal>
            <Reveal delay={0.05}>
              <div className={cn(card, "mt-14 overflow-x-auto")}>
                <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                  <thead>
                    <tr>
                      <td className="p-5" />
                      {page.comparison.columns.map((column, index) => (
                        <th
                          key={column}
                          scope="col"
                          className={index === 0 ? "bg-ink p-5 font-semibold text-paper" : "p-5 font-semibold text-ink"}
                        >
                          {column}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {page.comparison.rows.map((row) => (
                      <tr key={row.label} className="border-t border-border">
                        <th scope="row" className="p-5 font-semibold text-ink">
                          {row.label}
                        </th>
                        {row.values.map((value, index) => (
                          <td
                            key={`${row.label}-${index}`}
                            className={index === 0 ? "bg-bg p-5 font-medium text-ink" : "p-5 text-fg-muted"}
                          >
                            {value}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
          </div>
        </section>
      </div>

      <LeadSection layout="wide" />

      <div lang={page.contentLocale}>
        {/* Estudos de caso do serviço (some quando não há nenhum). */}
        {cases.length > 0 && (
          <section aria-labelledby="service-cases" className="bg-bg pb-24 md:pb-32">
            <div className="mx-auto max-w-6xl px-6">
              <Reveal className="text-center">
                <h2 id="service-cases" className={cn(h2Class, "text-ink")} style={h2Style}>
                  {labels.casesTitle}
                </h2>
              </Reveal>
              <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {cases.slice(0, 2).map((study, index) => (
                  <li key={study.slug} className="h-full">
                    <Reveal delay={index * 0.06} className="h-full">
                      <CaseStudyCard study={study} locale={locale} heading="h3" />
                    </Reveal>
                  </li>
                ))}
                <li className="h-full md:col-span-2 lg:col-span-1">
                  <Reveal delay={0.12} className="h-full">
                    <Link
                      href="/estudos-de-caso"
                      lang={locale}
                      className={cn(
                        card,
                        "group flex h-full min-h-64 flex-col items-center justify-center gap-5 p-8 text-center transition-transform hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark",
                      )}
                    >
                      <span className="flex h-20 w-20 items-center justify-center rounded-full bg-ink text-paper transition-colors group-hover:bg-brand group-hover:text-brand-fg">
                        <Plus className="h-9 w-9" strokeWidth={2.5} aria-hidden />
                      </span>
                      <span className="text-lg font-semibold text-ink">{labels.casesMore}</span>
                    </Link>
                  </Reveal>
                </li>
              </ul>
            </div>
          </section>
        )}

        {/* Perguntas frequentes do serviço (FAQPage na rota), no formato do FAQ da home. */}
        <section aria-labelledby="service-faq" className="bg-bg pb-24 md:pb-32">
          <div className="mx-auto max-w-5xl px-6">
            <Reveal>
              <h2 id="service-faq" className={cn(h2Class, "text-center text-ink")} style={h2Style}>
                {labels.faqTitle}
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              {page.faq.map((item, index) => (
                <Reveal key={item.question} delay={index * 0.05}>
                  {/* Mesmo name em todos: abrir um card fecha o que estava aberto. */}
                  <details name="service-faq" className={cn("group rounded-xl bg-surface p-6 open:sm:col-span-2", shadow)}>
                    <summary className="flex cursor-pointer list-none items-start gap-4 text-left text-sm font-semibold text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark">
                      <Plus
                        className="mt-0.5 h-5 w-5 shrink-0 text-brand-dark transition-transform group-open:rotate-45"
                        aria-hidden
                      />
                      {item.question}
                    </summary>
                    <p className="mt-3 pl-9 text-sm leading-relaxed text-fg-muted">{item.answer}</p>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
