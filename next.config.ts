import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

// Demonstração de portfólio hospedada na Vercel (Next.js nativo). As páginas
// continuam pré-renderizadas no build; as URLs de idioma (/sobre/, /en/about/)
// saem do proxy do next-intl (proxy.ts). Sem banco, API ou funções próprias:
// os dados vêm de content/demo (lib/demo/database.ts).
const nextConfig: NextConfig = {
  trailingSlash: true,
  // O loader escolhe a versão por largura já gerada em public/ (nomes "-1600.webp";
  // manifesto em lib/image-variants.json, gerado por scripts/image-manifest.mjs).
  images: { loader: "custom", loaderFile: "./lib/image-loader.ts" },
  // app/global-not-found.tsx: 404 da marca para qualquer URL inexistente.
  experimental: { globalNotFound: true },
  async headers() {
    // Cópia do site oficial: fora do índice dos buscadores (ver também lib/seo.ts e app/robots.ts).
    return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
};

export default withNextIntl(nextConfig);
