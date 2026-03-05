import React from "react"

interface PageContainerProps {
  title: string
  children: React.ReactNode
}

export const PageContainer: React.FC<PageContainerProps> = ({ title, children }) => (
  <section className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8 px-4">
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-6">{title}</h2>
        {children}
      </div>
    </div>
  </section>
)
