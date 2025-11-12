"use client"

export function Footer() {
  return (
    <footer className="bg-background border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="font-bold text-foreground mb-4">О нас</h4>
            <p className="text-foreground/60 text-sm">Помогаем студентам учиться в лучших университетах Китая</p>
          </div>
          <div>
            <h4 className="font-bold text-foreground mb-4">Услуги</h4>
            <ul className="space-y-2 text-sm text-foreground/60">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Консультация
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Виза
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Обучение
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-foreground mb-4">Контакты</h4>
            <ul className="space-y-2 text-sm text-foreground/60">
              <li>Email: info@educomad.com</li>
              <li>WhatsApp: +996 509 400 080</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-foreground mb-4">Следите за нами</h4>
            <p className="text-foreground/60 text-sm">Instagram, Facebook, TikTok</p>
          </div>
        </div>

        <div className="border-t border-border pt-8 text-center text-foreground/60 text-sm">
          <p>&copy; 2025 EduNomad. Все права защищены.</p>
        </div>
      </div>
    </footer>
  )
}
