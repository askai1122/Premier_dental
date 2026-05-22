"use client";
import { Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { MONTHLY_CONSULTS, SERVICES_BREAKDOWN, INSURANCE_BREAKDOWN, PATIENTS } from "@/lib/admin/mock-data";

const COLORS = ["oklch(0.58 0.18 255)", "oklch(0.7 0.16 220)", "oklch(0.65 0.16 155)", "oklch(0.78 0.15 75)", "oklch(0.6 0.22 25)", "oklch(0.5 0.2 290)"];

export default function AnalyticsPage() {
  const topPatients = [...PATIENTS].sort((a, b) => b.total_visits - a.total_visits).slice(0, 8);

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card title="Consultations Per Month" subtitle="Trailing 12 months">
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={MONTHLY_CONSULTS} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 12, fontSize: 12 }} />
              <Line type="monotone" dataKey="consults" stroke="oklch(0.58 0.18 255)" strokeWidth={2.5} dot={{ r: 3, fill: "oklch(0.7 0.16 220)" }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Top Services Requested" subtitle="By volume">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={SERVICES_BREAKDOWN} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 12, fontSize: 12 }} cursor={{ fill: "var(--color-secondary)" }} />
              <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                {SERVICES_BREAKDOWN.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Insurance Provider Breakdown" subtitle="Active patients">
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={INSURANCE_BREAKDOWN} dataKey="value" nameKey="name" innerRadius={50} outerRadius={95} paddingAngle={3}>
                {INSURANCE_BREAKDOWN.map((_, i) => <Cell key={i} fill={COLORS[i]} stroke="var(--color-card)" strokeWidth={2} />)}
              </Pie>
              <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 12, fontSize: 12 }} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Top Patients by Visits" subtitle="Loyalty leaderboard">
          <div className="space-y-2">
            {topPatients.map((p, i) => (
              <div key={p.id} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-secondary/50 transition">
                <div className="w-6 text-xs font-bold text-muted-foreground text-center">#{i + 1}</div>
                <div className="w-9 h-9 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground text-xs font-semibold">
                  {p.full_name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm truncate">{p.full_name}</div>
                  <div className="text-[11px] text-muted-foreground">{p.insurance_provider}</div>
                </div>
                <div className="text-right">
                  <div className="font-display font-bold text-primary">{p.total_visits}</div>
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground">visits</div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function Card({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-elegant">
      <div className="mb-4">
        <h3 className="font-display text-lg font-bold">{title}</h3>
        <p className="text-xs text-muted-foreground">{subtitle}</p>
      </div>
      {children}
    </div>
  );
}
