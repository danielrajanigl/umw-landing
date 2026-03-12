import React from 'react'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  className?: string
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className = '', ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={`w-full rounded-xl border-2 border-gray-200 bg-white px-4 py-3 text-base transition-colors focus:border-[#10b981] focus:outline-none focus:ring-2 focus:ring-[#10b981]/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white ${className}`}
        {...props}
      />
    )
  }
)

Input.displayName = 'Input'

