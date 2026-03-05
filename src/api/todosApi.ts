import { buildApiUrl } from "@/config/env"
import type { Todo, TodoPayload } from "@/types/todo"

const API_ENDPOINTS = {
  TODOS: "/todos",
};

export const todosApi = {
  async fetchTodos(signal?: AbortSignal): Promise<Todo[]> {
    const response = await fetch(buildApiUrl(API_ENDPOINTS.TODOS), {
      signal,
    });

    if (!response.ok) {
      throw new Error("Failed to fetch todos");
    }

    return response.json();
  },

  async createTodo(payload: TodoPayload): Promise<Todo> {
    const response = await fetch(buildApiUrl(API_ENDPOINTS.TODOS), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error("Failed to create todo");
    }

    return response.json();
  },

  async updateTodo(id: number, payload: Partial<TodoPayload>): Promise<Todo> {
    const response = await fetch(buildApiUrl(`${API_ENDPOINTS.TODOS}/${id}`), {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error("Failed to update todo");
    }

    return response.json();
  },

  async deleteTodo(id: number): Promise<void> {
    const response = await fetch(buildApiUrl(`${API_ENDPOINTS.TODOS}/${id}`), {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Failed to delete todo");
    }
  },
};
