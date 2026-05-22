"use client"

import { useRef, useState } from "react"
import { motion, useInView, AnimatePresence } from "framer-motion"
import { Phone, MapPin, Clock, CreditCard, CheckCircle2, Loader2, Send } from "lucide-react"

const serviceOptions = [
  "Preventative Care",
  "Invisalign",
  "Dental Sealants",
  "Digital X-Rays",
  "Cosmetic Bonding",
  "Dental Implants",
  "Extractions & Wisdom Teeth",
  "Dentures & Partials",
  "Teeth Whitening",
  "Root Canal",
  "Periodontal Treatment",
]

export default function ContactForm() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("loading")
    setTimeout(() => setStatus("success"), 1500)
  }

  return (
    <section id="contact" ref={ref} className="relative bg-background py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-gold">
            Get In Touch
          </p>
          <h2 className="mt-4 font-serif text-[clamp(2.4rem,5vw,4rem)] font-light text-foreground text-balance">
            Start Your Journey to a Better Smile
          </h2>
        </motion.div>

        <div className="grid items-start gap-8 lg:grid-cols-2">
          {/* Left - contact info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex flex-col gap-4"
          >
            {[
              {
                icon: Phone,
                label: "Phone",
                value: "615-837-8855",
                href: "tel:6158378855",
              },
              {
                icon: MapPin,
                label: "Address",
                value: "5511 Edmondson Pike, Suite 201, Nashville, TN 37211",
              },
              {
                icon: Clock,
                label: "Hours",
                value: "Mon\u2013Thu 8am\u20135pm, Fri by appointment",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-4 rounded-2xl border border-gold/10 bg-card p-5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold/10">
                  <item.icon className="h-5 w-5 text-gold" />
                </div>
                <div>
                  <p className="font-mono text-xs tracking-[0.15em] uppercase text-muted-foreground">
                    {item.label}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="mt-1 text-base text-foreground transition-colors hover:text-gold"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="mt-1 text-base text-foreground">{item.value}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Insurance note */}
            <div className="rounded-2xl border-2 border-gold/25 bg-gold/5 p-5">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold/10">
                  <CreditCard className="h-5 w-5 text-gold" />
                </div>
                <div>
                  <p className="font-mono text-xs tracking-[0.15em] uppercase text-gold">
                    Insurance
                  </p>
                  <p className="mt-1 text-base text-foreground">
                    We accept most major plans. Call to verify benefits.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="rounded-2xl border border-gold/15 bg-card p-8 glass"
          >
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex min-h-[400px] flex-col items-center justify-center text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 12 }}
                  >
                    <CheckCircle2 className="h-16 w-16 text-sage" />
                  </motion.div>
                  <h3 className="mt-6 font-serif text-2xl font-medium text-foreground">
                    Request Received!
                  </h3>
                  <p className="mt-2 text-muted-foreground">
                    Our team will reach out to confirm your appointment shortly.
                  </p>
                  <a
                    href="tel:6158378855"
                    className="mt-6 rounded-full bg-gold px-6 py-3 text-sm font-medium text-background transition-shadow hover:shadow-[0_0_20px_rgba(201,168,76,0.3)]"
                  >
                    Call 615-837-8855
                  </a>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-5"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block font-mono text-xs tracking-[0.15em] uppercase text-muted-foreground">
                        First Name
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full rounded-xl border border-gold/15 bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:border-gold/40 focus:outline-none focus:ring-1 focus:ring-gold/20 transition-colors"
                        placeholder="John"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block font-mono text-xs tracking-[0.15em] uppercase text-muted-foreground">
                        Last Name
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full rounded-xl border border-gold/15 bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:border-gold/40 focus:outline-none focus:ring-1 focus:ring-gold/20 transition-colors"
                        placeholder="Doe"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1.5 block font-mono text-xs tracking-[0.15em] uppercase text-muted-foreground">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full rounded-xl border border-gold/15 bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:border-gold/40 focus:outline-none focus:ring-1 focus:ring-gold/20 transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block font-mono text-xs tracking-[0.15em] uppercase text-muted-foreground">
                      Phone
                    </label>
                    <input
                      type="tel"
                      className="w-full rounded-xl border border-gold/15 bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:border-gold/40 focus:outline-none focus:ring-1 focus:ring-gold/20 transition-colors"
                      placeholder="(615) 555-0123"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block font-mono text-xs tracking-[0.15em] uppercase text-muted-foreground">
                      Service of Interest
                    </label>
                    <select
                      className="w-full rounded-xl border border-gold/15 bg-background px-4 py-3 text-foreground focus:border-gold/40 focus:outline-none focus:ring-1 focus:ring-gold/20 transition-colors"
                    >
                      <option value="">Select a service...</option>
                      {serviceOptions.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block font-mono text-xs tracking-[0.15em] uppercase text-muted-foreground">
                      Message
                    </label>
                    <textarea
                      rows={4}
                      className="w-full resize-none rounded-xl border border-gold/15 bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:border-gold/40 focus:outline-none focus:ring-1 focus:ring-gold/20 transition-colors"
                      placeholder="Tell us about your dental needs..."
                    />
                  </div>
                  <motion.button
                    type="submit"
                    disabled={status === "loading"}
                    whileHover={{ scale: 1.01, y: -1 }}
                    whileTap={{ scale: 0.99 }}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-gold py-3.5 text-base font-medium text-background transition-shadow hover:shadow-[0_0_30px_rgba(201,168,76,0.35)] disabled:opacity-70"
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Book My Appointment
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
