import { videoJsonLd } from "@/lib/seo";

/** Dados do vídeo para o Google (VideoObject). Nada é renderizado na tela. */
export function VideoJsonLd({ video, description }: { video: Parameters<typeof videoJsonLd>[0]; description: string }) {
  const data = videoJsonLd(video, description);
  if (!data) return null;
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
