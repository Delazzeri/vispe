"use client";

import { NextIntlClientProvider } from "next-intl";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { CaseStudyCard } from "@/components/case-studies/case-study-card";
import { CaseStudyView } from "@/components/case-studies/case-study-view";
import { localizeCaseStudy } from "@/lib/case-studies/localize";
import { rowToCaseStudy } from "@/lib/case-studies/rows";
import type { CaseStudy } from "@/lib/case-studies/types";
import { getSupabase } from "@/lib/supabase/client";
import type { CaseStudyRecord } from "@/lib/supabase/types";
import { adminSecondary } from "./admin-shell";
import { caseNumber } from "./case-study-list";
import { LanguageTabs, type EditorLanguage } from "./language-tabs";

/** Prévia de um estudo em qualquer status (rascunho incluso), com o layout do site: /admin/estudos-de-caso/previa/?id=. */
export function CaseStudyPreview() {
  const id = useSearchParams().get("id");
  const [record, setRecord] = useState<CaseStudyRecord>();
  const [error, setError] = useState<string>();
  const [language, setLanguage] = useState<EditorLanguage>("pt");

  useEffect(() => {
    if (!id) return;
    let active = true;
    getSupabase()
      ?.from("case_studies")
      .select("*")
      .eq("id", id)
      .maybeSingle()
      .then(({ data, error: loadError }) => {
        if (!active) return;
        if (loadError || !data) setError(loadError?.message ?? "Estudo não encontrado.");
        else setRecord(data);
      });
    return () => {
      active = false;
    };
  }, [id]);

  if (!id) return <p className="text-sm text-fg-muted">Abra a prévia pela lista de estudos de caso.</p>;
  if (error) return <p className="text-sm font-medium text-brand-dark">{error}</p>;
  if (!record) return <p className="text-sm text-fg-muted">Carregando prévia…</p>;

  // Rascunho ainda sem data: a prévia usa a data de hoje só para mostrar o layout.
  const study: CaseStudy = rowToCaseStudy({ ...record, published_at: record.published_at ?? new Date().toISOString() });
  const locale = language === "en" ? "en-US" : "pt-BR";
  const localized = localizeCaseStudy(study, locale);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link href="/admin/estudos-de-caso/" className="text-sm font-medium text-fg-muted hover:text-fg">
            ← Estudos de caso
          </Link>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink">Prévia do estudo {caseNumber(record.number)}</h1>
          <p className="mt-1 text-sm text-fg-muted">
            {record.status === "published" ? "Publicado." : "Ainda não está no site."} A prévia mostra como o estudo fica para o visitante.
          </p>
        </div>
        <Link href={`/admin/estudos-de-caso/editor/?id=${record.id}`} className={adminSecondary}>
          Editar
        </Link>
      </div>

      <LanguageTabs value={language} onChange={setLanguage} englishReady={Boolean(study.en)} translating={false} />

      {/* O admin fica fora das rotas com idioma: o provedor dá ao card o idioma da aba escolhida. */}
      <NextIntlClientProvider locale={locale} messages={{}} timeZone="America/Sao_Paulo">
        <h2 className="mt-10 text-sm font-semibold text-fg-muted">Card na lista</h2>
        {/* Na prévia o card não navega: a página pública de um rascunho não existe. */}
        <div className="mt-4 max-w-sm" onClickCapture={(event) => event.preventDefault()}>
          <CaseStudyCard study={localized} locale={locale} heading="h3" />
        </div>

        <h2 className="mt-12 text-sm font-semibold text-fg-muted">Página do estudo</h2>
        <div className="mt-4 rounded-3xl bg-bg py-8">
          <CaseStudyView study={localized} locale={locale} preview />
        </div>
      </NextIntlClientProvider>
    </div>
  );
}
