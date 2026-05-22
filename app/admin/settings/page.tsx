"use client";
import { Save, Bell, Lock, Building2 } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-6 animate-fade-up max-w-4xl">
      <Section title="Practice Information" subtitle="Public details shown on your website" icon={Building2}>
        <Grid>
          <Input label="Practice Name" defaultValue="Premier Dental of Nashville" />
          <Input label="Phone" defaultValue="(615) 837-8855" />
          <Input label="Fax" defaultValue="(615) 837-8858" />
          <Input label="Email" defaultValue="hello@premierdentalofnashville.com" />
          <Input label="Address" defaultValue="5511 Edmondson Pike, Suite 201" full />
          <Input label="City, State, ZIP" defaultValue="Nashville, TN 37211" full />
        </Grid>
        <div className="mt-5">
          <label className="text-[11px] uppercase tracking-wider text-muted-foreground">Office Hours</label>
          <div className="mt-2 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Input label="Mon – Thu" defaultValue="9:00 AM – 5:00 PM" />
            <Input label="Friday" defaultValue="9:00 AM – 1:00 PM" />
            <Input label="Sat – Sun" defaultValue="Closed" />
          </div>
        </div>
      </Section>

      <Section title="Notification Preferences" subtitle="How the team is alerted" icon={Bell}>
        <Toggle label="Email on new consultation" desc="Send to admin email when a form is submitted" defaultChecked />
        <Toggle label="Daily digest" desc="Morning summary of new requests" defaultChecked />
        <Toggle label="SMS alerts" desc="Text message for urgent appointments" />
      </Section>

      <Section title="Security" subtitle="Account & access" icon={Lock}>
        <Grid>
          <Input label="Admin Email" defaultValue="admin@premierdentalofnashville.com" full />
          <Input label="Current Password" type="password" defaultValue="" />
          <Input label="New Password" type="password" defaultValue="" />
        </Grid>
      </Section>

      <div className="flex justify-end gap-2">
        <button className="px-4 py-2.5 rounded-xl border border-border bg-card text-sm font-medium hover:bg-secondary">Cancel</button>
        <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-primary text-primary-foreground text-sm font-semibold shadow-elegant hover:scale-[1.02] transition">
          <Save className="w-4 h-4" /> Save changes
        </button>
      </div>
    </div>
  );
}

function Section({ title, subtitle, icon: Icon, children }: { title: string; subtitle: string; icon: React.ComponentType<{ className?: string }>; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-border bg-card shadow-elegant overflow-hidden">
      <div className="p-6 border-b border-border flex items-start gap-4">
        <div className="w-10 h-10 rounded-xl bg-secondary border border-border flex items-center justify-center text-primary">
          <Icon className="w-4 h-4" />
        </div>
        <div>
          <h3 className="font-display text-lg font-bold">{title}</h3>
          <p className="text-xs text-muted-foreground">{subtitle}</p>
        </div>
      </div>
      <div className="p-6 space-y-3">{children}</div>
    </div>
  );
}

function Grid({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">{children}</div>;
}

function Input({ label, defaultValue, type = "text", full = false }: { label: string; defaultValue?: string; type?: string; full?: boolean }) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <label className="text-[11px] uppercase tracking-wider text-muted-foreground">{label}</label>
      <input type={type} defaultValue={defaultValue}
        className="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-secondary/60 border border-border text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/20" />
    </div>
  );
}

function Toggle({ label, desc, defaultChecked }: { label: string; desc: string; defaultChecked?: boolean }) {
  return (
    <label className="flex items-start justify-between p-4 rounded-xl border border-border bg-secondary/30 hover:bg-secondary/50 transition cursor-pointer">
      <div>
        <div className="font-medium text-sm">{label}</div>
        <div className="text-xs text-muted-foreground mt-0.5">{desc}</div>
      </div>
      <input type="checkbox" defaultChecked={defaultChecked}
        className="mt-1 w-10 h-6 appearance-none rounded-full bg-secondary border border-border checked:bg-primary relative cursor-pointer transition" />
    </label>
  );
}
