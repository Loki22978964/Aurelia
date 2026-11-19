import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Plus, Trash2, Pencil } from "lucide-react";
import { getApiErrorMessage } from "@/api/errors";
import type { AdminServiceDto } from "@/types";
import {
  deleteService,
  getAllServices,
  toggleServiceStatus,
} from "@/api/admin/services";
import { ServiceFormModal } from "./ServiceFormModal";

export const AdminServicesSection = () => {
  const queryClient = useQueryClient();
  const [confirmingId, setConfirmingId] = useState<string | null>(null);
  const [formService, setFormService] = useState<
    AdminServiceDto | null | undefined
  >(undefined);

  // 1. Read: the list of categories
  const {
    data: services = [],
    isLoading,
    isError,
  } = useQuery<AdminServiceDto[]>({
    queryKey: ["admin-services"],
    queryFn: getAllServices,
  });

  // 2. Write: delete, then refresh the list
  const {
    mutate: remove,
    isPending: isDeleting,
    error: deleteError,
    reset: resetDeleteError,
  } = useMutation({
    mutationFn: deleteService,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["admin-services"] });
      // Masters' cards list their services by name
      await queryClient.invalidateQueries({ queryKey: ["admin-masters"] });
      await queryClient.invalidateQueries({ queryKey: ["masters-list"] });
      await queryClient.invalidateQueries({
        queryKey: ["categories-with-services"],
      });
      setConfirmingId(null);
    },
  });

  const {
    mutate: toggle,
    isPending: isToggling,
    error: toggleError,
    reset: resetToggleError,
  } = useMutation({
    mutationFn: toggleServiceStatus,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["admin-services"] });
      await queryClient.invalidateQueries({
        queryKey: ["categories-with-services"],
      });
    },
  });

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-medium">Послуги ({services.length})</h2>
        <button
          type="button"
          onClick={() => setFormService(null)}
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

      {toggleError && (
        <p
          role="alert"
          className="text-xs text-red-300 bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2"
        >
          {getApiErrorMessage(toggleError)}
        </p>
      )}

      {isLoading && (
        <p className="py-16 text-center text-sm text-[#8C7A6B] animate-pulse">
          Завантаження…
        </p>
      )}

      {isError && (
        <p className="py-12 text-center text-xs text-red-300 bg-red-500/10 border border-red-500/30 rounded-xl">
          Не вдалося завантажити послуги.
        </p>
      )}

      {!isLoading && !isError && services.length === 0 && (
        <p className="py-16 text-center text-sm text-[#8C7A6B] bg-[#14110E] border border-[#2A241F] rounded-2xl">
          Послуг ще немає. Додайте першу.
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map((c) => (
          <article
            key={c.id}
            className="bg-[#14110E] border border-[#2A241F] rounded-2xl p-5 flex flex-col justify-between gap-4 hover:border-[#3A332C] transition-all"
          >
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-medium">{c.name}</h3>
                <span
                  className={`w-2 h-2 rounded-full ${c.isActive ? "bg-emerald-500" : "bg-red-500"}`}
                />
              </div>

              {c.description && (
                <p className="text-xs text-[#8C7A6B] break-words">
                  {c.description}
                </p>
              )}
              <p className="text-[11px] text-[#8C7A6B]">{c.categoryName}</p>
              <p className="text-xs text-[#C5A880]">
                {c.price} ₴ · {c.durationMinutes} хв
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
                    onClick={() => setFormService(c)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#2A241F] text-[#D4C8BE] hover:border-[#C5A880]"
                  >
                    <Pencil className="w-3 h-3" /> Редагувати
                  </button>
                  <button
                    type="button"
                    disabled={isToggling}
                    onClick={() => {
                      resetToggleError();
                      toggle(c.id);
                    }}
                    className={`px-3 py-1.5 rounded-full border disabled:opacity-60 transition-colors ${
                      c.isActive
                        ? "border-[#2A241F] text-[#8C7A6B] hover:text-[#D4C8BE]"
                        : "border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/10"
                    }`}
                  >
                    {c.isActive ? "Вимкнути" : "Увімкнути"}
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
      {formService !== undefined && (
        <ServiceFormModal
          service={formService ?? undefined}
          onClose={() => setFormService(undefined)}
        />
      )}
    </section>
  );
};
