import { Navigate, Route, Routes } from "react-router-dom"
import { useAuthStore } from "@/store/authStore"
import AppShell from "./components/AppShell"
import { APP_ROUTES } from "@/constants/routes"
import AuthPage from "@/features/auth/AuthPage"
import BlogsPage from "@/features/blogs/BlogsPage"
import CategoriesPage from "@/features/categories/CategoriesPage"
import HomePage from "@/features/home/HomePage"
import TodosPage from "@/features/todos/TodosPage"
import UsersPage from "@/features/users/UsersPage"
import NotFoundPage from "@/features/notfound/NotFoundPage"

const AppRouter = (): React.ReactElement => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)

  // If not authenticated, only show Auth page
  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path={APP_ROUTES.auth} element={<AuthPage />} />
        <Route path="*" element={<Navigate replace to={APP_ROUTES.auth} />} />
      </Routes>
    )
  }

  // If authenticated, show full app with navigation
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route path={APP_ROUTES.home} element={<HomePage />} />
        <Route path={APP_ROUTES.users} element={<UsersPage />} />
        <Route path={APP_ROUTES.todos} element={<TodosPage />} />
        <Route path={APP_ROUTES.blogs} element={<BlogsPage />} />
        <Route path={APP_ROUTES.categories} element={<CategoriesPage />} />
        <Route path="/home" element={<Navigate replace to={APP_ROUTES.home} />} />
        <Route path={APP_ROUTES.auth} element={<Navigate replace to={APP_ROUTES.home} />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default AppRouter
