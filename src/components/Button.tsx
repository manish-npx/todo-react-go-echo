import React from "react"

interface ButtonProps {
  onClick?: () => void
  type?: "button" | "submit" | "reset"
  disabled?: boolean
  variant?: "primary" | "secondary" | "danger"
  className?: string
  children: React.ReactNode
}

export const Button: React.FC<ButtonProps> = ({
  onClick,
  type = "button",
  disabled = false,
  variant = "primary",
  className = "",
  children,
}) => {
  const baseStyles = "px-3 py-1 text-sm rounded transition font-semibold"
  const variants = {
    primary: "bg-blue-100 hover:bg-blue-200 text-blue-700",
    secondary: "bg-slate-100 hover:bg-slate-200 text-slate-700",
    danger: "bg-red-100 hover:bg-red-200 text-red-700",
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${disabled && "opacity-50 cursor-not-allowed"} ${className}`}
    >
      {children}
    </button>
  )
}
