// Texto da Coluna do CEO no formato que as páginas usam (tabela ceo_column_posts).

export type CeoPostTranslation = {
  title: string;
  excerpt: string;
  bodyMd: string;
  metaTitle?: string;
  metaDescription?: string;
};

export type CeoPost = {
  slug: string;
  title: string;
  description: string;
  seoTitle?: string;
  seoDescription?: string;
  author?: string;
  /** Timestamp ISO. */
  publishedAt: string;
  updatedAt?: string;
  bodyMd: string;
  /** Tradução automática; sem ela, /en mostra o português com aviso. */
  en?: CeoPostTranslation;
};
