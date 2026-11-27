"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { getSupabase } from "@/lib/supabase/client";
import type { CeoColumnPostRecord, Json } from "@/lib/supabase/types";
import { adminInput, adminPrimary, adminSecondary } from "./admin-shell";
import { useAdminFeedback } from "./feedback";
import { Field } from "./form-parts";
import { translateToEnglish } from "./seo-assistant";

type Draft = {
  id: string;
  title: string;
  excerpt: string;
  bodyMd: string;
  metaTitle: string;
  metaDescription: string;
};

function fromRecord(record: CeoColumnPostRecord): Draft {
  return {
    id: record.id,
    title: record.title,
    excerpt: record.excerpt,
    bodyMd: record.content_md,
    metaTitle: record.meta_title ?? "",
    metaDescription: record.meta_description ?? "",
  };
}

/** Só os campos preenchidos, nos nomes que a tarefa de tradução do seo-assistant usa. */
function translatable({ title, excerpt, bodyMd, metaTitle, metaDescription }: Draft): Record<string, string> {
  const fields = { title, excerpt, bodyMd, metaTitle, metaDescription };
  return Object.fromEntries(
    Object.entries(fields)
      .map(([key, value]): [string, string] => [key, value.trim()])
      .filter(([, value]) => value),
  );
}

/** Corrige um texto enviado pela API. Mudou o texto: o inglês antigo é apagado e a tradução é refeita. */
export function CeoColumnEditor() {
  const id = useSearchParams().get("id");
  const { notify } = useAdminFeedback();
  const [draft, setDraft] = useState<Draft>();
  const [original, setOriginal] = useState("");
  const [missing, setMissing] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const supabase = getSupabase();
    if (!supabase || !id) return;
    let active = true;
    supabase
      .from("ceo_column_posts")
      .select("*")
      .eq("id", id)
      .maybeSingle()
      .then(({ data }) => {
        if (!active) return;
        if (!data) return setMissing(true);
        const loaded = fromRecord(data);
        setDraft(loaded);
        setOriginal(JSON.stringify(translatable(loaded)));
      });
    return () => {
      active = false;
    };
  }, [id]);

  const edit = (patch: Partial<Draft>) => setDraft((current) => current && { ...current, ...patch });

  async function save(event: FormEvent) {
    event.preventDefault();
    const supabase = getSupabase();
    if (!supabase || !draft) return;
    if (!draft.title.trim() || !draft.excerpt.trim() || !draft.bodyMd.trim()) {
      return notify("Preencha o título, o resumo e o texto.", "error");
    }
    const fields = translatable(draft);
    const serialized = JSON.stringify(fields);
    const textChanged = serialized !== original;

    setSaving(true);
    const { data, error } = await supabase
      .from("ceo_column_posts")
      .update({
        title: fields.title,
        excerpt: fields.excerpt,
        content_md: fields.bodyMd,
        meta_title: fields.metaTitle ?? null,
        meta_description: fields.metaDescription ?? null,
        ...(textChanged ? { en: null } : {}),
      })
      .eq("id", draft.id)
      .select("updated_at")
      .single();
    if (error) {
      setSaving(false);
      return notify(`Não foi possível salvar: ${error.message}`, "error");
    }
    if (!textChanged) {
      setSaving(false);
      return notify("Texto salvo.");
    }
    try {
      const translated = await translateToEnglish(fields);
      const update = await supabase
        .from("ceo_column_posts")
        .update({ en: translated as Json })
        .eq("id", draft.id)
        .eq("updated_at", data.updated_at)
        .select("updated_at")
        .single();
      if (update.error) throw new Error(update.error.message);
      setOriginal(serialized);
      notify("Texto salvo e traduzido para o inglês.");
    } catch (problem) {
      const reason = problem instanceof Error ? problem.message : "erro desconhecido";
      notify(`Texto salvo, mas a tradução falhou: ${reason}. Em inglês, ele aparece em português com aviso. Clique em Salvar de novo para tentar outra vez.`, "error");
    }
    setSaving(false);
  }

  if (!id || missing) {
    return (
      <div>
        <p className="text-sm text-fg-muted">Texto não encontrado. Textos novos só entram pela API do assistente do CEO.</p>
        <Link href="/admin/coluna/" className={`${adminSecondary} mt-4`}>
          Voltar à coluna
        </Link>
      </div>
    );
  }
  if (!draft) return <p className="text-sm text-fg-muted">Carregando…</p>;

  return (
    <form onSubmit={save} aria-labelledby="admin-ceo-editor" className="max-w-3xl space-y-5">
      <h1 id="admin-ceo-editor" className="text-3xl font-bold tracking-tight text-ink">
        Corrigir texto da coluna
      </h1>
      <Field label="Título">
        <input value={draft.title} maxLength={160} onChange={(e) => edit({ title: e.target.value })} className={adminInput} />
      </Field>
      <Field label="Resumo">
        <textarea value={draft.excerpt} maxLength={300} rows={3} onChange={(e) => edit({ excerpt: e.target.value })} className={adminInput} />
      </Field>
      <Field label="Texto em Markdown" hint="## e ### para títulos, listas, **negrito**, > destaque e [links](endereço).">
        <textarea value={draft.bodyMd} maxLength={60000} rows={20} onChange={(e) => edit({ bodyMd: e.target.value })} className={adminInput} />
      </Field>
      <Field label="Título no Google (opcional)">
        <input value={draft.metaTitle} maxLength={70} onChange={(e) => edit({ metaTitle: e.target.value })} className={adminInput} />
      </Field>
      <Field label="Descrição no Google (opcional)">
        <textarea value={draft.metaDescription} maxLength={170} rows={2} onChange={(e) => edit({ metaDescription: e.target.value })} className={adminInput} />
      </Field>
      <p className="text-xs text-fg-muted">
        No site original, a versão em inglês é refeita automaticamente quando o texto muda (não disponível na demonstração).
      </p>
      <div className="flex flex-wrap gap-3">
        <button type="submit" disabled={saving} className={adminPrimary}>
          {saving ? "Salvando…" : "Salvar"}
        </button>
        <Link href="/admin/coluna/" className={adminSecondary}>
          Voltar à coluna
        </Link>
      </div>
    </form>
  );
}
