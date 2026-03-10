import { blogsApi, categoriesApi } from "@/api"
import { Button, ErrorAlert, FormInput, PageContainer, Table } from "@/components"
import { QUERY_KEYS } from "@/constants/queryKeys"
import type { Blog, BlogPayload, Category } from "@/types/blog"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { useState } from "react"

type BlogForm = {
  title: string
  content: string
  author: string
  category_id: string
}
type CategoriesResponse = { data: Category[] }

const initialForm: BlogForm = { title: "", content: "", author: "", category_id: "" }

export const BlogsPage = (): React.ReactElement => {
  const queryClient = useQueryClient()
  const [form, setForm] = useState<BlogForm>(initialForm)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [error, setError] = useState("")

  const blogsQuery = useQuery({
    queryKey: QUERY_KEYS.blogs,
    queryFn: async ({ signal }) => {
      const response = await blogsApi.fetchBlogs(signal)
      return response.data // Return the array instead of the full object
    }
  })

  const categoriesQuery = useQuery({
    queryKey: QUERY_KEYS.categories,
    queryFn: async ({ signal }) => {
      const response: CategoriesResponse = await categoriesApi.fetchCategories(signal)
      return response.data // Return the array instead of the full object
    }
  })

  const createMutation = useMutation({
    mutationFn: (data: BlogPayload) => blogsApi.createBlog(data),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: QUERY_KEYS.blogs })
      setForm(initialForm)
      setError("")
    },
    onError: (e: Error) => setError(e.message),
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: BlogPayload }) =>
      blogsApi.updateBlog(id, payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: QUERY_KEYS.blogs })
      setForm(initialForm)
      setEditingId(null)
      setError("")
    },
    onError: (e: Error) => setError(e.message),
  })

  const deleteMutation = useMutation({
    mutationFn: (id: number) => blogsApi.deleteBlog(id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: QUERY_KEYS.blogs })
      setError("")
    },
    onError: (e: Error) => setError(e.message),
  })

  const categoryMap = new Map(
    Array.isArray(categoriesQuery.data)
      ? categoriesQuery.data.map((category: Category) => [category.id, category.name])
      : []
  )

  const handleSubmit = (event: React.SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!form.title.trim() || !form.content.trim() || !form.author.trim()) {
      setError("Title, content and author are required.")
      return
    }
    const categoryId = Number(form.category_id)
    if (!Number.isFinite(categoryId) || categoryId <= 0) {
      setError("Select a valid category.")
      return
    }
    const payload: BlogPayload = {
      title: form.title.trim(),
      content: form.content.trim(),
      author: form.author.trim(),
      category_id: categoryId,
    }
    if (editingId) {
      updateMutation.mutate({ id: editingId, payload })
      return
    }
    createMutation.mutate(payload)
  }

  const handleEdit = (blog: Blog) => {
    setEditingId(blog.id)
    setForm({
      title: blog.title,
      content: blog.content,
      author: blog.author,
      category_id: String(blog.category_id),
    })
  }

  return (
    <PageContainer title="Blogs">
      <form className="mb-8 space-y-4" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormInput
            placeholder="Title"
            value={form.title}
            onChange={(value) => setForm((p) => ({ ...p, title: value }))}
          />
          <FormInput
            placeholder="Author"
            value={form.author}
            onChange={(value) => setForm((p) => ({ ...p, author: value }))}
          />
        </div>
        <textarea
          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
          rows={4}
          placeholder="Content"
          value={form.content}
          onChange={(e) => setForm((p) => ({ ...p, content: e.target.value }))}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <select
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition bg-white"
            value={form.category_id}
            onChange={(e) => setForm((p) => ({ ...p, category_id: e.target.value }))}
          >
            <option value="">Select category</option>
            {Array.isArray(categoriesQuery.data) && categoriesQuery.data.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
          <button
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition"
            type="submit"
          >
            {editingId ? "Update" : "Create"}
          </button>
        </div>
      </form>

      {error && <ErrorAlert message={error} />}

      {blogsQuery.error && (
        <ErrorAlert message={`Failed to load blogs: ${blogsQuery.error instanceof Error ? blogsQuery.error.message : "Unknown error"}`} />
      )}

      {blogsQuery.isLoading ? (
        <div className="flex justify-center items-center py-12">
          <div className="text-slate-600">Loading blogs...</div>
        </div>
      ) : (
        <Table headers={["ID", "Title", "Author", "Category", "Content", "Actions"]}>
          {Array.isArray(blogsQuery.data) && blogsQuery.data.length > 0 ? (
            blogsQuery.data.map((blog) => (
              <tr key={blog.id} className="border-b border-slate-200 hover:bg-slate-50">
                <td className="py-3 px-4 text-slate-800">{blog.id}</td>
                <td className="py-3 px-4 text-slate-800 font-medium">{blog.title}</td>
                <td className="py-3 px-4 text-slate-600">{blog.author}</td>
                <td className="py-3 px-4 text-slate-600">
                  {blog.category?.name ?? categoryMap.get(blog.category_id) ?? "-"}
                </td>
                <td className="py-3 px-4 text-slate-600 truncate max-w-xs">{blog.content}</td>
                <td className="py-3 px-4 flex gap-2">
                  <Button onClick={() => handleEdit(blog)}>Edit</Button>
                  <Button variant="danger" onClick={() => deleteMutation.mutate(blog.id)}>
                    Delete
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={6} className="text-center text-slate-500 py-8">
                No blogs found.
              </td>
            </tr>
          )}
        </Table>
      )}
    </PageContainer>
  )
}

export default BlogsPage
