import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { getCategoriesWithServices } from "@/api/services";
import { deleteCategory } from "@/api/admin/categories";
import { getApiErrorMessage } from "@/api/errors";
import { CategoryFormModal } from "./CategoryFormModal";
import type { CategoryWithServicesDto, ServiceCategoryDto } from "@/types";

/** undefined = modal closed, null = creating, object = editing that category */
type FormState = ServiceCategoryDto | null | undefined;

export const AdminCategoriesSection = () => {
  const queryClient = useQueryClient();
  const [formCategory, setFormCategory] = useState<FormState>(undefined);
  const [confirmingId, setConfirmingId] = useState<string | null>(null);

  // 1. Read: the list of categories
  const {
    data: categories = [],
    isLoading,
    isError,
  } = useQuery<CategoryWithServicesDto[]>({
    queryKey: ["categories-with-services"],
    queryFn: getCategoriesWithServices,
  });

  // 2. Write: delete, then refresh the list
  const {
    mutate: remove,
    isPending: isDeleting,
    error: deleteError,
    reset: resetDeleteError,
  } = useMutation({
    mutationFn: deleteCategory,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["categories-with-services"],
      });
      setConfirmingId(null);
    },
  });

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-medium">Категорії ({categories.length})</h2>
        <button
          type="button"
          onClick={() => setFormCategory(null)}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs rounded-full bg-[#C5A880] text-[#14110E] font-semibold hover:bg-[#D4B08C] transition-colors"
        >
          <Plus className="w-3.5 h-3.5" /> Додати
        </button>
      </div>

      {deleteError && (
        <p
          role="alert"
          className="text-xs text-red-300 bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2"
        >
          {getApiErrorMessage(deleteError)}
        </p>
      )}

      {isLoading && (
        <p className="py-16 text-center text-sm text-[#8C7A6B] animate-pulse">
          Завантаження…
        </p>
      )}

      {isError && (
        <p className="py-12 text-center text-xs text-red-300 bg-red-500/10 border border-red-500/30 rounded-xl">
          Не вдалося завантажити категорії.
        </p>
      )}

      {!isLoading && !isError && categories.length === 0 && (
        <p className="py-16 text-center text-sm text-[#8C7A6B] bg-[#14110E] border border-[#2A241F] rounded-2xl">
          Категорій ще немає. Додайте першу.
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((c) => (
          <article
            key={c.id}
            className="bg-[#14110E] border border-[#2A241F] rounded-2xl p-5 flex flex-col justify-between gap-4 hover:border-[#3A332C] transition-all"
          >
            <div className="space-y-2">
              <h3 className="text-sm font-medium">{c.name}</h3>
              {c.description && (
                <p className="text-xs text-[#8C7A6B] break-words">
                  {c.description}
                </p>
              )}
              <p className="text-[11px] text-[#C5A880]">
                Активних послуг: {c.services.length}
              </p>
            </div>

            <div className="pt-3 border-t border-[#2A241F] flex justify-end gap-1.5 text-xs">
              {confirmingId === c.id ? (
                <>
                  <span className="self-center text-[#8C7A6B] mr-1">
                    Видалити?
                  </span>
                  <button
                    type="button"
                    disabled={isDeleting}
                    onClick={() => remove(c.id)}
                    className="px-3 py-1.5 rounded-full bg-red-500/90 text-white hover:bg-red-500 disabled:opacity-60"
                  >
                    Так
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmingId(null)}
                    className="px-3 py-1.5 rounded-full border border-[#2A241F] text-[#8C7A6B]"
                  >
                    Ні
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setFormCategory({
                        id: c.id,
                        name: c.name,
                        description: c.description,
                      })
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#2A241F] text-[#D4C8BE] hover:border-[#C5A880]"
                  >
                    <Pencil className="w-3 h-3" /> Редагувати
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      resetDeleteError();
                      setConfirmingId(c.id);
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-red-500/30 text-red-300 hover:bg-red-500/10"
                  >
                    <Trash2 className="w-3 h-3" /> Видалити
                  </button>
                </>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Mounted only while open, so the form starts fresh every time */}
      {formCategory !== undefined && (
        <CategoryFormModal
          category={formCategory ?? undefined}
          onClose={() => setFormCategory(undefined)}
        />
      )}
    </section>
  );
};
