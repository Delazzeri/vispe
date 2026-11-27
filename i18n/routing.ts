import { defineRouting } from "next-intl/routing";

export const locales = ["pt-BR", "en-US"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "pt-BR";

/** Prefixo de URL por idioma (o padrão, pt-BR, fica sem prefixo). */
export const localePrefixes: Partial<Record<Locale, string>> = { "en-US": "/en" };

/**
 * Português na raiz (sem prefixo) e inglês em /en, com caminhos traduzidos.
 * As chaves de `pathnames` são as pastas reais em app/[locale]/(site).
 * Sem detecção automática: o idioma vem só da URL (e do seletor de bandeira).
 */
export const routing = defineRouting({
  locales,
  defaultLocale,
  localePrefix: { mode: "as-needed", prefixes: localePrefixes },
  localeDetection: false,
  localeCookie: false,
  pathnames: {
    "/": "/",
    "/sobre": { "pt-BR": "/sobre", "en-US": "/about" },
    "/contato": { "pt-BR": "/contato", "en-US": "/contact" },
    "/trabalhe-conosco": { "pt-BR": "/trabalhe-conosco", "en-US": "/careers" },
    "/franquia": { "pt-BR": "/franquia", "en-US": "/franchise" },
    "/franquia/comercial": { "pt-BR": "/franquia/comercial", "en-US": "/franchise/commercial" },
    "/franquia/financeira": { "pt-BR": "/franquia/financeira", "en-US": "/franchise/financial" },
    "/materiais": { "pt-BR": "/materiais", "en-US": "/free-materials" },
    "/politica-de-privacidade": { "pt-BR": "/politica-de-privacidade", "en-US": "/privacy-policy" },
    // Página única dos materiais publicados depois do último build (lê o slug da URL).
    "/materiais/item": { "pt-BR": "/materiais/item", "en-US": "/free-materials/item" },
    "/materiais/[slug]": { "pt-BR": "/materiais/[slug]", "en-US": "/free-materials/[slug]" },
    "/coluna-do-ceo": { "pt-BR": "/coluna-do-ceo", "en-US": "/ceo-column" },
    "/estudos-de-caso": { "pt-BR": "/estudos-de-caso", "en-US": "/case-studies" },
    // Página única dos estudos publicados depois do último build (lê o slug da URL).
    "/estudos-de-caso/estudo": { "pt-BR": "/estudos-de-caso/estudo", "en-US": "/case-studies/estudo" },
    "/estudos-de-caso/[slug]": { "pt-BR": "/estudos-de-caso/[slug]", "en-US": "/case-studies/[slug]" },
    // Página única dos textos publicados depois do último build (lê o slug da URL).
    "/coluna-do-ceo/texto": { "pt-BR": "/coluna-do-ceo/texto", "en-US": "/ceo-column/texto" },
    "/coluna-do-ceo/[slug]": { "pt-BR": "/coluna-do-ceo/[slug]", "en-US": "/ceo-column/[slug]" },
    // Páginas por serviço (content/service-pages.ts); só existem no idioma que tem texto.
    "/servicos/[slug]": { "pt-BR": "/servicos/[slug]", "en-US": "/services/[slug]" },
    "/blog": "/blog",
    // Página única dos posts publicados depois do último build (lê o slug da URL).
    "/blog/post": "/blog/post",
    "/blog/[slug]": "/blog/[slug]",
    // Landing pages do admin (app/[locale]/(lp)): mesmo caminho nos dois idiomas, sem página de índice.
    "/lp": "/lp",
    // Página única das LPs publicadas depois do último build (lê o slug da URL).
    "/lp/pagina": "/lp/pagina",
    "/lp/[slug]": "/lp/[slug]",
  },
});

/**
 * Cookie gravado pelo seletor de idioma: com ele, o .htaccess não manda mais o
 * visitante para /en pelo idioma do navegador (a escolha manual vence).
 */
export const localeCookie = "vispe_lang";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Valida o segmento [locale] da rota (o layout já barra valores inválidos). */
export function resolveLocale(value: string): Locale {
  return isLocale(value) ? value : defaultLocale;
}
