import { Glasses, ShieldCheck, Sparkles, Music } from "lucide-react";

export const AboutSection = () => {
  return (
    <section id="rituals" className="py-20 lg:py-28 bg-[#0D0D0D] text-[#F5F0EA] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* ЛІВА ЧАСТИНА (Текст та переваги) */}
        <div>
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-[#C5A880] font-medium mb-4 flex items-center gap-2">
            <span>✨</span> Філософія краси та затишку
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#F5F0EA] font-normal leading-tight mb-6">
            Більше ніж процедури. <br />
            <span className="italic font-serif text-[#C5A880]/90 block mt-1">
              Ваш щоденний ритуал перезавантаження.
            </span>
          </h2>

          {/* Перший абзац */}
          <p className="text-xs sm:text-sm text-[#8C7A6B] font-light leading-relaxed mb-3">
            В Aura ми перетворили салонний візит на делікатний ритуал турботи.
            М’яке тепле світло, аромат білого мускусу та сандалу, комфортні
            крісла-реклайнери та відсутність зайвого шуму.
          </p>

          {/* Другий абзац — зроблено трохи сірішим */}
          <p className="text-xs sm:text-sm text-[#6E6156] font-light leading-relaxed mb-8">
            Ми починаємо з уважної бесіди та діагностики, щоб підкреслити
            саме вашу унікальність, зберігаючи здоров’я волосся та шкіри.
          </p>

          {/* СІТКА ПЕРЕВАГ (2х2) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
            {/* 1. Prosecco & Matcha bar */}
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-[#14110E] border border-[#2A241F] flex items-center justify-center shrink-0 text-[#C5A880]">
                <Glasses className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-[11px] uppercase tracking-wider text-[#F5F0EA] font-semibold mb-1">
                  PROSECCO & MATCHA BAR
                </h4>
                <p className="text-[11px] text-[#7A6B5D] font-light leading-normal">
                  Келих холодного просеко, авторська матча, спешелті кава та частування кожному гостю.
                </p>
              </div>
            </div>

            {/* 2. Медичний автоклав */}
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-[#14110E] border border-[#2A241F] flex items-center justify-center shrink-0 text-[#C5A880]">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-[11px] uppercase tracking-wider text-[#F5F0EA] font-semibold mb-1">
                  МЕДИЧНИЙ АВТОКЛАВ
                </h4>
                <p className="text-[11px] text-[#7A6B5D] font-light leading-normal">
                  3-рівнева стерилізація медичного рівня. Крафт-пакет розкривається виключно при вас.
                </p>
              </div>
            </div>

            {/* 3. Селективні бренди */}
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-[#14110E] border border-[#2A241F] flex items-center justify-center shrink-0 text-[#C5A880]">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-[11px] uppercase tracking-wider text-[#F5F0EA] font-semibold mb-1">
                  СЕЛЕКТИВНІ БРЕНДИ
                </h4>
                <p className="text-[11px] text-[#7A6B5D] font-light leading-normal">
                  Lebel, K18, L'Alga, Kevin Murphy — преміальна косметика, що живить і відновлює.
                </p>
              </div>
            </div>

            {/* 4. Aroma & Sound SPA */}
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-[#14110E] border border-[#2A241F] flex items-center justify-center shrink-0 text-[#C5A880]">
                <Music className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-[11px] uppercase tracking-wider text-[#F5F0EA] font-semibold mb-1">
                  AROMA & SOUND SPA
                </h4>
                <p className="text-[11px] text-[#7A6B5D] font-light leading-normal">
                  Дифузори з нішевими ароматами та розслабляючі lounge-плейлисти для повного спокою.
                </p>
              </div>
            </div>
          </div>

          {/* КНОПКА */}
          <button className="px-8 py-3.5 rounded-full bg-[#C5A880] text-[#0D0D0D] hover:bg-[#D4B78F] font-medium text-xs uppercase tracking-widest transition-all duration-300 shadow-lg shadow-[#C5A880]/10">
            ВІДЧУТИ АТМОСФЕРУ AURA
          </button>
        </div>

        {/* ПРАВА ЧАСТИНА (Фотографії та плашка 100%) */}
        <div className="relative">
          <div className="relative w-full h-[480px] sm:h-[560px] rounded-2xl overflow-hidden border border-[#2A241F]">
            <img
              src="/images/interior.jpg"
              alt="Aura Salon Interior"
              className="w-full h-full object-cover"
            />
            {/* Градієнтне затемнення знизу для кращої читабельності плашки */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/60 via-transparent to-transparent" />
          </div>

          {/* ПЛАШКА "100% ІНДИВІДУАЛЬНИЙ ПІДХІД" */}
          <div className="absolute -bottom-6 left-6 right-6 sm:right-auto sm:max-w-xs bg-[#14110E]/90 backdrop-blur-md border border-[#2A241F] p-5 rounded-xl shadow-2xl">
            <div className="font-serif text-2xl text-[#C5A880] font-medium mb-1">
              100%
            </div>
            <div className="text-xs uppercase tracking-wider text-[#F5F0EA] font-semibold mb-2">
              ІНДИВІДУАЛЬНИЙ ПІДХІД
            </div>
            <p className="text-[11px] text-[#8C7A6B] font-light leading-relaxed">
              Ми закладаємо щедрий час між записами, щоб ви насолоджувалися кожною хвилиною без поспіху.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};