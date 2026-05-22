"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { ArrowDown, CheckCircle2, Star } from "lucide-react"

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "-100px" })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const duration = 2000
    const step = (timestamp: number) => {
      if (!start) start = timestamp
      const progress = Math.min((timestamp - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [inView, target])

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  )
}

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  const handleScroll = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-background dark:bg-background"
    >
      {/* Light mode gradient */}
      <div className="pointer-events-none absolute inset-0 hero-gradient-light dark:hidden" />

      {/* Floating gradient orbs */}
      <motion.div
        animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-32 right-1/4 h-[500px] w-[500px] rounded-full bg-gold/5 blur-[120px] dark:bg-gold/10"
      />
      <motion.div
        animate={{ y: [0, 20, 0], x: [0, -15, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="pointer-events-none absolute -bottom-24 left-1/4 h-[400px] w-[400px] rounded-full bg-sage/5 blur-[100px] dark:bg-sage/10"
      />
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="pointer-events-none absolute right-10 top-1/3 h-[300px] w-[300px] rounded-full bg-gold/3 blur-[80px] dark:bg-gold/8"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-24 pt-32">
        <div className="grid items-center gap-12 lg:grid-cols-5">
          {/* Left content — 60% */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="lg:col-span-3"
          >
            {/* Badge */}
            <motion.div variants={fadeUp} className="mb-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/20 bg-gold/5 px-4 py-2 text-sm dark:bg-gold/10">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-sage" />
                </span>
                <span className="font-mono text-xs tracking-[0.15em] uppercase text-foreground/80">
                  Now Accepting New Patients
                </span>
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              variants={fadeUp}
              className="font-serif text-[clamp(3.2rem,8vw,7rem)] font-light leading-[1.02] tracking-tight"
            >
              A Smile That
              <br />
              <span className="gold-gradient-text italic">Lights Up</span>
              <br />
              Your World
            </motion.h1>

            {/* Subtext */}
            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground"
            >
              Nashville&apos;s premier destination for exceptional dental care — where
              artistry meets science, led by Dr. Thomas Williams.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-4">
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleScroll("#contact")}
                className="flex items-center gap-2 rounded-full bg-gold px-8 py-3.5 text-base font-medium text-background transition-shadow hover:shadow-[0_0_30px_rgba(201,168,76,0.35)]"
              >
                Schedule Consultation
                <ArrowDown className="h-4 w-4 rotate-[-90deg]" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleScroll("#services")}
                className="rounded-full border border-gold/30 px-8 py-3.5 text-base font-medium text-foreground transition-colors hover:border-gold/60 hover:bg-gold/5"
              >
                Explore Services
              </motion.button>
            </motion.div>

            {/* Trust micro-copy */}
            <motion.div
              variants={fadeUp}
              className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground"
            >
              {["New patients welcome", "Most insurance accepted", "Same-week appointments"].map(
                (item) => (
                  <span key={item} className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-sage" />
                    {item}
                  </span>
                )
              )}
            </motion.div>
          </motion.div>

          {/* Right side — 40% */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative hidden lg:col-span-2 lg:block"
          >
            {/* Dr. Williams card */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10 rounded-2xl border border-gold/15 bg-card p-8 shadow-xl glass"
            >
              <div className="flex items-center gap-5">
                <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-gold bg-gold/10">
                  <span className="font-serif text-2xl font-semibold text-gold">TW</span>
                </div>
                <div>
                  <h3 className="font-serif text-xl font-medium text-foreground">
                    Dr. Thomas Williams
                  </h3>
                  <p className="font-mono text-xs tracking-[0.15em] uppercase text-muted-foreground">
                    DDS — Lead Dentist & Founder
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Over 15 years of excellence in comprehensive and cosmetic dentistry,
                earning a reputation as Nashville&apos;s dental artist.
              </p>
            </motion.div>

            {/* Floating stat badges */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute -right-4 -top-6 z-20 rounded-xl border border-gold/15 bg-card px-5 py-3 shadow-lg glass"
            >
              <p className="font-serif text-xl font-semibold text-foreground">
                <AnimatedCounter target={5000} suffix="+" />
              </p>
              <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
                Smiles
              </p>
            </motion.div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -left-8 bottom-8 z-20 rounded-xl border border-gold/15 bg-card px-5 py-3 shadow-lg glass"
            >
              <div className="flex items-center gap-1.5">
                <p className="font-serif text-xl font-semibold text-foreground">4.9</p>
                <Star className="h-4 w-4 fill-gold text-gold" />
              </div>
              <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
                Rating
              </p>
            </motion.div>

            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
              className="absolute -left-4 -top-10 z-20 rounded-xl border border-gold/15 bg-card px-5 py-3 shadow-lg glass"
            >
              <p className="font-serif text-xl font-semibold text-foreground">
                <AnimatedCounter target={15} suffix="+" />
              </p>
              <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
                Years
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom stat bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="mt-20 grid grid-cols-1 gap-4 sm:grid-cols-3"
        >
          {[
            { value: 15, suffix: "+", label: "Years Excellence" },
            { value: 5000, suffix: "+", label: "Happy Patients" },
            { value: 100, suffix: "%", label: "Digital Practice" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-gold/10 bg-card/50 px-6 py-5 text-center glass"
            >
              <p className="font-serif text-3xl font-semibold text-foreground">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-1 font-mono text-xs tracking-[0.2em] uppercase text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-12 flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2"
          >
            <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-muted-foreground">
              Scroll
            </span>
            <ArrowDown className="h-4 w-4 text-gold" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
