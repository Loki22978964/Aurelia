import { getMasterSlots } from "@/api/masters";
import type { Step3DateTimeProps, TimeSlotDto } from "@/types";
import { useQuery } from "@tanstack/react-query";
import { Calendar, Clock } from "lucide-react";
import { useState } from "react";

export const Step3DateTime = ({
  selectedMasterId,
  selectedServiceId,
  selectedDateTime,
  onSelectDateTime,
}: Step3DateTimeProps) => {
  const todayStr = new Date().toISOString().split("T")[0];
  const [selectedDate, setSelectedDate] = useState<string>(todayStr);

  const availableDates = Array.from({ length: 14 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);

    return {
      fullDate: d.toISOString().split("T")[0],
      dayName: d.toLocaleDateString("uk-UA", { weekday: "short" }),
      dayNumber: d.getDate(),
      monthName: d.toLocaleDateString("uk-UA", { month: "short" }),
    };
  });

  const {
    data: slots,
    isLoading,
    isError,
  } = useQuery<TimeSlotDto[]>({
    queryKey: [
      "master-slots",
      selectedMasterId,
      selectedServiceId,
      selectedDate,
    ],
    queryFn: () =>
      getMasterSlots(selectedMasterId!, selectedServiceId!, selectedDate),
    enabled: !!selectedMasterId && !!selectedServiceId && !!selectedDate,
  });

  return (
    <div className="space-y-6">
      {/* Секція вибору дати */}
      <div className="space-y-3">
        <div className="flex justify-between items-center text-sm">
          <div className="flex items-center gap-2 text-[#F5F0EA] font-medium">
            <Calendar size={18} className="text-[#C5A880]" />
            <span>Оберіть зручний день візиту</span>
          </div>
          <span className="text-xs text-[#8C7A6B]">Найближчі 14 днів</span>
        </div>

        {/* Карусель / сітка дат */}
        <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 max-h-[180px] overflow-y-auto pr-1">
          {availableDates.map((d) => {
            const isSelected = d.fullDate === selectedDate;
            return (
              <button
                key={d.fullDate}
                type="button"
                onClick={() => setSelectedDate(d.fullDate)}
                className={`flex flex-col items-center p-2 rounded-xl transition-all border ${
                  isSelected
                    ? "bg-[#C5A880] text-[#14110E] border-[#C5A880] font-semibold"
                    : "bg-[#1E1914] text-[#8C7A6B] hover:text-[#F5F0EA] border-[#2A241F]"
                }`}
              >
                <span className="text-[10px] uppercase font-medium">
                  {d.dayName}
                </span>
                <span className="text-base font-bold my-0.5">
                  {d.dayNumber}
                </span>
                <span className="text-[10px] uppercase">{d.monthName}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Секція вибору часу */}
      <div className="space-y-3 border-t border-[#2A241F] pt-4">
        <div className="flex items-center gap-2 text-sm text-[#F5F0EA] font-medium mb-3">
          <Clock size={18} className="text-[#C5A880]" />
          <span>Доступний час</span>
        </div>

        {isLoading ? (
          <div className="text-center py-8 text-[#8C7A6B]">
            Завантаження доступних слотів...
          </div>
        ) : isError ? (
          <div className="text-center py-8 text-red-400">
            Помилка завантаження слотів
          </div>
        ) : slots?.length === 0 ? (
          <div className="text-center py-8 text-[#8C7A6B] bg-[#1A1612] rounded-xl border border-[#2A241F]">
            Вихідний день або немає вільних слотів
          </div>
        ) : (
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2 max-h-[200px] overflow-y-auto pr-1">
            {slots?.map((slot) => {
              const timeFormatted = new Date(
                slot.startTimeUtc,
              ).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              });
              const isSelected = selectedDateTime === slot.startTimeUtc;

              return (
                <button
                  key={slot.startTimeUtc}
                  type="button"
                  disabled={!slot.isAvailable}
                  onClick={() => onSelectDateTime(slot.startTimeUtc)}
                  className={`py-2 px-3 rounded-lg text-sm font-medium transition-all border text-center ${
                    !slot.isAvailable
                      ? "opacity-30 cursor-not-allowed border-transparent bg-[#1A1612] text-[#8C7A6B] line-through"
                      : isSelected
                      ? "bg-[#C5A880] text-[#14110E] border-[#C5A880] shadow-md shadow-[#C5A880]/10"
                      : "bg-[#1E1914] text-[#F5F0EA] border-[#2A241F] hover:border-[#3A332C]"
                  }`}
                >
                  {timeFormatted}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
