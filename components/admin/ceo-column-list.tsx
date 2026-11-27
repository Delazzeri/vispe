"use client";

import { EyeOff, Globe, Pencil, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { formatArticleDate } from "@/lib/blog/markdown";
import { getSupabase } from "@/lib/supabase/client";
import type { CeoColumnPostRecord } from "@/lib/supabase/types";
import { useAdminFeedback } from "./feedback";
import { IconAction, IconActions } from "./icon-action";

type Row = Pick<CeoColumnPostRecord, "id" | "slug" | "title" | "status" | "published_at" | "en">;

/** Textos enviados pela API, em qualquer estado, com as ações de corrigir, tirar do ar e excluir. */
export function CeoColumnList() {
  const [rows, setRows] = useState<Row[]>();
  const [error, setError] = useState<string>();
  const { confirm, notify } = useAdminFeedback();

  useEffect(() => {
    const supabase = getSupabase();
    if (!supabase) return;
    let active = true;
    supabase
      .from("ceo_column_posts")
      .select("id,slug,title,status,published_at,en")
      .order("created_at", { ascending: false })
      .then(({ data, error: loadError }) => {
        if (!active) return;
        setRows(data ?? []);
        setError(loadError?.message);
      });
    return () => {
      active = false;
    };
  }, []);

  async function toggle(row: Row) {
    const supabase = getSupabase();
    if (!supabase) return;
    const status = row.status === "published" ? "draft" : "published";
    const published_at = row.published_at ?? new Date().toISOString();
    const { error: updateError } = await supabase.from("ceo_column_posts").update({ status, published_at }).eq("id", row.id);
    if (updateError) return notify(`Não foi possível alterar: ${updateError.message}`, "error");
    setRows((current) => current?.map((r) => (r.id === row.id ? { ...r, status, published_at } : r)));
    notify(status === "draft" ? `"${row.title}" saiu da aba e da lista da coluna.` : `"${row.title}" publicado.`);
  }

  async function remove(row: Row) {
    const ok = await confirm({
      title: "Excluir texto?",
      description: (
        <>
          <strong className="font-semibold text-fg">{row.title}</strong> será apagado da coluna. Não dá para desfazer pelo site. Para só
          tirar do ar, use Despublicar.
        </>
      ),
    });
    if (!ok) return;
    const supabase = getSupabase();
    if (!supabase) return;
    const { error: deleteError } = await supabase.from("ceo_column_posts").delete().eq("id", row.id);
    if (deleteError) return notify(`Não foi possível excluir: ${deleteError.message}`, "error");
    setRows((current) => current?.filter((r) => r.id !== row.id));
    notify(`"${row.title}" excluído.`);
  }

  return (
    <section aria-labelledby="admin-ceo-column">
      <h1 id="admin-ceo-column" className="text-3xl font-bold tracking-tight text-ink">
        Coluna do CEO
      </h1>
      <p className="mt-1 max-w-2xl text-sm text-fg-muted">
        No site original, os textos novos chegam pela API do assistente do CEO. A aba lateral e a lista mudam na hora; a página de um
        texto já publicado mostra a versão original da demonstração.
      </p>

      {error && (
        <p role="alert" className="mt-6 text-sm font-medium text-brand-dark">
          {error}
        </p>
      )}

      {!rows ? (
        <p className="mt-8 text-sm text-fg-muted">Carregando…</p>
      ) : rows.length === 0 ? (
        <p className="mt-8 text-sm text-fg-muted">Nenhum texto ainda.</p>
      ) : (
        <div className="mt-8 overflow-x-auto rounded-3xl border border-border bg-surface">
          <table className="w-full min-w-3xl text-left text-sm">
            <thead>
              <tr className="border-b border-border text-fg-muted">
                <th scope="col" className="px-5 py-3 font-semibold">Texto</th>
                <th scope="col" className="px-5 py-3 font-semibold">Situação</th>
                <th scope="col" className="px-5 py-3 font-semibold">Publicação</th>
                <th scope="col" className="px-5 py-3 font-semibold">
                  <span className="sr-only">Ações</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.map((row) => (
                <tr key={row.id}>
                  <th scope="row" className="px-5 py-4 font-semibold text-ink">
                    {row.title}
                    <span className="mt-0.5 block text-xs font-normal text-fg-muted">
                      /{row.slug}/ · {row.en ? "com inglês" : "sem inglês"}
                    </span>
                  </th>
                  <td className="px-5 py-4">
                    <span className={`rounded-md px-2 py-1 text-xs font-semibold ${row.status === "published" ? "bg-ink text-paper" : "bg-bg text-fg-muted"}`}>
                      {row.status === "published" ? "Publicado" : "Rascunho"}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-fg-muted">{row.published_at ? formatArticleDate(row.published_at) : "—"}</td>
                  <td className="px-5 py-4">
                    <IconActions>
                      <IconAction label="Corrigir" icon={Pencil} href={`/admin/coluna/editor/?id=${row.id}`} />
                      <IconAction
                        label={row.status === "published" ? "Despublicar" : "Publicar"}
                        icon={row.status === "published" ? EyeOff : Globe}
                        onClick={() => toggle(row)}
                      />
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
