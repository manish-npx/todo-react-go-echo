import { useQuery } from "@tanstack/react-query";
import { getUsers } from "../api/users.api";
import { QUERY_KEYS } from "../constants/queryKeys";

const UsersPage = () => {
  const usersQuery = useQuery({
    queryKey: QUERY_KEYS.users,
    queryFn: getUsers,
  });

  return (
    <section className="card border-0 shadow-sm">
      <div className="card-body p-4">
        <h1 className="h4 mb-3">Users (Protected)</h1>

        {usersQuery.isLoading && <p className="text-secondary">Loading users...</p>}
        {usersQuery.isError && <div className="alert alert-danger">{(usersQuery.error as Error).message}</div>}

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
              {(usersQuery.data ?? []).map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.mobile || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default UsersPage;