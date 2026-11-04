import { Calendar, Coffee, MapPin, Sparkles, Star } from "lucide-react";

interface HeroProps {
  onOpenBookingModal?: () => void;
}

export const HeroSection = ({ onOpenBookingModal }: HeroProps) => {
  return (
    <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-[120px] pb-[80px] text-center z-10 flex flex-col items-center">
      <div className="inline-flex items-center gap-2 px-4 py-1.5  mb-2 rounded-full bg-[#1A1612]/60 border border-[#C5A880]/30 backdrop-blur-sm">
        <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
        <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] font-medium text-[#C5A880]">
          Преміум простір краси, догляду & релаксу в центрі Києва
        </span>
      </div>

      <div>
        <span className="font-serif italic text-[#D4B08C] text-lg sm:text-2xl mb-3 block">
          Мистецтво підкреслювати вашу природність
        </span>
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-light uppercase tracking-[0.1em] text-[#F5F0EA] leading-tight bloc">
          Твій стиль.
        </h1>
        <span className="text-4xl sm:text-6xl lg:text-7xl font-serif font-light uppercase tracking-[0.1em] text-[#C5A880] leading-tight bloc">
          Твоя неповторність.
        </span>
      </div>

      <div className="pt-[30px] flex items-center">
        <p className="max-w-2xl mx-auto text-sm sm:text-base leading-relaxed mb-8">
          Складні техніки фарбування Airtouch, ювелірний манікюр Luxio, японські
          SPA-ритуали для волосся Lebel та невагомий природний макіяж у затишній
          атмосфері турботи.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
        <button onClick={onOpenBookingModal} className="flex items-center justify-center px-6 py-3.5 text-xs sm:text-sm uppercase tracking-widest font-semibold text-[#12100E] bg-gradient-to-r from-[#D4B08C] via-[#C5A880] to-[#B3936B] hover:brightness-110 active:scale-95 rounded-full shadow-[0_0_20px_rgba(197,168,128,0.25)] transition-all duration-300">
          <Calendar className="w-4 h-4 mr-2 shrink-0" />
          <span>Записатися на візит</span>
        </button>
        <button className="flex items-center justify-center px-6 py-3.5 text-xs sm:text-sm uppercase tracking-widest font-medium text-[#F5F0EA] hover:text-[#C5A880] bg-transparent border border-[#3A332C] hover:border-[#C5A880] rounded-full transition-all duration-300 active:scale-95">
          <span>Меню послуг та прайс</span>
          <span className="ml-2 text-sm">↓</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 w-full max-w-5xl mx-auto border-t border-[#26211C]/60 pt-8 mt-10">
        {/* Картка 1: Локація */}
        <div className="group flex items-center gap-3 px-6 py-3.5 rounded-2xl bg-[#14110E] border border-[#2A241F] hover:border-[#D4B08C]/40 transition-all duration-300 text-left shadow-[0_4px_20px_rgba(0,0,0,0.2)]">
          <div className="w-8 h-8 rounded-lg bg-[#1E1914] flex items-center justify-center border border-[#3A3026] text-[#D4B08C] shrink-0 group-hover:scale-105 transition-transform duration-300">
            <MapPin className="w-4 h-4 text-[#D4B08C]" />
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-[9px] uppercase tracking-[0.18em] text-[#8C7A6B] font-medium">
              Локація
            </span>
            <span className="text-[11px] sm:text-xs font-medium text-[#F5F0EA] tracking-wide">
              вул. Велика Васильківська, 42
            </span>
          </div>
        </div>

        {/* Картка 2: Сервіс & Комфорт */}
        <div className="group flex items-center gap-3 px-6 py-3.5 rounded-2xl bg-[#14110E] border border-[#2A241F] hover:border-[#D4B08C]/40 transition-all duration-300 text-left shadow-[0_4px_20px_rgba(0,0,0,0.2)]">
          <div className="w-8 h-8 rounded-lg bg-[#1E1914] flex items-center justify-center border border-[#3A3026] text-[#D4B08C] shrink-0 group-hover:scale-105 transition-transform duration-300">
            <Coffee className="w-4 h-4 text-[#D4B08C]" />
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-[9px] uppercase tracking-[0.18em] text-[#8C7A6B] font-medium">
              Сервіс &amp; Комфорт
            </span>
            <span className="text-[11px] sm:text-xs font-medium text-[#F5F0EA] tracking-wide">
              Просекко, матча, кава &amp; масаж
            </span>
          </div>
        </div>

        {/* Картка 3: Рейтинг клієнтів */}
        <div className="group flex items-center gap-3 px-6 py-3.5 rounded-2xl bg-[#14110E] border border-[#2A241F] hover:border-[#D4B08C]/40 transition-all duration-300 text-left shadow-[0_4px_20px_rgba(0,0,0,0.2)]">
          <div className="w-8 h-8 rounded-lg bg-[#1E1914] flex items-center justify-center border border-[#3A3026] text-[#D4B08C] shrink-0 group-hover:scale-105 transition-transform duration-300">
            <Star className="w-4 h-4 text-[#D4B08C] fill-[#D4B08C]/30" />
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-[9px] uppercase tracking-[0.18em] text-[#8C7A6B] font-medium">
              Рейтинг клієнтів
            </span>
            <span className="text-[11px] sm:text-xs font-medium text-[#F5F0EA] tracking-wide">
              5.0 ★{" "}
              <span className="font-normal text-[#8C7A6B] text-[10px]">
                (понад 450 відгуків)
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
