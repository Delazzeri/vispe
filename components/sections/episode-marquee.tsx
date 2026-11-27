"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { Marquee } from "@/components/motion/marquee";
import { episodeThumbnail, episodeUrl, type Episode } from "@/lib/episodes/youtube";
import { useSite } from "@/content/site";
import { format } from "@/content/types";
import { cn } from "@/lib/cn";

const cardClass =
  "group/episode relative block aspect-video shrink-0 overflow-hidden rounded-3xl bg-ink shadow-[0_1px_2px_rgba(38,38,38,0.04),0_4px_12px_-4px_rgba(38,38,38,0.1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark focus-visible:ring-offset-4";

/** Largura do card: "large" na home; "small" nas páginas de serviço. */
const cardWidth = { large: "w-[75vw] md:w-[720px]", small: "w-[60vw] md:w-[440px]" } as const;
const thumbSizes = { large: "(min-width: 768px) 720px, 75vw", small: "(min-width: 768px) 440px, 60vw" } as const;
export type VideoCardSize = keyof typeof cardWidth;

/** Capa do episódio: a thumbnail do próprio vídeo no YouTube (a faixa só existe no site em pt-BR). */
function EpisodeThumb({ id, size }: { id: string; size: VideoCardSize }) {
  return (
    <Image
      src={episodeThumbnail(id)}
      alt=""
      width={1280}
      height={720}
      sizes={thumbSizes[size]}
      className="h-full w-full object-cover transition-transform duration-500 group-hover/episode:scale-105"
    />
  );
}

function EpisodeCard({ episode }: { episode: Episode }) {
  const { ui } = useSite();
  const label = format(ui.episodeLabel, { number: episode.number, title: episode.title });
  return <VideoCard id={episode.id} label={label} />;
}

/** Card de um vídeo do YouTube (capa + play no hover), usado também nas páginas de serviço. */
export function VideoCard({ id, label, size = "large" }: { id: string; label: string; size?: VideoCardSize }) {
  const { ui } = useSite();

  return (
    <a
      href={episodeUrl(id)}
      target="_blank"
      rel="noopener"
      aria-label={`${label} (${ui.episodeWatch})`}
      className={cn(cardClass, cardWidth[size])}
    >
      <EpisodeThumb id={id} size={size} />
      {/* Botão de play que aparece no hover/foco. */}
      <span
        aria-hidden
        className="absolute inset-0 flex items-center justify-center bg-ink/0 transition-colors group-hover/episode:bg-ink/30 group-focus-visible/episode:bg-ink/30"
      >
        <span className="flex h-16 w-16 scale-90 items-center justify-center rounded-full bg-brand text-brand-fg opacity-0 transition duration-300 group-hover/episode:scale-100 group-hover/episode:opacity-100 group-focus-visible/episode:scale-100 group-focus-visible/episode:opacity-100">
          <Play className="ml-1 h-7 w-7 fill-current" />
        </span>
      </span>
    </a>
  );
}

/** Faixa de episódios (lista salva em content/demo/episodes.json). */
export function EpisodeMarquee({ episodes }: { episodes: Episode[] }) {
  // ~75px/s em qualquer quantidade de episódios (120s com 12).
  return (
    <Marquee speed={episodes.length * 10}>
      {episodes.map((episode) => (
        <EpisodeCard key={episode.id} episode={episode} />
      ))}
    </Marquee>
  );
}
