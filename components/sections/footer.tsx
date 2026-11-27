import { LocaleLink as Link } from "@/components/ui/locale-link";
import Image from "next/image";
import type { CSSProperties } from "react";
import { HeroScene } from "@/components/sections/hero-scene";
import { SocialLinks } from "@/components/ui/social-links";
import type { Locale } from "@/i18n/routing";
import type { LocalizedArticle } from "@/lib/blog/localize";
import { brand, useSite } from "@/content/site";
import { CookiePreferencesButton } from "@/components/ui/cookie-consent";
import { MotionToggle } from "@/components/ui/motion-toggle";
import { cn } from "@/lib/cn";
import { FooterColumn, footerLinkClass } from "./footer-column";
import { FooterPosts } from "./footer-posts";
import { getServicePage } from "@/content/service-pages";

function FooterSocial() {
  const site = useSite();
  return (
    <div className="mt-6">
      <p className="text-xs font-semibold text-fg-muted">{site.footer.socialLabel}</p>
      <SocialLinks className="mt-3" />
    </div>
  );
}

export function Footer({ posts, locale }: { posts: readonly LocalizedArticle[]; locale: Locale }) {
  const site = useSite();
  const { footer } = site;
  const { company, services, content, contact } = footer.columns;
  const year = new Date().getFullYear();

  return (
    <footer className="overflow-hidden bg-bg">
      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-16 md:pt-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[306px_repeat(4,minmax(0,1fr))] lg:gap-10">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3">
              <Image
                src="/media/brand/simbolo-vispe-preto-326.png"
                alt=""
                width={326}
                height={326}
                className="h-8 w-8"
              />
              <span className="text-base font-semibold text-ink">{brand.name}</span>
            </div>
            <p
              className="mt-4 max-w-xs text-balance text-xl font-bold text-ink first-letter:uppercase"
              style={{ letterSpacing: "-0.04em" }}
            >
              {site.tagline.toLowerCase()}
            </p>
            <p className="mt-3 max-w-xs text-sm leading-5 text-fg-muted">{footer.description}</p>
            <Link
              href={footer.cta.href}
              className="mt-6 inline-flex rounded-lg bg-ink px-4 py-2 text-[13px] font-semibold leading-4 text-paper transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark"
            >
              {footer.cta.label}
            </Link>
            <FooterSocial />
          </div>

          <FooterColumn title={company.title} links={company.links} />
          <FooterColumn
            title={services.title}
            links={site.services.map((service) => ({
              label: services.labels[service.slug] ?? service.name,
              // Página própria do serviço quando existe neste idioma; senão, a seção da home.
              href: getServicePage(service.slug, locale) ? `/servicos/${service.slug}` : services.href,
            }))}
          />
          <FooterPosts
            initial={posts}
            locale={locale}
            labels={{
              title: content.title,
              postsLimit: content.postsLimit,
              moreLabel: content.moreLabel,
              moreHref: content.moreHref,
              caseStudiesLabel: content.caseStudiesLabel,
              caseStudiesHref: content.caseStudiesHref,
            }}
          />
          <FooterColumn title={contact.title} links={contact.links}>
            {/* Dados da empresa: confiança para o visitante e consistência da entidade no Google. */}
            <address className="mt-6 space-y-1 text-xs not-italic leading-5 text-fg-muted">
              <a href={`mailto:${brand.email}`} className={cn(footerLinkClass, "break-all text-xs")}>
                {brand.email}
              </a>
              <p>
                {brand.address.street}, {brand.address.city} - {brand.address.region}, {brand.address.postalCode}
              </p>
              <p>CNPJ {brand.cnpj}</p>
            </address>
          </FooterColumn>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-xs text-fg-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {brand.name}. {footer.rights}
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href={footer.privacy.href} className="rounded-sm transition-colors hover:text-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark">
              {footer.privacy.label}
            </Link>
            <CookiePreferencesButton label={footer.cookiePreferences} className="rounded-sm transition-colors hover:text-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark text-left" />
            <MotionToggle
              labels={{ pause: footer.motionPause, play: footer.motionPlay }}
              className="rounded-sm text-left transition-colors hover:text-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark"
            />
            <a href="#main-content" className="rounded-sm transition-colors hover:text-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark">
              {footer.backToTop}
            </a>
          </div>
        </div>
      </div>

      {/* Cena com o vídeo só abaixo dos menus; o wordmark decorativo aparece
          inteiro na base, e o tamanho acompanha a largura (cqw): no celular ocupa a
          largura toda; do tablet em diante, como na referência. */}
      <div className="relative isolate -mt-16 h-[420px] md:-mt-40 md:h-[640px]">
        <HeroScene
          className="absolute inset-0 -z-10 overflow-hidden"
          src="/media/hero/scene-footer2.mp4"
          preload="metadata"
          lazy
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 mx-auto max-w-[1700px] select-none px-4 pb-6 md:px-6"
          style={{ containerType: "inline-size" }}
        >
          <p
            className="whitespace-nowrap text-center font-bold text-bg text-(length:--wordmark) md:text-(length:--wordmark-md)"
            style={{ "--wordmark": "42cqw", "--wordmark-md": "22cqw", lineHeight: 0.8, letterSpacing: "-0.05em" } as CSSProperties}
          >
            Vispe
          </p>
        </div>
      </div>
    </footer>
  );
}
