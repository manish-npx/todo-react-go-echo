export const HomePage = (): React.ReactElement => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="mb-8">
            <h2 className="text-4xl font-bold text-slate-900 mb-3">Modern React 19 Setup</h2>
            <p className="text-lg text-slate-600">
              Clean architecture with protected routes, TanStack Query, Zustand auth store, and Tailwind CSS.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 border border-blue-200">
              <h3 className="text-lg font-semibold text-blue-900 mb-2">Authentication</h3>
              <p className="text-blue-700 text-sm">
                Separate auth page with schema validation, React Hook Form, and secure token storage.
              </p>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-lg p-6 border border-emerald-200">
              <h3 className="text-lg font-semibold text-emerald-900 mb-2">Protected Routes</h3>
              <p className="text-emerald-700 text-sm">
                Reusable ProtectedRoute component for secured views with automatic redirects.
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6 border border-purple-200">
              <h3 className="text-lg font-semibold text-purple-900 mb-2">Data Fetching</h3>
              <p className="text-purple-700 text-sm">
                Query cache, mutation invalidation, and loading states for all CRUD operations.
              </p>
            </div>
          </div>

          <div className="mt-12 bg-slate-50 rounded-lg p-6 border border-slate-200">
            <h3 className="text-xl font-bold text-slate-900 mb-4">Key Features</h3>
            <ul className="space-y-3 text-slate-700">
              <li className="flex items-start gap-3">
                <span className="text-emerald-600 font-bold mt-1">✓</span>
                <span><strong>React 19</strong> with latest hooks and features</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-emerald-600 font-bold mt-1">✓</span>
                <span><strong>Tailwind CSS</strong> for modern, responsive styling</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-emerald-600 font-bold mt-1">✓</span>
                <span><strong>TanStack Query (React Query)</strong> for powerful server state management</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-emerald-600 font-bold mt-1">✓</span>
                <span><strong>Zustand</strong> for lightweight client-side state (auth)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-emerald-600 font-bold mt-1">✓</span>
                <span><strong>React Hook Form</strong> with Zod validation</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-emerald-600 font-bold mt-1">✓</span>
                <span><strong>Full TypeScript</strong> support with proper types</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-emerald-600 font-bold mt-1">✓</span>
                <span><strong>Protected Routes</strong> with authentication guards</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-emerald-600 font-bold mt-1">✓</span>
                <span><strong>Modular Architecture</strong> with feature-based folder structure</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HomePage
