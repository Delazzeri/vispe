import type { ListName, MetricRange, MetricRow, MetricTotals, MetricUnit, SiteAnalytics } from "./metrics";

// Métricas FICTÍCIAS para o painel /admin/metricas/ da demonstração (não há
// Umami nem Edge Function). Números gerados por uma semente fixa por período:
// a mesma tela a cada visita, sem relação com o tráfego real do site.

const HOUR = 60 * 60 * 1000;
const spans: Record<MetricRange, { hours: number; unit: MetricUnit; base: number }> = {
  "24h": { hours: 24, unit: "hour", base: 9 },
  "7d": { hours: 24 * 7, unit: "day", base: 180 },
  "30d": { hours: 24 * 30, unit: "day", base: 170 },
  "90d": { hours: 24 * 90, unit: "day", base: 160 },
  "12m": { hours: 24 * 365, unit: "month", base: 4800 },
};

function random(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

const rows = (pairs: [string, number][], scale: number): MetricRow[] =>
  pairs.map(([label, share]) => ({ label, value: Math.max(1, Math.round(share * scale)) }));

function lists(visits: number): Record<ListName, MetricRow[]> {
  return {
    pages: rows([["/", 0.42], ["/sobre/", 0.12], ["/blog/", 0.1], ["/materiais/", 0.08], ["/contato/", 0.06], ["/franquia/", 0.05]], visits * 1.8),
    entries: rows([["/", 0.55], ["/blog/", 0.14], ["/materiais/", 0.1], ["/sobre/", 0.06]], visits),
    referrers: rows([["google.com", 0.38], ["instagram.com", 0.16], ["linkedin.com", 0.12], ["youtube.com", 0.05]], visits),
    channels: rows([["organicSearch", 0.4], ["direct", 0.28], ["organicSocial", 0.22], ["referral", 0.06], ["organicVideo", 0.04]], visits),
    countries: rows([["BR", 0.91], ["US", 0.04], ["PT", 0.03]], visits),
    regions: rows([["BR-RS", 0.34], ["BR-SP", 0.26], ["BR-SC", 0.1], ["BR-PR", 0.08], ["BR-RJ", 0.06]], visits),
    cities: rows([["Porto Alegre", 0.24], ["São Paulo", 0.2], ["Florianópolis", 0.07], ["Curitiba", 0.06]], visits),
    devices: rows([["mobile", 0.61], ["desktop", 0.33], ["tablet", 0.06]], visits),
    browsers: rows([["chrome", 0.58], ["ios", 0.22], ["edge-chromium", 0.08], ["firefox", 0.04]], visits),
    os: rows([["Android OS", 0.38], ["iOS", 0.24], ["Windows 10", 0.28], ["Mac OS", 0.1]], visits),
    utmSource: rows([["instagram", 0.1], ["linkedin", 0.06]], visits),
    utmMedium: rows([["social", 0.14], ["email", 0.02]], visits),
    utmCampaign: rows([["exemplo-demo", 0.08]], visits),
    events: rows([["lead", 0.03], ["contact", 0.025], ["application", 0.004]], visits),
    conversionSources: rows([["diagnostico", 0.018], ["whatsapp", 0.025], ["materiais", 0.012]], visits),
  };
}

export function demoAnalytics(range: MetricRange, timezone = "America/Sao_Paulo"): SiteAnalytics {
  const { hours, unit, base } = spans[range];
  const endAt = Math.floor(Date.now() / HOUR) * HOUR + HOUR;
  const startAt = endAt - hours * HOUR;
  const next = random(hours);
  const series: SiteAnalytics["series"] = [];
  const step = unit === "hour" ? HOUR : unit === "day" ? 24 * HOUR : 30 * 24 * HOUR;
  for (let t = startAt; t < endAt; t += step) {
    const visits = Math.round(base * (0.7 + next() * 0.6));
    series.push({ x: new Date(t).toISOString(), visits, pageviews: Math.round(visits * (1.6 + next() * 0.6)) });
  }
  const sum = (key: "visits" | "pageviews") => series.reduce((total, point) => total + point[key], 0);
  const visits = sum("visits");
  const totals: MetricTotals = {
    pageviews: sum("pageviews"),
    visitors: Math.round(visits * 0.82),
    visits,
    bounces: Math.round(visits * 0.46),
    totaltime: Math.round(visits * 74),
  };
  const previous: MetricTotals = {
    pageviews: Math.round(totals.pageviews * 0.88),
    visitors: Math.round(totals.visitors * 0.9),
    visits: Math.round(visits * 0.9),
    bounces: Math.round(totals.bounces * 0.95),
    totaltime: Math.round(totals.totaltime * 0.86),
  };
  return { range, unit, startAt, endAt, timezone, totals, previous, active: 3, series, lists: lists(visits), generatedAt: new Date().toISOString() };
}
