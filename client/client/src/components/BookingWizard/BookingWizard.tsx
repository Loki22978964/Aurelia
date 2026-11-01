import type { BookingWizardProps } from "@/types";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Step1Service } from "./steps/Step1Service";
import { Step2Master } from "./steps/Step2Master";
import { Step3DateTime } from "./steps/Step3DateTime";
import { Step4Summary } from "./steps/Step4Summary";

export const BookingWizard = ({
  initialServiceId,
  isOpen,
  onClose,
}: BookingWizardProps) => {
  const [selectedServiceId, setSelectedServiceId] = useState<
    string | undefined
  >(initialServiceId);
  const [selectedMasterId, setSelectedMasterId] = useState<string | undefined>(
    undefined,
  );
  const [selectedDateTime, setSelectedDateTime] = useState<string | undefined>(
    undefined,
  );

  const [step, setStep] = useState(initialServiceId ? 2 : 1);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog) return;
    if (!dialog.open) dialog.showModal();
  }, [isOpen]);

  if (!isOpen) return null;

  return createPortal(
    <dialog
      ref={dialogRef}
      aria-label="Запис на послугу"
      
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none items-center justify-center bg-transparent p-4 open:flex backdrop:bg-black/70 backdrop:backdrop-blur-sm"
    >
      <button
        type="button"
        tabIndex={-1}
        aria-label="Закрити"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default"
      />

      <div className="relative w-full max-w-4xl rounded-2xl border border-[#2A241F] bg-[#14110E] p-6 text-[#F5F0EA]">
        <div className="flex justify-between mb-6 border-b border-[#2A241F] pb-4">
          <span className={step === 1 ? "text-[#C5A880]" : "text-[#8C7A6B]"}>
            1. Послуга
          </span>
          <span className={step === 2 ? "text-[#C5A880]" : "text-[#8C7A6B]"}>
            2. Майстер
          </span>
          <span className={step === 3 ? "text-[#C5A880]" : "text-[#8C7A6B]"}>
            3. Час
          </span>
          <span className={step === 4 ? "text-[#C5A880]" : "text-[#8C7A6B]"}>
            4. Підсумок
          </span>
        </div>

        <div className="min-h-[200px] mb-6">
          {step === 1 && (
            <Step1Service
              selectedServiceId={selectedServiceId}
              onSelectService={setSelectedServiceId}
            />
          )}
          {step === 2 && (
            <Step2Master
              selectedServiceId={selectedServiceId}
              selectedMasterId={selectedMasterId}
              onSelectMaster={setSelectedMasterId}
            />
          )}
          {step === 3 && (
            <Step3DateTime
              selectedMasterId={selectedMasterId}
              selectedServiceId={selectedServiceId}
              selectedDateTime={selectedDateTime}
              onSelectDateTime={setSelectedDateTime}
            />
          )}
          {step === 4 && (
            <Step4Summary
              selectedServiceId={selectedServiceId}
              selectedMasterId={selectedMasterId}
              selectedDateTime={selectedDateTime}
              onSuccess={onClose}
              onPendingChange={setIsSubmitting}
            />
          )}
        </div>

        <div className="flex justify-between">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((prev) => prev - 1)}
              disabled={isSubmitting}
              className="px-4 py-2 rounded-full border border-[#3A332C] text-sm disabled:opacity-60"
            >
              Назад
            </button>
          ) : (
            <div />
          )}

          {step < 4 ? (
            <button
              type="button"
              onClick={() => setStep((prev) => prev + 1)}
              className="px-4 py-2 rounded-full border border-[#3A332C] text-sm"
            >
              Продовжити
            </button>
          ) : (
            <button
              type="submit"
              form="booking-form"
              disabled={isSubmitting}
              className="px-4 py-2 rounded-full bg-emerald-600 text-white text-sm font-medium disabled:opacity-60"
            >
              {isSubmitting ? "Зберігаємо…" : "Підтвердити"}
            </button>
          )}
        </div>
      </div>
    </dialog>,
    document.body,
  );
};