"use client";

import { ExternalLink, Eye, Pencil, Trash2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { getSupabase } from "@/lib/supabase/client";
import type { CaseStudyRecord, CaseStudyStatus } from "@/lib/supabase/types";
import { adminInput, adminPrimary, adminSecondary } from "./admin-shell";
import { CountTiles } from "./count-tiles";
import { useAdminFeedback } from "./feedback";
import { IconAction, IconActions } from "./icon-action";
import { LanguageStatus } from "./language-tabs";

// en_title: só o título da tradução (en->>title), sem baixar o texto em inglês inteiro.
type Row = Pick<
  CaseStudyRecord,
  "id" | "number" | "slug" | "title" | "status" | "published_at" | "respondent_name" | "location" | "sector" | "revenue"
> & { en_title: string | null };

const statusLabel: Record<CaseStudyStatus, string> = {
  draft: "Rascunho",
  scheduled: "Agendado",
  published: "Publicado",
};

const statusClass: Record<CaseStudyStatus, string> = {
  draft: "bg-bg text-fg-muted",
  scheduled: "bg-accent-soft/60 text-fg",
  published: "bg-ink text-paper",
};

const dateTime = new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeStyle: "short" });

/** #01, #02... (dois dígitos até o 99). */
export const caseNumber = (number: number) => `#${String(number).padStart(2, "0")}`;

/** Estudos de caso de todos os status, numerados, com busca e ações (editar, ver no site, excluir). */
export function CaseStudyList() {
  const [rows, setRows] = useState<Row[]>();
  const [error, setError] = useState<string>();
  const [query, setQuery] = useState("");
  const { confirm, notify } = useAdminFeedback();

  useEffect(() => {
    const supabase = getSupabase();
    if (!supabase) return;
    let active = true;
    supabase
      .from("case_studies")
      .select("id,number,slug,title,status,published_at,respondent_name,location,sector,revenue,en_title:en->>title")
      .order("number", { ascending: true })
      .then(({ data, error: loadError }) => {
        if (!active) return;
        setRows(data ?? []);
        setError(loadError?.message);
      });
    return () => {
      active = false;
    };
  }, []);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase().replace(/^#/, "");
    return (rows ?? []).filter(
      (row) =>
        !q ||
        row.title.toLowerCase().includes(q) ||
        row.slug.includes(q) ||
        String(row.number) === q.replace(/^0+/, "") ||
        row.respondent_name.toLowerCase().includes(q) ||
        row.location.toLowerCase().includes(q),
    );
  }, [rows, query]);

  // Quantos estudos cada responsável respondeu (todos os status).
  const tiles = useMemo(() => {
    const counts = new Map<string, number>();
    for (const row of rows ?? []) {
      const name = row.respondent_name.trim() || "Sem responsável";
      counts.set(name, (counts.get(name) ?? 0) + 1);
    }
    return [...counts].map(([label, count]) => ({ label, count })).sort((a, b) => b.count - a.count || a.label.localeCompare(b.label, "pt-BR"));
  }, [rows]);

  async function remove(row: Row) {
    const ok = await confirm({
      title: "Excluir estudo de caso?",
      description: (
        <>
          <strong className="font-semibold text-fg">{row.title}</strong> sai do site e do admin. Não dá para desfazer.
        </>
      ),
    });
    if (!ok) return;
    const { error: deleteError } = await getSupabase()!.from("case_studies").delete().eq("id", row.id);
    if (deleteError) return notify(`Não foi possível excluir: ${deleteError.message}`, "error");
    setRows((current) => current?.filter((r) => r.id !== row.id));
    notify(`"${row.title}" excluído.`);
  }

  return (
    <section aria-labelledby="admin-case-studies">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 id="admin-case-studies" className="text-3xl font-bold tracking-tight text-ink">
          Estudos de caso
        </h1>
        <div className="flex flex-wrap gap-3">
          <a href="/estudos-de-caso/" target="_blank" rel="noopener" className={adminSecondary}>
            <ExternalLink className="h-4 w-4" aria-hidden />
            Ver estudos
          </a>
          <Link href="/admin/estudos-de-caso/editor/" className={adminPrimary}>
            Novo estudo
          </Link>
        </div>
      </div>

      {rows && <CountTiles label="Estudos por responsável" total={{ label: "Estudos", count: rows.length }} tiles={tiles} />}

      <label className="mt-8 block max-w-sm text-sm font-medium text-fg">
        Buscar
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Número, título, responsável ou local"
          className={adminInput}
        />
      </label>

      {error && (
        <p role="alert" className="mt-6 text-sm font-medium text-brand-dark">
          {error}
        </p>
      )}

      {!rows ? (
        <p className="mt-8 text-sm text-fg-muted">Carregando…</p>
      ) : visible.length === 0 ? (
        <p className="mt-8 text-sm text-fg-muted">Nenhum estudo de caso.</p>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-3xl border border-border bg-surface">
          <table className="w-full min-w-3xl text-left text-sm">
            <thead>
              <tr className="border-b border-border text-fg-muted">
                <th scope="col" className="px-5 py-3 font-semibold">#</th>
                <th scope="col" className="px-5 py-3 font-semibold">Título</th>
                <th scope="col" className="px-5 py-3 font-semibold">Status</th>
                <th scope="col" className="px-5 py-3 font-semibold">Idiomas</th>
                <th scope="col" className="px-5 py-3 font-semibold">Publicação</th>
                <th scope="col" className="px-5 py-3 font-semibold">
                  <span className="sr-only">Ações</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {visible.map((row) => (
                <tr key={row.id}>
                  <td className="px-5 py-4 font-semibold tabular-nums text-fg-muted">{caseNumber(row.number)}</td>
                  <th scope="row" className="px-5 py-4 font-semibold text-ink">
                    {row.title}
                    <span className="mt-0.5 block text-xs font-normal text-fg-muted">
                      {[row.location, row.sector, row.revenue, row.respondent_name].filter(Boolean).join(" · ") || `/estudos-de-caso/${row.slug}/`}
                    </span>
                  </th>
                  <td className="px-5 py-4">
                    <span className={`rounded-md px-2 py-1 text-xs font-semibold ${statusClass[row.status]}`}>{statusLabel[row.status]}</span>
                  </td>
                  <td className="px-5 py-4">
                    <LanguageStatus pt={Boolean(row.title.trim())} en={Boolean(row.en_title)} />
                  </td>
                  <td className="px-5 py-4 text-fg-muted">{row.published_at ? dateTime.format(new Date(row.published_at)) : "—"}</td>
                  <td className="px-5 py-4">
                    <IconActions>
                      <IconAction label="Editar" icon={Pencil} href={`/admin/estudos-de-caso/editor/?id=${row.id}`} />
                      <IconAction label="Prévia" icon={Eye} href={`/admin/estudos-de-caso/previa/?id=${row.id}`} />
                      <IconAction label="Excluir" icon={Trash2} tone="danger" onClick={() => remove(row)} />
                    </IconActions>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
