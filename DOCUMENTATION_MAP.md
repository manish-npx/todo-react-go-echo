# Documentation Map - Quick Navigation

This project has comprehensive documentation spread across multiple files. Here's where to find what you need.

## 📖 Main Documentation Files

### 1. **README.md** (Quick Reference - 496 lines)
**Good for:** Getting started, quick reference, troubleshooting

**Sections:**
- 🚀 Quick Start (2 minutes)
- 📋 Project Structure
- 📚 Technology Stack Overview
- 🔐 Authentication Flow
- 🎨 Reusable Components (Quick Reference)
- 🔄 API Integration (Quick Reference)
- 📝 Features List
- 🛠️ Key Hooks
- 🔧 Configuration
- 📊 Data Flow
- ✨ Best Practices
- 🧪 Testing
- 🚀 Production Build
- 🐛 Troubleshooting

**Start here if:** You want a quick overview

---

### 2. **DETAILED_GUIDE.md** (In-Depth - 861 lines)
**Good for:** Learning deeply about each library and feature

**Sections:**

#### 10 Libraries Explained (What, Why, How)
1. React 19 - Core UI Framework
2. TypeScript 5 - Type Safety
3. React Router v6 - Navigation
4. Zustand - Client State
5. TanStack Query - Server State
6. React Hook Form - Forms
7. Zod - Validation
8. Tailwind CSS - Styling
9. Vite - Build Tool
10. pnpm - Package Manager

#### 7 Core Features Deep Dive
1. Authentication - Login process
2. Todos Management - CRUD operations
3. Form Validation - Zod + React Hook Form
4. API Integration - Centralized API layer
5. Error Handling - Error Boundary
6. Responsive Design - Tailwind responsive
7. Caching & Optimization - TanStack Query

#### Practical Code Examples
- Custom Hooks
- Form patterns
- Protected Routes
- And more

**Start here if:** You want to understand everything deeply

---

## 🗺️ Navigation by Use Case

### "I want to understand what libraries are used"
→ Read **DETAILED_GUIDE.md** → 10 Libraries Section

### "I want to get started quickly"
→ Read **README.md** → Quick Start Section

### "I want to learn about a specific feature"
→ Read **DETAILED_GUIDE.md** → 7 Core Features Section

### "I'm getting errors"
→ Read **README.md** → Troubleshooting Section

### "I want to know how authentication works"
→ Read **DETAILED_GUIDE.md** → Feature 1: Authentication

### "I want to add a new feature"
→ Read **README.md** → Development Tips

### "I want to deploy to production"
→ Read **README.md** → Production Build Section

### "I want to understand the API layer"
→ Read **DETAILED_GUIDE.md** → Feature 4: API Integration

### "I want code examples"
→ Read **DETAILED_GUIDE.md** → Common Patterns Section

### "I need to know the tech stack bundle size"
→ Read **DETAILED_GUIDE.md** → Summary Table

---

## 📋 Quick Reference Tables

### All API Endpoints
| Feature | Method | Endpoint |
|---------|--------|----------|
| Login | POST | `/auth/login` |
| Register | POST | `/auth/register` |
| Get Todos | GET | `/todos` |
| Create Todo | POST | `/todos` |
| Update Todo | PUT | `/todos/:id` |
| Delete Todo | DELETE | `/todos/:id` |
| Get Blogs | GET | `/blogs` |
| Get Users | GET | `/users` |
| Get Categories | GET | `/categories` |

### 10 Libraries At a Glance

| Library | Size | Purpose |
|---------|------|---------|
| React | 45KB | UI |
| TypeScript | Build-time | Types |
| React Router | 15KB | Routing |
| Zustand | 4KB | Auth State |
| TanStack Query | 20KB | Server State |
| React Hook Form | 9KB | Forms |
| Zod | 14KB | Validation |
| Tailwind | 35KB | Styling |
| Vite | N/A | Build |
| pnpm | N/A | Package Mgr |

**Total:** ~115KB gzipped

---

## 🎯 Common Tasks - How to Do Them

### How to Add a New Page?
1. Create component in `src/features/mypage/MyPage.tsx`
2. Define types in `src/types/`
3. Add route in `src/app/AppRouter.tsx`
4. Add nav link in `src/app/components/AppShell.tsx`

→ More details in **README.md** → Development Tips

### How to Create an API Call?
1. Create API file in `src/api/myApi.ts`
2. Define types
3. Export from `src/api/index.ts`
4. Use with `useQuery()` or `useMutation()`

→ More details in **DETAILED_GUIDE.md** → Feature 4: API Integration

### How to Add Form Validation?
1. Define Zod schema
2. Use `zodResolver` with `useForm`
3. Register inputs with error display

→ More details in **DETAILED_GUIDE.md** → Feature 3: Form Validation

### How to Fetch Data?
1. Use `useQuery()` from TanStack Query
2. Provide queryKey and queryFn
3. Handle loading/error/data states

→ More details in **DETAILED_GUIDE.md**  → 10 Libraries: TanStack Query

### How to Manage Auth State?
1. Use `useAuthStore()` hook
2. Call `setToken()` after login
3. Check `isAuthenticated` in router

→ More details in **DETAILED_GUIDE.md** → Feature 1: Authentication

---

## 📞 Quick Links

- **React Docs:** https://react.dev
- **TypeScript:** https://www.typescriptlang.org
- **React Router:** https://reactrouter.com
- **TanStack Query:** https://tanstack.com/query
- **Zustand:** https://github.com/pmndrs/zustand
- **React Hook Form:** https://react-hook-form.com
- **Zod:** https://zod.dev
- **Tailwind:** https://tailwindcss.com
- **Vite:** https://vitejs.dev

---

## 📊 Documentation Statistics

| File | Lines | Focus |
|------|-------|-------|
| README.md | 496 | Quick reference & getting started |
| DETAILED_GUIDE.md | 861 | In-depth library & feature explanation |
| This file | Quick navigation map |

**Total Documentation:** 1,350+ lines of comprehensive guides

---

## ✨ Pro Tips

1. **Read README first** if you're new
2. **Use DETAILED_GUIDE** for learning
3. **Use this map** for quick navigation
4. **Keep terminal open** while reading code
5. **Try examples** while learning

---

**Start Reading:** Open `README.md` for quick start or `DETAILED_GUIDE.md` for deep dive!
