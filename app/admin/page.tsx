"use client";
import Link from "next/link";
import { useMemo } from "react";
import { ClipboardList, Calendar, Users, TrendingUp, ArrowUpRight, ArrowDownRight, MoreHorizontal } from "lucide-react";
import { CONSULTATIONS, CONSULTATIONS_30D, SERVICES_BREAKDOWN, type Status } from "@/lib/admin/mock-data";
import { Area, AreaChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Legend } from "recharts";

const STATUS_META: Record<Status, { label: string; cls: string }> = {
  new: { label: "New", cls: "bg-primary/10 text-primary border-primary/20" },
  contacted: { label: "Contacted", cls: "bg-warning/10 text-warning border-warning/20" },
  booked: { label: "Booked", cls: "bg-success/10 text-success border-success/20" },
  cancelled: { label: "Cancelled", cls: "bg-destructive/10 text-destructive border-destructive/20" },
};

const PIE_COLORS = ["oklch(0.58 0.18 255)", "oklch(0.7 0.16 220)", "oklch(0.65 0.16 155)", "oklch(0.78 0.15 75)", "oklch(0.6 0.22 25)", "oklch(0.5 0.2 290)"];

export default function Dashboard() {
  const recent = useMemo(() => [...CONSULTATIONS].sort((a, b) => +new Date(b.created_at) - +new Date(a.created_at)).slice(0, 8), []);
  const newToday = CONSULTATIONS.filter((c) => c.status === "new").length;

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3">
        <div>
          <div className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground mb-1">Welcome back</div>
          <h2 className="font-display text-3xl font-bold">Good morning, Dr. Williams</h2>
          <p className="text-sm text-muted-foreground mt-1">Here&apos;s what&apos;s happening at the practice today.</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 text-sm rounded-xl border border-border hover:bg-secondary transition">Export</button>
          <Link href="/admin/consultations" className="px-4 py-2 text-sm rounded-xl bg-gradient-primary text-primary-foreground font-medium shadow-elegant hover:scale-[1.02] transition">
            View consultations
          </Link>
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPI icon={ClipboardList} label="New Consultations" value={String(newToday)} delta="+18%" up sub="Today" tone="primary" />
        <KPI icon={Calendar} label="Appointments" value="23" delta="+6%" up sub="This week" tone="accent" />
        <KPI icon={Users} label="Total Patients" value="1,247" delta="+24" up sub="All-time" tone="success" />
        <KPI icon={TrendingUp} label="Monthly Growth" value="+12%" delta="-1.2%" up={false} sub="vs last month" tone="gold" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-3 rounded-2xl border border-border bg-card p-6 shadow-elegant">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h3 className="font-display text-lg font-bold">Consultation Requests</h3>
              <p className="text-xs text-muted-foreground mt-0.5">Last 30 days · daily volume</p>
            </div>
            <div className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">↑ 18.4%</div>
          </div>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={CONSULTATIONS_30D} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="oklch(0.58 0.18 255)" stopOpacity={0.5} />
                    <stop offset="95%" stopColor="oklch(0.58 0.18 255)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} tickLine={false} axisLine={false} interval={3} />
                <YAxis tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 12, fontSize: 12 }} />
                <Area type="monotone" dataKey="count" stroke="oklch(0.58 0.18 255)" strokeWidth={2.5} fill="url(#g1)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-2 rounded-2xl border border-border bg-card p-6 shadow-elegant">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3 className="font-display text-lg font-bold">Top Services</h3>
              <p className="text-xs text-muted-foreground mt-0.5">By request volume</p>
            </div>
          </div>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={SERVICES_BREAKDOWN} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={3}>
                  {SERVICES_BREAKDOWN.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} stroke="var(--color-card)" strokeWidth={2} />)}
                </Pie>
                <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 12, fontSize: 12 }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent consultations table */}
      <div className="rounded-2xl border border-border bg-card shadow-elegant overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h3 className="font-display text-lg font-bold">Recent Consultations</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Latest 8 submissions from your form</p>
          </div>
          <Link href="/admin/consultations" className="text-xs font-medium text-accent hover:underline">View all →</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[11px] uppercase tracking-wider text-muted-foreground bg-secondary/40">
                <th className="px-6 py-3 font-medium">Patient</th>
                <th className="px-6 py-3 font-medium">Service</th>
                <th className="px-6 py-3 font-medium">Preferred Date</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((c) => (
                <tr key={c.id} className="border-t border-border hover:bg-secondary/40 transition">
                  <td className="px-6 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground text-xs font-semibold">
                        {c.full_name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                      </div>
                      <div>
                        <div className="font-medium">{c.full_name}</div>
                        <div className="text-xs text-muted-foreground">{c.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-3.5 text-muted-foreground">{c.service_requested}</td>
                  <td className="px-6 py-3.5 text-muted-foreground">{c.preferred_date}</td>
                  <td className="px-6 py-3.5">
                    <span className={`inline-flex text-[11px] px-2.5 py-1 rounded-full border ${STATUS_META[c.status].cls}`}>
                      {STATUS_META[c.status].label}
                    </span>
                  </td>
                  <td className="px-6 py-3.5 text-right">
                    <button className="p-2 rounded-lg hover:bg-secondary text-muted-foreground"><MoreHorizontal className="w-4 h-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function KPI({ icon: Icon, label, value, delta, up, sub, tone }: {
  icon: React.ComponentType<{ className?: string }>;
  label: string; value: string; delta: string; up: boolean; sub: string;
  tone: "primary" | "accent" | "success" | "gold";
}) {
  const toneCls = {
    primary: "from-primary/15 to-primary/0 text-primary",
    accent: "from-accent/15 to-accent/0 text-accent",
    success: "from-success/15 to-success/0 text-success",
    gold: "from-gold/15 to-gold/0 text-gold",
  }[tone];
  return (
    <div className="group relative rounded-2xl border border-border bg-card p-5 shadow-elegant overflow-hidden hover:-translate-y-0.5 transition">
      <div className={`absolute inset-0 bg-gradient-to-br ${toneCls} opacity-60 pointer-events-none`} />
      <div className="relative">
        <div className="flex items-center justify-between">
          <div className={`w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center ${toneCls.split(" ").pop()}`}>
            <Icon className="w-4 h-4" />
          </div>
          <span className={`inline-flex items-center gap-1 text-[11px] font-medium px-2 py-1 rounded-full border ${up ? "bg-success/10 text-success border-success/20" : "bg-destructive/10 text-destructive border-destructive/20"}`}>
            {up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
            {delta}
          </span>
        </div>
        <div className="mt-5">
          <div className="font-display text-3xl font-bold leading-none">{value}</div>
          <div className="mt-1.5 text-xs text-muted-foreground">{label} · <span className="text-foreground/70">{sub}</span></div>
        </div>
      </div>
    </div>
  );
}
