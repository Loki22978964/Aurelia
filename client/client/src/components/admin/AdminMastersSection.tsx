import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { getApiErrorMessage } from "@/api/errors";
import { deleteMaster, getAllMasters, toggleMasterStatus } from "@/api/admin/masters";
import type { MasterResponseDto } from "@/types";
import { MasterFormModal } from "./MasterFormModal";

const errorClass = "text-xs text-red-300 bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2";

export const AdminMastersSection = () => {
  const queryClient = useQueryClient();
  const [confirmingId, setConfirmingId] = useState<string | null>(null);
  /** undefined = modal closed, null = creating, object = editing that master */
  const [formMaster, setFormMaster] = useState<MasterResponseDto | null | undefined>(undefined);

  const { data: masters = [], isLoading, isError } = useQuery<MasterResponseDto[]>({
    queryKey: ["admin-masters"],
    queryFn: getAllMasters,
  });

  const refreshMasters = async () => {
    await queryClient.invalidateQueries({ queryKey: ["admin-masters"] });
    await queryClient.invalidateQueries({ queryKey: ["masters-list"] });
  };

  const {
    mutate: remove,
    isPending: isDeleting,
    error: deleteError,
    reset: resetDeleteError,
  } = useMutation({
    mutationFn: deleteMaster,
    onSuccess: async () => {
      await refreshMasters();
      // The user becomes a regular client again, so they can be picked as a candidate
      await queryClient.invalidateQueries({ queryKey: ["master-candidates"] });
      setConfirmingId(null);
    },
  });

  const { mutate: toggle, isPending: isToggling, error: toggleError } = useMutation({
    mutationFn: toggleMasterStatus,
    onSuccess: refreshMasters,
  });

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-medium">Майстри ({masters.length})</h2>
        <button
          type="button"
          onClick={() => setFormMaster(null)}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs rounded-full bg-[#C5A880] text-[#14110E] font-semibold hover:bg-[#D4B08C] transition-colors"
        >
          <Plus className="w-3.5 h-3.5" /> Додати
        </button>
      </div>

      {deleteError && (
        <p role="alert" className={errorClass}>
          {getApiErrorMessage(
            deleteError,
            "Не вдалося видалити майстра. Якщо в нього є записи, вимкніть його замість видалення.",
          )}
        </p>
      )}

      {toggleError && (
        <p role="alert" className={errorClass}>
          {getApiErrorMessage(toggleError)}
        </p>
      )}

      {isLoading && <p className="py-16 text-center text-sm text-[#8C7A6B] animate-pulse">Завантаження…</p>}

      {isError && (
        <p className="py-12 text-center text-xs text-red-300 bg-red-500/10 border border-red-500/30 rounded-xl">
          Не вдалося завантажити майстрів.
        </p>
      )}

      {!isLoading && !isError && masters.length === 0 && (
        <p className="py-16 text-center text-sm text-[#8C7A6B] bg-[#14110E] border border-[#2A241F] rounded-2xl">
          Майстрів ще немає. Додайте першого з числа зареєстрованих клієнтів.
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {masters.map((m) => (
          <article
            key={m.id}
            className="bg-[#14110E] border border-[#2A241F] rounded-2xl p-5 flex flex-col justify-between gap-4 hover:border-[#3A332C] transition-all"
          >
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span
                  className={`shrink-0 w-2 h-2 rounded-full ${m.isActive ? "bg-emerald-500" : "bg-red-500"}`}
                  title={m.isActive ? "Приймає записи" : "Не приймає записи"}
                />
                <h3 className="text-sm font-medium">{m.fullName}</h3>
              </div>
              <p className="text-xs text-[#C5A880]">{m.title}</p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {m.services.map((name) => (
                  <span
                    key={name}
                    className="px-2 py-0.5 text-[10px] rounded-full border border-[#2A241F] text-[#B8A99A]"
                  >
                    {name}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-[#2A241F] flex flex-wrap justify-end gap-1.5 text-xs">
              {confirmingId === m.id ? (
                <>
                  <span className="self-center text-[#8C7A6B] mr-1">Видалити?</span>
                  <button
                    type="button"
                    disabled={isDeleting}
                    onClick={() => remove(m.id)}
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
                    onClick={() => setFormMaster(m)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#2A241F] text-[#D4C8BE] hover:border-[#C5A880]"
                  >
                    <Pencil className="w-3 h-3" /> Редагувати
                  </button>
                  <button
                    type="button"
                    disabled={isToggling}
                    onClick={() => toggle(m.id)}
                    className={`px-3 py-1.5 rounded-full border disabled:opacity-60 transition-colors ${
                      m.isActive
                        ? "border-[#2A241F] text-[#8C7A6B] hover:text-[#D4C8BE]"
                        : "border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/10"
                    }`}
                  >
                    {m.isActive ? "Вимкнути" : "Увімкнути"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      resetDeleteError();
                      setConfirmingId(m.id);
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

      {formMaster !== undefined && (
        <MasterFormModal master={formMaster ?? undefined} onClose={() => setFormMaster(undefined)} />
      )}
    </section>
  );
};
