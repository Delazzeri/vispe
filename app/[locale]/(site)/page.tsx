import { setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/sections/hero";
import { TrustBar } from "@/components/sections/trust-bar";
import { FeatureChips } from "@/components/sections/feature-chips";
import { CategoryBlocks } from "@/components/sections/category-blocks";
import { Showcase } from "@/components/sections/showcase";
import { Testimonials } from "@/components/sections/testimonials";
import { Fin } from "@/components/sections/fin";
import { ImageCarousel } from "@/components/sections/image-carousel";
import { ServicePillars } from "@/components/sections/service-pillars";
import { Blog } from "@/components/sections/blog";
import { FAQ } from "@/components/sections/faq";
import { LeadSection } from "@/components/sections/lead-section";
import { localizeArticle, toCard } from "@/lib/blog/localize";
import { listArticles } from "@/lib/blog/source";
import { listEpisodes } from "@/lib/episodes/youtube";
import { resolveLocale } from "@/i18n/routing";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale);
  // Os episódios do Equity Talks são em português: a faixa só aparece no site em pt-BR.
  const showEpisodes = resolveLocale(locale) === "pt-BR";
  return (
    <>
      <Hero id="hero" />
      <TrustBar />
      <FeatureChips id="solucoes" />
      <CategoryBlocks id="servicos" />
      <Showcase id="como-trabalhamos" />
      <Testimonials id="depoimentos" />
      <Fin id="fin" />
      {showEpisodes && <ImageCarousel episodes={await listEpisodes()} />}
      <ServicePillars id="equity" />
      {/* Destino de todos os CTAs de diagnóstico (#diagnostico). */}
      <LeadSection />
      <Blog
        id="blog"
        locale={resolveLocale(locale)}
        posts={(await listArticles()).map((article) => toCard(localizeArticle(article, resolveLocale(locale))))}
      />
      <FAQ id="faq" />
    </>
  );
}
