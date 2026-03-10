import { categoriesApi } from "@/api"
import { Button, ErrorAlert, FormInput, PageContainer, Table } from "@/components"
import { QUERY_KEYS } from "@/constants/queryKeys"
import type { Category, CategoryPayload } from "@/types/blog"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { useState } from "react"

const initialForm: CategoryPayload = { name: "", description: "" }

export const CategoriesPage = (): React.ReactElement => {
  const queryClient = useQueryClient()
  const [form, setForm] = useState<CategoryPayload>(initialForm)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [error, setError] = useState("")

  const categoriesQuery = useQuery({
    queryKey: QUERY_KEYS.categories,
    queryFn: async ({ signal }) => await categoriesApi.fetchCategories(signal)
  })

  const invalidateCategories = async () => queryClient.invalidateQueries({ queryKey: QUERY_KEYS.categories })


  const createMutation = useMutation({
    mutationFn: (data: CategoryPayload) => categoriesApi.createCategory(data),
    onSuccess: async () => {
      await invalidateCategories()
      setForm(initialForm)
      setError("")
    },
    onError: (e: Error) => setError(e.message),
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: CategoryPayload }) =>
      categoriesApi.updateCategory(id, payload),
    onSuccess: async () => {
      await invalidateCategories()
      setForm(initialForm)
      setEditingId(null)
      setError("")
    },
    onError: (e: Error) => setError(e.message),
  })

  const deleteMutation = useMutation({
    mutationFn: (id: number) => categoriesApi.deleteCategory(id),
    onSuccess: async () => {
      await invalidateCategories()
      setError("")
    },
    onError: (e: Error) => setError(e.message),
  })

  const handleSubmit = (event: React.SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!form.name.trim() || !form.description.trim()) {
      setError("Name and description are required.")
      return
    }

    if (editingId) {
      updateMutation.mutate({ id: editingId, payload: form })
      return
    }

    createMutation.mutate(form)
  }

  const handleEdit = (category: Category) => {
    setEditingId(category.id)
    setForm({ name: category.name, description: category.description })
  }

  return (
    <PageContainer title="Categories">
      <form className="mb-8 space-y-4" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <FormInput
            placeholder="Name"
            value={form.name}
            onChange={(value) => setForm((p) => ({ ...p, name: value }))}
          />
          <FormInput
            placeholder="Description"
            value={form.description}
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

      {categoriesQuery.error && (
        <ErrorAlert message={`Failed to load categories`} />
      )}

      {categoriesQuery.isLoading ? (
        <div className="flex justify-center items-center py-12">
          <div className="text-slate-600">Loading categories...</div>
        </div>
      ) : (
        <Table headers={["ID", "Name", "Description", "Created At", "Actions"]}>
          {Array.isArray(categoriesQuery.data) && categoriesQuery.data.length > 0 ? (
            categoriesQuery.data.map((category) => (
              <tr key={category.id} className="border-b border-slate-200 hover:bg-slate-50">
                <td className="py-3 px-4 text-slate-800">{category.id}</td>
                <td className="py-3 px-4 text-slate-800 font-medium">{category.name}</td>
                <td className="py-3 px-4 text-slate-600">{category.description}</td>
                <td className="py-3 px-4 text-slate-600">
                  {new Date(category.created_at).toLocaleDateString()}
                </td>
                <td className="py-3 px-4 flex gap-2">
                  <Button onClick={() => handleEdit(category)}>Edit</Button>
                  <Button variant="danger" onClick={() => deleteMutation.mutate(category.id)}>
                    Delete
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={5} className="text-center text-slate-500 py-8">
                No categories found. Create one using the form above.
              </td>
            </tr>
          )}
        </Table>
      )}
    </PageContainer>
  )
}

export default CategoriesPage
