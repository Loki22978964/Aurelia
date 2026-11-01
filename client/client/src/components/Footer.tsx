import { MapPin, Phone, Mail, Clock, Shield,  Send } from "lucide-react";
import { SiInstagram } from "react-icons/si";

export const Footer = () => {
  return (
    <footer id="contacts" className="bg-[#0D0D0D] text-[#F5F0EA] border-t border-[#1E1914] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ВЕРХНЯ ЧАСТИНА: 4 КОЛОНКИ */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-12">
          
          {/* КОЛОНКА 1: Бренд та опис */}
          <div className="flex flex-col justify-between">
            <div>
              <h3 className="font-serif text-2xl tracking-[0.25em] uppercase text-[#F5F0EA] mb-1">
                A U R A
              </h3>
              <p className="text-[9px] uppercase tracking-[0.3em] text-[#C5A880] font-medium mb-6">
                BEAUTY ATELIER & SPA
              </p>
              <p className="text-xs text-[#8C7A6B] font-light leading-relaxed max-w-xs">
                Преміальний салон краси в центрі Києва. Створюємо стильні образи, що гармонійно підкреслюють вашу індивідуальність та зберігають здоров’я волосся.
              </p>
            </div>

            {/* Соцмережі */}
            <div className="flex items-center gap-3 mt-6">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full border border-[#2A241F] flex items-center justify-center text-[#C5A880] hover:border-[#C5A880] hover:bg-[#1E1914] transition-all duration-300"
              >
                {/* <Instagram className="w-4 h-4" /> */}
                <SiInstagram className="w-4 h-4" />
              </a>
              <a
                href="https://t.me"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full border border-[#2A241F] flex items-center justify-center text-[#C5A880] hover:border-[#C5A880] hover:bg-[#1E1914] transition-all duration-300"
              >
                <Send className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* КОЛОНКА 2: Локація & Контакти */}
          <div>
            <h4 className="text-[11px] uppercase tracking-[0.2em] text-[#F5F0EA] font-semibold mb-4 border-b border-[#1E1914] pb-2">
              ЛОКАЦІЯ & КОНТАКТИ
            </h4>
            <ul className="space-y-4 text-xs">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C5A880] shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-[#F5F0EA]">Київ, Україна</p>
                  <p className="text-[#8C7A6B] font-light">вул. Велика Васильківська, 42</p>
                  <p className="text-[10px] text-[#6E6156] font-light">(метро «Олімпійська» / «Площа Українських Героїв»)</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#C5A880] shrink-0" />
                <a href="tel:+380674201188" className="text-[#F5F0EA] hover:text-[#C5A880] transition-colors font-medium">
                  +380 (67) 420-11-88
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#C5A880] shrink-0" />
                <a href="mailto:concierge@aurastudio.ua" className="text-[#8C7A6B] hover:text-[#F5F0EA] transition-colors font-light">
                  concierge@aurastudio.ua
                </a>
              </li>
            </ul>
          </div>

          {/* КОЛОНКА 3: Графік роботи */}
          <div>
            <h4 className="text-[11px] uppercase tracking-[0.2em] text-[#F5F0EA] font-semibold mb-4 border-b border-[#1E1914] pb-2">
              ГРАФІК РОБОТИ
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#C5A880] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-medium text-[#F5F0EA]"> Щодня: 09:00 — 21:00</p>
                  <p className="text-[11px] text-[#8C7A6B] font-light mt-1 leading-relaxed">
                    Обслуговування за попереднім записом або у вільні вікна. Без вихідних.
                  </p>
                </div>
              </div>

              <button className="w-full py-3 px-4 rounded-full bg-[#C5A880] text-[#0D0D0D] hover:bg-[#D4B78F] font-medium text-xs uppercase tracking-widest transition-all duration-300 mt-2">
                ЗАБРОНЮВАТИ ВІЗИТ
              </button>
            </div>
          </div>

          {/* КОЛОНКА 4: Розділи салону */}
          <div>
            <h4 className="text-[11px] uppercase tracking-[0.2em] text-[#F5F0EA] font-semibold mb-4 border-b border-[#1E1914] pb-2">
              РОЗДІЛИ САЛОНУ
            </h4>
            <ul className="space-y-2.5 text-xs uppercase tracking-wider font-medium text-[#8C7A6B]">
              <li>
                <a href="#services" className="hover:text-[#C5A880] transition-colors">
                  ПРАЙС ТА ПОСЛУГИ
                </a>
              </li>
              <li>
                <a href="#masters" className="hover:text-[#C5A880] transition-colors">
                  КОМАНДА МАЙСТРІВ
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#C5A880] transition-colors">
                  АТМОСФЕРА & SPA-РИТУАЛИ
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#C5A880] transition-colors">
                  ПОРТФОЛІО ТА ГАЛЕРЕЯ
                </a>
              </li>
            </ul>

            <div className="mt-6 pt-4 border-t border-[#1E1914]">
              <a
                href="/admin"
                className="inline-flex items-center gap-2 text-[11px] text-[#6E6156] hover:text-[#C5A880] transition-colors font-light"
              >
                <Shield className="w-3.5 h-3.5 text-[#C5A880]" />
                Панель керування салоном
              </a>
            </div>
          </div>

        </div>

        {/* НИЖНЯ ЧАСТИНА: Копірайт та фішки */}
        <div className="pt-8 border-t border-[#1E1914] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#6E6156] font-light">
          <p>© 2026 Aura Beauty Salon Kyiv. Зроблено з любов'ю до краси.</p>
          <div className="flex items-center gap-4">
            <span>Преміальний сервіс</span>
            <span>·</span>
            <span>Власна парковка</span>
            <span>·</span>
            <span>Specialty Coffee & Bar</span>
          </div>
        </div>
      </div>
    </footer>
  );
};