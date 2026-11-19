import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getManagementAppointments,
  updateAppointmentStatus,
  type AppointmentStatus,
  type ManagementAppointmentDto,
} from "@/api/management";
import { Clock, User, Sparkles, Scissors } from "lucide-react";

const STATUS_CONFIG: Record<AppointmentStatus, { label: string; badgeClass: string }> = {
  Pending: {
    label: "Очікує",
    badgeClass: "bg-[#C5A880]/10 text-[#C5A880] border-[#C5A880]/30",
  },
  Confirmed: {
    label: "Підтверджено",
    badgeClass: "bg-emerald-500/10 text-emerald-300 border-emerald-500/30",
  },
  Completed: {
    label: "Завершено",
    badgeClass: "bg-blue-500/10 text-blue-300 border-blue-500/30",
  },
  Cancelled: {
    label: "Скасовано",
    badgeClass: "bg-red-500/10 text-red-300 border-red-500/30",
  },
};

const formatTimeRange = (startUtc: string, endUtc: string) => {
  const start = new Date(startUtc);
  const end = new Date(endUtc);

  const dateStr = start.toLocaleDateString("uk-UA", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });

  const startTimeStr = start.toLocaleTimeString("uk-UA", { hour: "2-digit", minute: "2-digit" });
  const endTimeStr = end.toLocaleTimeString("uk-UA", { hour: "2-digit", minute: "2-digit" });

  return `${dateStr}, ${startTimeStr} – ${endTimeStr}`;
};

interface AppointmentsBoardProps {
  /** Heading shown above the status filters. */
  title: string;
  /** Show the master's name on each card (admin sees everyone's appointments). */
  showMaster?: boolean;
}

/**
 * Appointments list with status filters and status actions.
 * The backend decides what is returned: a master gets only their own appointments, an admin gets all.
 */
export const AppointmentsBoard = ({ title, showMaster = false }: AppointmentsBoardProps) => {
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const queryClient = useQueryClient();

  const { data: appointments = [], isLoading, isError } = useQuery<ManagementAppointmentDto[]>({
    queryKey: ["management-appointments"],
    queryFn: getManagementAppointments,
  });

  const { mutate: changeStatus, isPending: isUpdating } = useMutation({
    mutationFn: ({ id, status }: { id: string; status: AppointmentStatus }) =>
      updateAppointmentStatus(id, status),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["management-appointments"] });
      // A cancelled appointment frees its slot; the client's "my appointments" list changes too
      await queryClient.invalidateQueries({ queryKey: ["master-slots"] });
      await queryClient.invalidateQueries({ queryKey: ["my-appointments"] });
    },
  });

  const filteredAppointments = appointments.filter(
    (a) => filterStatus === "all" || a.status === filterStatus
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 bg-[#14110E] p-4 rounded-2xl border border-[#2A241F]">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#C5A880]" />
          <span className="text-sm font-medium text-[#F5F0EA]">{title}</span>
        </div>

        <div className="flex flex-wrap gap-2 text-xs">
          {[
            { id: "all", label: "Усі" },
            { id: "Pending", label: "Очікують" },
            { id: "Confirmed", label: "Підтверджені" },
            { id: "Completed", label: "Завершені" },
            { id: "Cancelled", label: "Скасовані" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterStatus(tab.id)}
              className={`px-3.5 py-1.5 rounded-full border transition-all ${
                filterStatus === tab.id
                  ? "bg-[#C5A880] text-[#14110E] border-[#C5A880] font-semibold"
                  : "border-[#2A241F] text-[#8C7A6B] hover:border-[#3A332C] hover:text-[#D4C8BE]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {isLoading && (
        <p className="py-20 text-center text-sm text-[#8C7A6B] animate-pulse">
          Завантаження розкладу...
        </p>
      )}

      {isError && (
        <div className="py-12 text-center text-xs text-red-300 bg-red-500/10 border border-red-500/30 rounded-xl">
          Помилка завантаження. Перевірте токен авторизації.
        </div>
      )}

      {!isLoading && !isError && filteredAppointments.length === 0 && (
        <div className="py-16 text-center bg-[#14110E] border border-[#2A241F] rounded-2xl">
          <p className="text-sm text-[#8C7A6B]">Записів не знайдено.</p>
        </div>
      )}

      {!isLoading && !isError && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredAppointments.map((item) => {
            const statusMeta = STATUS_CONFIG[item.status] ?? {
              label: item.status,
              badgeClass: "bg-gray-500/10 text-gray-300 border-gray-500/30",
            };

            return (
              <div
                key={item.id}
                className="bg-[#14110E] border border-[#2A241F] rounded-2xl p-5 space-y-4 flex flex-col justify-between hover:border-[#3A332C] transition-all"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-medium text-sm text-[#F5F0EA] leading-snug">
                      {item.serviceName}
                    </h3>
                    <span
                      className={`shrink-0 px-2.5 py-0.5 text-[11px] rounded-full border ${statusMeta.badgeClass}`}
                    >
                      {statusMeta.label}
                    </span>
                  </div>

                  <dl className="space-y-1.5 text-xs text-[#B8A99A]">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-[#C5A880]" aria-hidden="true" />
                      <dd>{formatTimeRange(item.appointmentDate, item.endTimeUtc)}</dd>
                    </div>
                    <div className="flex items-center gap-2">
                      <User className="w-3.5 h-3.5 text-[#C5A880]" aria-hidden="true" />
                      <dd>Клієнт: <span className="text-[#F5F0EA] font-medium">{item.clientName}</span></dd>
                    </div>
                    {showMaster && (
                      <div className="flex items-center gap-2">
                        <Scissors className="w-3.5 h-3.5 text-[#C5A880]" aria-hidden="true" />
                        <dd>Майстер: <span className="text-[#F5F0EA] font-medium">{item.masterName}</span></dd>
                      </div>
                    )}
                  </dl>

                  {item.notes && (
                    <p className="text-xs text-[#8C7A6B] bg-[#0D0D0D] p-2.5 rounded-xl border border-[#2A241F] break-words">
                      💬 {item.notes}
                    </p>
                  )}
                </div>

                <div className="pt-3 border-t border-[#2A241F] flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-[#C5A880] whitespace-nowrap">
                    {item.price} ₴
                  </span>

                  <div className="flex flex-wrap justify-end items-center gap-1.5">
                    {item.status === "Pending" && (
                      <button
                        type="button"
                        disabled={isUpdating}
                        onClick={() => changeStatus({ id: item.id, status: "Confirmed" })}
                        className="px-3 py-1.5 text-xs rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/30 transition-colors disabled:opacity-50"
                      >
                        Підтвердити
                      </button>
                    )}

                    {(item.status === "Pending" || item.status === "Confirmed") && (
                      <button
                        type="button"
                        disabled={isUpdating}
                        onClick={() => changeStatus({ id: item.id, status: "Completed" })}
                        className="px-3 py-1.5 text-xs rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 hover:bg-blue-500/30 transition-colors disabled:opacity-50"
                      >
                        Завершити
                      </button>
                    )}

                    {item.status !== "Cancelled" && item.status !== "Completed" && (
                      <button
                        type="button"
                        disabled={isUpdating}
                        onClick={() => changeStatus({ id: item.id, status: "Cancelled" })}
                        className="px-3 py-1.5 text-xs rounded-full bg-red-500/10 text-red-300 border border-red-500/30 hover:bg-red-500/20 transition-colors disabled:opacity-50"
                      >
                        Скасувати
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
