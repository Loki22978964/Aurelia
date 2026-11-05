import type { AdminServiceDto } from "@/types";
import { api } from "../axios";

export interface ServiceFormValues {
  name: string;
  categoryId: string;
  description: string;
  durationMinutes: number;
  price: number;
}

// POST /api/admin/services -> 201 { id }

export const createService = async (values: ServiceFormValues): Promise<string> => {
    const { data } = await api.post<{id: string}>("/admin/services", values);
    return data.id;
}

// GET /api/admin/services

export const getAllServices = async () : Promise<AdminServiceDto[]> => {
    const { data } = await api.get<AdminServiceDto[]>("/admin/services");

    return data;
}

// PUT

export const updateService = async (id: string, values: ServiceFormValues) : Promise<void> => {
    await api.put(`/admin/services/${id}`, values);
}

// PATCH

export const toggleServiceStatus = async (id: string) : Promise<void> => {
    await api.patch(`/admin/services/${id}/toggle-status`)
}

// DELETE

export const deleteService = async (id: string) : Promise<void> => {
    await api.delete(`/admin/services/${id}`);
}