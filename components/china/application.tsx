"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"

export function Application() {
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    country: "",
    program: "",
    message: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const phoneNumber = "996509400080"
    const message = `Новая заявка на обучение в Китае:
    
Имя: ${formData.name}
Email: ${formData.email}
Телефон: ${formData.phone}
Страна: ${formData.country}
Программа: ${formData.program}
Сообщение: ${formData.message}

Отправлено с сайта EduNomad China`

    const encodedMessage = encodeURIComponent(message)
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, "_blank")

    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      country: "",
      program: "",
      message: "",
    })
    setShowForm(false)
  }

  if (!showForm) {
    return (
      <section className="py-24 bg-card/50 border-b border-border" id="contact">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-foreground mb-6">Готово начать процесс обучения?</h2>
            <p className="text-lg text-foreground/80 mb-12">Свяжитесь с нами для получения полной консультации</p>

            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-white"
                  onClick={() => setShowForm(true)}
                >
                  Заполнить анкету
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary/50 text-foreground bg-transparent"
                  asChild
                >
                  <a href="https://wa.me/996509400080">Получить консультацию</a>
                </Button>
              </div>

              <div className="pt-8 border-t border-border">
                <p className="text-foreground/60 mb-4">Свяжитесь с нами:</p>
                <a href="https://wa.me/996509400080" className="text-primary font-bold hover:underline">
                  +996 509 400 080
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-24 bg-card/50 border-b border-border" id="contact">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold text-foreground mb-2 text-center">Заполните анкету</h2>
          <p className="text-lg text-foreground/80 mb-12 text-center">Данные будут отправлены в WhatsApp</p>

          <form onSubmit={handleSubmit} className="space-y-6 bg-card p-8 rounded-xl border border-border">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-foreground/80 mb-2 font-medium">Имя *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:border-primary"
                  placeholder="Ваше имя"
                />
              </div>
              <div>
                <label className="block text-foreground/80 mb-2 font-medium">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:border-primary"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-foreground/80 mb-2 font-medium">Телефон *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:border-primary"
                  placeholder="+996 500 000 000"
                />
              </div>
            </div>
            <div>
              <label className="block text-foreground/80 mb-2 font-medium">Интересующая программа *</label>
              <select
                name="program"
                value={formData.program}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:border-primary"
              >
                <option value="">Выберите программу</option>
                <option value="Бакалавриат">Бакалавриат</option>
                <option value="Магистратура">Магистратура</option>
                <option value="Языковой курс">Языковой курс</option>
                <option value="Подготовительные курсы">Подготовительные курсы</option>
              </select>
            </div>

            <div>
              <label className="block text-foreground/80 mb-2 font-medium">Сообщение</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:border-primary resize-none"
                placeholder="Расскажите немного о себе..."
                rows={4}
              />
            </div>

            <div className="flex gap-4 justify-center pt-4">
              <Button type="submit" size="lg" className="bg-primary hover:bg-primary/90 text-white px-8">
                Отправить в WhatsApp
              </Button>
              <Button
                type="button"
                size="lg"
                variant="outline"
                className="border-primary/50 text-foreground bg-transparent"
                onClick={() => setShowForm(false)}
              >
                Отмена
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
