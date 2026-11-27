import { buildQuery } from "@/lib/supabase/build-query";
import { getSupabase } from "@/lib/supabase/client";
import { ceoPostColumns, rowToCeoPost } from "./rows";
import type { CeoPost } from "./types";

// Textos usados no build (páginas pré-renderizadas e sitemap): os publicados
// do banco de demonstração (content/demo).

let cached: Promise<readonly CeoPost[]> | undefined;

async function load(): Promise<readonly CeoPost[]> {
  const supabase = getSupabase();
  const rows = await buildQuery("Coluna do CEO", () =>
    supabase
      .from("ceo_column_posts")
      .select(ceoPostColumns)
      .eq("status", "published")
      .lte("published_at", new Date().toISOString())
      .order("published_at", { ascending: false }),
  );
  return rows.map(rowToCeoPost);
}

/** Publicados, do mais recente para o mais antigo. */
export function listCeoPosts(): Promise<readonly CeoPost[]> {
  cached ??= load();
  return cached;
}

export async function getCeoPost(slug: string): Promise<CeoPost | undefined> {
  return (await listCeoPosts()).find((post) => post.slug === slug);
}
