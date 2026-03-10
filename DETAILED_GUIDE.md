# React 19 Application - Detailed Complete Guide

This guide covers every library, feature, and usage pattern in depth.

---

## 📚 10 Libraries Explained - What, Why, How

### 1. REACT 19 - Core UI Framework

**What is React?**

- JavaScript library for building user interfaces
- Component-based architecture
- Declarative (describe what UI should look like)
- Virtual DOM for efficient updates

**Why React 19?**

- Latest features and optimizations
- Better performance
- Concurrent rendering ready
- Server components support
- Automatic batching of updates

**Bundle Size:** 45KB gzipped

**Installation:**

```bash
pnpm add react react-dom
```

**How to Use:**

```typescript
import React from 'react'

// Functional component (modern way)
const Counter = (): React.ReactElement => {
  const [count, setCount] = React.useState(0)

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  )
}

// Hooks (functions to add features)
// - useState: manage component state
// - useEffect: side effects
// - useContext: share state across components
// - Custom hooks: reuse component logic
```

**Why We Use It:**

- Simplifies UI logic
- Component reusability
- Huge ecosystem
- Strong community
- Great for SPAs (Single Page Applications)

---

### 2. TYPESCRIPT 5 - Type Safety

**What is TypeScript?**

- Superset of JavaScript with types
- Catches errors at compile time
- Better IDE support (autocompletion)
- Self-documenting code

**Why TypeScript?**

- Prevents bugs before runtime
- Makes refactoring safer
- Better developer experience
- Industry standard for large projects

**Bundle Size:** Added at build time, removed in production

**Installation:**

```bash
pnpm add -D typescript
```

**Configuration (strict mode):**

```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "strictFunctionTypes": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noImplicitReturns": true
  }
}
```

**How to Use:**

```typescript
// Define types
interface User {
  id: number;
  name: string;
  email: string;
}

// Type-safe function
const greetUser = (user: User): string => {
  return `Hello, ${user.name}!`;
};

// Type inference
const response = { status: 200 }; // automatically string
const numbers: number[] = [1, 2, 3];

// Generics (reusable types)
function getFirstItem<T>(items: T[]): T | undefined {
  return items[0];
}
```

**Benefits:**

- Prevents undefined/null errors
- Better refactoring
- Self-documenting code
- IDE autocomplete

---

### 3. REACT ROUTER V6 - Navigation

**What is React Router?**

- Client-side routing library
- Enable SPAs (no page reloads for navigation)
- Dynamic route matching
- Nested routes with Outlet

**Why React Router?**

- Standard routing solution
- Great for SPAs
- URL-based navigation
- Supports dynamic parameters
- Protected routes

**Bundle Size:** 15KB gzipped

**Installation:**

```bash
pnpm add react-router-dom
```

**How to Use:**

```typescript
import { Routes, Route, Outlet, NavLink, useParams } from 'react-router-dom'

// Layout wrapper
const Layout = () => (
  <div>
    <nav>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/todos">Todos</NavLink>
    </nav>
    <Outlet />  {/* Nested routes render here */}
  </div>
)

// Route configuration
const router = (
  <Routes>
    <Route element={<Layout />}>
      <Route path="/" element={<HomePage />} />
      <Route path="/todos" element={<TodosPage />} />
      <Route path="/todos/:id" element={<TodoDetails />} />
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Routes>
)

// Using route parameters
const TodoDetails = () => {
  const { id } = useParams<{ id: string }>()
  return <div>Todo ID: {id}</div>
}
```

**Key Features:**

- Nested layouts
- Dynamic routes
- Route guards
- Query parameters
- Location state

---

### 4. ZUSTAND - Client State Management

**What is Zustand?**

- Lightweight state management library
- Store state with mutations
- No boilerplate (no actions/reducers)
- localStorage support

**Why Zustand?**

- Simpler than Redux
- Perfect for auth state
- Persistent storage built-in
- Minimal bundle size (4KB)

**Installation:**

```bash
pnpm add zustand
```

**How to Use:**

```typescript
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// Define store
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      // State
      token: '',
      isAuthenticated: false,

      // Actions (mutations)
      setToken: (token: string) => set({
        token,
        isAuthenticated: !!token
      }),

      logout: () => set({
        token: '',
        isAuthenticated: false
      })
    }),

    // Persist config
    {
      name: 'auth-storage', // localStorage key
    }
  )
)

// Use in component
const MyComponent = () => {
  const { token, logout } = useAuthStore()

  return (
    <button onClick={logout}>
      Logout
    </button>
  )
}
```

**When to Use:**

- Authentication state
- User preferences
- UI state (theme, sidebar toggled)
- Global app state
- localStorage persistence

---

### 5. TANSTACK QUERY - Server State Management

**What is TanStack Query?**

- manages server state (API data)
- Caching
- Background refetching
- Automatic retry
- Optimistic updates
- Request deduplication

**Why TanStack Query?**

- Eliminates async state complexity
- Automatic cache management
- Built-in loading/error states
- Great DevTools

**Bundle Size:** 20KB gzipped

**Installation:**

```bash
pnpm add @tanstack/react-query
```

**Setup:**

```typescript
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,  // 5 min
      retry: 3,
    },
  },
})

// In main.tsx
<QueryClientProvider client={queryClient}>
  <App />
</QueryClientProvider>
```

**How to Use:**

```typescript
// Fetching data
const { data, isLoading, error } = useQuery({
  queryKey: ["todos"],
  queryFn: () => todosApi.fetchTodos(),
  staleTime: 5 * 60 * 1000,
});

// Creating data
const createMutation = useMutation({
  mutationFn: (todo) => todosApi.createTodo(todo),
  onSuccess: () => {
    queryClient.invalidateQueries(["todos"]);
  },
});
```

**Key Features:**

- Automatic cache
- Background refetch
- Optimistic updates
- Request cancellation
- Pagination
- Infinite queries

---

### 6. REACT HOOK FORM - Form Management

**What is React Hook Form?**

- Form state management
- Minimal re-renders
- Validation integration
- Easy API

**Why React Hook Form?**

- Better performance
- Less code than alternatives
- Uncontrolled components by default
- Small bundle (9KB)

**Installation:**

```bash
pnpm add react-hook-form @hookform/resolvers
```

**How to Use:**

```typescript
import { useForm } from 'react-hook-form'

const MyForm = () => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      email: '',
      password: ''
    }
  })

  const onSubmit = (data) => {
    console.log('Form data:', data)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input
        {...register('email', { required: 'Email required' })}
        placeholder="Email"
      />
      {errors.email && <p>{errors.email.message}</p>}

      <button type="submit">Submit</button>
    </form>
  )
}
```

**Features:**

- Multiple input types
- Nested objects
- Arrays
- Async validation
- Form-level validation

---

### 7. ZOD - Schema Validation

**What is Zod?**

- TypeScript-first schema validation
- Type inference
- Custom error messages
- Async validators

**Why Zod?**

- TypeScript native
- Small bundle (14KB)
- Beautiful error messages
- Works with React Hook Form

**Installation:**

```bash
pnpm add zod
```

**How to Use:**

```typescript
import { z } from "zod";

// Define schema
const loginSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Min 6 characters"),
});

// Extract TypeScript type
type LoginData = z.infer<typeof loginSchema>;

// Validate
const result = loginSchema.safeParse(data);
if (!result.success) {
  console.log(result.error.errors);
}

// With React Hook Form
const form = useForm({
  resolver: zodResolver(loginSchema),
});
```

**Features:**

- Union types
- Discriminated unions
- Array validation
- Nested objects
- Async validation
- Custom transforms

---

### 8. TAILWIND CSS - Styling

**What is Tailwind CSS?**

- Utility-first CSS framework
- Pre-built CSS classes
- No custom CSS files needed
- Responsive design built-in

**Why Tailwind CSS?**

- Fast styling
- Consistent design
- Small bundle (35KB)
- Great for SPAs
- Responsive mobile-first

**Installation:**

```bash
pnpm add -D tailwindcss@latest @tailwindcss/postcss postcss
```

**How to Use:**

```typescript
// Colors with states
<button className="bg-blue-600 hover:bg-blue-700">
  Click me
</button>

// Responsive
<div className="text-sm md:text-base lg:text-lg">
  Text
</div>

// Flexbox
<div className="flex gap-4 items-center">
  <div className="flex-1">Item 1</div>
  <div className="flex-1">Item 2</div>
</div>

// Spacing
<div className="p-4 m-2 mb-6">Content</div>

// Shadows and borders
<div className="shadow-lg rounded-lg border border-slate-200">
  Card
</div>
```

**Benefits:**

- No context switching
- Better performance
- Consistent design
- Responsive by default
- Dark mode ready

---

### 9. VITE - Build Tool

**What is Vite?**

- Modern build tool for frontend
- Dev server with HMR
- Optimized production builds
- ESM-first

**Why Vite?**

- Lightning-fast dev server
- Near-instant HMR
- Optimized bundling
- Better DX than Webpack

**Commands:**

```bash
npm run dev      # Start dev server
npm run build    # Production build
npm run preview  # Preview build
```

**Features:**

- HMR (instant updates)
- Code splitting
- CSS processing
- Asset optimization
- Plugin system

---

### 10. PNPM - Package Manager

**What is pnpm?**

- Modern package manager
- Faster than npm/yarn
- Better disk space usage
- Strict dependency management

**Why pnpm?**

- 2-3x faster than npm
- Better disk efficiency
- Monorepo support
- Reliable dependency tree

**Commands:**

```bash
pnpm install     # Install deps
pnpm add pkg     # Add package
pnpm remove pkg  # Remove package
pnpm update      # Update packages
pnpm build       # Run build script
pnpm dev         # Run dev script
```

---

## 🎯 7 Core Features - How They Work

### Feature 1: AUTHENTICATION

**Login Process:**

1. User enters email/password
2. Form validates with Zod
3. authApi.login() called
4. Backend validates
5. JWT token returned
6. Token stored in localStorage (Zustand)
7. Auth state updates
8. User redirected to home

**Code:**

```typescript
// Store auth state
const useAuthStore = create((set) => ({
  token: '',
  setToken: (token) => set({ token, isAuthenticated: !!token })
}))

// Use in component
const { setToken } = useAuthStore()
const response = await authApi.login(credentials)
setToken(response.token)

// Check auth in router
const AppRouter = () => {
  const { isAuthenticated } = useAuthStore()

  if (!isAuthenticated) {
    return <Routes><Route path="/auth" ... /></Routes>
  }

  return <Routes><Route element={<AppShell />}>...</Route></Routes>
}
```

---

### Feature 2: TODOS MANAGEMENT

**CRUD Operations:**

**CREATE:**

```typescript
const createMutation = useMutation({
  mutationFn: (data) => todosApi.createTodo(data),
  onSuccess: () => queryClient.invalidateQueries(["todos"]),
});

const handleCreate = () => {
  createMutation.mutate({ title: "New Todo" });
};
```

**READ:**

```typescript
const { data: todos } = useQuery({
  queryKey: ["todos"],
  queryFn: () => todosApi.fetchTodos(),
});
```

**UPDATE:**

```typescript
const updateMutation = useMutation({
  mutationFn: ({ id, data }) => todosApi.updateTodo(id, data),
});

const handleToggle = (todo) => {
  updateMutation.mutate({
    id: todo.id,
    data: { ...todo, completed: !todo.completed },
  });
};
```

**DELETE:**

```typescript
const deleteMutation = useMutation({
  mutationFn: (id) => todosApi.deleteTodo(id),
});

const handleDelete = (id) => {
  deleteMutation.mutate(id);
};
```

---

### Feature 3: FORM VALIDATION

**Using Zod + React Hook Form:**

```typescript
// Define validation schema
const schema = z.object({
  title: z.string().min(3, 'Min 3 chars'),
  description: z.string().optional(),
  completed: z.boolean().default(false)
})

// Use with form
const { register, errors, handleSubmit } = useForm({
  resolver: zodResolver(schema)
})

// In JSX
<input {...register('title')} />
{errors.title && <p>{errors.title.message}</p>}
```

---

### Feature 4: API INTEGRATION

**Centralized API calls:**

```typescript
// In src/api/todosApi.ts
export const todosApi = {
  async fetchTodos() {
    const response = await fetch(buildApiUrl("/todos"), {
      signal: abortController.signal,
    });
    if (!response.ok) throw new Error("Failed");
    return response.json();
  },
};

// Use in component
const { data } = useQuery({
  queryKey: ["todos"],
  queryFn: todosApi.fetchTodos,
});
```

---

### Feature 5: ERROR HANDLING

**Error Boundary:**

```typescript
class ErrorBoundary extends React.Component {
  componentDidCatch(error) {
    console.error(error)
  }

  render() {
    if (this.state.hasError) {
      return <ErrorPage />
    }
    return this.props.children
  }
}

// In App
<ErrorBoundary>
  <AppRouter />
</ErrorBoundary>
```

---

### Feature 6: RESPONSIVE DESIGN

**Mobile-first Tailwind:**

```typescript
// Base = mobile
// md: = tablet (768px+)
// lg: = desktop (1024px+)

<div className="
  grid grid-cols-1    // 1 column on mobile
  md:grid-cols-2      // 2 columns on tablet
  lg:grid-cols-3      // 3 columns on desktop
">
  Items
</div>
```

---

### Feature 7: CACHING & OPTIMIZATION

**TanStack Query caching:**

```typescript
const query = useQuery({
  queryKey: ["todos"],
  queryFn: fetchTodos,
  staleTime: 5 * 60 * 1000, // Fresh for 5 min
  gcTime: 10 * 60 * 1000, // Keep in memory 10 min
  retry: 3, // Retry 3 times
  refetchOnWindowFocus: true, // Refetch on focus
});

// Manual invalidation
queryClient.invalidateQueries(["todos"]);

// Manual refetch
query.refetch();
```

---

## 🔑 Common Patterns & Code Examples

### Pattern 1: Custom Hook for Data Fetching

```typescript
export const useTodos = () => {
  const todosQuery = useQuery({
    queryKey: ['todos'],
    queryFn: () => todosApi.fetchTodos()
  })

  const createTodo = useMutation({
    mutationFn: todosApi.createTodo,
    onSuccess: () => queryClient.invalidateQueries(['todos'])
  })

  return {
    todos: todosQuery.data ?? [],
    loading: todosQuery.isLoading,
    error: todosQuery.error,
    createTodo: createTodo.mutate
  }
}

// Use in component
const Component = () => {
  const { todos, loading, createTodo } = useTodos()
  return <div>{/* render */}</div>
}
```

### Pattern 2: Form with Zod Validation

```typescript
const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
})

const MyForm = () => {
  const form = useForm({
    resolver: zodResolver(schema)
  })

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <FormInput {...form.register('email')} />
      <FormInput {...form.register('password')} />
      <Button type="submit">Submit</Button>
    </form>
  )
}
```

### Pattern 3: Protected Route

```typescript
const AppRouter = () => {
  const { isAuthenticated } = useAuthStore()

  if (!isAuthenticated) {
    return <Navigate to="/auth" />
  }

  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/todos" element={<TodosPage />} />
      </Route>
    </Routes>
  )
}
```

---

## 📊 Summary Table

| Library         | Size (gzip) | Purpose      | When to Use           |
| --------------- | ----------- | ------------ | --------------------- |
| React           | 45 KB       | UI framework | Always                |
| TypeScript      | Build-time  | Type safety  | Always                |
| React Router    | 15 KB       | Routing      | Multi-page navigation |
| Zustand         | 4 KB        | Client state | Auth, preferences     |
| TanStack Query  | 20 KB       | Server state | API calls             |
| React Hook Form | 9 KB        | Form state   | Forms                 |
| Zod             | 14 KB       | Validation   | Form/data validation  |
| Tailwind CSS    | 35 KB       | Styling      | All components        |
| Vite            | N/A         | Build tool   | Build/dev server      |
| pnpm            | N/A         | Package mgr  | Dependency management |

**Total Bundle:** ~115 KB gzipped

---

**This guide explains every technology and pattern used in your application!**
