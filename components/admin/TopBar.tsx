"use client";
import { Search, Bell, Sun, Moon } from "lucide-react";
import { useAdminTheme } from "@/lib/admin/theme";
import { usePathname } from "next/navigation";

const TITLES: Record<string, string> = {
  "/admin": "Dashboard",
  "/admin/consultations": "Consultations",
  "/admin/patients": "Patients",
  "/admin/appointments": "Appointments",
  "/admin/analytics": "Analytics",
  "/admin/settings": "Settings",
};

export function AdminTopBar() {
  const { theme, toggle } = useAdminTheme();
  const pathname = usePathname();
  const title = TITLES[pathname] ?? "Admin";

  return (
    <header className="sticky top-0 z-30 h-16 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="h-full px-6 flex items-center gap-4">
        <div className="flex-1">
          <h1 className="font-display text-xl font-bold tracking-tight">{title}</h1>
          <div className="text-xs text-muted-foreground">Premier Dental of Nashville</div>
        </div>

        <div className="hidden lg:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-secondary/60 border border-border w-[320px] focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/20 transition">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input
            placeholder="Search patients, consultations…"
            className="bg-transparent text-sm outline-none flex-1 placeholder:text-muted-foreground"
          />
          <kbd className="text-[10px] text-muted-foreground px-1.5 py-0.5 rounded border border-border">⌘K</kbd>
        </div>

        <button
          onClick={toggle}
          className="relative p-2.5 rounded-xl border border-border hover:bg-secondary transition-colors"
          aria-label="Toggle theme"
        >
          {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        <button className="relative p-2.5 rounded-xl border border-border hover:bg-secondary transition-colors">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-accent ring-2 ring-background" />
        </button>

        <div className="hidden sm:flex items-center gap-2 pl-2 ml-1 border-l border-border">
          <div className="w-9 h-9 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground font-semibold text-xs">
            TW
          </div>
        </div>
      </div>
    </header>
  );
}
