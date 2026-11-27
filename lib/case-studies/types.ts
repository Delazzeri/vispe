// Estudo de caso no formato que as páginas usam (tabela case_studies).

export type CaseStudyTranslation = {
  title: string;
  excerpt: string;
  bodyMd: string;
  coverAlt?: string;
  respondentRole?: string;
  sector?: string;
  location?: string;
  revenue?: string;
  solution?: string;
  metaTitle?: string;
  metaDescription?: string;
};

export type CaseStudy = {
  slug: string;
  title: string;
  description: string;
  seoTitle?: string;
  seoDescription?: string;
  /** Quem respondeu (líder da Vispe). */
  respondentName: string;
  respondentRole: string;
  /** Tags do estudo: solução da Vispe, setor, localização (estado ou região) e faturamento do cliente. */
  solution?: string;
  sector?: string;
  location?: string;
  revenue?: string;
  /** Timestamp ISO. */
  publishedAt: string;
  updatedAt?: string;
  bodyMd: string;
  coverUrl?: string;
  coverAlt?: string;
  /** Tradução automática; sem ela, /en mostra o português com aviso. */
  en?: CaseStudyTranslation;
};
