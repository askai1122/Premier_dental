"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Shield, Heart, Monitor, Trophy } from "lucide-react"

const pillars = [
  {
    icon: Shield,
    title: "Safety First",
    desc: "90% less radiation with digital X-rays",
  },
  {
    icon: Heart,
    title: "Compassionate Care",
    desc: "Anxiety-free environment",
  },
  {
    icon: Monitor,
    title: "State-of-the-Art",
    desc: "Fully computerized practice",
  },
  {
    icon: Trophy,
    title: "Proven Excellence",
    desc: "Dental artist reputation",
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" ref={ref} className="relative bg-background py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left text */}
          <motion.div
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
          >
            <motion.p
              variants={fadeUp}
              className="font-mono text-xs tracking-[0.2em] uppercase text-gold"
            >
              About Premier Dental
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="mt-4 font-serif text-[clamp(2.4rem,5vw,4rem)] font-light leading-tight text-foreground"
            >
              Dentistry Redefined
              <br />
              for Nashville
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-6 text-lg leading-relaxed text-muted-foreground">
              At Premier Dental, we are committed to offering you the finest
              technologies available for every procedure. Dr. Thomas Williams has
              earned a reputation for results so precise, patients call him a
              dental artist.
            </motion.p>
            <motion.p variants={fadeUp} className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Our state-of-the-art Nashville facility features cutting-edge
              computerized imaging, digital X-rays emitting 90% less radiation,
              and the warmest team you&apos;ll ever meet. We make dental care a
              lifestyle, not a fear.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-4">
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => document.querySelector("#team")?.scrollIntoView({ behavior: "smooth" })}
                className="rounded-full bg-gold px-6 py-3 text-sm font-medium text-background transition-shadow hover:shadow-[0_0_20px_rgba(201,168,76,0.3)]"
              >
                Meet Dr. Williams
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" })}
                className="rounded-full border border-gold/30 px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-gold/60 hover:bg-gold/5"
              >
                Our Services
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right pillar cards */}
          <div className="grid grid-cols-2 gap-4">
            {pillars.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="group rounded-2xl border border-gold/10 bg-card p-6 transition-colors duration-300 hover:border-gold/30"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gold/10">
                  <p.icon className="h-6 w-6 text-gold" />
                </div>
                <h3 className="font-serif text-lg font-medium text-foreground">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
