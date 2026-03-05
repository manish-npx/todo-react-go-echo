import { buildApiUrl } from "@/config/env"
import type { Blog, BlogPayload } from "@/types/blog"

const API_ENDPOINTS = {
  BLOGS: "/blogs",
};

export const blogsApi = {
  async fetchBlogs(signal?: AbortSignal): Promise<Blog[]> {
    const response = await fetch(buildApiUrl(API_ENDPOINTS.BLOGS), {
      signal,
    });

    if (!response.ok) {
      throw new Error("Failed to fetch blogs");
    }

    return response.json();
  },

  async createBlog(payload: BlogPayload): Promise<Blog> {
    const response = await fetch(buildApiUrl(API_ENDPOINTS.BLOGS), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error("Failed to create blog");
    }

    return response.json();
  },

  async updateBlog(id: number, payload: Partial<BlogPayload>): Promise<Blog> {
    const response = await fetch(buildApiUrl(`${API_ENDPOINTS.BLOGS}/${id}`), {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error("Failed to update blog");
    }

    return response.json();
  },

  async deleteBlog(id: number): Promise<void> {
    const response = await fetch(buildApiUrl(`${API_ENDPOINTS.BLOGS}/${id}`), {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Failed to delete blog");
    }
  },
};
