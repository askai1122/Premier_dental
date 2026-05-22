"use client";
import { Fragment, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { APPOINTMENTS } from "@/lib/admin/mock-data";

const STATUS_COLOR: Record<string, string> = {
  scheduled: "bg-primary/15 text-primary border-primary/30",
  completed: "bg-success/15 text-success border-success/30",
  cancelled: "bg-destructive/15 text-destructive border-destructive/30",
};

function startOfWeek(date: Date) {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  d.setDate(diff);
  d.setHours(0, 0, 0, 0);
  return d;
}

export default function AppointmentsPage() {
  const [weekStart, setWeekStart] = useState(startOfWeek(new Date()));
  const days = Array.from({ length: 5 }, (_, i) => {
    const d = new Date(weekStart);
    d.setDate(d.getDate() + i);
    return d;
  });
  const hours = Array.from({ length: 9 }, (_, i) => 9 + i);

  const todays = APPOINTMENTS.filter(a => {
    const d = new Date(a.date);
    return d.toDateString() === new Date().toDateString();
  });

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Calendar */}
        <div className="lg:col-span-3 rounded-2xl border border-border bg-card shadow-elegant overflow-hidden">
          <div className="p-5 border-b border-border flex items-center justify-between">
            <div>
              <h3 className="font-display text-lg font-bold">
                {weekStart.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
              </h3>
              <p className="text-xs text-muted-foreground">Week of {weekStart.toLocaleDateString()}</p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => { const d = new Date(weekStart); d.setDate(d.getDate() - 7); setWeekStart(d); }}
                className="p-2 rounded-lg border border-border hover:bg-secondary"><ChevronLeft className="w-4 h-4" /></button>
              <button onClick={() => setWeekStart(startOfWeek(new Date()))}
                className="px-3 py-2 text-xs rounded-lg border border-border hover:bg-secondary font-medium">Today</button>
              <button onClick={() => { const d = new Date(weekStart); d.setDate(d.getDate() + 7); setWeekStart(d); }}
                className="p-2 rounded-lg border border-border hover:bg-secondary"><ChevronRight className="w-4 h-4" /></button>
              <button className="ml-2 inline-flex items-center gap-1.5 px-3 py-2 text-xs rounded-lg bg-gradient-primary text-primary-foreground font-medium shadow-elegant">
                <Plus className="w-3.5 h-3.5" /> New
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <div className="min-w-[760px] grid grid-cols-[64px_repeat(5,1fr)]">
              <div className="border-b border-border bg-secondary/30" />
              {days.map((d, i) => {
                const isToday = d.toDateString() === new Date().toDateString();
                return (
                  <div key={i} className={`text-center py-3 border-b border-l border-border bg-secondary/30 ${isToday ? "text-primary" : ""}`}>
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{d.toLocaleDateString("en-US", { weekday: "short" })}</div>
                    <div className={`font-display text-xl font-bold mt-0.5 ${isToday ? "text-primary" : ""}`}>{d.getDate()}</div>
                  </div>
                );
              })}
              {hours.map(h => (
                <Fragment key={`row-${h}`}>
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground text-right pr-2 pt-2 border-b border-border h-20">
                    {h > 12 ? h - 12 : h}{h >= 12 ? "pm" : "am"}
                  </div>
                  {days.map((d, i) => {
                    const slotAppts = APPOINTMENTS.filter(a => a.date === d.toISOString().slice(0, 10) && parseInt(a.time) === h);
                    return (
                      <div key={`${h}-${i}`} className="border-l border-b border-border h-20 p-1 hover:bg-secondary/30 transition cursor-pointer">
                        {slotAppts.map(a => (
                          <div key={a.id} className={`text-[11px] px-2 py-1 rounded-md border font-medium truncate ${STATUS_COLOR[a.status]}`}>
                            {a.patient_name}
                            <div className="text-[10px] opacity-70 truncate">{a.service}</div>
                          </div>
                        ))}
                      </div>
                    );
                  })}
                </Fragment>
              ))}
            </div>
          </div>
        </div>

        {/* Today sidebar */}
        <div className="rounded-2xl border border-border bg-card p-5 shadow-elegant h-fit">
          <div className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground">Today</div>
          <h3 className="font-display text-lg font-bold mt-1">{new Date().toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" })}</h3>
          <div className="mt-4 space-y-2">
            {todays.length === 0 && <div className="text-xs text-muted-foreground py-8 text-center">No appointments today</div>}
            {todays.map(a => (
              <div key={a.id} className="p-3 rounded-xl border border-border bg-secondary/30 hover:bg-secondary transition">
                <div className="flex items-center justify-between">
                  <div className="text-xs font-semibold text-primary">{a.time}</div>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full border ${STATUS_COLOR[a.status]}`}>{a.status}</span>
                </div>
                <div className="text-sm font-medium mt-1">{a.patient_name}</div>
                <div className="text-xs text-muted-foreground">{a.service}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
