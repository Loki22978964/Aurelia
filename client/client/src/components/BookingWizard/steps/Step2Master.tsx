import { getActiveMastersByServiceId } from "@/api/masters";
import type { MasterResponseDto, Step2MasterProps } from "@/types";
import { useQuery } from "@tanstack/react-query";
import { Check } from "lucide-react";

const initials = (fullName: string) =>
  fullName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

export const Step2Master = ({ selectedServiceId, selectedMasterId, onSelectMaster }: Step2MasterProps) => {
  const { data: masters = [], isLoading, isError } = useQuery<MasterResponseDto[]>({
    queryKey: ["masters-list", selectedServiceId],
    queryFn: () => getActiveMastersByServiceId(selectedServiceId!),
    enabled: !!selectedServiceId,
  });

  if (isLoading) {
    return <p className="text-center py-12 text-sm text-[#8C7A6B] animate-pulse">Завантаження майстрів…</p>;
  }

  if (isError) {
    return <p className="text-center py-12 text-sm text-red-300">Не вдалося завантажити майстрів.</p>;
  }

  if (masters.length === 0) {
    return (
      <p className="text-center py-12 text-sm text-[#8C7A6B]">
        Зараз немає майстрів для цієї послуги. Оберіть іншу послугу на першому кроці.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {masters.map((m) => {
        const isSelected = m.id === selectedMasterId;
        return (
          <button
            key={m.id}
            type="button"
            onClick={() => onSelectMaster(m.id)}
            aria-pressed={isSelected}
            className={`text-left p-4 rounded-xl border transition-all flex items-center gap-4 ${
              isSelected
                ? "border-[#C5A880] bg-[#C5A880]/5 shadow-lg shadow-[#C5A880]/5"
                : "border-[#2A241F] bg-[#1A1612] hover:border-[#3A332C] hover:bg-[#1E1914]"
            }`}
          >
            <span className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#3A332C] bg-[#14110E] text-sm font-medium text-[#C5A880]">
              {initials(m.fullName)}
              <img
                src={`/images/${m.id}.jpg`}
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            </span>

            <span className="min-w-0 flex-1">
              <span className="block text-[10px] uppercase tracking-wider text-[#C5A880]">{m.title || "Майстер"}</span>
              <span className="block truncate text-sm font-medium text-[#F5F0EA]">{m.fullName}</span>
            </span>

            <span
              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-all ${
                isSelected ? "border-[#C5A880] bg-[#C5A880] text-[#14110E]" : "border-[#3A332C]"
              }`}
            >
              {isSelected && <Check className="w-3 h-3" strokeWidth={3} />}
            </span>
          </button>
        );
      })}
    </div>
  );
};
