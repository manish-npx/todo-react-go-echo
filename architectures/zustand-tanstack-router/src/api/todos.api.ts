import { API_ENDPOINTS } from "../constants/api";
import type { Todo, TodoPayload } from "../types";
import { requestJson, unwrap } from "./client";

export async function getTodos(): Promise<Todo[]> {
  const payload = await requestJson<unknown>(API_ENDPOINTS.todos);
  const data = unwrap<unknown>(payload as never);
  return Array.isArray(data) ? (data as Todo[]) : [];
}

export async function createTodo(payload: TodoPayload): Promise<Todo> {
  const data = await requestJson<unknown>(API_ENDPOINTS.todos, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return unwrap<Todo>(data as never);
}

export async function updateTodo(id: number, payload: TodoPayload): Promise<Todo> {
  const data = await requestJson<unknown>(`${API_ENDPOINTS.todos}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return unwrap<Todo>(data as never);
}

export async function deleteTodo(id: number): Promise<void> {
  await requestJson<unknown>(`${API_ENDPOINTS.todos}/${id}`, {
    method: "DELETE",
  });
}