import { SocialLogo, type SocialNetwork } from "@/components/ui/social-links";

/** Perfis pessoais do CEO (não são as redes da empresa, que ficam em content/brand.ts). */
const profiles: { network: SocialNetwork; label: string; href: string }[] = [
  { network: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/pabloconstantino/" },
  { network: "instagram", label: "Instagram", href: "https://www.instagram.com/pablorconstantino/" },
];

/** Chamada para seguir o CEO nas redes: faixa discreta no fim do texto, com ícones redondos. */
export function CeoSocialCta({ title, text }: { title: string; text: string }) {
  return (
    <section aria-labelledby="ceo-follow-heading" className="mt-20 flex flex-col gap-8 border-t border-border pt-10 md:flex-row md:items-center md:justify-between">
      <div>
        <h2 id="ceo-follow-heading" className="text-xl font-bold tracking-tight text-ink">
          {title}
        </h2>
        <p className="mt-2 text-base text-fg-muted">{text}</p>
      </div>
      <ul className="flex gap-5">
        {profiles.map((profile) => (
          <li key={profile.network}>
            <a
              href={profile.href}
              target="_blank"
              rel="noopener"
              aria-label={profile.label}
              title={profile.label}
              className="group inline-flex rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark focus-visible:ring-offset-2"
            >
              <SocialLogo network={profile.network} tone="light" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
