// Tipos do banco escritos à mão a partir de supabase/migrations (0001–0014).
// Depois de criar o projeto, regenerar com:
//   supabase gen types typescript --project-id <ref> > lib/supabase/types.ts

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type ArticleStatus = "draft" | "scheduled" | "published";

type ArticleRow = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content_md: string;
  content_json: Json | null;
  cover_image_url: string | null;
  cover_image_alt: string | null;
  category: string;
  author: string;
  meta_title: string | null;
  meta_description: string | null;
  status: ArticleStatus;
  published_at: string | null;
  tags: string[];
  faq: Json | null;
  /** Tradução para o inglês (0008); ver lib/blog/localize.ts. */
  en: Json | null;
  created_at: string;
  updated_at: string;
};

/** Texto da Coluna do CEO (0014): entra pela API ceo-column. */
type CeoColumnPostRow = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content_md: string;
  meta_title: string | null;
  meta_description: string | null;
  author: string;
  status: "draft" | "published";
  published_at: string | null;
  en: Json | null;
  created_at: string;
  updated_at: string;
};

export type CaseStudyStatus = "draft" | "scheduled" | "published";

type CaseStudyRow = {
  id: string;
  /** Número do estudo no admin (#01, #02...), gerado pelo banco (0016). */
  number: number;
  slug: string;
  title: string;
  excerpt: string;
  content_md: string;
  content_json: Json | null;
  cover_image_url: string | null;
  cover_image_alt: string | null;
  respondent_name: string;
  respondent_role: string;
  sector: string;
  /** Tags de localização e faturamento (0016) e de solução (0017). */
  location: string;
  revenue: string;
  solution: string;
  meta_title: string | null;
  meta_description: string | null;
  status: CaseStudyStatus;
  published_at: string | null;
  en: Json | null;
  created_at: string;
  updated_at: string;
};

export type MaterialStatus = "draft" | "published";

type MaterialRow = {
  id: string;
  slug: string;
  /** Nome em português do formato (espelho de material_formats.name, mantido pelo admin). */
  type: string;
  /** Formato (material_formats.slug, 0009). */
  format: string | null;
  title: string;
  tagline: string;
  headline: string | null;
  description_md: string;
  description_json: Json | null;
  cover_image_url: string | null;
  cover_image_alt: string | null;
  image_url: string | null;
  /** Caminho no bucket privado material-files (só staff e a Edge Function leem). */
  file_path: string | null;
  file_name: string | null;
  file_size: number | null;
  /** Arquivo da versão em inglês (0018), também privado. */
  file_path_en: string | null;
  file_name_en: string | null;
  file_size_en: number | null;
  meta_title: string | null;
  meta_description: string | null;
  faq: Json | null;
  status: MaterialStatus;
  sort_order: number;
  published_at: string | null;
  /** Tradução para o inglês (0008); ver lib/materials/localize.ts. */
  en: Json | null;
  created_at: string;
  updated_at: string;
};

type MaterialFormatRow = {
  slug: string;
  name: string;
  name_en: string;
  sort_order: number;
  created_at: string;
};

type ProfileRow = {
  id: string;
  full_name: string | null;
  role: "admin" | "editor";
  created_at: string;
};

export type LandingPageStatus = "draft" | "published";

/** Landing page do admin (0010); seções e textos em inglês descritos em lib/lp/types.ts. */
type LandingPageRow = {
  id: string;
  slug: string;
  /** Modelo de origem (diagnostico, workshop, ma, superaula). */
  template: string;
  /** Nome interno: lista do admin e aba da planilha. */
  name: string;
  sections: Json;
  meta_title: string | null;
  meta_description: string | null;
  og_image_url: string | null;
  noindex: boolean;
  /** Mensagem do botão de WhatsApp (0011); vazia usa a do site. */
  whatsapp_message: string | null;
  en: Json | null;
  status: LandingPageStatus;
  published_at: string | null;
  created_at: string;
  updated_at: string;
};

export type PopupLayout = "modal" | "corner";
export type PopupLocale = "pt-BR" | "en-US" | "all";
export type PopupPageRule = "all" | "include" | "exclude";
export type PopupDevices = "all" | "desktop" | "mobile";
export type PopupTrigger = "delay" | "scroll" | "exit";

/** Pop-ups do admin (0012). */
type PopupRow = {
  id: string;
  name: string;
  active: boolean;
  starts_at: string | null;
  ends_at: string | null;
  priority: number;
  layout: PopupLayout;
  image_url: string | null;
  image_alt: string;
  image_width: number | null;
  image_height: number | null;
  title: string;
  body: string;
  cta_label: string;
  cta_url: string;
  cta_new_tab: boolean;
  locale: PopupLocale;
  page_rule: PopupPageRule;
  /** Caminhos públicos; "*" no fim inclui as subpáginas. */
  page_paths: string[];
  devices: PopupDevices;
  trigger_type: PopupTrigger;
  /** Segundos (delay) ou % da página (scroll). */
  trigger_value: number;
  max_views: number | null;
  cooldown_hours: number;
  hide_after_click: boolean;
  created_at: string;
  updated_at: string;
};

type PopupDailyStatRow = {
  popup_id: string;
  day: string;
  views: number;
  clicks: number;
  closes: number;
};

export type AuditAction = "insert" | "update" | "delete";

/** Registro de atividades (0013): gravado por triggers, só leitura no admin. */
type AuditLogRow = {
  id: number;
  at: string;
  actor_id: string | null;
  actor_email: string | null;
  action: AuditAction;
  entity: string;
  record_id: string;
  record_label: string;
  changed_fields: string[];
  before: Json | null;
};

export type Database = {
  public: {
    Tables: {
      articles: {
        Row: ArticleRow;
        Insert: Partial<Omit<ArticleRow, "slug" | "title">> & Pick<ArticleRow, "slug" | "title">;
        Update: Partial<ArticleRow>;
        Relationships: [];
      };
      ceo_column_posts: {
        Row: CeoColumnPostRow;
        Insert: never;
        Update: Partial<CeoColumnPostRow>;
        Relationships: [];
      };
      case_studies: {
        Row: CaseStudyRow;
        Insert: Partial<Omit<CaseStudyRow, "slug" | "title">> & Pick<CaseStudyRow, "slug" | "title">;
        Update: Partial<CaseStudyRow>;
        Relationships: [];
      };
      materials: {
        Row: MaterialRow;
        Insert: Partial<Omit<MaterialRow, "slug" | "title">> & Pick<MaterialRow, "slug" | "title">;
        Update: Partial<MaterialRow>;
        Relationships: [
          {
            foreignKeyName: "materials_format_fkey";
            columns: ["format"];
            isOneToOne: false;
            referencedRelation: "material_formats";
            referencedColumns: ["slug"];
          },
        ];
      };
      material_formats: {
        Row: MaterialFormatRow;
        Insert: Partial<Omit<MaterialFormatRow, "slug" | "name">> & Pick<MaterialFormatRow, "slug" | "name">;
        Update: Partial<MaterialFormatRow>;
        Relationships: [];
      };
      landing_pages: {
        Row: LandingPageRow;
        Insert: Partial<Omit<LandingPageRow, "slug" | "name" | "template">> & Pick<LandingPageRow, "slug" | "name" | "template">;
        Update: Partial<LandingPageRow>;
        Relationships: [];
      };
      profiles: {
        Row: ProfileRow;
        Insert: Partial<Omit<ProfileRow, "id">> & Pick<ProfileRow, "id">;
        Update: Partial<ProfileRow>;
        Relationships: [];
      };
      popups: {
        Row: PopupRow;
        Insert: Partial<Omit<PopupRow, "name">> & Pick<PopupRow, "name">;
        Update: Partial<PopupRow>;
        Relationships: [];
      };
      popup_daily_stats: {
        Row: PopupDailyStatRow;
        Insert: never;
        Update: never;
        Relationships: [
          {
            foreignKeyName: "popup_daily_stats_popup_id_fkey";
            columns: ["popup_id"];
            isOneToOne: false;
            referencedRelation: "popups";
            referencedColumns: ["id"];
          },
        ];
      };
      admin_audit_log: {
        Row: AuditLogRow;
        Insert: never;
        Update: never;
        Relationships: [];
      };
    };
    Views: { [_ in never]: never };
    Functions: {
      track_popup: {
        Args: { p_popup: string; p_event: "view" | "click" | "close" };
        Returns: undefined;
      };
    };
    Enums: { [_ in never]: never };
    CompositeTypes: { [_ in never]: never };
  };
};

export type ArticleRecord = ArticleRow;
export type CeoColumnPostRecord = CeoColumnPostRow;
export type CaseStudyRecord = CaseStudyRow;
export type AuditLogRecord = AuditLogRow;
export type MaterialRecord = MaterialRow;
export type MaterialFormatRecord = MaterialFormatRow;
export type LandingPageRecord = LandingPageRow;
export type PopupRecord = PopupRow;
export type PopupDailyStatRecord = PopupDailyStatRow;
