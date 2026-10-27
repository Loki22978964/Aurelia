import type { AuthResponse, LoginRequestDto, RegisterRequest } from "@/types";
import { api } from "./axios"

export const authApi ={
    login: async (data: LoginRequestDto): Promise<AuthResponse> => {
        const response = await api.post<AuthResponse>('/auth/login' , data);

        return response.data;
    },

    register: async (data: RegisterRequest): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>('/auth/register', data);
    return response.data;
  },

  getMe: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },
}