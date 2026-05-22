"use client";
import { useMemo, useState } from "react";
import { Search, Download, Filter, X, Phone, Mail, CalendarDays, Shield, MessageSquare } from "lucide-react";
import { CONSULTATIONS, type Consultation, type Status } from "@/lib/admin/mock-data";

const STATUS_META: Record<Status, { label: string; cls: string }> = {
  new: { label: "New", cls: "bg-primary/10 text-primary border-primary/20" },
  contacted: { label: "Contacted", cls: "bg-warning/10 text-warning border-warning/20" },
  booked: { label: "Booked", cls: "bg-success/10 text-success border-success/20" },
  cancelled: { label: "Cancelled", cls: "bg-destructive/10 text-destructive border-destructive/20" },
};

export default function ConsultationsPage() {
  const [data, setData] = useState<Consultation[]>(CONSULTATIONS);
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<Status | "all">("all");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Consultation | null>(null);
  const perPage = 10;

  const filtered = useMemo(() => data.filter((c) => {
    const matchesStatus = filter === "all" || c.status === filter;
    const matchesQ = !q || [c.full_name, c.email, c.phone, c.service_requested].some(v => v.toLowerCase().includes(q.toLowerCase()));
    return matchesStatus && matchesQ;
  }), [data, q, filter]);

  const pages = Math.max(1, Math.ceil(filtered.length / perPage));
  const pageData = filtered.slice((page - 1) * perPage, page * perPage);

  const exportCSV = () => {
    const rows = [
      ["ID","Name","Phone","Email","Service","Preferred Date","Time","Insurance","Status","Submitted"],
      ...filtered.map(c => [c.id, c.full_name, c.phone, c.email, c.service_requested, c.preferred_date, c.preferred_time, c.insurance_provider, c.status, c.created_at])
    ];
    const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g,'""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "consultations.csv"; a.click();
    URL.revokeObjectURL(url);
  };

  const updateStatus = (id: number, status: Status) => {
    setData(prev => prev.map(c => c.id === id ? { ...c, status } : c));
    if (selected?.id === id) setSelected(prev => prev ? { ...prev, status } : null);
  };

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="rounded-2xl border border-border bg-card p-5 shadow-elegant">
        <div className="flex flex-col lg:flex-row lg:items-center gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }}
              placeholder="Search by name, email, phone, or service…"
              className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-secondary/60 border border-border text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/20" />
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 p-1 rounded-xl bg-secondary/60 border border-border">
              {(["all","new","contacted","booked","cancelled"] as const).map(s => (
                <button key={s} onClick={() => { setFilter(s); setPage(1); }}
                  className={`px-3 py-1.5 text-xs rounded-lg font-medium capitalize transition ${filter === s ? "bg-card shadow-elegant text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                  {s}
                </button>
              ))}
            </div>
            <button onClick={exportCSV} className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-border hover:bg-secondary transition text-sm">
              <Download className="w-4 h-4" /> Export
            </button>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
          <Filter className="w-3 h-3" /> Showing {filtered.length} of {data.length} consultations
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card shadow-elegant overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[11px] uppercase tracking-wider text-muted-foreground bg-secondary/40">
                <th className="px-5 py-3 font-medium">ID</th>
                <th className="px-5 py-3 font-medium">Patient</th>
                <th className="px-5 py-3 font-medium">Contact</th>
                <th className="px-5 py-3 font-medium">Service</th>
                <th className="px-5 py-3 font-medium">Preferred</th>
                <th className="px-5 py-3 font-medium">Insurance</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {pageData.map((c, i) => (
                <tr key={c.id} onClick={() => setSelected(c)}
                  className={`border-t border-border cursor-pointer hover:bg-secondary/30 transition ${i % 2 === 1 ? "bg-secondary/20" : ""}`}>
                  <td className="px-5 py-3 text-muted-foreground text-xs">#{String(c.id).padStart(4,"0")}</td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground text-[10px] font-semibold">
                        {c.full_name.split(" ").map(n => n[0]).join("").slice(0,2)}
                      </div>
                      <span className="font-medium">{c.full_name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-muted-foreground text-xs"><div>{c.phone}</div><div>{c.email}</div></td>
                  <td className="px-5 py-3 text-muted-foreground">{c.service_requested}</td>
                  <td className="px-5 py-3 text-muted-foreground text-xs"><div>{c.preferred_date}</div><div className="capitalize">{c.preferred_time}</div></td>
                  <td className="px-5 py-3 text-muted-foreground text-xs">{c.insurance_provider}</td>
                  <td className="px-5 py-3" onClick={e => e.stopPropagation()}>
                    <select value={c.status} onChange={e => updateStatus(c.id, e.target.value as Status)}
                      className={`text-[11px] px-2.5 py-1 rounded-full border outline-none cursor-pointer ${STATUS_META[c.status].cls}`}>
                      {(["new","contacted","booked","cancelled"] as const).map(s => <option key={s} value={s}>{STATUS_META[s].label}</option>)}
                    </select>
                  </td>
                  <td className="px-5 py-3 text-right" onClick={e => e.stopPropagation()}>
                    <button onClick={() => updateStatus(c.id, "contacted")} className="text-[11px] px-3 py-1.5 rounded-lg border border-border hover:bg-secondary">Mark contacted</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between p-4 border-t border-border text-sm">
          <div className="text-xs text-muted-foreground">Page {page} of {pages}</div>
          <div className="flex gap-1">
            <button disabled={page <= 1} onClick={() => setPage(p => p - 1)} className="px-3 py-1.5 rounded-lg border border-border text-xs disabled:opacity-40 hover:bg-secondary">Previous</button>
            <button disabled={page >= pages} onClick={() => setPage(p => p + 1)} className="px-3 py-1.5 rounded-lg border border-border text-xs disabled:opacity-40 hover:bg-secondary">Next</button>
          </div>
        </div>
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-foreground/30 backdrop-blur-sm" onClick={() => setSelected(null)} />
          <div className="relative w-full max-w-md bg-card border-l border-border shadow-2xl h-full overflow-y-auto animate-fade-up">
            <div className="p-6 border-b border-border flex items-start justify-between">
              <div>
                <div className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground">Consultation #{String(selected.id).padStart(4,"0")}</div>
                <h3 className="font-display text-2xl font-bold mt-1">{selected.full_name}</h3>
                <span className={`mt-2 inline-flex text-[11px] px-2.5 py-1 rounded-full border ${STATUS_META[selected.status].cls}`}>{STATUS_META[selected.status].label}</span>
              </div>
              <button onClick={() => setSelected(null)} className="p-2 rounded-lg hover:bg-secondary"><X className="w-4 h-4" /></button>
            </div>
            <div className="p-6 space-y-4">
              <DetailRow icon={Phone} label="Phone" value={selected.phone} />
              <DetailRow icon={Mail} label="Email" value={selected.email} />
              <DetailRow icon={CalendarDays} label="Date of Birth" value={selected.date_of_birth} />
              <DetailRow icon={Shield} label="Insurance" value={selected.insurance_provider} />
              <div className="rounded-xl bg-secondary/50 border border-border p-4">
                <div className="text-[11px] uppercase tracking-wider text-muted-foreground">Requested Service</div>
                <div className="font-medium mt-1">{selected.service_requested}</div>
                <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                  <div><div className="text-muted-foreground">Preferred Date</div><div className="font-medium mt-0.5">{selected.preferred_date}</div></div>
                  <div><div className="text-muted-foreground">Preferred Time</div><div className="font-medium mt-0.5 capitalize">{selected.preferred_time}</div></div>
                </div>
              </div>
              {selected.special_notes && (
                <div className="rounded-xl border border-border p-4">
                  <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-muted-foreground"><MessageSquare className="w-3 h-3" /> Patient Notes</div>
                  <div className="text-sm mt-2 italic">&quot;{selected.special_notes}&quot;</div>
                </div>
              )}
              <div>
                <label className="text-[11px] uppercase tracking-wider text-muted-foreground">Internal Notes</label>
                <textarea rows={4} placeholder="Add notes for the team…" className="mt-1.5 w-full rounded-xl bg-secondary/60 border border-border p-3 text-sm outline-none focus:border-ring" />
              </div>
              <div className="flex gap-2 pt-2">
                <button className="flex-1 py-2.5 rounded-xl bg-gradient-primary text-primary-foreground text-sm font-semibold shadow-elegant">Send Confirmation</button>
                <button className="flex-1 py-2.5 rounded-xl border border-border text-sm font-semibold hover:bg-secondary">Convert to Patient</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function DetailRow({ icon: Icon, label, value }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-9 h-9 rounded-lg bg-secondary/60 border border-border flex items-center justify-center text-muted-foreground"><Icon className="w-4 h-4" /></div>
      <div className="min-w-0"><div className="text-[11px] uppercase tracking-wider text-muted-foreground">{label}</div><div className="text-sm font-medium truncate">{value}</div></div>
    </div>
  );
}
