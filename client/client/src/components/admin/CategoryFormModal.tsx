import { useState, type FormEvent } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Modal } from "@/components/ui/Modal";
import { createCategory, updateCategory, type CategoryFormValues } from "@/api/admin/categories";
import { getApiErrorMessage } from "@/api/errors";
import type { ServiceCategoryDto } from "@/types";

// Same limits as CreateCategoryRequestValidator on the backend
const NAME_MAX = 100;
const DESCRIPTION_MAX = 500;

interface CategoryFormModalProps {
  /** Category to edit; undefined means "create a new one". */
  category?: ServiceCategoryDto;
  onClose: () => void;
}

export const CategoryFormModal = ({ category, onClose }: CategoryFormModalProps) => {
  const isEdit = Boolean(category);
  const queryClient = useQueryClient();

  // The parent mounts this component only while it is open,
  // so initial state is taken from props each time it opens.
  const [name, setName] = useState(category?.name ?? "");
  const [description, setDescription] = useState(category?.description ?? "");
  const [validationError, setValidationError] = useState<string | null>(null);

  const { mutate: save, isPending, error } = useMutation({
    mutationFn: async (values: CategoryFormValues) => {
      if (category) await updateCategory(category.id, values);
      else await createCategory(values);
    },
    onSuccess: async () => {
      // Same key as the public pages, so they refresh too
      await queryClient.invalidateQueries({ queryKey: ["categories-with-services"] });
      onClose();
    },
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedName = name.trim();
    if (!trimmedName) {
      setValidationError("Вкажіть назву категорії.");
      return;
    }

    setValidationError(null);
    save({ name: trimmedName, description: description.trim() });
  };

  const errorMessage = validationError ?? (error ? getApiErrorMessage(error) : null);

  return (
    <Modal isOpen onClose={onClose} title={isEdit ? "Редагувати категорію" : "Нова категорія"}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block space-y-1.5">
          <span className="text-xs uppercase tracking-widest text-[#8C7A6B]">Назва</span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={NAME_MAX}
            autoFocus
            className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#0D0D0D] border border-[#2A241F] focus:border-[#C5A880] focus:outline-none"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs uppercase tracking-widest text-[#8C7A6B]">Опис</span>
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

        {errorMessage && (
          <p role="alert" className="text-xs text-red-300 bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2">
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
