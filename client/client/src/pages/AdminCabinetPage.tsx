import { useState } from "react";
import { ManagementLayout } from "@/components/management/ManagementLayout";
import {
  AdminCategoriesSection,
} from "@/components/admin/AdminCategoriesSection";
import { AdminServicesSection } from "@/components/admin/AdminServicesSection";
import { AdminMastersSection } from "@/components/admin/AdminMastersSection";
import { AppointmentsBoard } from "@/components/management/AppointmentsBoard";

type AdminTab = "categories" | "services" | "masters" | "appointments";

const TABS: { id: AdminTab; label: string }[] = [
  { id: "categories", label: "Категорії" },
  { id: "services", label: "Послуги" },
  { id: "masters", label: "Майстри" },
  { id: "appointments", label: "Записи" },
];

export const AdminCabinetPage = () => {
  const [activeTab, setActiveTab] = useState<AdminTab>("categories");

  return (
    <ManagementLayout title="Адмін-панель">
      <div className="space-y-6">
        <nav className="flex flex-wrap gap-2 bg-[#14110E] p-4 rounded-2xl border border-[#2A241F] text-xs">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-1.5 rounded-full border transition-all ${
                activeTab === tab.id
                  ? "bg-[#C5A880] text-[#14110E] border-[#C5A880] font-semibold"
                  : "border-[#2A241F] text-[#8C7A6B] hover:border-[#3A332C] hover:text-[#D4C8BE]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {activeTab === "categories" && <AdminCategoriesSection />}

        {activeTab === "services" && <AdminServicesSection />}

        {activeTab === "masters" && <AdminMastersSection />}

        {activeTab === "appointments" && <AppointmentsBoard title="Усі записи" showMaster />}
      </div>
    </ManagementLayout>
  );
};
