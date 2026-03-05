import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { getStoredToken } from "../features/auth/tokenStorage";

type ApiEnvelope<T> = {
  data?: T;
  message?: string;
  error?: string;
};

function unwrap<T>(payload: ApiEnvelope<T> | T): T {
  if (payload && typeof payload === "object" && "data" in payload) {
    const wrapped = payload as ApiEnvelope<T>;
    if (wrapped.data !== undefined) {
      return wrapped.data;
    }
  }
  return payload as T;
}

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_BASE_URL || "",
    prepareHeaders: (headers) => {
      const token = getStoredToken();
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["User", "Todo"],
  endpoints: () => ({}),
});

export { unwrap };