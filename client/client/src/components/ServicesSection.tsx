import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { getCategoriesWithServices } from "@/api/services";
import type { CategoryWithServicesDto, ServiceDto } from "@/types";
import { Search, Clock } from "lucide-react";

interface Props {
  onSelectService?: (service: ServiceDto) => void;
}

const pill = (active: boolean) =>
  `px-4 py-2 rounded-full text-xs font-medium transition-all ${
    active
      ? "bg-[#1A1A1A] text-white"
      : "bg-[#EAE8E3] text-[#4A4641] hover:bg-[#E0DDD5]"
  }`;

export const ServicesSection = ({ onSelectService }: Props) => {
  const {
    data: categories,
    isLoading,
    isError,
  } = useQuery<CategoryWithServicesDto[]>({
    queryKey: ["categories-with-services"],
    queryFn: getCategoriesWithServices,
  });

  const [selected, setSelected] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.toLowerCase();

    return (categories ?? [])
      .filter((c) => selected === "all" || c.id === selected)
      .map((c) => ({
        ...c,
        services: (c.services ?? []).filter((s) =>
          `${s.name} ${s.description ?? ""}`.toLowerCase().includes(q),
        ),
      }))
      .filter((c) => c.services.length > 0);
  }, [categories, selected, search]);

  const tabs = [{ id: "all", name: "Всі напрямки" }, ...(categories ?? [])];

  return (
    <section id="services" className="py-16 bg-[#F9F8F6] text-[#1A1A1A]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-[#9A8268] font-medium block mb-2">
            ПРОЗОРІ ТАРИФИ · ПРЕМІАЛЬНІ БРЕНДИ LEBEL, K18 & LUXIO
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl uppercase tracking-wider">
            ПРАЙС ПОСЛУГ
          </h2>
          <p className="text-xs sm:text-sm text-[#706B65] max-w-2xl mx-auto mt-4 font-light leading-relaxed">
            Кожна процедура включає делікатну консультацію майстра, релакс-миття
            голови або антисептичну обробку та напої з нашого бару.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 mb-12">
          <div className="flex flex-wrap gap-2">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setSelected(t.id)}
                className={pill(selected === t.id)}
              >
                {t.name}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-[#8C867F] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Пошук послуги чи догляду..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-[#EAE8E3] rounded-full text-xs placeholder-[#8C867F] focus:outline-none focus:ring-1 focus:ring-[#1A1A1A]"
            />
          </div>
        </div>

        {isLoading && (
          <p className="text-center py-16 text-[#706B65] text-xs uppercase tracking-widest animate-pulse">
            Завантаження меню послуг...
          </p>
        )}
        {isError && (
          <p className="text-center py-12 text-red-600 text-xs">
            Не вдалося завантажити список послуг.
          </p>
        )}
        {!isLoading && filtered.length === 0 && (
          <p className="text-center py-12 text-[#8C867F] text-xs uppercase tracking-widest">
            За вашим запитом послуг не знайдено
          </p>
        )}

        <div className="space-y-14">
          {filtered.map((cat) => (
            <div key={cat.id} className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between border-b border-[#E0DDD5] pb-3 gap-1">
                <h3 className="font-serif text-2xl">{cat.name}</h3>
                {cat.description && (
                  <span className="text-xs text-[#8C867F] font-light">
                    {cat.description}
                  </span>
                )}
              </div>

              {cat.services.map((s) => (
                <div key={s.id} className="flex flex-col gap-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-semibold shrink-0">
                      {s.name}
                    </span>
                    <div className="flex-1 border-b border-dotted border-[#CCC8C0] mx-2 mb-1 hidden sm:block" />
                    <div className="flex items-center gap-4 shrink-0">
                      <span className="font-semibold text-sm sm:text-base">
                        {s.price} ₴
                      </span>
                      <button
                        onClick={() => onSelectService?.(s)}
                        className="px-4 py-1.5 rounded-full bg-[#1A1A1A] hover:bg-[#333] text-white text-xs font-medium transition-all active:scale-95"
                      >
                        + Обрати
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-xs text-[#706B65]">
                    {s.description && <span>{s.description}</span>}
                    {s.durationMinutes > 0 && (
                      <span className="flex items-center gap-1 text-[#8C867F] shrink-0">
                        <Clock className="w-3 h-3" />
                        {s.durationMinutes} хв
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};