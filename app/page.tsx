"use client"

import { Header } from "@/components/china/header"
import { Hero } from "@/components/china/hero"
import { NavIcons } from "@/components/china/nav-icons"
import { Programs } from "@/components/china/programs"
import { Universities } from "@/components/china/universities"
import { Testimonials } from "@/components/china/testimonials"
import { Documents } from "@/components/china/documents"
import { Application } from "@/components/china/application"
import { Footer } from "@/components/china/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <NavIcons />
      <Programs />
      <Universities />
      <Testimonials />
      <Documents />
      <Application />
      <Footer />
    </main>
  )
}
