import { getCategoriesWithServices } from "@/api/services";
import type { CategoryWithServicesDto, Step1ServiceProps } from "@/types";
import { useQuery } from "@tanstack/react-query";
import { Check, Clock } from "lucide-react";
import { useState } from "react";

export const Step1Service = ({ selectedServiceId, onSelectService }: Step1ServiceProps) => {
  const { data: categories = [], isLoading, isError } = useQuery<CategoryWithServicesDto[]>({
    queryKey: ["categories-with-services"],
    queryFn: getCategoriesWithServices,
  });

  // undefined = the user has not picked a tab yet
  const [pickedCategoryId, setPickedCategoryId] = useState<string | undefined>(undefined);

  // Derived instead of set in an effect: the picked tab, else the tab of the selected service, else the first one
  const activeCategoryId =
    pickedCategoryId ??
    categories.find((c) => c.services.some((s) => s.id === selectedServiceId))?.id ??
    categories[0]?.id;

  const services = categories.find((c) => c.id === activeCategoryId)?.services ?? [];

  if (isLoading) {
    return <p className="text-center py-12 text-sm text-[#8C7A6B] animate-pulse">Завантаження послуг…</p>;
  }

  if (isError) {
    return <p className="text-center py-12 text-sm text-red-300">Не вдалося завантажити послуги.</p>;
  }

  return (
    <div className="space-y-5">
      <div role="tablist" className="flex gap-2 overflow-x-auto [scrollbar-width:thin] [scrollbar-color:#3A332C_transparent] pb-1 -mx-1 px-1">
        {categories.map((cat) => {
          const isActive = cat.id === activeCategoryId;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setPickedCategoryId(cat.id)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap border transition-all ${
                isActive
                  ? "bg-[#C5A880] text-[#14110E] border-[#C5A880]"
                  : "bg-transparent text-[#8C7A6B] border-[#2A241F] hover:text-[#F5F0EA] hover:border-[#3A332C]"
              }`}
            >
              {cat.name}
            </button>
          );
        })}
      </div>

      {services.length === 0 ? (
        <p className="text-center py-10 text-sm text-[#8C7A6B]">У цій категорії поки немає послуг.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {services.map((serv) => {
            const isSelected = serv.id === selectedServiceId;
            return (
              <button
                key={serv.id}
                type="button"
                onClick={() => onSelectService(serv.id)}
                aria-pressed={isSelected}
                className={`relative text-left p-4 rounded-xl border transition-all flex flex-col gap-3 ${
                  isSelected
                    ? "border-[#C5A880] bg-[#C5A880]/5 shadow-lg shadow-[#C5A880]/5"
                    : "border-[#2A241F] bg-[#1A1612] hover:border-[#3A332C] hover:bg-[#1E1914]"
                }`}
              >
                {isSelected && (
                  <span className="absolute top-3 right-3 flex h-5 w-5 items-center justify-center rounded-full bg-[#C5A880] text-[#14110E]">
                    <Check className="w-3 h-3" strokeWidth={3} />
                  </span>
                )}
                <div className="space-y-1 pr-6">
                  <h4 className="text-sm font-medium text-[#F5F0EA]">{serv.name}</h4>
                  {serv.description && (
                    <p className="text-xs text-[#8C7A6B] line-clamp-2 leading-relaxed">{serv.description}</p>
                  )}
                </div>
                <div className="mt-auto flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 text-[#8C7A6B]">
                    <Clock className="w-3.5 h-3.5 text-[#C5A880]" />
                    {serv.durationMinutes} хв
                  </span>
                  <span className="text-sm font-semibold text-[#C5A880]">{serv.price} ₴</span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
