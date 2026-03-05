import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createTodo, deleteTodo, getTodos, updateTodo } from "../api/todos.api";
import { QUERY_KEYS } from "../constants/queryKeys";

const TodosPage = () => {
  const queryClient = useQueryClient();
  const [form, setForm] = useState({ title: "", description: "", completed: false });
  const [editingId, setEditingId] = useState<number | null>(null);

  const todosQuery = useQuery({
    queryKey: QUERY_KEYS.todos,
    queryFn: getTodos,
  });

  const createMutation = useMutation({
    mutationFn: createTodo,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEYS.todos }),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: typeof form }) => updateTodo(id, payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEYS.todos }),
  });

  const deleteMutation = useMutation({
    mutationFn: deleteTodo,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEYS.todos }),
  });

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.title.trim() || !form.description.trim()) {
      return;
    }

    if (editingId) {
      updateMutation.mutate({ id: editingId, payload: form });
    } else {
      createMutation.mutate(form);
    }

    setForm({ title: "", description: "", completed: false });
    setEditingId(null);
  };

  return (
    <section className="card border-0 shadow-sm">
      <div className="card-body p-4">
        <h1 className="h4 mb-3">Todos</h1>

        <form className="row g-2 mb-4" onSubmit={onSubmit}>
          <div className="col-12 col-md-4">
            <input className="form-control" placeholder="Title" value={form.title} onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))} />
          </div>
          <div className="col-12 col-md-5">
            <input className="form-control" placeholder="Description" value={form.description} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))} />
          </div>
          <div className="col-12 col-md-3 d-flex align-items-center gap-2">
            <input type="checkbox" checked={form.completed} onChange={(e) => setForm((p) => ({ ...p, completed: e.target.checked }))} />
            <span>Completed</span>
            <button className="btn btn-primary btn-sm ms-auto">{editingId ? "Update" : "Create"}</button>
          </div>
        </form>

        {todosQuery.isLoading ? (
          <p className="text-secondary">Loading todos...</p>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Description</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {(todosQuery.data ?? []).map((todo) => (
                  <tr key={todo.id}>
                    <td>{todo.id}</td>
                    <td>{todo.title}</td>
                    <td>{todo.description}</td>
                    <td>{todo.completed ? "Completed" : "Pending"}</td>
                    <td className="d-flex gap-2">
                      <button className="btn btn-sm btn-outline-primary" onClick={() => { setEditingId(todo.id); setForm({ title: todo.title, description: todo.description, completed: todo.completed }); }}>
                        Edit
                      </button>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => deleteMutation.mutate(todo.id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
};

export default TodosPage;