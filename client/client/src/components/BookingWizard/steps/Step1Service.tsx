import { getCategoriesWithServices } from "@/api/services";
import type { CategoryWithServicesDto, Step1ServiceProps } from "@/types";
import { useQuery } from "@tanstack/react-query";
import { Clock } from "lucide-react";
import { useEffect, useState } from "react";

export const Step1Service = ({ selectedServiceId, onSelectService }: Step1ServiceProps) => {
  const {
    data: categories,
    isLoading,
    isError,
  } = useQuery<CategoryWithServicesDto[]>({
    queryKey: ["categories-with-services"],
    queryFn: getCategoriesWithServices,
  });

  const [selectedCategoryId, setSelectedCategoryId] = useState<
    string | undefined
  >(undefined);

  useEffect(() => {
    if (categories && categories.length > 0 && !selectedCategoryId) {
      setSelectedCategoryId(categories[0].id);
    }
  }, [categories, selectedCategoryId]);

  const currentCategory = categories?.find(
    (cat) => cat.id === selectedCategoryId,
  );
  const services = currentCategory?.services || [];

  if (isLoading) {
    return <div className="text-center py-12 text-[#8C7A6B]">Завантаження послуг...</div>;
  }

  if (isError) {
    return <div className="text-center py-12 text-red-400">Помилка завантаження послуг</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex gap-2 overflow-x-auto pb-2 border-b border-[#2A241F] scrollbar-none">
        {categories?.map((cat) => {
          const isSelected = cat.id === selectedCategoryId;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategoryId(cat.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                isSelected
                  ? "bg-[#C5A880] text-[#14110E]"
                  : "bg-[#1E1914] text-[#8C7A6B] hover:text-[#F5F0EA] border border-[#2A241F]"
              }`}
            >
              {cat.name}
            </button>
          );
        })}
      </div>

      <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
        {services.length === 0 ? (
          <div className="text-center py-8 text-[#8C7A6B]">У цій категорії поки немає послуг</div>
        ) : (
          services.map((serv) => {
            const isSelected = serv.id === selectedServiceId;
            return (
              <div
                key={serv.id}
                onClick={() => onSelectService(serv.id)}
                className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer flex justify-between items-center gap-4 ${
                  isSelected
                    ? "border-[#C5A880] bg-[#1E1914]/80 shadow-md shadow-[#C5A880]/5"
                    : "border-[#2A241F] bg-[#1A1612] hover:border-[#3A332C]"
                }`}
              >
                <div className="space-y-1">
                  <h4 className="font-medium text-[#F5F0EA]">{serv.name}</h4>
                  <p className="text-xs text-[#8C7A6B] line-clamp-2">{serv.description}</p>
                  <div className="flex items-center gap-1.5 text-xs text-[#8C7A6B] pt-1">
                    <Clock size={14} className="text-[#C5A880]" />
                    <span>{serv.durationMinutes} хв</span>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-base font-semibold text-[#C5A880]">
                    {serv.price} ₴
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};