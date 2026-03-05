import { useAuthStore } from "./store/authStore";
import { queryClient } from "./api/queryClient";
import { createRootRoute, createRoute, createRouter, redirect } from "@tanstack/react-router";
import RootLayout from "./components/RootLayout";
import AuthPage from "./pages/AuthPage";
import HomePage from "./pages/HomePage";
import TodosPage from "./pages/TodosPage";
import UsersPage from "./pages/UsersPage";

const rootRoute = createRootRoute({
  component: RootLayout,
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

const authRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/auth",
  component: AuthPage,
});

const todosRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/todos",
  component: TodosPage,
});

const usersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/users",
  beforeLoad: () => {
    const { isAuthenticated } = useAuthStore.getState();
    if (!isAuthenticated) {
      throw redirect({ to: "/auth" });
    }
  },
  component: UsersPage,
});

const routeTree = rootRoute.addChildren([homeRoute, authRoute, todosRoute, usersRoute]);

export const router = createRouter({
  routeTree,
  context: { queryClient },
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}