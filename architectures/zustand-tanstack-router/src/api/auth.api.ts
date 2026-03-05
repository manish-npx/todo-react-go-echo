import { API_ENDPOINTS } from "../constants/api";
import type { LoginPayload, RegisterPayload, User } from "../types";
import { requestJson, unwrap } from "./client";

type LoginResponseRaw = {
  token?: string;
  access_token?: string;
  jwt?: string;
  user?: User;
};

export async function login(payload: LoginPayload): Promise<string> {
  const data = await requestJson<LoginResponseRaw>(API_ENDPOINTS.authLogin, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const raw = unwrap<LoginResponseRaw>(data);
  const token = raw.token ?? raw.access_token ?? raw.jwt ?? "";

  if (!token) {
    throw new Error("Login response missing token.");
  }

  return token;
}

export async function register(payload: RegisterPayload): Promise<void> {
  await requestJson<unknown>(API_ENDPOINTS.authRegister, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}