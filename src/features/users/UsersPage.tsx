import { usersApi } from "@/api"
import { ErrorAlert, PageContainer, Table } from "@/components"
import { QUERY_KEYS } from "@/constants/queryKeys"
import { useQuery } from "@tanstack/react-query"

export const UsersPage = (): React.ReactElement => {
  const usersQuery = useQuery({
    queryKey: QUERY_KEYS.users,

    queryFn: async ({ signal }) => {
      const response = await usersApi.fetchUsers(signal)
      return response.data // Return the array instead of the full object
    }
  })

  const getErrorMessage = (error: unknown): string => {
    if (error instanceof Error) return error.message
    return "An error occurred"
  }

  const users = usersQuery.data ?? []
  const hasData = users.length > 0

  return (
    <PageContainer title="Users (Protected Route)">
      {usersQuery.isLoading && (
        <div className="flex justify-center items-center py-12">
          <div className="text-slate-600 text-lg">Loading users...</div>
        </div>
      )}

      {usersQuery.error && <ErrorAlert message={getErrorMessage(usersQuery.error)} />}

      {!usersQuery.isLoading && (
        <Table headers={["ID", "Name", "Email", "Mobile", "Created"]}>
          {hasData ? (
            users.map((user) => (
              <tr key={user.id} className="border-b border-slate-200 hover:bg-slate-50">
                <td className="py-3 px-4 text-slate-800">{user.id}</td>
                <td className="py-3 px-4 text-slate-800 font-medium">{user.name}</td>
                <td className="py-3 px-4 text-slate-600">{user.email}</td>
                <td className="py-3 px-4 text-slate-600">{user.mobile || "-"}</td>
                <td className="py-3 px-4 text-slate-600 text-sm">
                  {user.created_at ? new Date(user.created_at).toLocaleString() : "-"}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={5} className="text-center text-slate-500 py-8">
                No users found.
              </td>
            </tr>
          )}
        </Table>
      )}
    </PageContainer>
  )
}

export default UsersPage
