import type { MetadataRoute } from "next";

export const dynamic = "force-static";

// Demonstração de portfólio: o rastreio fica liberado de propósito. Quem tira as
// páginas do índice é o noindex (meta em lib/seo.ts e cabeçalho X-Robots-Tag em
// next.config.ts); com o robots.txt bloqueando, o Google não leria o noindex e
// ainda poderia listar o endereço sem conteúdo.
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/" }] };
}
