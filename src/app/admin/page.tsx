import AdminDashboard from "@/components/admin/AdminDashboard";
import AdminLogin from "@/components/admin/AdminLogin";
import { isAdminAuthenticated, isAdminPasswordConfigured } from "@/lib/admin-auth";

export const metadata = {
  title: "Admin | Portfolio",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();

  return authenticated ? (
    <AdminDashboard />
  ) : (
    <AdminLogin configured={isAdminPasswordConfigured()} />
  );
}
