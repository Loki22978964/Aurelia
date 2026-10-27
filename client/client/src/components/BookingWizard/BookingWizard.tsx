import type { BookingWizardProps, ClientInfo } from "@/types";
import { useState } from "react";
import { createPortal } from "react-dom";
import { Step1Service } from "./steps/Step1Service";
import { Step2Master } from "./steps/Step2Master";
import { Step3DateTime } from "./steps/Step3DateTime";

export const BookingWizard = ({
  initialServiceId,
  isOpen,
  onClose,
}: BookingWizardProps) => {
  const [selectedServiceId, setSelectedServiceId] = useState<
    string | undefined
  >(initialServiceId);
  const [selectedMasterId, setSelectedMasterId] = useState<string | undefined>(undefined);
  const [selectedDateTime, setSelectedDateTime] = useState<string | undefined>(undefined);
  const [clientInfo, setClientInfo] = useState<ClientInfo>({
    fullName: "",
    phone: "",
    email: "",
    comment: "",
  });

  const [step, setStep] = useState(initialServiceId ? 2 : 1);

  if (!isOpen) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl bg-[#14110E] border border-[#2A241F] rounded-2xl p-6 text-[#F5F0EA]"
      >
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
            4. Контакти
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
          {step === 4 && <div>Тут будуть контакти та сабміт (Крок 4)</div>}
        </div>

        <div className="flex justify-between">
          {step > 1 ? (
            <button
              onClick={() => setStep((prev) => prev - 1)}
              className="px-4 py-2 rounded-full border border-[#3A332C] text-sm"
            >
              Назад
            </button>
          ) : (
            <div />
          )}

          {step < 4 ? (
            <button
              onClick={() => setStep((prev) => prev + 1)}
              className="px-4 py-2 rounded-full border border-[#3A332C] text-sm"
            >
              Продовжити
            </button>
          ) : (
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-full bg-emerald-600 text-white text-sm font-medium"
            >
              Підтвердити
            </button>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
};
