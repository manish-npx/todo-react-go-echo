# Architecture Playground

This folder contains two separate React apps with different architecture stacks:

## 1) Redux Toolkit + RTK Query + React Router
Path: `architectures/rtk-react-router`

- Global client state: Redux Toolkit slice (`authSlice`)
- Server state: RTK Query (`services/*Api.ts`)
- Routing: React Router (`App.tsx` + `ProtectedRoute`)

Run:

```bash
cd architectures/rtk-react-router
cp .env.example .env
pnpm dev
```

## 2) Zustand + TanStack Query + TanStack Router
Path: `architectures/zustand-tanstack-router`

- Global client state: Zustand (`store/authStore.ts`)
- Server state: TanStack Query (`useQuery` / `useMutation`)
- Routing: TanStack Router (`router.tsx`)

Run:

```bash
cd architectures/zustand-tanstack-router
cp .env.example .env
pnpm dev
```

## API base URL
Both projects use:

```env
VITE_API_BASE_URL=
```

Keep it empty to use Vite proxy, or set full origin like:
`VITE_API_BASE_URL=http://127.0.0.1:8080`

## Common pages in both apps
- Home
- Auth (register + login)
- Users (protected by token)
- Todos (CRUD)