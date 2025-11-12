"use client"

export function Testimonials() {
  const testimonials = [
    {
      text: "Отличное обслуживание! Помогли мне поступить в университет Китая без лишних хлопот.",
      author: "САЛАМ",
      role: "Студент",
      avatar: "👨‍🎓",
    },
    {
      text: "Очень рекомендую! Профессиональный подход и полная поддержка на каждом этапе.",
      author: "Фарида",
      role: "Студент",
      avatar: "👩‍🎓",
    },
    {
      text: "Быстро и качественно! Все вопросы решили оперативно.",
      author: "Азамат",
      role: "Студент",
      avatar: "👨‍🎓",
    },
  ]

  return (
    <section className="py-24 bg-card/50 border-b border-border" id="testimonials">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-foreground mb-16">Отзывы</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-background rounded-lg p-8 border border-border hover:border-primary transition-all"
            >
              <p className="text-foreground/80 mb-6 italic">"{testimonial.text}"</p>
              <div className="flex items-center gap-3">
                <div className="text-3xl">{testimonial.avatar}</div>
                <div>
                  <div className="font-bold text-foreground">{testimonial.author}</div>
                  <div className="text-sm text-foreground/60">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
