import { Suspense } from "react";
import { AuthGuard } from "@/components/admin/auth-guard";
import { CeoColumnEditor } from "@/components/admin/ceo-column-editor";

export const metadata = { title: "Editar texto da coluna" };

// Página estática única: o texto vem de ?id=. Texto novo só entra pela API.
export default function AdminCeoColumnEditorPage() {
  return (
    <AuthGuard>
      <Suspense fallback={<p className="text-sm text-fg-muted">Carregando…</p>}>
        <CeoColumnEditor />
      </Suspense>
    </AuthGuard>
  );
}
