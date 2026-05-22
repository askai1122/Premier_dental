"use client"

import { useEffect, useState } from "react"
import { motion, useSpring } from "framer-motion"

export default function CustomCursor() {
  const [visible, setVisible] = useState(false)
  const [isTouch, setIsTouch] = useState(false)

  const cursorX = useSpring(0, { stiffness: 500, damping: 28 })
  const cursorY = useSpring(0, { stiffness: 500, damping: 28 })
  const ringX = useSpring(0, { stiffness: 200, damping: 20 })
  const ringY = useSpring(0, { stiffness: 200, damping: 20 })

  useEffect(() => {
    // Detect touch device
    const isTouchDevice =
      "ontouchstart" in window || navigator.maxTouchPoints > 0
    if (isTouchDevice) {
      setIsTouch(true)
      return
    }

    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      ringX.set(e.clientX)
      ringY.set(e.clientY)
      if (!visible) setVisible(true)
    }

    const leave = () => setVisible(false)
    const enter = () => setVisible(true)

    window.addEventListener("mousemove", move)
    document.addEventListener("mouseleave", leave)
    document.addEventListener("mouseenter", enter)

    // Add custom cursor class to body
    document.body.classList.add("custom-cursor")

    return () => {
      window.removeEventListener("mousemove", move)
      document.removeEventListener("mouseleave", leave)
      document.removeEventListener("mouseenter", enter)
      document.body.classList.remove("custom-cursor")
    }
  }, [cursorX, cursorY, ringX, ringY, visible])

  if (isTouch) return null

  return (
    <>
      {/* Dot */}
      <motion.div
        style={{ x: cursorX, y: cursorY }}
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden lg:block"
      >
        <div
          className={`h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold transition-opacity duration-200 ${
            visible ? "opacity-100" : "opacity-0"
          }`}
        />
      </motion.div>
      {/* Ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        className="pointer-events-none fixed left-0 top-0 z-[9998] hidden lg:block"
      >
        <div
          className={`h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/40 transition-opacity duration-200 ${
            visible ? "opacity-100" : "opacity-0"
          }`}
        />
      </motion.div>
    </>
  )
}
