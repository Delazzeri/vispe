import type { CeoColumnPostRecord, Json } from "@/lib/supabase/types";
import type { CeoPost, CeoPostTranslation } from "./types";

/** Colunas lidas pelo site público (o admin lê tudo). */
export const ceoPostColumns = "slug,title,excerpt,content_md,author,meta_title,meta_description,published_at,updated_at,en";

export type PublicCeoPostRow = Pick<
  CeoColumnPostRecord,
  "slug" | "title" | "excerpt" | "content_md" | "author" | "meta_title" | "meta_description" | "published_at" | "updated_at" | "en"
>;

function translationFromJson(value: Json | null): CeoPostTranslation | undefined {
  if (!value || typeof value !== "object" || Array.isArray(value)) return undefined;
  const read = (key: string) => {
    const field = value[key];
    return typeof field === "string" && field ? field : undefined;
  };
  const title = read("title");
  const bodyMd = read("bodyMd");
  if (!title || !bodyMd) return undefined;
  return {
    title,
    bodyMd,
    excerpt: read("excerpt") ?? "",
    metaTitle: read("metaTitle"),
    metaDescription: read("metaDescription"),
  };
}

export function rowToCeoPost(row: PublicCeoPostRow): CeoPost {
  return {
    slug: row.slug,
    title: row.title,
    description: row.excerpt,
    seoTitle: row.meta_title ?? undefined,
    seoDescription: row.meta_description ?? undefined,
    author: row.author || undefined,
    publishedAt: row.published_at ?? row.updated_at,
    updatedAt: row.updated_at,
    bodyMd: row.content_md,
    en: translationFromJson(row.en),
  };
}
