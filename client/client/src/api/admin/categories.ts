import { api } from "../axios";

export interface CategoryFormValues {
  name: string;
  description: string;
}

// POST /api/admin/categories -> 201 { id }
export const createCategory = async (values: CategoryFormValues): Promise<string> => {
  const { data } = await api.post<{ id: string }>("/admin/categories", values);
  return data.id;
};

// PUT /api/admin/categories/{id} -> 204
export const updateCategory = async (id: string, values: CategoryFormValues): Promise<void> => {
  await api.put(`/admin/categories/${id}`, values);
};

// DELETE /api/admin/categories/{id} -> 204, 404, or 409 when the category still has services
export const deleteCategory = async (id: string): Promise<void> => {
  await api.delete(`/admin/categories/${id}`);
};
