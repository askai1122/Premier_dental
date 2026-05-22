"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

export default function MobileStickyBar() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const hero = document.querySelector("#home")
    if (!hero) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShow(!entry.isIntersecting)
      },
      { threshold: 0 }
    )
    observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-0 left-0 right-0 z-40 border-t border-gold/15 bg-card/95 px-4 py-3 glass lg:hidden"
        >
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm font-medium text-foreground">Ready to smile?</span>
            <button
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              className="rounded-full bg-gold px-5 py-2 text-sm font-medium text-background"
            >
              Book Now
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
