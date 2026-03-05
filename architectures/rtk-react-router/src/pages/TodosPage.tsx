import { useState } from "react";
import {
  useCreateTodoMutation,
  useDeleteTodoMutation,
  useGetTodosQuery,
  useUpdateTodoMutation,
} from "../services/todosApi";

const TodosPage = () => {
  const [form, setForm] = useState({ title: "", description: "", completed: false });
  const [editingId, setEditingId] = useState<number | null>(null);

  const { data = [], isLoading } = useGetTodosQuery();
  const [createTodo] = useCreateTodoMutation();
  const [updateTodo] = useUpdateTodoMutation();
  const [deleteTodo] = useDeleteTodoMutation();

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.title.trim() || !form.description.trim()) {
      return;
    }

    if (editingId) {
      await updateTodo({ id: editingId, payload: form });
    } else {
      await createTodo(form);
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

        {isLoading ? (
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
                {data.map((todo) => (
                  <tr key={todo.id}>
                    <td>{todo.id}</td>
                    <td>{todo.title}</td>
                    <td>{todo.description}</td>
                    <td>{todo.completed ? "Completed" : "Pending"}</td>
                    <td className="d-flex gap-2">
                      <button className="btn btn-sm btn-outline-primary" onClick={() => { setEditingId(todo.id); setForm({ title: todo.title, description: todo.description, completed: todo.completed }); }}>
                        Edit
                      </button>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => deleteTodo(todo.id)}>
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