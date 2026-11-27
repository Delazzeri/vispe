import { AuthGuard } from "@/components/admin/auth-guard";
import { CeoColumnList } from "@/components/admin/ceo-column-list";

export const metadata = { title: "Coluna do CEO" };

export default function AdminCeoColumnPage() {
  return (
    <AuthGuard>
      <CeoColumnList />
    </AuthGuard>
  );
}
