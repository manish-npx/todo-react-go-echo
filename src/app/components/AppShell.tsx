import { APP_ROUTES } from "@/constants/routes"
import { useAuthStore } from "@/store/authStore"
import { NavLink, Outlet } from "react-router-dom"

const navItems = [
  { to: APP_ROUTES.home, label: "Home" },
  { to: APP_ROUTES.users, label: "Users" },
  { to: APP_ROUTES.todos, label: "Todos" },
  { to: APP_ROUTES.blogs, label: "Blogs" },
  { to: APP_ROUTES.categories, label: "Categories" },
]

export const AppShell = (): React.ReactElement => {
  const { logout } = useAuthStore()

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto">
          <div className="px-4 py-3 flex flex-wrap justify-between items-center gap-2">
            <h1 className="text-xl font-bold text-slate-900">React App</h1>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full font-semibold text-sm bg-emerald-100 text-emerald-800">
                Authenticated
              </span>
              <button
                type="button"
                className="px-4 py-2 text-sm bg-red-600 hover:bg-red-700 text-white rounded font-semibold transition"
                onClick={logout}
              >
                Logout
              </button>
            </div>
          </div>

          <nav className="px-4 py-3 border-t border-slate-100 flex flex-wrap gap-2 overflow-x-auto">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === APP_ROUTES.home}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg font-semibold text-sm transition whitespace-nowrap ${isActive
                    ? "bg-blue-600 text-white shadow-md"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <Outlet />
      </main>
    </div>
  )
}

export default AppShell
