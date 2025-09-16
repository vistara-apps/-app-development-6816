import React from 'react'

const StatDisplay = ({ 
  icon: Icon, 
  label, 
  value, 
  variant = 'iconLeft',
  className = '' 
}) => {
  const variants = {
    iconLeft: 'flex items-center space-x-2',
    iconRight: 'flex items-center space-x-2 flex-row-reverse space-x-reverse',
    textOnly: 'text-center'
  }

  return (
    <div className={`${variants[variant]} ${className}`}>
      {Icon && variant !== 'textOnly' && (
        <Icon className="h-4 w-4 text-text-secondary flex-shrink-0" />
      )}
      <div className={variant === 'textOnly' ? '' : 'min-w-0'}>
        <p className="text-sm text-text-secondary">{label}</p>
        <p className="text-lg font-semibold text-text-primary">{value}</p>
      </div>
    </div>
  )
}

export default StatDisplay