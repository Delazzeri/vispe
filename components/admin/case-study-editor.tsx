"use client";

import type { JSONContent } from "@tiptap/react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { optimizeImage } from "@/lib/admin/optimize-image";
import { slugify } from "@/lib/slugify";
import { getSupabase } from "@/lib/supabase/client";
import type { CaseStudyRecord, CaseStudyStatus, Json } from "@/lib/supabase/types";
import { adminInput, adminPrimary, adminSecondary } from "./admin-shell";
import { caseNumber } from "./case-study-list";
import { useAdminFeedback } from "./feedback";
import {
  emptyEnglish,
  EnglishPanel,
  englishFromJson,
  englishToJson,
  hasEnglish,
  useEnglishTranslation,
  type EnglishDraft,
  type EnglishFieldDef,
} from "./english-panel";
import { IconAction, IconUpload } from "./icon-action";
import { ImageUp, Trash2 } from "lucide-react";
import { findLeader, leaders } from "@/content/leaders";
import { Field } from "./form-parts";
import { LanguageTabs, type EditorLanguage } from "./language-tabs";
import { RichTextEditor } from "./rich-text-editor";
import { generateCaseMeta } from "./seo-assistant";

type Draft = {
  id?: string;
  /** Gerado pelo banco ao criar (0016). */
  number?: number;
  title: string;
  slug: string;
  slugTouched: boolean;
  excerpt: string;
  respondentName: string;
  respondentRole: string;
  sector: string;
  location: string;
  revenue: string;
  solution: string;
  coverUrl: string;
  coverAlt: string;
  metaTitle: string;
  metaDescription: string;
  status: CaseStudyStatus;
  /** Data local (datetime-local). */
  publishedAt: string;
  markdown: string;
  json: JSONContent | null;
  en: EnglishDraft;
};

const coverMaxBytes = 3 * 1024 * 1024; // mesmo limite do bucket (0015_case_studies.sql)
const slugPattern = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const reservedSlug = "estudo";

const englishDefs: readonly EnglishFieldDef[] = [
  { key: "title", label: "Title" },
  { key: "excerpt", label: "Summary", hint: "Card da lista, abaixo do título e no Google.", multiline: true },
  { key: "respondentRole", label: "Role of the respondent", hint: "Cargo em inglês, ex.: CEO." },
  { key: "solution", label: "Solution tag", hint: "Ex.: Fundraising, Financial controllership." },
  { key: "location", label: "Location tag", hint: "Estado ou região em inglês." },
  { key: "sector", label: "Sector tag" },
  { key: "revenue", label: "Revenue tag", hint: "Ex.: R$ 300K/month." },
  { key: "metaTitle", label: "Google title (optional)", maxLength: 70 },
  { key: "metaDescription", label: "Google description (optional)", multiline: true, maxLength: 200 },
  { key: "coverAlt", label: "Cover alt text", hint: "Descrição da capa em inglês." },
];
const englishBody = { md: "bodyMd", json: "bodyJson" } as const;

const toLocalInput = (iso: string | null) => {
  if (!iso) return "";
  const date = new Date(iso);
  const offset = date.getTimezoneOffset() * 60_000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 16);
};

const emptyDraft: Draft = {
  title: "",
  slug: "",
  slugTouched: false,
  excerpt: "",
  respondentName: "",
  respondentRole: "",
  sector: "",
  location: "",
  revenue: "",
  solution: "",
  coverUrl: "",
  coverAlt: "",
  metaTitle: "",
  metaDescription: "",
  status: "draft",
  publishedAt: "",
  markdown: "",
  json: null,
  en: emptyEnglish,
};

function rowToDraft(row: CaseStudyRecord): Draft {
  return {
    id: row.id,
    number: row.number,
    title: row.title,
    slug: row.slug,
    slugTouched: true,
    excerpt: row.excerpt,
    respondentName: row.respondent_name,
    respondentRole: row.respondent_role,
    sector: row.sector,
    location: row.location,
    revenue: row.revenue,
    solution: row.solution,
    coverUrl: row.cover_image_url ?? "",
    coverAlt: row.cover_image_alt ?? "",
    metaTitle: row.meta_title ?? "",
    metaDescription: row.meta_description ?? "",
    status: row.status,
    publishedAt: toLocalInput(row.published_at),
    markdown: row.content_md,
    json: (row.content_json as JSONContent | null) ?? null,
    en: englishFromJson(row.en, englishDefs, englishBody),
  };
}

/** Erros de validação antes de salvar (o banco também confere o slug). */
function validate(draft: Draft): string[] {
  const errors: string[] = [];
  if (!draft.title.trim()) errors.push("Preencha o título.");
  if (!slugPattern.test(draft.slug) || draft.slug === reservedSlug)
    errors.push(`Slug inválido: só minúsculas, números e hífens (e não pode ser "${reservedSlug}").`);
  if (!draft.excerpt.trim()) errors.push("Preencha o resumo (aparece no card e no Google).");
  if (!draft.respondentName.trim()) errors.push("Informe quem respondeu.");
  if (!draft.markdown.trim()) errors.push("O texto está vazio.");
  if (draft.coverUrl && !draft.coverAlt.trim()) errors.push("Descreva a capa (texto alternativo).");
  const enStarted = Boolean(draft.en.fields.title?.trim() || draft.en.markdown.trim());
  if (enStarted && !hasEnglish(draft.en)) errors.push("Inglês: preencha título e texto, ou remova a tradução.");
  if (draft.status === "scheduled" && (!draft.publishedAt || new Date(draft.publishedAt) <= new Date()))
    errors.push("Agendado precisa de uma data de publicação no futuro.");
  return errors;
}

/** Criar e editar estudos de caso: /admin/estudos-de-caso/editor/ (novo) ou ?id=<uuid>. */
export function CaseStudyEditor() {
  const id = useSearchParams().get("id");
  const { notify } = useAdminFeedback();
  const [draft, setDraft] = useState<Draft | null>(id ? null : emptyDraft);
  const [loadError, setLoadError] = useState<string>();
  const [errors, setErrors] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [language, setLanguage] = useState<EditorLanguage>("pt");

  // Inglês: tradução automática do que muda na aba Português (ver useEnglishTranslation).
  const translator = useEnglishTranslation({
    source: draft
      ? {
          fields: {
            title: draft.title,
            excerpt: draft.excerpt,
            respondentRole: draft.respondentRole,
            sector: draft.sector,
            location: draft.location,
            revenue: draft.revenue,
            solution: draft.solution,
            metaTitle: draft.metaTitle,
            metaDescription: draft.metaDescription,
            coverAlt: draft.coverAlt,
          },
          markdown: draft.markdown,
          faq: [],
        }
      : null,
    en: draft?.en,
    setEn: (change) => {
      setDirty(true);
      setDraft((current) => (current ? { ...current, en: change(current.en) } : current));
    },
    body: englishBody,
  });

  // Google: título e descrição gerados pela IA quando estão vazios (uma vez por abertura do editor).
  const [metaState, setMetaState] = useState<{ status: "idle" | "generating" | "error"; error?: string }>({ status: "idle" });
  const metaTried = useRef(false);

  const fillMeta = useCallback(async (source: Draft) => {
    setMetaState({ status: "generating" });
    try {
      const meta = await generateCaseMeta({
        title: source.title,
        excerpt: source.excerpt,
        markdown: source.markdown,
        solution: source.solution,
        sector: source.sector,
        location: source.location,
      });
      setDirty(true);
      setDraft((current) => (current ? { ...current, metaTitle: meta.metaTitle, metaDescription: meta.metaDescription } : current));
      setMetaState({ status: "idle" });
    } catch (problem) {
      setMetaState({ status: "error", error: problem instanceof Error ? problem.message : String(problem) });
    }
  }, []);

  const metaEmpty = Boolean(draft && !draft.metaTitle.trim() && !draft.metaDescription.trim());
  const metaReady = Boolean(draft && draft.title.trim() && draft.markdown.trim().length >= 400);
  useEffect(() => {
    if (!draft || !metaEmpty || !metaReady || metaTried.current) return;
    // Espera uma pausa na digitação para não gerar a partir de um texto pela metade.
    const timer = setTimeout(() => {
      metaTried.current = true;
      fillMeta(draft);
    }, 4000);
    return () => clearTimeout(timer);
  }, [draft, metaEmpty, metaReady, fillMeta]);

  useEffect(() => {
    if (!id) return;
    let active = true;
    getSupabase()
      ?.from("case_studies")
      .select("*")
      .eq("id", id)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!active) return;
        if (error || !data) setLoadError(error?.message ?? "Estudo não encontrado.");
        else setDraft(rowToDraft(data));
      });
    return () => {
      active = false;
    };
  }, [id]);

  // Aviso ao sair com alterações não salvas.
  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  if (loadError) return <p className="text-sm font-medium text-brand-dark">{loadError}</p>;
  if (!draft) return <p className="text-sm text-fg-muted">Carregando estudo…</p>;

  const update = (patch: Partial<Draft>) => {
    setDirty(true);
    setDraft((current) => {
      if (!current) return current;
      const next = { ...current, ...patch };
      if (patch.title !== undefined && !current.slugTouched) next.slug = slugify(patch.title);
      return next;
    });
  };

  async function uploadCover(file: File) {
    const supabase = getSupabase();
    if (!supabase || !draft) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) return setErrors(["A capa precisa ser JPG, PNG ou WebP."]);
    if (file.size > coverMaxBytes) return setErrors(["A capa passa de 3 MB."]);
    setUploading(true);
    const image = await optimizeImage(file);
    const path = `covers/${Date.now()}-${draft.slug || "capa"}.${image.extension}`;
    const { error } = await supabase.storage
      .from("case-study-images")
      .upload(path, image.blob, { cacheControl: "31536000", contentType: image.contentType });
    setUploading(false);
    if (error) return setErrors([`Falha no upload: ${error.message}`]);
    const url = supabase.storage.from("case-study-images").getPublicUrl(path).data.publicUrl;
    update({ coverUrl: url });
  }

  async function save(event: FormEvent) {
    event.preventDefault();
    const supabase = getSupabase();
    if (!supabase || !draft) return;
    const problems = validate(draft);
    if (problems.length) return setErrors(problems);
    setErrors([]);

    // Publicado sem data usa a hora de salvar; rascunho guarda a data que já estiver preenchida.
    const publishedAt =
      draft.status === "published"
        ? draft.publishedAt
          ? new Date(draft.publishedAt).toISOString()
          : new Date().toISOString()
        : draft.publishedAt
          ? new Date(draft.publishedAt).toISOString()
          : null;

    const record = {
      excerpt: draft.excerpt.trim(),
      content_md: draft.markdown,
      content_json: (draft.json ?? null) as Json | null,
      cover_image_url: draft.coverUrl || null,
      cover_image_alt: draft.coverAlt.trim() || null,
      respondent_name: draft.respondentName.trim(),
      respondent_role: draft.respondentRole.trim(),
      sector: draft.sector.trim(),
      location: draft.location.trim(),
      revenue: draft.revenue.trim(),
      solution: draft.solution.trim(),
      meta_title: draft.metaTitle.trim() || null,
      meta_description: draft.metaDescription.trim() || null,
      status: draft.status,
      published_at: publishedAt,
      en: englishToJson(draft.en, englishBody, false),
    };

    setSaving(true);
    const result = draft.id
      ? await supabase.from("case_studies").update(record).eq("id", draft.id).select("id").single()
      : await supabase
          .from("case_studies")
          .insert({ ...record, slug: draft.slug, title: draft.title.trim() })
          .select("id,number")
          .single();
    setSaving(false);

    if (result.error) {
      const duplicate = result.error.code === "23505";
      return setErrors([duplicate ? "Já existe um estudo com esse slug." : `Não foi possível salvar: ${result.error.message}`]);
    }
    setDirty(false);
    notify("Estudo de caso salvo.");
    if (!draft.id) {
      const created = result.data as { id: string; number?: number };
      setDraft({ ...draft, id: created.id, number: created.number, publishedAt: toLocalInput(publishedAt) });
      window.history.replaceState(null, "", `/admin/estudos-de-caso/editor/?id=${created.id}`);
    } else {
      setDraft({ ...draft, publishedAt: toLocalInput(publishedAt) });
    }
  }

  return (
    <form onSubmit={save} noValidate>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link href="/admin/estudos-de-caso/" className="text-sm font-medium text-fg-muted hover:text-fg">
            ← Estudos de caso
          </Link>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink">
            {draft.id ? `Editar estudo de caso${draft.number ? ` ${caseNumber(draft.number)}` : ""}` : "Novo estudo de caso"}
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" disabled={saving || uploading} className={adminPrimary}>
            {saving ? "Salvando…" : "Salvar"}
          </button>
          {draft.id && (
            <Link href={`/admin/estudos-de-caso/previa/?id=${draft.id}`} className={adminSecondary}>
              Prévia
            </Link>
          )}
          {draft.id && draft.status === "published" && (
            <a href={`/estudos-de-caso/${draft.slug}/`} target="_blank" rel="noopener" className={adminSecondary}>
              Ver no site
            </a>
          )}
        </div>
      </div>

      {errors.length > 0 && (
        <ul role="alert" className="mt-6 space-y-1 rounded-xl bg-accent-soft/40 px-4 py-3 text-sm font-medium text-fg">
          {errors.map((error) => (
            <li key={error}>{error}</li>
          ))}
        </ul>
      )}

      <LanguageTabs value={language} onChange={setLanguage} englishReady={hasEnglish(draft.en)} translating={translator.translating} />

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-8">
          {language === "en" ? (
            <EnglishPanel
              value={draft.en}
              onChange={(en) => update({ en })}
              defs={englishDefs}
              bodyLabel="Content"
              showFaq={false}
              translator={translator}
            />
          ) : (
            <>
              <Field label="Título">
                <input value={draft.title} onChange={(e) => update({ title: e.target.value })} className={adminInput} required />
              </Field>
              <Field label="Slug (endereço)" hint={`/estudos-de-caso/${draft.slug || "…"}/ · gerado do título até você editar.`}>
                <input
                  value={draft.slug}
                  onChange={(e) => update({ slug: slugify(e.target.value) || e.target.value.toLowerCase(), slugTouched: true })}
                  className={adminInput}
                  required
                />
              </Field>
              <Field label="Resumo" hint="Aparece no card da lista e no Google.">
                <textarea value={draft.excerpt} onChange={(e) => update({ excerpt: e.target.value })} rows={3} maxLength={300} className={adminInput} />
              </Field>
              <Field label="Texto" hint="Use títulos, listas e negrito. Quem respondeu aparece no topo do estudo.">
                <div className="rounded-2xl border border-border bg-surface p-4">
                  <RichTextEditor
                    initialJson={draft.json}
                    initialMarkdown={draft.markdown}
                    onChange={({ markdown, json }) => update({ markdown, json })}
                  />
                </div>
              </Field>
            </>
          )}
        </div>

        <aside className="space-y-5 lg:col-span-4" aria-label="Dados do estudo">
          {language === "pt" && (
            <div className="rounded-2xl border border-border bg-surface p-5 space-y-4">
              <p className="text-sm font-semibold text-fg">Quem respondeu</p>
              <Field label="Nome" hint="Líderes da Vispe (lista no código: content/leaders.ts). O nome vira link para o LinkedIn no site.">
                <select
                  value={draft.respondentName}
                  onChange={(e) => {
                    const leader = findLeader(e.target.value);
                    update({ respondentName: e.target.value, ...(leader ? { respondentRole: leader.role } : {}) });
                  }}
                  className={adminInput}
                >
                  <option value="">Escolha quem respondeu</option>
                  {leaders.map((leader) => (
                    <option key={leader.name} value={leader.name}>
                      {leader.name}
                    </option>
                  ))}
                  {/* Autor salvo que não é mais líder: aparece para ser trocado (o site já não mostra o nome). */}
                  {draft.respondentName && !findLeader(draft.respondentName) && (
                    <option value={draft.respondentName}>{draft.respondentName} (não está mais na equipe)</option>
                  )}
                </select>
              </Field>
              <Field label="Cargo" hint="Ex.: CEO, Sócio, Diretor financeiro.">
                <input value={draft.respondentRole} onChange={(e) => update({ respondentRole: e.target.value })} className={adminInput} />
              </Field>
            </div>
          )}

          {language === "pt" && (
            <div className="rounded-2xl border border-border bg-surface p-5 space-y-4">
              <div>
                <p className="text-sm font-semibold text-fg">Tags</p>
                <p className="mt-1 text-xs text-fg-muted">Aparecem no card e no topo do estudo, junto com quem respondeu. Vazias não aparecem.</p>
              </div>
              <Field label="Solução" hint="Serviço da Vispe no caso, ex.: Valuation, M&A (sell-side).">
                <input value={draft.solution} onChange={(e) => update({ solution: e.target.value })} className={adminInput} />
              </Field>
              <Field label="Localização" hint="Estado ou região do cliente, ex.: Minas Gerais.">
                <input value={draft.location} onChange={(e) => update({ location: e.target.value })} className={adminInput} />
              </Field>
              <Field label="Setor">
                <input value={draft.sector} onChange={(e) => update({ sector: e.target.value })} className={adminInput} />
              </Field>
              <Field label="Faturamento" hint="Ex.: R$ 300 mil/mês.">
                <input value={draft.revenue} onChange={(e) => update({ revenue: e.target.value })} className={adminInput} />
              </Field>
            </div>
          )}

          <div className="rounded-2xl border border-border bg-surface p-5 space-y-4">
            <p className="text-sm font-semibold text-fg">Publicação</p>
            <Field label="Situação">
              <select value={draft.status} onChange={(e) => update({ status: e.target.value as CaseStudyStatus })} className={adminInput}>
                <option value="draft">Rascunho</option>
                <option value="scheduled">Agendado</option>
                <option value="published">Publicado</option>
              </select>
            </Field>
            <Field label="Data de publicação" hint="Obrigatória para agendar. Publicado sem data usa a hora de salvar.">
              <input type="datetime-local" value={draft.publishedAt} onChange={(e) => update({ publishedAt: e.target.value })} className={adminInput} />
            </Field>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-5 space-y-4">
            <div>
              <p className="text-sm font-semibold text-fg">Capa</p>
              <p className="mt-1 text-xs text-fg-muted">A mesma capa vale para o site em português e em inglês.</p>
            </div>
            {draft.coverUrl && (
              // Prévia simples do admin (o site usa next/image nas páginas públicas).
              // eslint-disable-next-line @next/next/no-img-element
              <img src={draft.coverUrl} alt="" className="aspect-video w-full rounded-2xl object-cover" />
            )}
            <div className="flex gap-1">
              <IconUpload
                label={draft.coverUrl ? "Trocar capa" : "Enviar capa"}
                icon={ImageUp}
                accept="image/jpeg,image/png,image/webp"
                busy={uploading}
                onFile={(file) => uploadCover(file)}
              />
              {draft.coverUrl && (
                <IconAction label="Remover capa" icon={Trash2} tone="danger" onClick={() => update({ coverUrl: "", coverAlt: "" })} />
              )}
            </div>
            <p className="text-xs text-fg-muted">JPG, PNG ou WebP até 3 MB, na proporção 16:9 (1920×1080 ideal).</p>
            {draft.coverUrl && (
              <Field label="Texto alternativo da capa">
                <input value={draft.coverAlt} onChange={(e) => update({ coverAlt: e.target.value })} className={adminInput} />
              </Field>
            )}
          </div>

          {language === "pt" && (
            <div className="rounded-2xl border border-border bg-surface p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-semibold text-fg">Google</p>
                <button
                  type="button"
                  onClick={() => fillMeta(draft)}
                  disabled={!metaReady || metaState.status === "generating"}
                  className="text-sm font-medium text-fg-muted underline disabled:no-underline disabled:opacity-50"
                >
                  {metaState.status === "generating" ? "Gerando…" : metaEmpty ? "Gerar com IA" : "Gerar de novo"}
                </button>
              </div>
              <p className="text-xs text-fg-muted">
                {metaState.status === "error"
                  ? `Não foi possível gerar: ${metaState.error}`
                  : metaReady
                    ? "Preenchido pela IA a partir do estudo quando estiver vazio. Pode editar à vontade."
                    : "Escreva o título e o texto: a IA preenche estes campos sozinha."}
              </p>
              <Field label="Título no Google">
                <input value={draft.metaTitle} maxLength={70} onChange={(e) => update({ metaTitle: e.target.value })} className={adminInput} />
              </Field>
              <Field label="Descrição no Google">
                <textarea value={draft.metaDescription} maxLength={170} rows={3} onChange={(e) => update({ metaDescription: e.target.value })} className={adminInput} />
              </Field>
            </div>
          )}
        </aside>
      </div>
    </form>
  );
}
