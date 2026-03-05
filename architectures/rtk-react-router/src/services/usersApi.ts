import { API_ENDPOINTS } from "../constants/api";
import type { AuthUser } from "../types/auth";
import { baseApi, unwrap } from "./baseApi";

export const usersApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getUsers: builder.query<AuthUser[], void>({
      query: () => API_ENDPOINTS.users,
      providesTags: ["User"],
      transformResponse: (response: unknown) => {
        const data = unwrap<unknown>(response as never);
        return Array.isArray(data) ? (data as AuthUser[]) : [];
      },
    }),
  }),
});

export const { useGetUsersQuery } = usersApi;