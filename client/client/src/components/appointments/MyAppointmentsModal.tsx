import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import axios from "axios";
import { Clock, User, X } from "lucide-react";
import { cancelAppointment, getMyAppointments } from "@/api/appointments";
import type { AppointmentResponseDto } from "@/types";

interface MyAppointmentsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// The backend only allows cancelling these statuses (see ClientAppointmentsService).
const CANCELLABLE_STATUSES = new Set(["Pending", "Confirmed"]);

const STATUS_META: Record<string, { label: string; className: string }> = {
  Pending: {
    label: "Очікує підтвердження",
    className: "bg-[#C5A880]/10 text-[#C5A880] border-[#C5A880]/30",
  },
  Confirmed: {
    label: "Підтверджено",
    className: "bg-emerald-500/10 text-emerald-300 border-emerald-500/30",
  },
  Completed: {
    label: "Завершено",
    className: "bg-[#2A241F] text-[#8C7A6B] border-[#3A332C]",
  },
  Cancelled: {
    label: "Скасовано",
    className: "bg-red-500/10 text-red-300 border-red-500/30",
  },
};

const FALLBACK_STATUS = {
  label: "",
  className: "bg-[#2A241F] text-[#8C7A6B] border-[#3A332C]",
};

// Appointments are stored in UTC; the salon works in Kyiv time.
const TIME_ZONE = "Europe/Kyiv";

const dateFormatter = new Intl.DateTimeFormat("uk-UA", {
  timeZone: TIME_ZONE,
  day: "numeric",
  month: "long",
  year: "numeric",
});

const timeFormatter = new Intl.DateTimeFormat("uk-UA", {
  timeZone: TIME_ZONE,
  hour: "2-digit",
  minute: "2-digit",
});

const priceFormatter = new Intl.NumberFormat("uk-UA");

const formatWhen = (startUtc: string, endUtc: string): string => {
  const start = new Date(startUtc);
  const end = new Date(endUtc);
  return `${dateFormatter.format(start)}, ${timeFormatter.format(start)}–${timeFormatter.format(end)}`;
};

export const MyAppointmentsModal = ({ isOpen, onClose }: MyAppointmentsModalProps) => {
  const [appointments, setAppointments] = useState<AppointmentResponseDto[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmingId, setConfirmingId] = useState<string | null>(null);
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  // Reload the list every time the modal is opened so the data is always fresh.
  useEffect(() => {
    if (!isOpen) return;

    let ignore = false;
    setIsLoading(true);
    setError(null);
    setConfirmingId(null);

    getMyAppointments()
      .then((data) => {
        if (!ignore) setAppointments(data);
      })
      .catch(() => {
        if (!ignore) setError("Не вдалося завантажити записи. Спробуйте пізніше.");
      })
      .finally(() => {
        if (!ignore) setIsLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [isOpen]);

  // Close on Escape and lock page scroll while the modal is open.
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose]);

  const handleCancel = async (id: string) => {
    setCancellingId(id);
    setError(null);

    try {
      await cancelAppointment(id);
      setAppointments((prev) =>
        prev.map((a) => (a.id === id ? { ...a, status: "Cancelled" } : a)),
      );
      setConfirmingId(null);
    } catch (err) {
      setError(
        axios.isAxiosError(err) && err.response?.status === 404
          ? "Цей запис не знайдено або його вже не можна скасувати."
          : "Не вдалося скасувати запис. Спробуйте пізніше.",
      );
    } finally {
      setCancellingId(null);
    }
  };

  if (!isOpen) return null;

  // Rendered through a portal: the header uses backdrop-blur, which would otherwise
  // make `position: fixed` resolve against the header instead of the viewport.
  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="my-appointments-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg max-h-[85vh] flex flex-col bg-[#14110E] border border-[#2A241F] rounded-2xl shadow-2xl text-[#F5F0EA]"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#2A241F]">
          <h2 id="my-appointments-title" className="font-serif text-xl font-normal">
            Мої записи
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрити"
            className="p-1.5 rounded-full text-[#8C7A6B] hover:text-[#F5F0EA] hover:bg-[#2A241F] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A880]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
          {error && (
            <p role="alert" className="text-xs text-red-300 bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          {isLoading && (
            <p className="py-10 text-center text-sm text-[#8C7A6B] animate-pulse">Завантаження записів…</p>
          )}

          {!isLoading && !error && appointments.length === 0 && (
            <p className="py-10 text-center text-sm text-[#8C7A6B]">
              У вас ще немає записів. Оберіть послугу в прайсі, і вона з'явиться тут.
            </p>
          )}

          {!isLoading &&
            appointments.map((a) => {
              const meta = STATUS_META[a.status] ?? { ...FALLBACK_STATUS, label: a.status };
              const canCancel = CANCELLABLE_STATUSES.has(a.status);
              const isConfirming = confirmingId === a.id;
              const isCancelling = cancellingId === a.id;

              return (
                <article key={a.id} className="p-4 rounded-xl bg-[#0D0D0D] border border-[#2A241F]">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-sm font-medium leading-snug">{a.serviceName}</h3>
                    <span className={`shrink-0 px-2.5 py-0.5 text-[11px] rounded-full border ${meta.className}`}>
                      {meta.label}
                    </span>
                  </div>

                  <dl className="mt-3 space-y-1.5 text-xs text-[#B8A99A]">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-[#8C7A6B]" aria-hidden="true" />
                      <dt className="sr-only">Дата й час</dt>
                      <dd>{formatWhen(a.appointmentDate, a.endTimeUtc)}</dd>
                    </div>
                    <div className="flex items-center gap-2">
                      <User className="w-3.5 h-3.5 text-[#8C7A6B]" aria-hidden="true" />
                      <dt className="sr-only">Майстер</dt>
                      <dd>{a.masterName}</dd>
                    </div>
                    {a.notes && <p className="pt-1 text-[#8C7A6B] break-words">{a.notes}</p>}
                  </dl>

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <span className="text-sm font-medium text-[#C5A880]">
                      {priceFormatter.format(a.price)} ₴
                    </span>

                    {canCancel &&
                      (isConfirming ? (
                        <div className="flex items-center gap-2 text-xs">
                          <span className="text-[#8C7A6B]">Скасувати запис?</span>
                          <button
                            type="button"
                            onClick={() => handleCancel(a.id)}
                            disabled={isCancelling}
                            className="px-3 py-1.5 rounded-full bg-red-500/90 text-white hover:bg-red-500 disabled:opacity-60 transition-colors"
                          >
                            {isCancelling ? "Скасування…" : "Так, скасувати"}
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmingId(null)}
                            disabled={isCancelling}
                            className="px-3 py-1.5 rounded-full border border-[#3A332C] text-[#D4C8BE] hover:border-[#C5A880] disabled:opacity-60 transition-colors"
                          >
                            Ні
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmingId(a.id)}
                          className="px-3 py-1.5 text-xs rounded-full border border-[#3A332C] text-[#D4C8BE] hover:border-red-400 hover:text-red-300 transition-colors"
                        >
                          Скасувати запис
                        </button>
                      ))}
                  </div>
                </article>
              );
            })}
        </div>
      </div>
    </div>,
    document.body,
  );
};