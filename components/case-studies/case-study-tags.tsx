import { Banknote, Briefcase, Building2, CircleUserRound, MapPin, type LucideIcon } from "lucide-react";
import { findLeader } from "@/content/leaders";
import { cn } from "@/lib/cn";
import type { CaseStudy } from "@/lib/case-studies/types";

type TagLabels = { label: string; solution: string; location: string; sector: string; revenue: string; respondent: string };

type Props = {
  study: Pick<CaseStudy, "solution" | "location" | "sector" | "revenue" | "respondentName" | "respondentRole">;
  labels: TagLabels;
  /** "light": sobre o cartão cinza/preto da lista; "dark": sobre o cabeçalho escuro do estudo. */
  tone: "light" | "dark";
  /** Nome do autor com link para o LinkedIn (só na página do estudo: o cartão da lista já é um link). */
  linkRespondent?: boolean;
  className?: string;
};

/**
 * Tags do estudo: solução, localização, setor, faturamento e responsável. Tags vazias não aparecem.
 * O responsável só aparece se ainda for um líder da Vispe (content/leaders.ts).
 */
export function CaseStudyTags({ study, labels, tone, linkRespondent, className }: Props) {
  const leader = findLeader(study.respondentName);
  const respondent = leader ? [leader.name, study.respondentRole].filter(Boolean).join(", ") : undefined;
  const tags: { key: string; icon: LucideIcon; label: string; value?: string; href?: string }[] = [
    { key: "solution", icon: Briefcase, label: labels.solution, value: study.solution },
    { key: "location", icon: MapPin, label: labels.location, value: study.location },
    { key: "sector", icon: Building2, label: labels.sector, value: study.sector },
    { key: "revenue", icon: Banknote, label: labels.revenue, value: study.revenue },
    {
      key: "respondent",
      icon: CircleUserRound,
      label: labels.respondent,
      value: respondent,
      href: linkRespondent ? leader?.linkedin : undefined,
    },
  ];
  const visible = tags.filter((tag) => tag.value);
  if (!visible.length) return null;

  const tagClass = cn(
    "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium",
    tone === "light" ? "bg-paper text-fg" : "bg-paper/10 text-paper",
  );

  return (
    <ul aria-label={labels.label} className={cn("flex flex-wrap gap-2", className)}>
      {visible.map(({ key, icon: Icon, label, value, href }) => (
        <li key={key}>
          {href ? (
            <a
              href={href}
              target="_blank"
              rel="noopener"
              className={cn(
                tagClass,
                "underline-offset-2 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand",
              )}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden />
              <span className="sr-only">{label}: </span>
              {value}
              <span className="sr-only"> (LinkedIn)</span>
            </a>
          ) : (
            <span className={tagClass}>
              <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden />
              <span className="sr-only">{label}: </span>
              {value}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
