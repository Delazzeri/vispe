import type { CaseStudyRecord, Json } from "@/lib/supabase/types";
import type { CaseStudy, CaseStudyTranslation } from "./types";

/** Colunas lidas pelo site público (o admin lê tudo). */
export const caseStudyColumns =
  "slug,title,excerpt,content_md,cover_image_url,cover_image_alt,respondent_name,respondent_role,sector,location,revenue,solution,meta_title,meta_description,published_at,updated_at,en";

export type PublicCaseStudyRow = Pick<
  CaseStudyRecord,
  | "slug"
  | "location"
  | "revenue"
  | "solution"
  | "title"
  | "excerpt"
  | "content_md"
  | "cover_image_url"
  | "cover_image_alt"
  | "respondent_name"
  | "respondent_role"
  | "sector"
  | "meta_title"
  | "meta_description"
  | "published_at"
  | "updated_at"
  | "en"
>;

function translationFromJson(value: Json | null): CaseStudyTranslation | undefined {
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
    coverAlt: read("coverAlt"),
    respondentRole: read("respondentRole"),
    sector: read("sector"),
    location: read("location"),
    revenue: read("revenue"),
    solution: read("solution"),
    metaTitle: read("metaTitle"),
    metaDescription: read("metaDescription"),
  };
}

export function rowToCaseStudy(row: PublicCaseStudyRow): CaseStudy {
  return {
    slug: row.slug,
    title: row.title,
    description: row.excerpt,
    seoTitle: row.meta_title ?? undefined,
    seoDescription: row.meta_description ?? undefined,
    respondentName: row.respondent_name,
    respondentRole: row.respondent_role,
    sector: row.sector || undefined,
    location: row.location || undefined,
    revenue: row.revenue || undefined,
    solution: row.solution || undefined,
    publishedAt: row.published_at ?? row.updated_at,
    updatedAt: row.updated_at,
    bodyMd: row.content_md,
    coverUrl: row.cover_image_url ?? undefined,
    coverAlt: row.cover_image_alt ?? undefined,
    en: translationFromJson(row.en),
  };
}
