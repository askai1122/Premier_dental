import { ThemeProvider } from "@/components/theme-provider"
import Navbar from "@/components/navbar"
import Hero from "@/components/hero"
import Marquee from "@/components/marquee"
import About from "@/components/about"
import Services from "@/components/services"
import Technology from "@/components/technology"
import Team from "@/components/team"
import ContactForm from "@/components/contact-form"
import FAQ from "@/components/faq"
import Footer from "@/components/footer"
import ThemeToggle from "@/components/theme-toggle"
import CustomCursor from "@/components/custom-cursor"
import MobileStickyBar from "@/components/mobile-sticky-bar"

export default function Page() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Technology />
        <Team />
        <ContactForm />
        <FAQ />
      </main>
      <Footer />
      <ThemeToggle />
      <MobileStickyBar />
    </ThemeProvider>
  )
}
