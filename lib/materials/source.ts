import { buildQuery } from "@/lib/supabase/build-query";
import { getSupabase } from "@/lib/supabase/client";
import { publicMaterialColumns, rowToMaterial } from "./rows";
import type { MaterialItem } from "./types";

// Materiais usados no build (catálogo, páginas pré-renderizadas, sitemap): os
// publicados da tabela materials do banco de demonstração (content/demo).

let cached: Promise<readonly MaterialItem[]> | undefined;

async function load(): Promise<readonly MaterialItem[]> {
  const supabase = getSupabase();
  const rows = await buildQuery("materiais", () =>
    supabase
      .from("materials")
      .select(publicMaterialColumns)
      .eq("status", "published")
      .order("sort_order", { ascending: false })
      .order("published_at", { ascending: false }),
  );
  return rows.map(rowToMaterial);
}

/** Publicados, na ordem do admin. */
export function listMaterials(): Promise<readonly MaterialItem[]> {
  cached ??= load();
  return cached;
}

export async function getMaterialItem(slug: string): Promise<MaterialItem | undefined> {
  return (await listMaterials()).find((material) => material.slug === slug);
}
