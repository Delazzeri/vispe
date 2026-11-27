import { AuthGuard } from "@/components/admin/auth-guard";
import { CaseStudyList } from "@/components/admin/case-study-list";

export const metadata = { title: "Estudos de caso" };

export default function AdminCaseStudiesPage() {
  return (
    <AuthGuard>
      <CaseStudyList />
    </AuthGuard>
  );
}
