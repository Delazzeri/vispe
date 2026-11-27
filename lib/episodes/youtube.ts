import episodes from "@/content/demo/episodes.json";

// Episódios do Equity Talks (carrossel da home). No site original vêm da
// playlist do YouTube no build e são atualizados no navegador por uma Edge
// Function; nesta demonstração, a lista está salva em content/demo/episodes.json.
// As thumbnails e os links continuam os do YouTube.

export type Episode = {
  /** Id do vídeo no YouTube. */
  id: string;
  /** Número do "EquityTalks 0XX" no título do vídeo. */
  number: number;
  /** Título do vídeo, sem o sufixo "| EquityTalks 0XX". */
  title: string;
  publishedAt: string;
};

export const episodeThumbnail = (id: string) => `https://i.ytimg.com/vi_webp/${id}/maxresdefault.webp`;
export const episodeUrl = (id: string) => `https://youtu.be/${id}`;

export async function listEpisodes(): Promise<Episode[]> {
  return episodes;
}
