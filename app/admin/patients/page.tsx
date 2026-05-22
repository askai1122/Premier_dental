"use client";
import { useMemo, useState } from "react";
import { Search, Plus, MoreHorizontal } from "lucide-react";
import { PATIENTS } from "@/lib/admin/mock-data";

export default function PatientsPage() {
  const [q, setQ] = useState("");
  const filtered = useMemo(() =>
    PATIENTS.filter(p => !q || [p.full_name, p.email, p.phone, p.insurance_provider].some(v => v.toLowerCase().includes(q.toLowerCase()))),
    [q]
  );

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="rounded-2xl border border-border bg-card p-5 shadow-elegant flex flex-col lg:flex-row lg:items-center gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search patients…"
            className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-secondary/60 border border-border text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/20" />
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-primary text-primary-foreground text-sm font-semibold shadow-elegant">
          <Plus className="w-4 h-4" /> Add Patient
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map(p => (
          <div key={p.id} className="rounded-2xl border border-border bg-card p-5 shadow-elegant hover:-translate-y-0.5 hover:shadow-glow transition group">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground font-semibold">
                  {p.full_name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                </div>
                <div>
                  <div className="font-semibold leading-tight">{p.full_name}</div>
                  <div className="text-xs text-muted-foreground">{p.insurance_provider}</div>
                </div>
              </div>
              <button className="p-1.5 rounded-lg hover:bg-secondary text-muted-foreground opacity-0 group-hover:opacity-100 transition">
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>
            <div className="mt-4 space-y-1.5 text-xs">
              <div className="flex justify-between"><span className="text-muted-foreground">Phone</span><span>{p.phone}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Visits</span><span className="font-semibold">{p.total_visits}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Last visit</span><span>{p.last_visit}</span></div>
            </div>
            <div className="mt-4 pt-4 border-t border-border flex gap-2">
              <button className="flex-1 py-2 rounded-lg bg-secondary/60 text-xs font-medium hover:bg-secondary">View</button>
              <button className="flex-1 py-2 rounded-lg border border-border text-xs font-medium hover:bg-secondary">Edit</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
