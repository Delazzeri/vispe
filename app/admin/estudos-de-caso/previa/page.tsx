import { Suspense } from "react";
import { AuthGuard } from "@/components/admin/auth-guard";
import { CaseStudyPreview } from "@/components/admin/case-study-preview";

export const metadata = { title: "Prévia do estudo de caso" };

// Página estática única: o estudo vem de ?id= (funciona também para rascunhos, pela sessão do admin).
export default function AdminCaseStudyPreviewPage() {
  return (
    <AuthGuard>
      <Suspense fallback={<p className="text-sm text-fg-muted">Carregando…</p>}>
        <CaseStudyPreview />
      </Suspense>
    </AuthGuard>
  );
}
