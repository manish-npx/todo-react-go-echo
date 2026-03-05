import React from "react"

interface TableProps {
  headers: string[]
  children: React.ReactNode
}

export const Table: React.FC<TableProps> = ({ headers, children }) => (
  <div className="overflow-x-auto">
    <table className="w-full">
      <thead className="bg-slate-100 border-b border-slate-200">
        <tr>
          {headers.map((header) => (
            <th key={header} className="text-left py-3 px-4 font-semibold text-slate-700">
              {header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>{children}</tbody>
    </table>
  </div>
)
