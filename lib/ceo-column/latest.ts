import type { Locale } from "@/i18n/routing";
import { getSupabase } from "@/lib/supabase/client";

/** Só o que a aba lateral mostra: não traz o corpo dos textos. */
export type CeoTabItem = {
  slug: string;
  title: string;
  author: string;
  publishedAt: string;
  contentLocale: Locale;
};

const TAB_ITEMS = 3;

/** Textos mais recentes, lidos no navegador: um texto novo aparece na aba sem novo build. */
export async function fetchCeoTabItems(locale: Locale): Promise<CeoTabItem[]> {
  const supabase = getSupabase();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("ceo_column_posts")
    .select("slug,title,author,published_at,title_en:en->>title")
    .eq("status", "published")
    .lte("published_at", new Date().toISOString())
    .order("published_at", { ascending: false })
    .limit(TAB_ITEMS);
  if (error || !data) return [];
  return data.map((row) => {
    const english = locale === "en-US" && row.title_en ? row.title_en : undefined;
    return {
      slug: row.slug,
      title: english ?? row.title,
      author: row.author,
      publishedAt: row.published_at ?? "",
      contentLocale: english ? "en-US" : "pt-BR",
    };
  });
}
