import { buildQuery } from "@/lib/supabase/build-query";
import { getSupabase } from "@/lib/supabase/client";
import { caseStudyColumns, rowToCaseStudy } from "./rows";
import type { CaseStudy } from "./types";

// Estudos usados no build (páginas pré-renderizadas e sitemap): os publicados
// do banco de demonstração (content/demo).

let cached: Promise<readonly CaseStudy[]> | undefined;

async function load(): Promise<readonly CaseStudy[]> {
  const supabase = getSupabase();
  const rows = await buildQuery("Estudos de caso", () =>
    supabase
      .from("case_studies")
      .select(caseStudyColumns)
      .in("status", ["published", "scheduled"])
      .lte("published_at", new Date().toISOString())
      .order("published_at", { ascending: false }),
  );
  return rows.map(rowToCaseStudy);
}

/** Publicados, do mais recente para o mais antigo. */
export function listCaseStudies(): Promise<readonly CaseStudy[]> {
  cached ??= load();
  return cached;
}

export async function getCaseStudy(slug: string): Promise<CaseStudy | undefined> {
  return (await listCaseStudies()).find((study) => study.slug === slug);
}
