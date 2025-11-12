"use client"

import { Button } from "@/components/ui/button"
import { Play } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/20 via-background to-background" />

      {/* Background image */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-[url('/chinese-temple-architecture.jpg')] bg-cover bg-center" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center py-20">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 text-balance leading-tight">
            Грант на обучение в Китае
          </h1>

          <p className="text-lg md:text-xl text-foreground/80 mb-12 max-w-2xl mx-auto leading-relaxed">
            Грант на обучение в Китае. Wuhan City Polytechnic, прочитано эту!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-white text-lg px-8 py-6 rounded-lg shadow-lg hover:shadow-primary/50 transition-all"
            >
              Получить консультацию
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary/50 text-foreground hover:bg-primary/10 text-lg px-8 py-6 rounded-lg bg-transparent"
            >
              <Play className="mr-2 w-5 h-5" />
              Смотреть видео
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 max-w-3xl mx-auto mt-20">
            {[
              { number: "8", label: "публикаций" },
              { number: "184", label: "подписчиков" },
              { number: "7", label: "подписок" },
            ].map((stat, index) => (
              <div key={index} className="bg-card/50 backdrop-blur-sm rounded-lg p-4 border border-border">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-1">{stat.number}</div>
                <div className="text-sm text-foreground/60">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
