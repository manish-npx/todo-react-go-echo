import React from "react"

interface StatusBadgeProps {
  isActive: boolean
  activeLabel: string
  inactiveLabel: string
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  isActive,
  activeLabel,
  inactiveLabel,
}) => (
  <span
    className={`px-3 py-1 rounded-full text-xs font-semibold ${isActive ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"
      }`}
  >
    {isActive ? activeLabel : inactiveLabel}
  </span>
)
