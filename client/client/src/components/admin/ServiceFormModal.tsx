import { useState, type FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Modal } from "@/components/ui/Modal";
import { getApiErrorMessage } from "@/api/errors";
import { getCategoriesWithServices } from "@/api/services";
import {
  createService,
  updateService,
  type ServiceFormValues,
} from "@/api/admin/services";
import type { AdminServiceDto } from "@/types";

interface ServiceFormModalProps {
  service?: AdminServiceDto;
  onClose: () => void;
}

const NAME_MAX = 150;
const DESCRIPTION_MAX = 1000;

export const ServiceFormModal = ({
  service,
  onClose,
}: ServiceFormModalProps) => {
  const isEdit = Boolean(service);
  const queryClient = useQueryClient();

  const [name, setName] = useState(service?.name ?? "");
  const [description, setDescription] = useState(service?.description ?? "");
  const [categoryId, setCategoryId] = useState(service?.categoryId ?? "");
  const [durationMinutes, setDurationMinutes] = useState(
    service?.durationMinutes ?? 60,
  );
  const [price, setPrice] = useState(service?.price?.toString() ?? "");
  const [validationError, setValidationError] = useState<string | null>(null);

  const { data: categories = [] } = useQuery({
    queryKey: ["categories-with-services"],
    queryFn: getCategoriesWithServices,
  });

  const {
    mutate: save,
    isPending,
    error,
  } = useMutation({
    mutationFn: async (values: ServiceFormValues) => {
      if (service) await updateService(service.id, values);
      else await createService(values);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["categories-with-services"],
      });
      await queryClient.invalidateQueries({
        queryKey: ["admin-services"],
      });
      onClose();
    },
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedName = name.trim();
    if (!trimmedName) {
      setValidationError("Вкажіть назву послуги.");
      return;
    }

    if (!categoryId) {
      setValidationError("Оберіть категорію.");
      return;
    }
    if (!(Number(price) > 0)) {
      setValidationError("Ціна має бути більшою за 0.");
      return;
    }

    setValidationError(null);
    save({
      name: trimmedName,
      categoryId,
      description: description.trim(),
      durationMinutes,
      price: Number(price),
    });
  };

  const errorMessage =
    validationError ?? (error ? getApiErrorMessage(error) : null);

  return (
    <Modal
      isOpen
      onClose={onClose}
      title={isEdit ? "Редагувати послугу" : "Нова послуга"}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block space-y-1.5">
          <span className="text-xs uppercase tracking-widest text-[#8C7A6B]">
            Назва
          </span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={NAME_MAX}
            autoFocus
            className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#0D0D0D] border border-[#2A241F] focus:border-[#C5A880] focus:outline-none"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs uppercase tracking-widest text-[#8C7A6B]">
            Опис
          </span>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            maxLength={DESCRIPTION_MAX}
            rows={4}
            className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#0D0D0D] border border-[#2A241F] focus:border-[#C5A880] focus:outline-none resize-none"
          />
          <span className="block text-right text-[11px] text-[#8C7A6B]">
            {description.length}/{DESCRIPTION_MAX}
          </span>
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs uppercase tracking-widest text-[#8C7A6B]">
            Категорія
          </span>
          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#0D0D0D] border border-[#2A241F] focus:border-[#C5A880] focus:outline-none"
          >
            <option value="">Оберіть категорію</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>

        <div className="grid grid-cols-2 gap-3">
          <label className="block space-y-1.5">
            <span className="text-xs uppercase tracking-widest text-[#8C7A6B]">
              Ціна, ₴
            </span>
            <input
              type="number"
              min="1"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#0D0D0D] border border-[#2A241F] focus:border-[#C5A880] focus:outline-none"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs uppercase tracking-widest text-[#8C7A6B]">
              Тривалість
            </span>
            <select
              value={durationMinutes}
              onChange={(e) => setDurationMinutes(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#0D0D0D] border border-[#2A241F] focus:border-[#C5A880] focus:outline-none"
            >
              {Array.from({ length: 16 }, (_, i) => (i + 1) * 30).map((m) => (
                <option key={m} value={m}>
                  {m} хв
                </option>
              ))}
            </select>
          </label>
        </div>

        {errorMessage && (
          <p
            role="alert"
            className="text-xs text-red-300 bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2"
          >
            {errorMessage}
          </p>
        )}

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs rounded-full border border-[#2A241F] text-[#8C7A6B] hover:text-[#D4C8BE] transition-colors"
          >
            Скасувати
          </button>
          <button
            type="submit"
            disabled={isPending}
            className="px-4 py-2 text-xs rounded-full bg-[#C5A880] text-[#14110E] font-semibold hover:bg-[#D4B08C] transition-colors disabled:opacity-60"
          >
            {isPending ? "Збереження…" : "Зберегти"}
          </button>
        </div>
      </form>
    </Modal>
  );
};
