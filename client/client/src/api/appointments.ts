import type { AppointmentResponseDto } from "@/types";
import { api } from "./axios";

export const getMyAppointments = async (): Promise<AppointmentResponseDto[]> => {
    const response = await api.get<AppointmentResponseDto[]>("/appointments/my");
    return response.data;
};

export const cancelAppointment = async (id: string): Promise<void> => {
    await api.patch(`/appointments/${id}/cancel`);
};