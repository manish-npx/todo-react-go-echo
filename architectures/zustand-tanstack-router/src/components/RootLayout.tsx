import { Link, Outlet } from "@tanstack/react-router";
import { useAuthStore } from "../store/authStore";

const RootLayout = () => {
  const { isAuthenticated, logout } = useAuthStore();

  return (
    <div className="min-vh-100 bg-light">
      <header className="border-bottom bg-white">
        <nav className="container py-3 d-flex flex-wrap justify-content-between gap-2 align-items-center">
          <div className="d-flex gap-2 flex-wrap">
            <Link to="/" className="btn btn-sm btn-outline-primary">
              Home
            </Link>
            <Link to="/auth" className="btn btn-sm btn-outline-primary">
              Auth
            </Link>
            <Link to="/users" className="btn btn-sm btn-outline-primary">
              Users
            </Link>
            <Link to="/todos" className="btn btn-sm btn-outline-primary">
              Todos
            </Link>
          </div>

          <div className="d-flex align-items-center gap-2">
            <span className={`badge ${isAuthenticated ? "text-bg-success" : "text-bg-secondary"}`}>
              {isAuthenticated ? "Authenticated" : "Guest"}
            </span>
            {isAuthenticated && (
              <button className="btn btn-sm btn-outline-danger" onClick={logout}>
                Logout
              </button>
            )}
          </div>
        </nav>
      </header>

      <main className="container py-4">
        <Outlet />
      </main>
    </div>
  );
};

export default RootLayout;