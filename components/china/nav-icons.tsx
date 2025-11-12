"use client"

import { MessageCircle, MapPin, Phone, Globe, BookOpen } from "lucide-react"

export function NavIcons() {
  const icons = [
    { icon: MessageCircle, label: "Отзывы", color: "bg-slate-500" },
    { icon: MapPin, label: "Адрес/график", color: "bg-primary" },
    { icon: Phone, label: "Контакты", color: "bg-blue-500" },
    { icon: Globe, label: "Про Китай", color: "bg-accent" },
    { icon: BookOpen, label: "Учеба в китае", color: "bg-blue-600" },
  ]

  return (
    <section className="py-20 bg-background border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-center gap-6 md:gap-8">
          {icons.map((item, index) => {
            const Icon = item.icon
            return (
              <div key={index} className="flex flex-col items-center gap-3 cursor-pointer group">
                <div
                  className={`w-20 h-20 rounded-full ${item.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 border-4 border-background`}
                >
                  <Icon className="w-10 h-10 text-white" />
                </div>
                <span className="text-sm text-foreground/80 text-center font-medium">{item.label}</span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
