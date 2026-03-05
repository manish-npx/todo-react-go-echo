import React from "react"

interface FormInputProps {
  label?: string
  placeholder: string
  type?: string
  value: string
  onChange: (value: string) => void
  error?: string
}

export const FormInput: React.FC<FormInputProps> = ({
  label,
  placeholder,
  type = "text",
  value,
  onChange,
  error,
}) => (
  <div>
    {label && <label className="block text-sm font-medium text-slate-700 mb-1">{label}</label>}
    <input
      type={type}
      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
    {error && <small className="text-red-600 text-xs mt-1 block">{error}</small>}
  </div>
)
