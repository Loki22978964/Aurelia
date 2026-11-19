import { useMemo, useState, type FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Check, Search, X } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { getApiErrorMessage } from "@/api/errors";
import { getAllServices } from "@/api/admin/services";
import { createMaster, searchMasterCandidates, updateMaster } from "@/api/admin/masters";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import type { AdminServiceDto, MasterResponseDto, UserLookupDto } from "@/types";

// Same limits as CreateMasterRequestValidator / UpdateMasterRequestValidator
const TITLE_MIN = 2;
const TITLE_MAX = 100;
const FULL_NAME_MIN = 2;
const FULL_NAME_MAX = 150;

const inputClass =
  "w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#0D0D0D] border border-[#2A241F] focus:border-[#C5A880] focus:outline-none";
const labelClass = "text-xs uppercase tracking-widest text-[#8C7A6B]";

interface MasterFormModalProps {
  /** Master to edit; undefined means "create a new one from an existing client". */
  master?: MasterResponseDto;
  onClose: () => void;
}

export const MasterFormModal = ({ master, onClose }: MasterFormModalProps) => {
  const isEdit = Boolean(master);
  const queryClient = useQueryClient();

  // Create only: pick an existing client
  const [userQuery, setUserQuery] = useState("");
  const [selectedUser, setSelectedUser] = useState<UserLookupDto | null>(null);
  const debouncedQuery = useDebouncedValue(userQuery.trim());

  // Edit only: the backend lets the admin rename the master
  const [fullName, setFullName] = useState(master?.fullName ?? "");

  const [title, setTitle] = useState(master?.title ?? "");
  // null = the admin has not touched the checkboxes yet, so use the master's current services
  const [pickedServiceIds, setPickedServiceIds] = useState<string[] | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);

  const { data: candidates = [], isFetching: isSearching } = useQuery<UserLookupDto[]>({
    queryKey: ["master-candidates", debouncedQuery],
    queryFn: () => searchMasterCandidates(debouncedQuery),
    enabled: !isEdit && !selectedUser,
  });

  // Same key as the services tab, so it is usually already cached
  const { data: services = [] } = useQuery<AdminServiceDto[]>({
    queryKey: ["admin-services"],
    queryFn: getAllServices,
  });

  // The API returns a master's services by name only, so match them against the full services list
  const initialServiceIds = useMemo(
    () => (master ? services.filter((s) => master.services.includes(s.name)).map((s) => s.id) : []),
    [master, services],
  );
  const serviceIds = pickedServiceIds ?? initialServiceIds;

  const { mutate: save, isPending, error } = useMutation({
    mutationFn: async () => {
      if (master) {
        await updateMaster(master.id, { fullName: fullName.trim(), title: title.trim(), serviceIds });
      } else if (selectedUser) {
        await createMaster({ userId: selectedUser.id, title: title.trim(), serviceIds });
      }
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["admin-masters"] });
      // Public masters list and the booking wizard ("masters-list", serviceId)
      await queryClient.invalidateQueries({ queryKey: ["masters-list"] });
      await queryClient.invalidateQueries({ queryKey: ["master-candidates"] });
      onClose();
    },
  });

  const toggleService = (id: string) =>
    setPickedServiceIds((prev) => {
      const current = prev ?? initialServiceIds;
      return current.includes(id) ? current.filter((s) => s !== id) : [...current, id];
    });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!isEdit && !selectedUser) {
      setValidationError("Оберіть користувача, який стане майстром.");
      return;
    }
    if (isEdit && fullName.trim().length < FULL_NAME_MIN) {
      setValidationError(`Ім'я має містити щонайменше ${FULL_NAME_MIN} символи.`);
      return;
    }
    if (title.trim().length < TITLE_MIN) {
      setValidationError(`Посада має містити щонайменше ${TITLE_MIN} символи.`);
      return;
    }
    if (serviceIds.length === 0) {
      setValidationError("Оберіть хоча б одну послугу.");
      return;
    }

    setValidationError(null);
    save();
  };

  const errorMessage = validationError ?? (error ? getApiErrorMessage(error) : null);

  return (
    <Modal isOpen onClose={onClose} title={isEdit ? "Редагувати майстра" : "Новий майстер"}>
      <form onSubmit={handleSubmit} className="space-y-4">
        {isEdit ? (
          <label className="block space-y-1.5">
            <span className={labelClass}>Ім'я</span>
            <input
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              maxLength={FULL_NAME_MAX}
              autoFocus
              className={inputClass}
            />
          </label>
        ) : (
          <div className="space-y-1.5">
            <span className={labelClass}>Користувач</span>

            {selectedUser ? (
              <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-[#0D0D0D] border border-[#C5A880]/50">
                <div className="min-w-0">
                  <p className="text-sm truncate">{selectedUser.fullName}</p>
                  <p className="text-[11px] text-[#8C7A6B] truncate">{selectedUser.email}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedUser(null)}
                  aria-label="Обрати іншого користувача"
                  className="p-1 rounded-full text-[#8C7A6B] hover:text-[#F5F0EA] hover:bg-[#2A241F]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8C7A6B]" />
                  <input
                    value={userQuery}
                    onChange={(e) => setUserQuery(e.target.value)}
                    placeholder="Ім'я або email клієнта"
                    autoFocus
                    className={`${inputClass} pl-9`}
                  />
                </div>

                <ul className="max-h-44 overflow-y-auto rounded-xl border border-[#2A241F] divide-y divide-[#2A241F]">
                  {isSearching && candidates.length === 0 && (
                    <li className="px-3.5 py-2.5 text-xs text-[#8C7A6B] animate-pulse">Пошук…</li>
                  )}
                  {!isSearching && candidates.length === 0 && (
                    <li className="px-3.5 py-2.5 text-xs text-[#8C7A6B]">
                      Нікого не знайдено. Майстром можна зробити лише зареєстрованого клієнта.
                    </li>
                  )}
                  {candidates.map((u) => (
                    <li key={u.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedUser(u)}
                        className="w-full text-left px-3.5 py-2 hover:bg-[#1A1612] transition-colors"
                      >
                        <p className="text-sm">{u.fullName}</p>
                        <p className="text-[11px] text-[#8C7A6B]">{u.email}</p>
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        )}

        <label className="block space-y-1.5">
          <span className={labelClass}>Посада</span>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={TITLE_MAX}
            placeholder="Наприклад, майстер манікюру"
            className={inputClass}
          />
        </label>

        <fieldset className="space-y-1.5">
          <legend className={`${labelClass} mb-1.5`}>Послуги ({serviceIds.length})</legend>
          <div className="max-h-52 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {services.map((s) => {
              const checked = serviceIds.includes(s.id);
              return (
                <button
                  key={s.id}
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  onClick={() => toggleService(s.id)}
                  className={`flex items-start gap-2 text-left px-3 py-2 rounded-xl border text-xs transition-colors ${
                    checked
                      ? "border-[#C5A880] bg-[#C5A880]/10 text-[#F5F0EA]"
                      : "border-[#2A241F] text-[#B8A99A] hover:border-[#3A332C]"
                  }`}
                >
                  <span
                    className={`mt-0.5 shrink-0 w-3.5 h-3.5 rounded border flex items-center justify-center ${
                      checked ? "bg-[#C5A880] border-[#C5A880]" : "border-[#3A332C]"
                    }`}
                  >
                    {checked && <Check className="w-3 h-3 text-[#14110E]" />}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate">{s.name}</span>
                    <span className="block text-[10px] text-[#8C7A6B]">
                      {s.categoryName}
                      {!s.isActive && " · вимкнена"}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
          {services.length === 0 && (
            <p className="text-xs text-[#8C7A6B]">Спершу додайте послуги на вкладці «Послуги».</p>
          )}
        </fieldset>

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
