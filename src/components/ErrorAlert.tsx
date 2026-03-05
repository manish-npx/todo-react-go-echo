import React from "react"

interface ErrorAlertProps {
  message: string
}

export const ErrorAlert: React.FC<ErrorAlertProps> = ({ message }) => (
  <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
    <p className="text-red-800 text-sm font-semibold">{message}</p>
  </div>
)
