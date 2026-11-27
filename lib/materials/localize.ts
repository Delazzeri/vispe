import type { Locale } from "@/i18n/routing";
import type { MaterialItem } from "./types";

/** Material no idioma da página + em qual idioma o conteúdo de fato está. */
export type LocalizedMaterial = MaterialItem & { contentLocale: Locale };

/** Em /en, usa a tradução salva no admin; sem ela, devolve o português (com aviso na página). */
export function localizeMaterial(material: MaterialItem, locale: Locale): LocalizedMaterial {
  const en = material.en;
  if (locale !== "en-US") return { ...material, contentLocale: "pt-BR" };
  // O nome do formato é da interface (filtro do catálogo): em /en vai em inglês mesmo sem tradução.
  const type = material.typeEn || en?.type || material.type;
  if (!en) return { ...material, type, contentLocale: "pt-BR" };
  return {
    ...material,
    type,
    title: en.title,
    tagline: en.tagline || material.tagline,
    headline: en.headline,
    descriptionMd: en.descriptionMd,
    seoTitle: en.metaTitle,
    seoDescription: en.metaDescription,
    faq: en.faq,
    cover: en.coverUrl
      ? { src: en.coverUrl, alt: en.coverAlt ?? material.cover?.alt ?? "" }
      : material.cover
        ? { ...material.cover, alt: en.coverAlt ?? material.cover.alt }
        : undefined,
    contentLocale: "en-US",
  };
}
