"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"

const teamMembers = [
  {
    name: "Dr. Jones",
    role: "Associate Dentist",
    img: "https://static.wixstatic.com/media/40abf4_1aa1a8d968524e7c9c160ebad6cebb3e~mv2.jpg",
  },
  {
    name: "Tracey",
    role: "Office Manager",
    img: "https://static.wixstatic.com/media/40abf4_b8d4d8a81d1b4d5e8290f6d73841e061~mv2.jpg",
  },
  {
    name: "Natalia",
    role: "Dental Hygienist",
    img: "https://static.wixstatic.com/media/40abf4_e0d062e24ab443c3af5868123a011368~mv2.jpg",
  },
  {
    name: "Jamie",
    role: "Dental Assistant",
    img: "https://static.wixstatic.com/media/40abf4_30692ed30c4344178f684c697a91368a~mv2.jpg",
  },
  {
    name: "Hannah",
    role: "Dental Hygienist",
    img: "https://static.wixstatic.com/media/40abf4_5528ed58cbf74f2898f79d9079266146~mv2.jpg",
  },
  {
    name: "Kristan",
    role: "Dental Assistant",
    img: "https://static.wixstatic.com/media/40abf4_e18e7d56d1494afd9d93e46eb2ab0f1a~mv2.jpg",
  },
  {
    name: "Heidy",
    role: "Treatment Coordinator",
    img: "https://static.wixstatic.com/media/40abf4_b43859bacaaa4141be4ddd5925344669~mv2.jpg",
  },
  {
    name: "Breanna",
    role: "Dental Assistant",
    img: "https://static.wixstatic.com/media/40abf4_2e6ad659790f4191a2c4b00f3102dc42~mv2.jpg",
  },
  {
    name: "Seydy",
    role: "Front Desk",
    img: "https://static.wixstatic.com/media/40abf4_b1445669f90c45da9b563dbf6c2dfef4~mv2.jpg",
  },
]

export default function Team() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section id="team" ref={ref} className="relative bg-card/30 py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-gold">
            Our Team
          </p>
          <h2 className="mt-4 font-serif text-[clamp(2.4rem,5vw,4rem)] font-light text-foreground text-balance">
            A Dentist Who Cares About Your Smile
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            We are an experienced team of dental professionals dedicated to
            providing exceptional care and oral health education for our patients.
          </p>
        </motion.div>

        {/* Dr. Williams hero card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mb-8"
        >
          <div className="group relative overflow-hidden rounded-3xl border-2 border-gold/20 bg-card transition-all duration-300 hover:border-gold/40">
            <div className="grid items-center lg:grid-cols-2">
              <div className="relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:h-full">
                <img
                  src="https://static.wixstatic.com/media/40abf4_c44a1b5359a743f7bb0f5fb718e706d2~mv2.jpg"
                  alt="Dr. Thomas Williams, DDS - Lead Dentist at Premier Dental of Nashville"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-card/30" />
              </div>
              <div className="p-8 lg:p-12">
                <p className="font-mono text-xs tracking-[0.2em] uppercase text-gold">
                  Lead Dentist & Founder
                </p>
                <h3 className="mt-3 font-serif text-3xl font-medium text-foreground lg:text-4xl">
                  Dr. Thomas Williams
                </h3>
                <p className="mt-1 font-mono text-sm tracking-wider text-muted-foreground">
                  DDS
                </p>
                <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                  With over 15 years of experience, Dr. Williams has earned a
                  reputation for results so precise, patients call him a dental
                  artist. He combines cutting-edge technology with a warm,
                  compassionate approach to deliver Nashville&apos;s finest dental care.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {["15+ Years", "5,000+ Patients", "4.9 Rating"].map((badge) => (
                    <span
                      key={badge}
                      className="rounded-full border border-gold/20 bg-gold/5 px-4 py-1.5 font-mono text-xs tracking-wider text-foreground"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Team grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {teamMembers.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.06 }}
              whileHover={{ scale: 1.03 }}
              className="group overflow-hidden rounded-2xl border border-gold/10 bg-card transition-all duration-300 hover:border-gold/30 hover:shadow-[0_0_20px_rgba(201,168,76,0.1)]"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={member.img}
                  alt={`${member.name} - ${member.role} at Premier Dental of Nashville`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-5">
                  <h3 className="font-serif text-lg font-medium text-white">{member.name}</h3>
                  <p className="font-mono text-xs tracking-[0.15em] uppercase text-white/70">
                    {member.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
