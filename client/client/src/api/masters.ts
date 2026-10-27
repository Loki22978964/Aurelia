import type { MasterResponseDto, TimeSlotDto } from "@/types";
import { api } from "./axios";

export const getActiveMasters = async (): Promise<MasterResponseDto[]> => {
    const response = await api.get<MasterResponseDto[]>('/masters');
    return response.data;
}

export const getActiveMastersByServiceId = async (serviceId: string): Promise<MasterResponseDto[]> => {
    const response = await api.get<MasterResponseDto[]>(`/masters/by-service/${serviceId}`);
    return response.data;
}

export const getMasterSlots = async (
    masterId: string,
    serviceId: string,
    date: string
): Promise<TimeSlotDto[]> => {
    const response = await api.get<TimeSlotDto[]>(`/masters/${masterId}/slots`, {
        params: {serviceId, date}
    })

    return response.data;
}