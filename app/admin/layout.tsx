import { AdminThemeProvider } from "@/lib/admin/theme";
import { AdminSidebar } from "@/components/admin/Sidebar";
import { AdminTopBar } from "@/components/admin/TopBar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Portal · Premier Dental of Nashville",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminThemeProvider>
      <div className="admin-panel min-h-screen flex">
        <AdminSidebar />
        <div className="flex-1 min-w-0 flex flex-col">
          <AdminTopBar />
          <main className="flex-1 p-6 md:p-8 bg-background">
            {children}
          </main>
        </div>
      </div>
    </AdminThemeProvider>
  );
}
