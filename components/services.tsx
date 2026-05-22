"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import {
  Sparkles,
  SmilePlus,
  ShieldCheck,
  ScanLine,
  Palette,
  Gem,
  Scissors,
  Puzzle,
  Sun,
  HeartPulse,
  Leaf,
} from "lucide-react"

const services = [
  {
    icon: ShieldCheck,
    tag: "Foundation",
    tagColor: "bg-sage/15 text-sage",
    title: "Preventative Care",
    desc: "Professional cleanings, prophylaxis, comprehensive exams.",
    highlight: "Includes hygienist cleanings",
  },
  {
    icon: SmilePlus,
    tag: "Orthodontics",
    tagColor: "bg-gold/15 text-gold",
    title: "Invisalign",
    desc: "Clear aligners faster than braces.",
    highlight: "Free consultation",
  },
  {
    icon: ShieldCheck,
    tag: "Prevention",
    tagColor: "bg-sage/15 text-sage",
    title: "Dental Sealants",
    desc: "Bonded protective coatings for back teeth.",
    highlight: "For children & adults",
  },
  {
    icon: ScanLine,
    tag: "Technology",
    tagColor: "bg-blue-500/15 text-blue-400",
    title: "Digital X-Rays",
    desc: "90% less radiation than traditional.",
    highlight: "Instant diagnosis",
  },
  {
    icon: Palette,
    tag: "Cosmetic",
    tagColor: "bg-pink-500/15 text-pink-400",
    title: "Cosmetic Bonding",
    desc: "Composite resin for chips, gaps, stains.",
    highlight: "Natural-looking",
  },
  {
    icon: Gem,
    tag: "Restorative",
    tagColor: "bg-gold/15 text-gold",
    title: "Dental Implants",
    desc: "Titanium roots, permanent natural look.",
    highlight: "Virtually painless",
  },
  {
    icon: Scissors,
    tag: "Surgery",
    tagColor: "bg-red-500/15 text-red-400",
    title: "Extractions & Wisdom Teeth",
    desc: "Expert gentle removal.",
    highlight: "Routine & complex",
  },
  {
    icon: Puzzle,
    tag: "Restorative",
    tagColor: "bg-gold/15 text-gold",
    title: "Dentures & Partials",
    desc: "Custom-fitted complete solutions.",
    highlight: "Removable or fixed",
  },
  {
    icon: Sun,
    tag: "Cosmetic",
    tagColor: "bg-pink-500/15 text-pink-400",
    title: "Teeth Whitening",
    desc: "ZOOM! up to 10 shades in 1 hour.",
    highlight: "Same-day results",
  },
  {
    icon: HeartPulse,
    tag: "Endodontics",
    tagColor: "bg-red-500/15 text-red-400",
    title: "Root Canal",
    desc: "Pain-relieving tooth-saving therapy.",
    highlight: "Gentle procedure",
  },
  {
    icon: Leaf,
    tag: "Gum Health",
    tagColor: "bg-sage/15 text-sage",
    title: "Periodontal Treatment",
    desc: "Gingivitis and periodontitis care.",
    highlight: "Specialist level",
  },
]

export default function Services() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section id="services" ref={ref} className="relative bg-card/30 py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-gold">
            Our Services
          </p>
          <h2 className="mt-4 font-serif text-[clamp(2.4rem,5vw,4rem)] font-light text-foreground text-balance">
            Every Smile Deserves The Best
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Comprehensive care from prevention to transformation.
          </p>
        </motion.div>

        {/* Services grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              whileHover={{ y: -6 }}
              className="group rounded-2xl border border-gold/10 bg-card p-6 transition-all duration-300 hover:border-gold/30 hover:shadow-[0_4px_24px_rgba(201,168,76,0.10)]"
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold/10">
                  <s.icon className="h-5 w-5 text-gold" />
                </div>
                <span
                  className={`rounded-full px-2.5 py-1 font-mono text-[10px] tracking-[0.15em] uppercase ${s.tagColor}`}
                >
                  {s.tag}
                </span>
              </div>
              <h3 className="font-serif text-xl font-medium text-foreground">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-gold">
                <Sparkles className="h-3 w-3" />
                {s.highlight}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
