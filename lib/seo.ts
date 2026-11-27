import type { Metadata } from "next";
import type { Article } from "@/lib/blog/types";
import { brand, getSite } from "@/content/site";
import { localizePath } from "@/i18n/href";
import { defaultLocale, locales, type Locale } from "@/i18n/routing";

const ogLocale: Record<Locale, string> = { "pt-BR": "pt_BR", "en-US": "en_US" };

type SeoInput = {
  title: string;
  description: string;
  locale: Locale;
  /** Caminho interno (pastas em português), ex.: "/sobre". */
  path?: string;
  /**
   * Idioma real do conteúdo, quando difere do da rota (blog: só em português).
   * O canonical aponta para essa versão e não há alternates de idioma.
   */
  contentLocale?: Locale;
  /** Sem imagem, usa a imagem padrão do idioma (app/og.png e app/og-en.png). */
  image?: { url: string; alt: string };
  type?: "website" | "article";
  article?: { publishedTime: string; modifiedTime?: string; authors?: string[] };
};

export function buildMetadata({
  title,
  description,
  locale,
  path = "/",
  contentLocale,
  image,
  type = "website",
  article,
}: SeoInput): Metadata {
  const urlFor = (l: Locale) => new URL(localizePath(path, l), brand.url).toString();
  const canonical = urlFor(contentLocale ?? locale);
  const languages = contentLocale
    ? undefined
    : {
        ...Object.fromEntries(locales.map((l) => [l, urlFor(l)])),
        "x-default": urlFor(defaultLocale),
      };
  const ogImage = image ?? {
    url: locale === defaultLocale ? "/og.png" : "/og-en.png",
    alt: `${brand.name} — ${getSite(locale).tagline}`,
  };
  // Separador "|" no título da aba: "Página | Vispe Capital".
  const fullTitle = `${title} | ${brand.name}`;
  const openGraphBase = {
    title: fullTitle,
    description,
    url: canonical,
    siteName: brand.name,
    locale: ogLocale[locale],
    alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
    images: [{ url: ogImage.url, width: 1200, height: 630, alt: ogImage.alt }],
  };

  return {
    title: fullTitle,
    description,
    alternates: { canonical, languages },
    openGraph:
      type === "article" && article
        ? { ...openGraphBase, type: "article", ...article }
        : { ...openGraphBase, type: "website" },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage.url],
    },
    // Demonstração de portfólio: cópia do site oficial, fora do índice dos buscadores
    // (também pelo cabeçalho X-Robots-Tag em next.config.ts) para não competir com ele.
    robots: {
      index: false,
      follow: false,
      googleBot: { index: false, follow: false, "max-image-preview": "large" },
    },
  };
}

export function organizationJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    // ProfessionalService (tipo de LocalBusiness) leva endereço, e-mail e CNPJ à entidade.
    "@type": ["Organization", "ProfessionalService"],
    name: brand.name,
    url: brand.url,
    logo: new URL("/media/brand/logo-vispe-preto-480.png", brand.url).toString(),
    image: new URL("/og.png", brand.url).toString(),
    description: getSite(locale).tagline,
    email: brand.email,
    taxID: brand.cnpj,
    address: {
      "@type": "PostalAddress",
      streetAddress: brand.address.street,
      addressLocality: brand.address.city,
      addressRegion: brand.address.region,
      postalCode: brand.address.postalCode,
      addressCountry: brand.address.country,
    },
    // Perfis oficiais: ajudam o Google a associar as redes à marca.
    sameAs: Object.entries(brand.social)
      .filter(([network]) => network !== "whatsapp")
      .map(([, url]) => url)
      .filter((url): url is string => Boolean(url)),
    // WhatsApp é canal de atendimento, não perfil: entra como contactPoint.
    ...(brand.social.whatsapp
      ? {
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "customer service",
            availableLanguage: ["Portuguese"],
            url: brand.social.whatsapp,
          },
        }
      : {}),
  };
}

export function websiteJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: brand.name,
    url: new URL(localizePath("/", locale), brand.url).toString(),
    inLanguage: locale,
  };
}

export function breadcrumbJsonLd(items: readonly { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.path, brand.url).toString(),
    })),
  };
}

export function articleJsonLd(post: Article, contentLocale: Locale = defaultLocale) {
  const url = new URL(localizePath(`/blog/${post.slug}`, contentLocale), brand.url).toString();
  const image = post.cover
    ? new URL(post.cover.src, brand.url).toString()
    : new URL(`/blog/${post.slug}/og.png`, brand.url).toString();

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    image: [image],
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    inLanguage: contentLocale,
    mainEntityOfPage: url,
    author: post.author
      ? { "@type": "Person", name: post.author }
      : { "@type": "Organization", name: brand.name, url: brand.url },
    publisher: { "@type": "Organization", name: brand.name, url: brand.url },
  };
}

type VideoContent = { title: string; youtubeId?: string; poster: string; uploadDate: string; duration: string };

/**
 * VideoObject de um vídeo do YouTube tocado na página (poster local + player).
 * `description` é o texto da seção em que o vídeo aparece.
 */
export function videoJsonLd(video: VideoContent, description: string) {
  if (!video.youtubeId) return undefined;
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: video.title,
    description,
    thumbnailUrl: [new URL(video.poster, brand.url).toString()],
    uploadDate: video.uploadDate,
    duration: video.duration,
    embedUrl: `https://www.youtube.com/embed/${video.youtubeId}`,
    contentUrl: `https://www.youtube.com/watch?v=${video.youtubeId}`,
    publisher: { "@type": "Organization", name: brand.name, url: brand.url },
  };
}
