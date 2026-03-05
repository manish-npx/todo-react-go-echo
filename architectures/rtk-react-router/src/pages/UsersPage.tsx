import { useGetUsersQuery } from "../services/usersApi";

const UsersPage = () => {
  const { data = [], isLoading, error, refetch } = useGetUsersQuery();

  return (
    <section className="card border-0 shadow-sm">
      <div className="card-body p-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h1 className="h4 mb-0">Users (Protected)</h1>
          <button className="btn btn-outline-primary btn-sm" onClick={() => refetch()}>
            Refresh
          </button>
        </div>

        {isLoading && <p className="text-secondary">Loading users...</p>}
        {error && <div className="alert alert-danger">Failed to load users.</div>}

        <div className="table-responsive">
          <table className="table table-striped">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Mobile</th>
              </tr>
            </thead>
            <tbody>
              {data.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.mobile || "-"}</td>
                </tr>
              ))}
              {data.length === 0 && (
                <tr>
                  <td colSpan={4} className="text-center text-secondary py-4">
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default UsersPage;