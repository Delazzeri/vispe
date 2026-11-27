import { Marquee } from "@/components/motion/marquee";
import { VideoCard } from "@/components/sections/episode-marquee";
import type { PlaylistVideo } from "@/lib/episodes/playlist";

/**
 * Faixa de vídeos da playlist do serviço, no mesmo formato do Equity Talks da home
 * (lista salva em content/demo/playlists.json).
 */
export function ServiceVideos({ videos }: { videos: readonly PlaylistVideo[] }) {
  if (!videos.length) return null;

  // Cards menores que os da home (440px); ~75px/s, a mesma velocidade da faixa da home.
  return (
    <Marquee speed={videos.length * 6}>
      {videos.map((video) => (
        <VideoCard key={video.id} id={video.id} label={video.title} size="small" />
      ))}
    </Marquee>
  );
}
