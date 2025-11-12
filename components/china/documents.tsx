"use client"

export function Documents() {
  const docs = ["Паспорт", "Школьное свидетельство", "Университетский диплом", "Языковой сертификат"]

  return (
    <section className="py-24 bg-background border-b border-border">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-foreground mb-16">Необходимые документы</h2>

        <div className="max-w-2xl mx-auto bg-card rounded-lg p-8 border border-border">
          <ul className="space-y-4">
            {docs.map((doc, index) => (
              <li key={index} className="flex items-center gap-3 text-foreground/80">
                <div className="w-2 h-2 rounded-full bg-primary" />
                {doc}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
