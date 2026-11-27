// Dados da marca que não mudam com o idioma.

/**
 * Endereço da demonstração (canonical, sitemap, Open Graph, JSON-LD), lido no build:
 * NEXT_PUBLIC_SITE_URL (domínio próprio, opcional) ou o domínio de produção que a
 * Vercel injeta sozinha; fora da Vercel, localhost.
 */
const vercelHost = process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || (vercelHost ? `https://${vercelHost}` : "http://localhost:3000")
).replace(/\/+$/, "");

export const brand = {
  name: "Vispe Capital",
  url: siteUrl,
  email: "contato@example.com",
  cnpj: "31.526.112/0001-04",
  address: {
    street: "R. Adolfo Inácio de Barcelos, 1003 - Centro",
    city: "Gravataí",
    region: "RS",
    postalCode: "94035-360",
    country: "BR",
  },
  social: {
    instagram: "https://www.instagram.com/vispecapital",
    facebook: "https://www.facebook.com/vispecapital/",
    linkedin: "https://www.linkedin.com/company/vispe-capital/",
    // Link do programa sem os parâmetros de rastreio do compartilhamento.
    spotify: "https://open.spotify.com/show/09f6Lx4ckx7sltGudSAu92",
    youtube: "https://www.youtube.com/@vispecapital",
    // Demonstração: sem número (o wa.me abre o WhatsApp só com a mensagem, para o visitante escolher o contato).
    whatsapp: "https://wa.me/" as string | undefined,
  },
} as const;

/** Link do WhatsApp oficial com uma mensagem já escrita (o visitante só envia). */
export function whatsappLink(message: string): string | undefined {
  return brand.social.whatsapp ? `${brand.social.whatsapp}?text=${encodeURIComponent(message)}` : undefined;
}
