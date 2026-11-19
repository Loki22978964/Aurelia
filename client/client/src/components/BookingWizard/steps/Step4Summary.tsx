import { getActiveMastersByServiceId } from "@/api/masters";
import { getCategoriesWithServices } from "@/api/services";
import type {
  CategoryWithServicesDto,
  MasterResponseDto,
  Step4SummaryProps,
} from "@/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Calendar, Clock, LogIn, MessageSquare, Sparkles, User } from "lucide-react";
import { Link } from "react-router-dom";
import { useAppSelector } from "@/store/hooks";
import { getApiErrorMessage } from "@/api/errors";
import { useEffect, useState } from "react";
import { createAppointment } from "@/api/appointments";

export const Step4Summary = ({
  selectedServiceId,
  selectedMasterId,
  selectedDateTime,
  onSuccess,
  onPendingChange,
}: Step4SummaryProps) => {
  const [comment, setComment] = useState("");
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);
  const queryClient = useQueryClient();

  const { data: categories } = useQuery<CategoryWithServicesDto[]>({
    queryKey: ["categories-with-services"],
    queryFn: getCategoriesWithServices,
  });

  const { data: masters } = useQuery<MasterResponseDto[]>({
    queryKey: ["masters-list", selectedServiceId],
    queryFn: () => getActiveMastersByServiceId(selectedServiceId!),
    enabled: !!selectedServiceId,
  });

  const selectedService = categories
    ?.flatMap((cat) => cat.services)
    .find((s) => s.id === selectedServiceId);

  const selectedMaster = masters?.find((m) => m.id === selectedMasterId);

  const { mutate, isPending, error } = useMutation({
    mutationFn: createAppointment,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["master-slots"] });
      await queryClient.invalidateQueries({ queryKey: ["my-appointments"] });
      onSuccess();
    },
  });

  useEffect(() => {
    onPendingChange?.(isPending);
  }, [isPending, onPendingChange]);

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isPending || !isAuthenticated) return;

    if (!selectedServiceId || !selectedMasterId || !selectedDateTime) return;

    mutate({
      serviceId: selectedServiceId,
      masterId: selectedMasterId,
      startTimeUtc: selectedDateTime,
      comment: comment.trim() || undefined,
    });
  };

  const dateObj = selectedDateTime ? new Date(selectedDateTime) : null;

  const formattedDate = dateObj
    ? dateObj.toLocaleDateString("uk-UA", {
        weekday: "long",
        day: "numeric",
        month: "long",
      })
    : "";
  const formattedTime = dateObj
    ? dateObj.toLocaleTimeString("uk-UA", {
        hour: "2-digit",
        minute: "2-digit",
      })
    : "";

  return (
    <form id="booking-form" onSubmit={handleSubmit} className="space-y-5">
      <div className="rounded-xl border border-[#2A241F] bg-[#1A1612] divide-y divide-[#2A241F] text-sm">
        <div className="flex items-start justify-between gap-4 p-4">
          <div className="flex items-start gap-3">
            <Sparkles className="mt-0.5 w-4 h-4 shrink-0 text-[#C5A880]" />
            <div>
              <p className="font-medium">{selectedService?.name}</p>
              {selectedService && (
                <p className="mt-0.5 flex items-center gap-1 text-xs text-[#8C7A6B]">
                  <Clock className="w-3 h-3" /> {selectedService.durationMinutes} хв
                </p>
              )}
            </div>
          </div>
          <span className="shrink-0 text-base font-semibold text-[#C5A880]">{selectedService?.price} ₴</span>
        </div>

        <div className="flex items-center gap-3 p-4">
          <User className="w-4 h-4 shrink-0 text-[#C5A880]" />
          <span>
            <span className="text-[#8C7A6B]">Майстер: </span>
            {selectedMaster?.fullName}
          </span>
        </div>

        <div className="flex items-center gap-3 p-4">
          <Calendar className="w-4 h-4 shrink-0 text-[#C5A880]" />
          <span className="first-letter:uppercase">
            {formattedDate}, {formattedTime}
          </span>
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="booking-comment" className="flex items-center gap-2 text-xs text-[#8C7A6B]">
          <MessageSquare className="w-3.5 h-3.5 text-[#C5A880]" />
          Коментар для майстра (необов'язково)
        </label>
        <textarea
          id="booking-comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Особливі побажання…"
          rows={3}
          className="w-full rounded-xl border border-[#2A241F] bg-[#1A1612] p-3 text-sm text-[#F5F0EA] placeholder:text-[#4A3E31] focus:border-[#C5A880] focus:outline-none resize-none"
        />
      </div>

      {!isAuthenticated && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-[#C5A880]/30 bg-[#C5A880]/5 p-4 text-xs">
          <p className="text-[#D4C8BE]">Щоб підтвердити запис, увійдіть або зареєструйтеся.</p>
          <Link
            to="/auth"
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#C5A880] px-4 py-1.5 font-medium text-[#C5A880] hover:bg-[#C5A880]/10"
          >
            <LogIn className="w-3.5 h-3.5" /> Увійти
          </Link>
        </div>
      )}

      {error && (
        <p role="alert" className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300">
          {getApiErrorMessage(error, "Не вдалося створити запис. Можливо, цей час щойно зайняли — оберіть інший.")}
        </p>
      )}
    </form>
  );
};
