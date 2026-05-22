"use client"

import { motion } from "framer-motion"
import { Phone, MapPin, Clock, Heart } from "lucide-react"

const LOGO_URL = "https://static.wixstatic.com/media/d4c168_249bfd26157aa61e36b205a058a8e061.png"

const allServices = [
  "Preventative Care",
  "Invisalign",
  "Dental Sealants",
  "Digital X-Rays",
  "Cosmetic Bonding",
  "Dental Implants",
  "Extractions",
  "Dentures & Partials",
  "Teeth Whitening",
  "Root Canal",
  "Periodontal Treatment",
]

const companyLinks = [
  { label: "About", href: "#about" },
  { label: "Team", href: "#team" },
  { label: "Technology", href: "#technology" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
]

export default function Footer() {
  const handleClick = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <footer className="border-t border-gold/10 bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Col 1: Logo & tagline */}
          <div>
            <img
              src={LOGO_URL}
              alt="Premier Dental of Nashville"
              className="h-10 w-auto dark:brightness-0 dark:invert"
            />
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Nashville&apos;s premier destination for exceptional dental care —
              where artistry meets science.
            </p>
            <div className="mt-5 flex gap-4">
              {["Facebook", "Instagram", "Twitter"].map((social) => (
                <a
                  key={social}
                  href="#"
                  aria-label={social}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/15 text-xs font-mono text-muted-foreground transition-colors hover:border-gold/40 hover:text-gold"
                >
                  {social[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Services */}
          <div>
            <h4 className="font-mono text-xs tracking-[0.2em] uppercase text-gold">
              Services
            </h4>
            <ul className="mt-4 flex flex-col gap-2.5">
              {allServices.map((s) => (
                <li key={s}>
                  <button
                    onClick={() => handleClick("#services")}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Company */}
          <div>
            <h4 className="font-mono text-xs tracking-[0.2em] uppercase text-gold">
              Company
            </h4>
            <ul className="mt-4 flex flex-col gap-2.5">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleClick(link.href)}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact */}
          <div>
            <h4 className="font-mono text-xs tracking-[0.2em] uppercase text-gold">
              Contact
            </h4>
            <ul className="mt-4 flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <a
                  href="tel:6158378855"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  615-837-8855
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span className="text-sm text-muted-foreground">
                  5511 Edmondson Pike, Suite 201
                  <br />
                  Nashville, TN 37211
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span className="text-sm text-muted-foreground">
                  Mon&ndash;Thu 8am&ndash;5pm
                  <br />
                  Fri by appointment
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Gold divider */}
        <div className="my-10 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Premier Dental of Nashville. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs text-muted-foreground">Privacy</span>
            <span className="text-xs text-muted-foreground">Terms</span>
            <span className="text-xs text-muted-foreground">Accessibility</span>
          </div>
        </div>

        {/* Created by Zahrion Tech */}
        <div className="mt-6 text-center">
          <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
            Created with Love
            <Heart className="h-3 w-3 fill-gold text-gold" />
            by{" "}
            <a
              href="https://zahriontech.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold transition-colors hover:text-gold-deep underline underline-offset-2"
            >
              Zahrion Tech
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
