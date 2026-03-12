import React from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost'
  size?: 'default' | 'lg' | 'icon'
  children: React.ReactNode
}

export function Button({
  variant = 'default',
  size = 'default',
  className = '',
  children,
  ...props
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-2xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2'
  
  const variants = {
    default: 'bg-gradient-to-r from-[#10b981] to-[#06b6d4] text-white hover:opacity-90 hover:scale-105 focus:ring-[#10b981]',
    outline: 'border-2 border-[#10b981] text-[#10b981] hover:bg-[#10b981] hover:text-white focus:ring-[#10b981]',
    ghost: 'text-[#10b981] hover:bg-[#10b981]/10 focus:ring-[#10b981]'
  }
  
  const sizes = {
    default: 'h-10 px-4 text-base',
    lg: 'h-12 px-6 text-lg',
    icon: 'h-10 w-10'
  }
  
  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

