"use client"

import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { useState } from "react"

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-xl">
              中
            </div>
            <div>
              <div className="text-xl font-bold text-foreground">EduNomad</div>
              <div className="text-xs text-muted-foreground">учеба в китае</div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {[
              { label: "Отзывы", href: "#testimonials" },
              { label: "Адрес/график", href: "#contact" },
              { label: "Контакты", href: "#contact" },
              { label: "Про Китай", href: "#programs" },
              { label: "Учеба в китае", href: "#universities" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-foreground/80 hover:text-primary transition-colors text-sm font-medium"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Button variant="outline" size="sm" className="text-foreground border-border bg-transparent">
              Подписаться
            </Button>
            <Button size="sm" className="bg-primary hover:bg-primary/90 text-white">
              Отправить сообщение
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-foreground" />
            ) : (
              <Menu className="w-6 h-6 text-foreground" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <nav className="flex flex-col gap-3">
              {[
                { label: "Отзывы", href: "#testimonials" },
                { label: "Адрес/график", href: "#contact" },
                { label: "Контакты", href: "#contact" },
                { label: "Про Китай", href: "#programs" },
                { label: "Учеба в китае", href: "#universities" },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-foreground/80 hover:text-primary transition-colors text-sm font-medium py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <div className="flex flex-col gap-2 pt-4 border-t border-border">
                <Button variant="outline" size="sm" className="w-full bg-transparent">
                  Подписаться
                </Button>
                <Button size="sm" className="w-full bg-primary hover:bg-primary/90">
                  Отправить сообщение
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
