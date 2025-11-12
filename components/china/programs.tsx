"use client"

export function Programs() {
  const programs = [
    {
      title: "Университеты",
      icon: "🎓",
      description: "Языковые курсы",
    },
    {
      title: "Визовая поддержка",
      icon: "📋",
      description: "Виза, сопровождение, гарантия поступления",
    },
    {
      title: "Обучение по всему Китаю",
      icon: "🇨🇳",
      description: "Обучение по всему Китаю",
    },
    {
      title: "Набор 2025-2026",
      icon: "📅",
      description: "Набор 2025-2026",
    },
    {
      title: "Запись и консультация",
      icon: "👋",
      description: "Запись и консультация",
    },
  ]

  return (
    <section className="py-24 bg-card/50 border-b border-border" id="programs">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-foreground mb-16">Про Китай</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((program, index) => (
            <div
              key={index}
              className="bg-background rounded-lg p-8 border border-border hover:border-primary transition-all hover:shadow-lg hover:shadow-primary/20 group cursor-pointer"
            >
              <div className="text-5xl mb-4">{program.icon}</div>
              <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                {program.title}
              </h3>
              <p className="text-foreground/60">{program.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
