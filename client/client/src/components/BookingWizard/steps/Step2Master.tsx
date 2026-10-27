import {  getActiveMastersByServiceId } from "@/api/masters";
import type { MasterResponseDto, Step2MasterProps } from "@/types";
import { useQuery } from "@tanstack/react-query";
import { Check } from "lucide-react";

export const Step2Master = ({
  selectedServiceId,
  selectedMasterId,
  onSelectMaster,
}: Step2MasterProps) => {
  const {
    data: masters,
    isLoading,
    isError,
  } = useQuery<MasterResponseDto[]>({
    queryKey: ["masters-list", selectedServiceId],
    queryFn: () => getActiveMastersByServiceId(selectedServiceId!),
    enabled: !!selectedServiceId,
  });

  if (isLoading) {
    return (
      <div className="text-center py-12 text-[#8C7A6B]">
        Завантаження майстрів...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center py-12 text-red-400">
        Помилка завантаження майстрів
      </div>
    );
  }

  return (
    <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
      {masters?.length === 0 ? (
        <div className="text-center py-8 text-[#8C7A6B]">
          Не знайдено майстрів для цієї послуги
        </div>
      ) : (
        masters?.map((m) => {
          const isSelected = m.id === selectedMasterId;
          return (
            <button
              key={m.id}
              onClick={() => onSelectMaster(m.id)}
              className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between gap-4 ${
                isSelected
                  ? "border-[#C5A880] bg-[#1E1914]/80 shadow-md shadow-[#C5A880]/5"
                  : "border-[#2A241F] bg-[#1A1612] hover:border-[#3A332C]"
              }`}
            >
              <div className="flex items-center gap-4">
                {/* Аватарка з плейсхолдером, якщо немає картинки */}
                <div className="w-14 h-14 rounded-full overflow-hidden border border-[#3A332C] bg-[#14110E] shrink-0 flex items-center justify-center">
                  <img
                    src={`/images/${m.id}.jpg`}
                    alt={m.fullName}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                  
                </div>

                <div className="space-y-0.5">
                  <span className="text-xs uppercase tracking-wider text-[#C5A880] font-medium">
                    {m.title || "Майстер"}
                  </span>
                  <h4 className="font-medium text-[#F5F0EA] text-base">
                    {m.fullName}
                  </h4>
                </div>
              </div>

              {/* Радіо-кнопка / Чекбокс вибору */}
              <div
                className={`w-6 h-6 rounded-full border flex items-center justify-center transition-all ${
                  isSelected
                    ? "border-[#C5A880] bg-[#C5A880] text-[#14110E]"
                    : "border-[#3A332C] bg-[#14110E]"
                }`}
              >
                {isSelected && <Check size={14} strokeWidth={3} />}
              </div>
            </button>
          );
        })
      )}
    </div>
  );
};
