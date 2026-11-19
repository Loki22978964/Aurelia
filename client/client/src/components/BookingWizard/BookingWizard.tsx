import type { BookingWizardProps } from "@/types";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useAppSelector } from "@/store/hooks";
import { Step1Service } from "./steps/Step1Service";
import { Step2Master } from "./steps/Step2Master";
import { Step3DateTime } from "./steps/Step3DateTime";
import { Step4Summary } from "./steps/Step4Summary";

type StepId = 1 | 2 | 3 | 4;

const STEPS: { id: StepId; label: string; hint: string }[] = [
  { id: 1, label: "Послуга", hint: "Оберіть послугу" },
  { id: 2, label: "Майстер", hint: "Оберіть майстра" },
  { id: 3, label: "Час", hint: "Оберіть дату й час" },
  { id: 4, label: "Підсумок", hint: "Перевірте й підтвердіть запис" },
];

const circleClass = (isCurrent: boolean, isDone: boolean, enabled: boolean) => {
  if (isCurrent) return "border-[#C5A880] bg-[#C5A880] text-[#14110E] shadow-lg shadow-[#C5A880]/20";
  if (isDone) return "border-[#C5A880]/60 bg-[#C5A880]/10 text-[#C5A880] group-hover:bg-[#C5A880]/20";
  if (enabled) return "border-[#3A332C] text-[#B8A99A] group-hover:border-[#C5A880]/60";
  return "border-[#2A241F] text-[#4A3E31]";
};

const labelClass = (isCurrent: boolean, enabled: boolean) => {
  if (isCurrent) return "text-[#F5F0EA]";
  if (enabled) return "text-[#8C7A6B] group-hover:text-[#D4C8BE]";
  return "text-[#4A3E31]";
};

export const BookingWizard = ({ initialServiceId, isOpen, onClose }: BookingWizardProps) => {
  const [serviceId, setServiceId] = useState<string | undefined>(initialServiceId);
  const [masterId, setMasterId] = useState<string | undefined>(undefined);
  const [dateTime, setDateTime] = useState<string | undefined>(undefined);
  const [step, setStep] = useState<StepId>(initialServiceId ? 2 : 1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);

  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog) return;
    if (!dialog.open) dialog.showModal();
  }, [isOpen]);

  // Which choice each step needs before the next one makes sense
  const isStepDone: Record<StepId, boolean> = {
    1: Boolean(serviceId),
    2: Boolean(masterId),
    3: Boolean(dateTime),
    4: false,
  };

  // A step can be opened when every step before it is done
  const canOpen = (id: StepId) => STEPS.filter((s) => s.id < id).every((s) => isStepDone[s.id]);

  const goTo = (id: StepId) => {
    if (!isSubmitting && canOpen(id)) setStep(id);
  };

  // Changing an earlier choice invalidates the later ones
  const handleSelectService = (id: string) => {
    if (id !== serviceId) {
      setServiceId(id);
      setMasterId(undefined);
      setDateTime(undefined);
    }
    setStep(2);
  };

  const handleSelectMaster = (id: string) => {
    if (id !== masterId) {
      setMasterId(id);
      setDateTime(undefined);
    }
    setStep(3);
  };

  if (!isOpen) return null;

  const current = STEPS[step - 1];

  return createPortal(
    <dialog
      ref={dialogRef}
      aria-labelledby="booking-title"
      onCancel={(e) => {
        e.preventDefault();
        if (!isSubmitting) onClose();
      }}
      className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none items-center justify-center bg-transparent p-3 sm:p-4 open:flex backdrop:bg-black/70 backdrop:backdrop-blur-sm"
    >
      <button
        type="button"
        tabIndex={-1}
        aria-label="Закрити"
        onClick={() => !isSubmitting && onClose()}
        className="absolute inset-0 h-full w-full cursor-default"
      />

      <div className="relative flex w-full max-w-3xl max-h-[92vh] flex-col rounded-2xl border border-[#2A241F] bg-[#14110E] text-[#F5F0EA] shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-5 sm:px-7 pt-5 sm:pt-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880]">
              Крок {step} / {STEPS.length}
            </p>
            <h2 id="booking-title" className="font-serif text-xl sm:text-2xl mt-1">
              {current.hint}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="Закрити"
            className="p-2 -mr-2 rounded-full text-[#8C7A6B] hover:text-[#F5F0EA] hover:bg-[#2A241F] transition-colors disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A880]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Stepper: click any step you have already unlocked */}
        <nav aria-label="Кроки запису" className="px-5 sm:px-7 pt-5 pb-4 border-b border-[#2A241F]">
          <ol className="flex items-center">
            {STEPS.map((s, i) => {
              const isCurrent = s.id === step;
              const isDone = isStepDone[s.id] && !isCurrent;
              const enabled = canOpen(s.id) && !isSubmitting;

              return (
                <li key={s.id} className={`flex items-center ${i < STEPS.length - 1 ? "flex-1" : ""}`}>
                  <button
                    type="button"
                    onClick={() => goTo(s.id)}
                    disabled={!enabled}
                    aria-current={isCurrent ? "step" : undefined}
                    className="group flex items-center gap-2 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A880] disabled:cursor-not-allowed"
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs font-semibold transition-all ${circleClass(isCurrent, isDone, enabled)}`}
                    >
                      {isDone ? <Check className="w-4 h-4" strokeWidth={3} /> : s.id}
                    </span>
                    <span
                      className={`hidden sm:inline text-xs font-medium transition-colors ${labelClass(isCurrent, enabled)}`}
                    >
                      {s.label}
                    </span>
                  </button>

                  {i < STEPS.length - 1 && (
                    <span
                      aria-hidden="true"
                      className={`mx-2 sm:mx-3 h-px flex-1 transition-colors ${
                        isStepDone[s.id] ? "bg-[#C5A880]/50" : "bg-[#2A241F]"
                      }`}
                    />
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-5 min-h-[260px]">
          {step === 1 && <Step1Service selectedServiceId={serviceId} onSelectService={handleSelectService} />}
          {step === 2 && (
            <Step2Master selectedServiceId={serviceId} selectedMasterId={masterId} onSelectMaster={handleSelectMaster} />
          )}
          {step === 3 && (
            <Step3DateTime
              selectedMasterId={masterId}
              selectedServiceId={serviceId}
              selectedDateTime={dateTime}
              onSelectDateTime={setDateTime}
            />
          )}
          {step === 4 && (
            <Step4Summary
              selectedServiceId={serviceId}
              selectedMasterId={masterId}
              selectedDateTime={dateTime}
              onSuccess={onClose}
              onPendingChange={setIsSubmitting}
            />
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 px-5 sm:px-7 py-4 border-t border-[#2A241F] bg-[#110E0B] rounded-b-2xl">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => goTo((step - 1) as StepId)}
              disabled={isSubmitting}
              className="inline-flex items-center gap-1 px-4 py-2 rounded-full border border-[#3A332C] text-sm text-[#D4C8BE] hover:border-[#C5A880]/60 transition-colors disabled:opacity-50"
            >
              <ChevronLeft className="w-4 h-4" /> Назад
            </button>
          ) : (
            <span />
          )}

          {/* Different keys: otherwise React reuses the same <button>, it becomes type="submit"
              in the middle of the "Далі" click, and the browser submits the booking right away. */}
          {step < 4 ? (
            <button
              key="next"
              type="button"
              onClick={() => goTo((step + 1) as StepId)}
              disabled={!isStepDone[step]}
              className="inline-flex items-center gap-1 px-5 py-2 rounded-full bg-[#C5A880] text-[#14110E] text-sm font-semibold hover:bg-[#D4B08C] transition-colors disabled:bg-[#2A241F] disabled:text-[#8C7A6B] disabled:cursor-not-allowed"
            >
              Далі <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              key="submit"
              type="submit"
              form="booking-form"
              disabled={isSubmitting || !isAuthenticated}
              className="px-5 py-2 rounded-full bg-[#C5A880] text-[#14110E] text-sm font-semibold hover:bg-[#D4B08C] transition-colors disabled:bg-[#2A241F] disabled:text-[#8C7A6B] disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Зберігаємо…" : "Підтвердити запис"}
            </button>
          )}
        </div>
      </div>
    </dialog>,
    document.body,
  );
};
