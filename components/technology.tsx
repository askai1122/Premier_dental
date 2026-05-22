"use client"

import { useRef, useEffect, useState } from "react"
import { motion, useInView } from "framer-motion"
import { Zap, Eye, Monitor, Shield, Smartphone, Camera } from "lucide-react"

const techs = [
  {
    icon: Zap,
    title: "Digital X-Rays",
    desc: "90% less radiation, instant results",
  },
  {
    icon: Eye,
    title: "Intraoral Camera",
    desc: "HD real-time video of every tooth",
  },
  {
    icon: Monitor,
    title: "Computerized Imaging",
    desc: "3D mapping for precision planning",
  },
  {
    icon: Shield,
    title: "Infection Control",
    desc: "Hospital-grade sterilization",
  },
  {
    icon: Smartphone,
    title: "Paperless Practice",
    desc: "Digital records, e-prescriptions, online booking",
  },
  {
    icon: Camera,
    title: "Smile Simulation",
    desc: "See your new smile before treatment",
  },
]

function AnimatedStat({ target, suffix, label }: { target: number; suffix: string; label: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const duration = 1800
    const step = (ts: number) => {
      if (!start) start = ts
      const p = Math.min((ts - start) / duration, 1)
      setCount(Math.floor((1 - Math.pow(1 - p, 3)) * target))
      if (p < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [inView, target])

  return (
    <div ref={ref} className="text-center">
      <p className="font-serif text-3xl font-semibold text-foreground">
        {count}{suffix}
      </p>
      <p className="mt-1 font-mono text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
        {label}
      </p>
    </div>
  )
}

export default function Technology() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section id="technology" ref={ref} className="relative bg-background py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-start gap-16 lg:grid-cols-2">
          {/* Left text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-gold">
              Our Technology
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2.4rem,5vw,4rem)] font-light text-foreground text-balance">
              The Future of Dentistry Is Here
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              We invest in the most advanced dental technology to ensure every
              patient receives precise diagnostics, comfortable treatments, and
              predictable results. From digital imaging to paperless workflows,
              our practice is built for the future.
            </p>
          </motion.div>

          {/* Right tech grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            {techs.map((t, i) => (
              <motion.div
                key={t.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="rounded-2xl border border-gold/10 bg-card p-5 transition-all duration-300 hover:border-gold/30"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gold/10">
                  <t.icon className="h-5 w-5 text-gold" />
                </div>
                <h3 className="font-serif text-base font-medium text-foreground">{t.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{t.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom stats banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-16 grid grid-cols-3 gap-6 rounded-2xl border border-gold/15 bg-card p-8"
        >
          <AnimatedStat target={90} suffix="%" label="Less Radiation" />
          <AnimatedStat target={100} suffix="%" label="Digital Records" />
          <AnimatedStat target={0} suffix="" label="Film X-Rays" />
        </motion.div>
      </div>
    </section>
  )
}
