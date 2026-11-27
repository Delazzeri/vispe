import type { Locale } from "@/i18n/routing";
import type { CeoPost } from "./types";

/** Texto no idioma da página + em qual idioma o conteúdo de fato está. */
export type LocalizedCeoPost = CeoPost & { contentLocale: Locale };

/** Em /en, usa a tradução; sem ela, devolve o português (a página mostra o aviso e o canonical aponta para o pt). */
export function localizeCeoPost(post: CeoPost, locale: Locale): LocalizedCeoPost {
  const en = post.en;
  if (locale !== "en-US" || !en) return { ...post, contentLocale: "pt-BR" };
  return {
    ...post,
    title: en.title,
    description: en.excerpt || post.description,
    seoTitle: en.metaTitle,
    seoDescription: en.metaDescription,
    bodyMd: en.bodyMd,
    contentLocale: "en-US",
  };
}
