import { getActiveMastersByServiceId } from "@/api/masters";
import { getCategoriesWithServices } from "@/api/services";
import type {
  CategoryWithServicesDto,
  MasterResponseDto,
  Step4SummaryProps,
} from "@/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Calendar, MessageSquare, Sparkles, User } from "lucide-react";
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

  const { mutate, isPending, isError } = useMutation({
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

    if (isPending) return;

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
    <form id="booking-form" onSubmit={handleSubmit} className="space-y-6">
      <h3 className="text-[#F5F0EA] font-medium border-b border-[#2A241F] pb-3">
        Підтвердження вашого запису
      </h3>

      <div className="bg-[#1A1612] border border-[#2A241F] rounded-xl p-4 space-y-3 text-sm">
        <div className="flex justify-between items-center border-b border-[#2A241F] pb-2">
          <div className="flex items-center gap-2">
            <Sparkles size={16} className="text-[#C5A880]" />
            <span>{selectedService?.name}</span>
          </div>
          <span className="text-[#C5A880] font-semibold">
            {selectedService?.price} ₴
          </span>
        </div>

        <div className="flex items-center gap-2 border-b border-[#2A241F] pb-2">
          <User size={16} className="text-[#C5A880]" />
          <span>Майстер: {selectedMaster?.fullName}</span>
        </div>

        <div className="flex items-center gap-2">
          <Calendar size={16} className="text-[#C5A880]" />
          <span className="capitalize">
            {formattedDate} о {formattedTime}
          </span>
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="booking-comment"
          className="flex items-center gap-2 text-xs text-[#8C7A6B]"
        >
          <MessageSquare size={14} className="text-[#C5A880]" />
          Коментар (необов'язково)
        </label>
        <textarea
          id="booking-comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Особливі побажання..."
          rows={2}
          className="w-full bg-[#1A1612] border border-[#2A241F] rounded-xl p-3 text-sm text-[#F5F0EA] focus:outline-none focus:border-[#C5A880] resize-none"
        />
      </div>

      {isError && (
        <p role="alert" className="text-xs text-red-400 text-center">
          Не вдалося створити запис. Спробуйте інший час.
        </p>
      )}
    </form>
  );
};