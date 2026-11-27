import { Suspense } from "react";
import { AuthGuard } from "@/components/admin/auth-guard";
import { CaseStudyEditor } from "@/components/admin/case-study-editor";

export const metadata = { title: "Editor de estudo de caso" };

// Página estática única: o estudo vem de ?id= (sem id, é um estudo novo).
export default function AdminCaseStudyEditorPage() {
  return (
    <AuthGuard>
      <Suspense fallback={<p className="text-sm text-fg-muted">Carregando…</p>}>
        <CaseStudyEditor />
      </Suspense>
    </AuthGuard>
  );
}
