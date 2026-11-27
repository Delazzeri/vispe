import playlists from "@/content/demo/playlists.json";

// Vídeos de uma playlist do YouTube para o carrossel das páginas de serviço
// (content/service-pages.ts, campo playlistId). Como os episódios da home,
// a lista está salva em content/demo/playlists.json nesta demonstração.

export type PlaylistVideo = {
  /** Id do vídeo no YouTube. */
  id: string;
  /** Título sem o sufixo de série ("| M&A", "| Equity"...). */
  title: string;
};

const byPlaylist: Record<string, PlaylistVideo[] | undefined> = playlists;

export async function listPlaylistVideos(playlistId: string): Promise<PlaylistVideo[]> {
  return byPlaylist[playlistId] ?? [];
}
