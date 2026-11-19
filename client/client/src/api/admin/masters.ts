import type { MasterResponseDto, UserLookupDto } from "@/types";
import { api } from "../axios";

export interface CreateMasterValues {
  userId: string;
  title: string;
  serviceIds: string[];
}

export interface UpdateMasterValues {
  fullName: string;
  title: string;
  serviceIds: string[];
}

// GET /api/admin/masters -> all masters, including inactive
export const getAllMasters = async (): Promise<MasterResponseDto[]> => {
  const { data } = await api.get<MasterResponseDto[]>("/admin/masters");
  return data;
};

// GET /api/admin/users/master-candidates?query=... -> clients without a master profile
export const searchMasterCandidates = async (query: string): Promise<UserLookupDto[]> => {
  const { data } = await api.get<UserLookupDto[]>("/admin/users/master-candidates", {
    params: { query },
  });
  return data;
};

// POST /api/admin/masters -> 200, or 400 { message } (user not found, admin, already a master)
export const createMaster = async (values: CreateMasterValues): Promise<void> => {
  await api.post("/admin/masters", values);
};

// PUT /api/admin/masters/{id} -> 200
export const updateMaster = async (id: string, values: UpdateMasterValues): Promise<void> => {
  await api.put(`/admin/masters/${id}`, values);
};

// PATCH /api/admin/masters/{id}/toggle-status -> 200
export const toggleMasterStatus = async (id: string): Promise<void> => {
  await api.patch(`/admin/masters/${id}/toggle-status`);
};

// DELETE /api/admin/masters/{id} -> 204
export const deleteMaster = async (id: string): Promise<void> => {
  await api.delete(`/admin/masters/${id}`);
};
