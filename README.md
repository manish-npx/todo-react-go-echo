# React 19 Modern Application

A production-ready React 19 application with modern tooling, authentication, protected routes, and clean architecture.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ or pnpm 9+
- Backend API running on `http://localhost:8080/api/v1`

### Installation

```bash
pnpm install
npm run dev
```

Visit `http://localhost:5173` in your browser.

---

## 📋 Project Structure

```
src/
├── api/                 # API integration layer
├── app/                 # App shell, router, error boundary
├── components/          # Reusable UI components
├── config/              # Environment configuration
├── constants/           # Route paths, storage keys, query keys
├── features/            # Feature-based modules (auth, todos, blogs, etc)
├── store/               # Zustand auth state
├── types/               # TypeScript type definitions
├── index.css            # Global styles + Tailwind
└── App.tsx              # Root component with Error Boundary
```

---

## 📚 Technology Stack

### Core Framework

- **React 19** - Latest React features and hooks
- **TypeScript 5** - Full type safety with strict mode
- **React Router v6** - Client-side routing with nested routes

### State Management

- **Zustand** - Lightweight client state (auth tokens, preferences)
- **TanStack Query v5** - Server state management with caching and auto-refetch

### Forms & Validation

- **React Hook Form** - Performant form state management
- **Zod** - TypeScript-first schema validation

### Styling

- **Tailwind CSS v4** - Utility-first CSS framework
- **PostCSS** - CSS processing and optimization

### Build & Tools

- **Vite** - Lightning-fast build tool with HMR
- **pnpm** - Fast, disk-space efficient package manager

---

## 🔐 Authentication Flow

### How It Works

**NOT LOGGED IN → LOGGED IN → LOGOUT**

1. User visits app → Sees Auth page only
2. Enters credentials → API call to backend
3. Backend returns JWT token
4. Token stored in localStorage via Zustand
5. Auth state updated → `isAuthenticated = true`
6. AppRouter detects and shows full app
7. Navigation appears → User can access all features
8. Click Logout → Token deleted, auth reset
9. Back to Auth page

### Key Files

- `src/store/authStore.ts` - Zustand auth state management
- `src/app/AppRouter.tsx` - Conditional routing based on auth
- `.env` - API base URL configuration

---

## 🎨 Reusable Components

### FormInput

Form field with validation error display

```typescript
<FormInput placeholder="Email" value={email} onChange={setEmail} error={error} />
```

### Button

Multi-variant button (primary, secondary, danger)

```typescript
<Button variant="primary">Submit</Button>
<Button variant="danger">Delete</Button>
```

### Table

Reusable data table with headers

```typescript
<Table headers={["ID", "Name", "Email"]}>
  {/* <tr> rows */}
</Table>
```

### ErrorAlert

Display API or form errors

```typescript
{error && <ErrorAlert message={error} />}
```

### StatusBadge

Status indicator badge

```typescript
<StatusBadge isActive={completed} activeLabel="Done" inactiveLabel="Pending" />
```

### PageContainer

Consistent page layout

```typescript
<PageContainer title="My Page">{/* content */}</PageContainer>
```

---

## 🔄 API Integration

### Centralized API Layer

All API calls are in `/api/` with consistent error handling:

```typescript
// src/api/todosApi.ts
export const todosApi = {
  async fetchTodos(signal?: AbortSignal): Promise<Todo[]>
  async createTodo(payload: TodoPayload): Promise<Todo>
  async updateTodo(id: number, payload: Partial<TodoPayload>): Promise<Todo>
  async deleteTodo(id: number): Promise<void>
}
```

### Using with TanStack Query

**Fetching Data**

```typescript
const todosQuery = useQuery({
  queryKey: QUERY_KEYS.todos,
  queryFn: ({ signal }) => todosApi.fetchTodos(signal),
});
```

**Creating Data**

```typescript
const createMutation = useMutation({
  mutationFn: (data) => todosApi.createTodo(data),
  onSuccess: async () => {
    await queryClient.invalidateQueries({ queryKey: QUERY_KEYS.todos });
  },
});
```

### API Endpoints

| API                           | Method | Endpoint        |
| ----------------------------- | ------ | --------------- |
| authApi.login                 | POST   | /auth/login     |
| authApi.register              | POST   | /auth/register  |
| usersApi.fetchUsers           | GET    | /users          |
| todosApi.fetchTodos           | GET    | /todos          |
| todosApi.createTodo           | POST   | /todos          |
| todosApi.updateTodo           | PUT    | /todos/:id      |
| todosApi.deleteTodo           | DELETE | /todos/:id      |
| blogsApi.fetchBlogs           | GET    | /blogs          |
| blogsApi.createBlog           | POST   | /blogs          |
| blogsApi.updateBlog           | PUT    | /blogs/:id      |
| blogsApi.deleteBlog           | DELETE | /blogs/:id      |
| categoriesApi.fetchCategories | GET    | /categories     |
| categoriesApi.createCategory  | POST   | /categories     |
| categoriesApi.updateCategory  | PUT    | /categories/:id |
| categoriesApi.deleteCategory  | DELETE | /categories/:id |

---

## 📝 Features

### 1. Authentication (/auth)

- Login and register forms
- Form validation with Zod
- Error handling and messages
- Token storage after success
- Switch between login/register

### 2. Home (/)

- App overview and documentation
- Feature showcase
- Quick reference guide

### 3. Todos (/todos)

- Create new todos
- Edit existing todos
- Mark complete/incomplete
- Delete todos
- Real-time updates with TanStack Query

### 4. Blogs (/blogs)

- Create and edit blog posts
- Assign categories
- Author field
- Full CRUD operations

### 5. Categories (/categories)

- Create categories
- Edit category info
- Delete categories

### 6. Users (/users - Protected)

- View all users
- Requires authentication
- Protected route example

### 7. Error Boundary

- Catches component errors
- Shows friendly error page
- Prevents app crash

---

## 🛠️ Key Hooks & Patterns

### useAuthStore

```typescript
const { token, isAuthenticated, setToken, logout } = useAuthStore();
```

### useQuery

```typescript
const { data, isLoading, error, refetch } = useQuery({
  queryKey: ["todos"],
  queryFn: () => todosApi.fetchTodos(),
});
```

### useMutation

```typescript
const { mutate, isPending } = useMutation({
  mutationFn: (data) => todosApi.createTodo(data),
  onSuccess: () => console.log("Success"),
});
```

### useForm

```typescript
const {
  register,
  handleSubmit,
  formState: { errors },
} = useForm({
  resolver: zodResolver(schema),
});
```

---

## 🔧 Configuration

### Environment Variables (.env)

```bash
VITE_API_BASE_URL=http://localhost:8080/api/v1
```

All API calls use this base URL automatically.

### TypeScript Configuration

- Strict mode enabled
- Path aliases: `@/*` → `src/*`
- Full type checking

### Tailwind Configuration

- Responsive design built-in
- Dark mode ready
- Custom colors can be added

---

## 📊 Data Flow

### Login Flow

```
Form Submit → Validation → API Call → Token Storage → State Update → Redirect to Home
```

### Create Todo Flow

```
Form Submit → Validation → API Call → Cache Invalidation → Auto-Refetch → UI Update
```

### Error Handling Flow

```
API Error → Error State → Error Alert Shown → User Can Retry
```

---

## ✨ Best Practices

✅ Full TypeScript with strict mode
✅ Reusable components (6 shared components)
✅ Feature-based folder structure
✅ Error Boundary for crash prevention
✅ Protected routes with auth guards
✅ Centralized API layer
✅ Type-safe forms with validation
✅ Proper loading and error states
✅ Tailwind CSS for styling
✅ No deprecated React patterns

---

## 📦 Dependencies

### Production

- react (19.x)
- react-dom (19.x)
- react-router-dom (6.x)
- zustand (4.x)
- @tanstack/react-query (5.x)
- react-hook-form (7.x)
- zod (3.x)
- @hookform/resolvers

### Dev

- typescript (5.x)
- vite (5.x)
- tailwindcss (4.x)
- @tailwindcss/postcss (4.x)
- postcss (8.x)

---

## 🧪 Testing

### Test Login with Postman

```
POST http://localhost:8080/api/v1/auth/login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "password123"
}
```

### Test Todo Creation

```
POST http://localhost:8080/api/v1/todos
Authorization: Bearer jwt_token
Content-Type: application/json

{
  "title": "Test Todo",
  "description": "Test Description",
  "completed": false
}
```

---

## 🚀 Production Build

```bash
npm run build
```

Output:

- `dist/index.html` - Entry point
- `dist/assets/` - CSS (~35KB gzip) and JS (~115KB gzip)

Deploy `dist/` folder to any static hosting.

---

## 🐛 Troubleshooting

### 404 API Errors

- Check `.env` has correct `VITE_API_BASE_URL`
- Verify backend running on port 8080
- Restart dev server after .env changes

### Login Not Working

- Verify backend auth endpoint exists
- Check Network tab in DevTools
- Ensure CORS headers configured

### Styling Not Applied

- Restart dev server: `npm run dev`
- Clear browser cache
- Check Tailwind classes exist

### TypeScript Errors

- Run `npm run type-check`
- Check imports use correct paths
- Restart IDE TypeScript server

---

## 💡 Development Tips

### Add New Feature

1. Create folder in `/features/`
2. Create page component
3. Add types in `/types/`
4. Create API functions if needed
5. Add route in `AppRouter.tsx`
6. Add nav link in `AppShell.tsx`

### Add New Page

1. Create component in `/features/myfeature/`
2. Create route in `AppRouter.tsx`
3. Add navigation link if needed

### Create Protected Page

- Already configured for authenticated users
- Unauthenticated users redirected to login automatically

---

## 📚 Resources

- React: https://react.dev
- TypeScript: https://www.typescriptlang.org
- React Router: https://reactrouter.com
- TanStack Query: https://tanstack.com/query
- Zustand: https://github.com/pmndrs/zustand
- React Hook Form: https://react-hook-form.com
- Zod: https://zod.dev
- Tailwind: https://tailwindcss.com
- Vite: https://vitejs.dev

---

**Built with React 19, TypeScript, Tailwind CSS, and modern best practices.**
