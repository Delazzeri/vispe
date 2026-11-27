import { Reveal } from "@/components/motion/reveal";
import { VideoEmbed } from "@/components/ui/video-embed";
import { VideoJsonLd } from "@/components/ui/video-json-ld";
import { useSite } from "@/content/site";

export function Showcase({ id }: { id?: string }) {
  const site = useSite();
  const { title, description, video } = site.showcase;

  return (
    <section id={id} aria-labelledby="showcase-heading" className="bg-bg pt-12 pb-24 md:pt-16 md:pb-32">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <Reveal>
          <h2
            id="showcase-heading"
            className="text-balance text-3xl font-bold tracking-tight text-ink md:text-[48px] md:leading-[48px]"
            style={{ letterSpacing: "-0.05em" }}
          >
            {title}
          </h2>
          <p className="mt-5 text-balance text-lg text-fg-muted">{description}</p>
        </Reveal>
      </div>

      <Reveal delay={0.1} className="mx-auto mt-14 max-w-[1104px] px-6">
        <VideoEmbed youtubeId={video.youtubeId} title={video.title} poster={video.poster} autoplay />
        <VideoJsonLd video={video} description={description} />
      </Reveal>
    </section>
  );
}
