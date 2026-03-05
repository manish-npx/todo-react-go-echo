export const NotFoundPage = (): React.ReactElement => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 px-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-slate-900 mb-4">404</h1>
        <p className="text-2xl font-semibold text-slate-700 mb-4">Page Not Found</p>
        <p className="text-slate-600 mb-8">The page you're looking for doesn't exist.</p>
        <a href="/" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition">
          Go Home
        </a>
      </div>
    </section>
  )
}

export default NotFoundPage
