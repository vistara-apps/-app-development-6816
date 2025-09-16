import React from 'react'

const Card = ({ 
  children, 
  variant = 'default', 
  className = '',
  onClick,
  ...props 
}) => {
  const variants = {
    default: 'bg-surface shadow-card border border-gray-100',
    statHighlight: 'bg-gradient-to-r from-primary to-accent text-white shadow-card',
    comparison: 'bg-surface shadow-card border-2 border-primary border-opacity-20'
  }

  return (
    <div
      className={`
        rounded-lg p-6 transition-all duration-200 
        ${variants[variant]} 
        ${onClick ? 'cursor-pointer hover:shadow-lg hover:scale-[1.02]' : ''} 
        ${className}
      `}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  )
}

export default Card