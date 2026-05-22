"use client"

import { motion } from "framer-motion"

const items = [
  "Invisalign Certified",
  "ZOOM! Whitening",
  "ADA Member",
  "Digital X-Rays",
  "New Patients Welcome",
  "Flexible Financing",
  "Most Insurance Accepted",
  "Same-Week Appointments",
]

export default function Marquee() {
  const doubled = [...items, ...items]

  return (
    <section className="overflow-hidden border-y border-gold/10 bg-card/50 py-5">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="flex w-max items-center gap-8"
      >
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex shrink-0 items-center gap-3 font-mono text-xs tracking-[0.2em] uppercase text-muted-foreground whitespace-nowrap"
          >
            <span className="text-gold">&#10022;</span>
            {item}
          </span>
        ))}
      </motion.div>
    </section>
  )
}
