import type { CategoryWithServicesDto } from "@/types";
import { api } from "./axios"

export const getCategoriesWithServices = async (): Promise<CategoryWithServicesDto[]> =>{
    const response = await api.get<CategoryWithServicesDto[]>('/categories');
    return response.data;
}