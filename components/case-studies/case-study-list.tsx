"use client";

import { useEffect, useState } from "react";
import { useSite } from "@/content/site";
import type { Locale } from "@/i18n/routing";
import { localizeCaseStudy, type LocalizedCaseStudy } from "@/lib/case-studies/localize";
import { caseStudyColumns, rowToCaseStudy } from "@/lib/case-studies/rows";
import { getSupabase } from "@/lib/supabase/client";
import { CaseStudyCard } from "./case-study-card";

/** Lista de /estudos-de-caso: começa com os estudos do build e, depois do mount, troca pela lista atual do Supabase. */
export function CaseStudyList({ initial, locale }: { initial: readonly LocalizedCaseStudy[]; locale: Locale }) {
  const { caseStudies } = useSite();
  const [studies, setStudies] = useState(initial);

  useEffect(() => {
    const supabase = getSupabase();
    if (!supabase) return;
    let active = true;
    supabase
      .from("case_studies")
      .select(caseStudyColumns)
      .in("status", ["published", "scheduled"])
      .lte("published_at", new Date().toISOString())
      .order("published_at", { ascending: false })
      .then(({ data, error }) => {
        if (active && !error && data) setStudies(data.map((row) => localizeCaseStudy(rowToCaseStudy(row), locale)));
      });
    return () => {
      active = false;
    };
  }, [locale]);

  if (studies.length === 0) return <p className="text-center text-base text-fg-muted">{caseStudies.empty}</p>;

  return (
    <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {studies.map((study) => (
        <li key={study.slug} className="flex">
          <CaseStudyCard study={study} locale={locale} />
        </li>
      ))}
    </ul>
  );
}
