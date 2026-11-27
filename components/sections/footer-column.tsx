import type { ReactNode } from "react";
import { LocaleLink as Link } from "@/components/ui/locale-link";
import { cn } from "@/lib/cn";

// Coluna de links do rodapé. Sem "use client": serve ao rodapé (servidor) e à
// coluna de posts que se atualiza no navegador (footer-posts.tsx).

export const footerLinkClass =
  "text-sm text-ink transition-colors hover:text-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark rounded-sm";
const headingClass = "text-base font-bold text-ink";

/**
 * `lang` marca links cujo texto está em outro idioma (títulos do blog, só pt-BR).
 * `clamp` corta o texto em 2 linhas com reticências (o título completo fica no `title`).
 */
export type FooterLink = { label: string; href: string; lang?: string; clamp?: boolean };

export function FooterColumn({
  title,
  links,
  children,
}: {
  title: string;
  links: readonly FooterLink[];
  children?: ReactNode;
}) {
  return (
    <nav aria-label={title}>
      <p className={headingClass}>{title}</p>
      <ul className="mt-4 space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            {link.href.startsWith("/") ? (
              <Link
                href={link.href}
                lang={link.lang}
                title={link.clamp ? link.label : undefined}
                className={cn(footerLinkClass, link.clamp && "line-clamp-2")}
              >
                {link.label}
              </Link>
            ) : (
              <a href={link.href} className={footerLinkClass}>
                {link.label}
              </a>
            )}
          </li>
        ))}
      </ul>
      {children}
    </nav>
  );
}
