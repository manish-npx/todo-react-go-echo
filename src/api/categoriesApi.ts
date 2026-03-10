import { buildApiUrl } from "@/config/env";
import type { Category, CategoryPayload } from "@/types/blog";

const API_ENDPOINTS = {
  CATEGORIES: "/categories",
};

export const categoriesApi = {
  async fetchCategories(signal?: AbortSignal): Promise<Category[]> {
    const response = await fetch(buildApiUrl(API_ENDPOINTS.CATEGORIES), {
      signal,
    });

    if (!response.ok) {
      throw new Error("Failed to fetch categories");
    }

    return response.json();
  },

  async createCategory(payload: CategoryPayload): Promise<Category> {
    const response = await fetch(buildApiUrl(API_ENDPOINTS.CATEGORIES), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error("Failed to create category");
    }

    return response.json();
  },

  async updateCategory(
    id: number,
    payload: Partial<CategoryPayload>,
  ): Promise<Category> {
    const response = await fetch(
      buildApiUrl(`${API_ENDPOINTS.CATEGORIES}/${id}`),
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      },
    );

    if (!response.ok) {
      throw new Error("Failed to update category");
    }

    return response.json();
  },

  async deleteCategory(id: number): Promise<void> {
    const response = await fetch(
      buildApiUrl(`${API_ENDPOINTS.CATEGORIES}/${id}`),
      {
        method: "DELETE",
      },
    );

    if (!response.ok) {
      throw new Error("Failed to delete category");
    }
  },
};
