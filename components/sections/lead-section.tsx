import { LeadForm } from "@/components/sections/lead-form";
import { Reveal } from "@/components/motion/reveal";
import { SocialLinks } from "@/components/ui/social-links";
import { getSite, useSite } from "@/content/site";
import { resolveLocale } from "@/i18n/routing";
import { leadAnchor, notSureInterest } from "@/lib/lead";
import { cn } from "@/lib/cn";
import { useLocale } from "next-intl";

/**
 * Formulário de diagnóstico (todos os CTAs levam para cá). Na home é uma
 * seção com h2; na página /contato, o título vira o h1 da página.
 */
/**
 * layout "split" (padrão, home): texto à esquerda e formulário à direita.
 * "wide" (páginas de serviço): texto em cima e o formulário na largura toda, mais horizontal.
 */
const cardClass =
  "relative rounded-3xl bg-surface shadow-[0_1px_2px_rgba(38,38,38,0.04),0_4px_12px_-4px_rgba(38,38,38,0.1)]";
const headingClass = "text-balance text-3xl font-bold tracking-tight text-ink md:text-[48px] md:leading-[48px]";
const headingStyle = { letterSpacing: "-0.05em" };

export function LeadSection({
  id = leadAnchor,
  headingLevel = "h2",
  layout = "split",
}: {
  id?: string;
  headingLevel?: "h1" | "h2";
  layout?: "split" | "wide";
}) {
  const wide = layout === "wide";
  const site = useSite();
  const locale = resolveLocale(useLocale());
  const { contact } = site;
  const Heading = headingLevel;
  const interests = [
    // Serviços: rótulo no idioma da página, valor em português (a planilha fica igual nos dois idiomas).
    ...site.servicePillars.map((pillar) => {
      const pt = getSite("pt-BR").servicePillars.find((item) => item.slug === pillar.slug) ?? pillar;
      return {
        value: pillar.slug,
        label: pillar.name,
        services: pillar.includes.map((label, index) => ({ value: pt.includes[index] ?? label, label })),
      };
    }),
    { value: notSureInterest, label: contact.form.notSure },
  ];

  const form = (
    <LeadForm
      locale={locale}
      copy={contact.form}
      messages={contact.messages}
      interests={interests}
      fallback={<SocialLinks />}
      wide={wide}
    />
  );

  return (
    <section id={id} aria-labelledby="lead-heading" className="relative bg-bg py-24 md:py-32">
      {/* Âncoras "#diagnostico-<pilar>": os CTAs dos pilares rolam até aqui já com o interesse marcado. */}
      {site.servicePillars.map((pillar) => (
        <span key={pillar.slug} id={`${leadAnchor}-${pillar.slug}`} className="absolute top-0 scroll-mt-24" aria-hidden />
      ))}

      {wide ? (
        // Páginas de serviço: uma caixa só, com o título no topo e o formulário largo.
        <div className="mx-auto max-w-6xl px-6">
          <div className={cn(cardClass, "p-6 md:p-10")}>
            {/* Só o título: o formulário já explica o resto. */}
            <Reveal className="border-b border-border pb-8 md:pb-10">
              <Heading id="lead-heading" className={headingClass} style={headingStyle}>
                {contact.title}
              </Heading>
            </Reveal>
            <div className="mt-8 md:mt-10">{form}</div>
          </div>
        </div>
      ) : (
        <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-12 md:gap-10">
          {/* Texto acompanha o formulário na rolagem (desktop). */}
          <Reveal className="md:sticky md:top-28 md:col-span-5 md:self-start">
            <Heading id="lead-heading" className={headingClass} style={headingStyle}>
              {contact.title}
            </Heading>
            <p className="mt-5 text-balance text-lg font-medium text-fg">{contact.subtitle}</p>
            <p className="mt-3 text-base leading-relaxed text-fg-muted">{contact.description}</p>
          </Reveal>

          <div className={cn(cardClass, "p-6 md:col-span-7 md:p-8")}>{form}</div>
        </div>
      )}
    </section>
  );
}
