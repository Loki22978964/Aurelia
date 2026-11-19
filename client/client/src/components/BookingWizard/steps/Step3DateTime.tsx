import { getMasterSlots } from "@/api/masters";
import type { Step3DateTimeProps, TimeSlotDto } from "@/types";
import { useQuery } from "@tanstack/react-query";
import { Calendar, Clock } from "lucide-react";
import { useState } from "react";

const DAYS_AHEAD = 14;

/**
 * YYYY-MM-DD in the user's local time.
 * toISOString() would use UTC and shift the date back by a day between midnight and 02:00/03:00 in Kyiv.
 */
const toLocalDateKey = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

const timeFormatter = new Intl.DateTimeFormat("uk-UA", { hour: "2-digit", minute: "2-digit" });

const dayClass = (isSelected: boolean, isWeekend: boolean) => {
  if (isSelected) return "bg-[#C5A880] text-[#14110E] border-[#C5A880] shadow-lg shadow-[#C5A880]/15";
  if (isWeekend) return "border-[#1E1914] text-[#4A3E31] hover:border-[#2A241F]";
  return "bg-[#1A1612] border-[#2A241F] text-[#B8A99A] hover:border-[#3A332C] hover:text-[#F5F0EA]";
};

const slotClass = (isAvailable: boolean, isSelected: boolean) => {
  if (!isAvailable) return "border-transparent text-[#4A3E31] line-through cursor-not-allowed";
  if (isSelected) return "bg-[#C5A880] text-[#14110E] border-[#C5A880] shadow-lg shadow-[#C5A880]/15";
  return "bg-[#1A1612] text-[#F5F0EA] border-[#2A241F] hover:border-[#C5A880]/60";
};

export const Step3DateTime = ({
  selectedMasterId,
  selectedServiceId,
  selectedDateTime,
  onSelectDateTime,
}: Step3DateTimeProps) => {
  // Coming back to this step shows the day of the already chosen time
  const [selectedDate, setSelectedDate] = useState<string>(() =>
    toLocalDateKey(selectedDateTime ? new Date(selectedDateTime) : new Date()),
  );

  const availableDates = Array.from({ length: DAYS_AHEAD }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return {
      key: toLocalDateKey(d),
      dayName: d.toLocaleDateString("uk-UA", { weekday: "short" }),
      dayNumber: d.getDate(),
      monthName: d.toLocaleDateString("uk-UA", { month: "short" }),
      // The salon does not work on weekends (MastersService returns no slots)
      isWeekend: d.getDay() === 0 || d.getDay() === 6,
    };
  });

  const { data: slots = [], isLoading, isError } = useQuery<TimeSlotDto[]>({
    queryKey: ["master-slots", selectedMasterId, selectedServiceId, selectedDate],
    queryFn: () => getMasterSlots(selectedMasterId!, selectedServiceId!, selectedDate),
    enabled: !!selectedMasterId && !!selectedServiceId,
  });

  const hasFreeSlots = slots.some((s) => s.isAvailable);

  return (
    <div className="space-y-6">
      <section className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <h3 className="flex items-center gap-2 font-medium">
            <Calendar className="w-4 h-4 text-[#C5A880]" /> День візиту
          </h3>
          <span className="text-[11px] text-[#8C7A6B]">найближчі {DAYS_AHEAD} днів</span>
        </div>

        <div className="flex gap-2 overflow-x-auto [scrollbar-width:thin] [scrollbar-color:#3A332C_transparent] pb-2 -mx-1 px-1 snap-x">
          {availableDates.map((d) => {
            const isSelected = d.key === selectedDate;
            return (
              <button
                key={d.key}
                type="button"
                onClick={() => setSelectedDate(d.key)}
                aria-pressed={isSelected}
                className={`snap-start flex w-14 shrink-0 flex-col items-center rounded-xl border py-2 transition-all ${dayClass(isSelected, d.isWeekend)}`}
              >
                <span className="text-[10px] uppercase">{d.dayName}</span>
                <span className="text-lg font-semibold leading-tight">{d.dayNumber}</span>
                <span className="text-[10px] uppercase">{d.monthName}</span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="space-y-3 border-t border-[#2A241F] pt-5">
        <h3 className="flex items-center gap-2 text-sm font-medium">
          <Clock className="w-4 h-4 text-[#C5A880]" /> Вільний час
        </h3>

        {isLoading && (
          <p className="py-8 text-center text-sm text-[#8C7A6B] animate-pulse">Шукаємо вільні слоти…</p>
        )}

        {isError && <p className="py-8 text-center text-sm text-red-300">Не вдалося завантажити слоти.</p>}

        {!isLoading && !isError && !hasFreeSlots && (
          <p className="py-8 text-center text-sm text-[#8C7A6B] bg-[#1A1612] rounded-xl border border-[#2A241F]">
            {slots.length === 0 ? "У цей день салон не працює." : "На цей день вільних місць немає. Спробуйте інший."}
          </p>
        )}

        {!isLoading && !isError && hasFreeSlots && (
          <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
            {slots.map((slot) => {
              const isSelected = selectedDateTime === slot.startTimeUtc;
              return (
                <button
                  key={slot.startTimeUtc}
                  type="button"
                  disabled={!slot.isAvailable}
                  onClick={() => onSelectDateTime(slot.startTimeUtc)}
                  aria-pressed={isSelected}
                  className={`py-2 rounded-lg border text-sm font-medium transition-all ${slotClass(slot.isAvailable, isSelected)}`}
                >
                  {timeFormatter.format(new Date(slot.startTimeUtc))}
                </button>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
