import { ArrowUpRight } from "lucide-react";
import { useLocale } from "next-intl";
import { Reveal } from "@/components/motion/reveal";
import { ServiceWidgets } from "@/components/showcase/widgets/service-widgets";
import { LocaleLink as Link } from "@/components/ui/locale-link";
import { getServicePage } from "@/content/service-pages";
import { useSite } from "@/content/site";
import { resolveLocale } from "@/i18n/routing";
import { cn } from "@/lib/cn";

export function CategoryBlocks({ id }: { id?: string }) {
  const site = useSite();
  const locale = resolveLocale(useLocale());
  const { title, description } = site.categoryBlocks;

  return (
    <section id={id} aria-labelledby="category-blocks-heading" className="bg-bg pt-24 pb-12 md:pt-32 md:pb-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <h2
              id="category-blocks-heading"
              className="text-balance text-3xl font-bold tracking-tight text-ink md:text-[48px] md:leading-[48px]"
              style={{ letterSpacing: "-0.05em" }}
            >
              {title}
            </h2>
          </Reveal>

          <Reveal delay={0.05}>
            <p className="mt-5 text-balance text-lg text-fg-muted">{description}</p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {site.services.map((service, index) => {
            // Página própria do serviço (content/service-pages.ts), quando existe neste idioma.
            const page = getServicePage(service.slug, locale);
            return (
              <Reveal key={service.slug} delay={index * 0.06}>
                <article
                  className={cn(
                    "h-full rounded-3xl bg-surface p-8 shadow-[0_1px_3px_rgba(38,38,38,0.08),0_10px_28px_-8px_rgba(38,38,38,0.2)]",
                    // Card inteiro clicável: o link do título se estica por cima do card (after:inset-0)
                    // e os widgets interativos ficam acima dele (.card-link em globals.css).
                    page &&
                      "card-link group/service relative transition-shadow duration-300 has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-brand-dark has-[a:focus-visible]:ring-offset-4 has-[a:focus-visible]:ring-offset-bg hover:shadow-[0_2px_6px_rgba(38,38,38,0.1),0_20px_44px_-12px_rgba(38,38,38,0.32)]",
                  )}
                >
                  <div className="flex items-start justify-between gap-4">
                    {/* Tipografia medida no título/resumo das categorias da referência: 24/24 e 16/22.4, preto. */}
                    <h3 className="text-2xl leading-6 font-bold text-ink" style={{ letterSpacing: "-0.05em" }}>
                      {page ? (
                        <Link
                          href={`/servicos/${service.slug}`}
                          className="rounded-3xl outline-none after:absolute after:inset-0 after:rounded-3xl"
                        >
                          {service.name}
                          <span className="sr-only">: {site.ui.serviceMore}</span>
                        </Link>
                      ) : (
                        service.name
                      )}
                    </h3>
                    {page && (
                      <span
                        aria-hidden
                        className="-mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border text-ink transition-colors duration-300 group-hover/service:border-brand group-hover/service:bg-brand group-hover/service:text-brand-fg"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    )}
                  </div>
                  <p className="mt-3 text-base text-ink" style={{ lineHeight: 1.4 }}>
                    {service.description}
                  </p>
                  <p className="mt-3 text-base text-ink" style={{ lineHeight: 1.4 }}>
                    {site.ui.includes} {service.includes.join(", ")}
                  </p>
                  <ServiceWidgets slug={service.slug} className="mt-6" />
                </article>
              </Reveal>
            );
          })}
        </div>
        <p className="mt-6 text-center text-2xs text-fg-muted/60">{site.ui.illustrativeValues}</p>
      </div>
    </section>
  );
}
