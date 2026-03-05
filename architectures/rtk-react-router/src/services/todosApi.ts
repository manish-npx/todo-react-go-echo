import { API_ENDPOINTS } from "../constants/api";
import type { Todo, TodoPayload } from "../types/todo";
import { baseApi, unwrap } from "./baseApi";

export const todosApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getTodos: builder.query<Todo[], void>({
      query: () => API_ENDPOINTS.todos,
      providesTags: ["Todo"],
      transformResponse: (response: unknown) => {
        const data = unwrap<unknown>(response as never);
        return Array.isArray(data) ? (data as Todo[]) : [];
      },
    }),
    createTodo: builder.mutation<Todo, TodoPayload>({
      query: (payload) => ({
        url: API_ENDPOINTS.todos,
        method: "POST",
        body: payload,
      }),
      invalidatesTags: ["Todo"],
      transformResponse: (response: unknown) => unwrap<Todo>(response as never),
    }),
    updateTodo: builder.mutation<Todo, { id: number; payload: TodoPayload }>({
      query: ({ id, payload }) => ({
        url: `${API_ENDPOINTS.todos}/${id}`,
        method: "PUT",
        body: payload,
      }),
      invalidatesTags: ["Todo"],
      transformResponse: (response: unknown) => unwrap<Todo>(response as never),
    }),
    deleteTodo: builder.mutation<void, number>({
      query: (id) => ({
        url: `${API_ENDPOINTS.todos}/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Todo"],
      transformResponse: () => undefined,
    }),
  }),
});

export const {
  useGetTodosQuery,
  useCreateTodoMutation,
  useUpdateTodoMutation,
  useDeleteTodoMutation,
} = todosApi;