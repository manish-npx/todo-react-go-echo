import { API_ENDPOINTS } from "../constants/api";
import type { AuthResponse, LoginPayload, RegisterPayload } from "../types/auth";
import { baseApi, unwrap } from "./baseApi";

type LoginRawResponse = {
  token?: string;
  access_token?: string;
  jwt?: string;
};

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<AuthResponse, LoginPayload>({
      query: (payload) => ({
        url: API_ENDPOINTS.authLogin,
        method: "POST",
        body: payload,
      }),
      transformResponse: (response: LoginRawResponse) => {
        const raw = unwrap<LoginRawResponse>(response);
        const token = raw.token ?? raw.access_token ?? raw.jwt ?? "";
        if (!token) {
          throw new Error("Login response missing token.");
        }
        return { token };
      },
    }),
    register: builder.mutation<void, RegisterPayload>({
      query: (payload) => ({
        url: API_ENDPOINTS.authRegister,
        method: "POST",
        body: payload,
      }),
      transformResponse: () => undefined,
    }),
  }),
});

export const { useLoginMutation, useRegisterMutation } = authApi;