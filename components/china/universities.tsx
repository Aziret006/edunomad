"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

export function Universities() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [autoPlay, setAutoPlay] = useState(true)

  const universities = [
    {
      name: "Грант на обучение в Китае",
      description: "Wuhan City Polytechnic",
      image: "bg-red-600",
      details: "Поступление в университет в китае",
    },
    {
      name: "Необходимые документы",
      description: "для годового курса китайского языка",
      image: "bg-blue-600",
      details: "CSCA с 2026 года 306 лучших университетов требуют прохождения теста CSCA",
    },
    {
      name: "Поступление в университет в китае",
      description: "CSCA",
      image: "bg-accent",
      details: "Университет Линьи приглашает иностранных студентов на языковой курс 2026",
    },
    {
      name: "Как поступить в Китай",
      description: "без знания языка",
      image: "bg-primary",
      details: "Если уде дело идет школьно всё непонятно и трудно",
    },
  ]

  useEffect(() => {
    if (!autoPlay) return

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % universities.length)
    }, 4000)

    return () => clearInterval(timer)
  }, [autoPlay])

  const goToSlide = (index) => {
    setCurrentIndex(index)
    setAutoPlay(false)
    setTimeout(() => setAutoPlay(true), 10000)
  }

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % universities.length)
    setAutoPlay(false)
    setTimeout(() => setAutoPlay(true), 10000)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + universities.length) % universities.length)
    setAutoPlay(false)
    setTimeout(() => setAutoPlay(true), 10000)
  }

  return (
    <section className="py-24 bg-background border-b border-border" id="universities">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-foreground mb-16">Учеба в китае</h2>

        {/* Slider */}
        <div className="relative h-96 bg-gradient-to-br rounded-2xl overflow-hidden group">
          <div className="absolute inset-0 flex overflow-hidden">
            {universities.map((uni, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-700 ${
                  index === currentIndex ? "opacity-100" : "opacity-0"
                }`}
              >
                <div className={`w-full h-full ${uni.image} flex flex-col items-center justify-center text-white p-8`}>
                  <div className="text-center max-w-2xl">
                    <div className="text-sm uppercase tracking-wider mb-2 opacity-80">{uni.description}</div>
                    <h3 className="text-3xl md:text-4xl font-bold mb-4">{uni.name}</h3>
                    <p className="text-lg opacity-90">{uni.details}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/40 text-white p-2 rounded-full transition-all opacity-0 group-hover:opacity-100"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/40 text-white p-2 rounded-full transition-all opacity-0 group-hover:opacity-100"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Dots */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
            {universities.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentIndex ? "bg-white w-8" : "bg-white/50 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Video Grid */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {[
            { title: "Видео 1", color: "bg-slate-700" },
            { title: "Видео 2", color: "bg-blue-700" },
            { title: "Видео 3", color: "bg-primary" },
          ].map((video, index) => (
            <div
              key={index}
              className={`${video.color} rounded-lg h-48 flex items-center justify-center cursor-pointer hover:shadow-lg transition-all group`}
            >
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/40 transition-all">
                <div className="w-0 h-0 border-l-8 border-l-transparent border-r-0 border-t-4 border-b-4 border-t-transparent border-b-transparent border-l-white ml-1" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
