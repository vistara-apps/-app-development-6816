import React from 'react'
import { User } from 'lucide-react'

const PlayerAvatar = ({ 
  player, 
  size = 'medium',
  showName = true,
  className = '' 
}) => {
  const sizes = {
    small: 'h-8 w-8',
    medium: 'h-12 w-12'
  }

  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      <div className={`
        ${sizes[size]} 
        bg-gray-200 rounded-full flex items-center justify-center
      `}>
        <User className={`${size === 'small' ? 'h-4 w-4' : 'h-6 w-6'} text-gray-500`} />
      </div>
      
      {showName && (
        <div className="min-w-0">
          <p className="text-sm font-medium text-text-primary truncate">
            {player.name}
          </p>
          <p className="text-xs text-text-secondary">
            {player.position}
          </p>
        </div>
      )}
    </div>
  )
}

export default PlayerAvatar