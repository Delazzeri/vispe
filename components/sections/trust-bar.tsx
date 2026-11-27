import { Reveal } from "@/components/motion/reveal";
import { useSite } from "@/content/site";
import { AwardSeal } from "./award-seal";

export function TrustBar({ id }: { id?: string }) {
  const site = useSite();
  const last = site.awards.length - 1;

  return (
    <section id={id} aria-label={site.ui.resultsLabel} className="relative z-10 bg-bg pb-10 pt-6 md:pb-12 md:pt-8">
      <ul className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-x-10 gap-y-6 px-6 md:gap-x-16">
        {site.awards.map((award, index) => (
          <li key={award.src}>
            <Reveal delay={index * 0.06}>
              {/* Data e fonte de cada número no balão do selo (hover, foco ou toque). */}
              <AwardSeal {...award} align={index === 0 ? "start" : index === last ? "end" : "center"} />
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
