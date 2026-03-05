import { NavLink, Outlet } from "react-router-dom";
import { APP_ROUTES } from "../constants/routes";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { logout } from "../features/auth/authSlice";

const links = [
  { to: APP_ROUTES.home, label: "Home" },
  { to: APP_ROUTES.auth, label: "Auth" },
  { to: APP_ROUTES.users, label: "Users" },
  { to: APP_ROUTES.todos, label: "Todos" },
];

const AppLayout = () => {
  const dispatch = useAppDispatch();
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);

  return (
    <div className="min-vh-100 bg-light">
      <header className="border-bottom bg-white">
        <nav className="container py-3 d-flex flex-wrap justify-content-between gap-2 align-items-center">
          <div className="d-flex gap-2 flex-wrap">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === APP_ROUTES.home}
                className={({ isActive }) =>
                  `btn btn-sm ${isActive ? "btn-primary" : "btn-outline-primary"}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          <div className="d-flex gap-2 align-items-center">
            <span className={`badge ${isAuthenticated ? "text-bg-success" : "text-bg-secondary"}`}>
              {isAuthenticated ? "Authenticated" : "Guest"}
            </span>
            {isAuthenticated && (
              <button className="btn btn-sm btn-outline-danger" onClick={() => dispatch(logout())}>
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

export default AppLayout;