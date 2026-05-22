"use client"

import { useRef, useState } from "react"
import { motion, useInView, AnimatePresence } from "framer-motion"
import { ChevronDown, Phone } from "lucide-react"

const faqs = [
  {
    q: "Are you accepting new patients?",
    a: "Yes! We are welcoming new patients of all ages. We look forward to meeting you and your family.",
  },
  {
    q: "Do you accept insurance?",
    a: "We accept most major dental insurance plans. Please call our office at 615-837-8855 to verify your specific benefits.",
  },
  {
    q: "What to expect on first visit?",
    a: "Your first visit includes a comprehensive exam, digital X-rays, professional cleaning, and a personalized treatment plan tailored to your oral health needs.",
  },
  {
    q: "How often should I visit?",
    a: "We recommend visiting every 6 months for routine cleanings and checkups. Some patients may need more frequent visits depending on their oral health.",
  },
  {
    q: "Payment plans available?",
    a: "Yes, we offer flexible financing options to make dental care accessible. Ask our team about available payment plans.",
  },
  {
    q: "Is Invisalign right for me?",
    a: "We offer free Invisalign consultations to determine if clear aligners are the best option for your smile goals.",
  },
  {
    q: "How long does whitening last?",
    a: "ZOOM! whitening results typically last 12\u201324 months with good oral hygiene habits and avoiding stain-causing foods and beverages.",
  },
]

export default function FAQ() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" ref={ref} className="relative bg-card/30 py-28 lg:py-36">
      <div className="mx-auto max-w-3xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-gold">
            FAQ
          </p>
          <h2 className="mt-4 font-serif text-[clamp(2.4rem,5vw,4rem)] font-light text-foreground">
            Questions & Answers
          </h2>
        </motion.div>

        {/* Accordion */}
        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={faq.q}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="overflow-hidden rounded-2xl border border-gold/10 bg-card transition-colors hover:border-gold/20"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex w-full items-center justify-between px-6 py-5 text-left"
              >
                <span className="pr-4 font-serif text-lg font-medium text-foreground">
                  {faq.q}
                </span>
                <motion.span
                  animate={{ rotate: openIndex === i ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="shrink-0"
                >
                  <ChevronDown className="h-5 w-5 text-gold" />
                </motion.span>
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="px-6 pb-5 text-base leading-relaxed text-muted-foreground">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <motion.a
            href="tel:6158378855"
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 rounded-full bg-gold px-8 py-3.5 text-base font-medium text-background transition-shadow hover:shadow-[0_0_30px_rgba(201,168,76,0.35)]"
          >
            <Phone className="h-4 w-4" />
            Call 615-837-8855
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
