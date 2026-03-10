import { todosApi } from "@/api"
import { Button, ErrorAlert, FormInput, PageContainer, StatusBadge, Table } from "@/components"
import { QUERY_KEYS } from "@/constants/queryKeys"
import type { Todo, TodoPayload } from "@/types/todo"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { useCallback, useState } from "react"

const initialForm: TodoPayload = { title: "", description: "", completed: false }

export const TodosPage = (): React.ReactElement => {
  const queryClient = useQueryClient()
  const [form, setForm] = useState<TodoPayload>(initialForm)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [error, setError] = useState("")

  const todosQuery = useQuery({
    queryKey: QUERY_KEYS.todos,
    queryFn: async ({ signal }) => {
      const response = await todosApi.fetchTodos(signal)
      return response.data // Return the array instead of the full object
    }
  })

  const invalidateTodos = useCallback(
    async () => queryClient.invalidateQueries({ queryKey: QUERY_KEYS.todos }),
    [queryClient]
  )

  const createMutation = useMutation({
    mutationFn: (data: TodoPayload) => todosApi.createTodo(data),
    onSuccess: async () => {
      await invalidateTodos()
      setForm(initialForm)
      setError("")
    },
    onError: (e: Error) => setError(e.message),
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: TodoPayload }) =>
      todosApi.updateTodo(id, payload),
    onSuccess: async () => {
      await invalidateTodos()
      setForm(initialForm)
      setEditingId(null)
      setError("")
    },
    onError: (e: Error) => setError(e.message),
  })

  const deleteMutation = useMutation({
    mutationFn: (id: number) => todosApi.deleteTodo(id),
    onSuccess: async () => {
      await invalidateTodos()
      setError("")
    },
    onError: (e: Error) => setError(e.message),
  })

  const handleSubmit = (event: React.SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!form.title.trim() || !form.description?.trim()) {
      setError("Title and description are required.")
      return
    }
    if (editingId) {
      updateMutation.mutate({ id: editingId, payload: form })
      return
    }
    createMutation.mutate(form)
  }

  const handleEdit = (todo: Todo) => {
    setEditingId(todo.id)
    setForm({
      title: todo.title,
      description: todo.description,
      completed: todo.completed,
    })
  }

  return (
    <PageContainer title="Todos">
      <form className="mb-8 space-y-4" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <FormInput
            placeholder="Title"
            value={form.title}
            onChange={(value) => setForm((p) => ({ ...p, title: value }))}
          />
          <FormInput
            placeholder="Description"
            value={form.description || ""}
            onChange={(value) => setForm((p) => ({ ...p, description: value }))}
          />
          <button
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition"
            type="submit"
          >
            {editingId ? "Update" : "Create"}
          </button>
        </div>
      </form>

      {error && <ErrorAlert message={error} />}

      {todosQuery.error && (
        <ErrorAlert message={`Failed to load todos: ${todosQuery.error instanceof Error ? todosQuery.error.message : "Unknown error"}`} />
      )}

      {todosQuery.isLoading ? (
        <div className="flex justify-center items-center py-12">
          <div className="text-slate-600">Loading todos...</div>
        </div>
      ) : (
        <Table headers={["ID", "Title", "Description", "Status", "Actions"]}>
          {Array.isArray(todosQuery.data) && todosQuery.data.length > 0 ? (
            todosQuery.data.map((todo) => (
              <tr key={todo.id} className="border-b border-slate-200 hover:bg-slate-50">
                <td className="py-3 px-4 text-slate-800">{todo.id}</td>
                <td className="py-3 px-4 text-slate-800">{todo.title}</td>
                <td className="py-3 px-4 text-slate-800">{todo.description}</td>
                <td className="py-3 px-4">
                  <StatusBadge isActive={todo.completed} activeLabel="Completed" inactiveLabel="Pending" />
                </td>
                <td className="py-3 px-4 flex gap-2">
                  <Button onClick={() => handleEdit(todo)}>Edit</Button>
                  <Button
                    variant="secondary"
                    onClick={() =>
                      updateMutation.mutate({
                        id: todo.id,
                        payload: { ...form, completed: !todo.completed },
                      })
                    }
                  >
                    Toggle
                  </Button>
                  <Button variant="danger" onClick={() => deleteMutation.mutate(todo.id)}>
                    Delete
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={5} className="text-center text-slate-500 py-8">
                No todos found.
              </td>
            </tr>
          )}
        </Table>
      )}
    </PageContainer>
  )
}

export default TodosPage
