import { api } from "./axios";

export type AppointmentStatus = "Pending" | "Confirmed" | "Cancelled" | "Completed";

export interface ManagementAppointmentDto {
  id: string;
  appointmentDate: string;
  endTimeUtc: string;
  status: AppointmentStatus;
  notes: string | null;
  serviceId: string;
  serviceName: string;
  clientId: string;
  clientName: string;
  masterId: string;
  masterName: string;
  price: number;
}

export const getManagementAppointments = async (): Promise<ManagementAppointmentDto[]> => {
  const { data } = await api.get<ManagementAppointmentDto[]>("/management/appointments");
  return data;
};

export const updateAppointmentStatus = async (
  id: string,
  status: AppointmentStatus
): Promise<void> => {
  await api.patch(`/management/appointments/${id}/status`, JSON.stringify(status), {
    headers: { "Content-Type": "application/json" },
  });
};