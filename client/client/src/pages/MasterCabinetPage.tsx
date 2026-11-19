import { ManagementLayout } from "@/components/management/ManagementLayout";
import { AppointmentsBoard } from "@/components/management/AppointmentsBoard";

export const MasterCabinetPage = () => (
  <ManagementLayout title="Кабінет майстра">
    <AppointmentsBoard title="Мої візити" />
  </ManagementLayout>
);
