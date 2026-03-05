import { API_ENDPOINTS } from "../constants/api";
import type { User } from "../types";
import { requestJson, unwrap } from "./client";

export async function getUsers(): Promise<User[]> {
  const payload = await requestJson<unknown>(API_ENDPOINTS.users);
  const data = unwrap<unknown>(payload as never);
  return Array.isArray(data) ? (data as User[]) : [];
}