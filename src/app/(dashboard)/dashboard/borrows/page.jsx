import { redirect } from "next/navigation";

/* مخفي مؤقتاً للعرض
import { DashboardBorrowsManager } from "@/components/dashboard/borrows/DashboardBorrowsManager";

export const metadata = {
  title: "سجل وإدارة الاستعارات | لوحة المتابعة لوزارة الأوقاف",
  description:
    "متابعة إعارة واسترجاع الكتب وتسجيل الاستعارات المباشرة وفق النظام الموحد لوزارة الأوقاف السورية.",
};
*/

export default function DashboardBorrowsPage() {
  // return <DashboardBorrowsManager />;
  redirect("/dashboard");
}
