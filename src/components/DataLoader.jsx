import React from 'react'
import { Loader2, Database } from 'lucide-react'

const DataLoader = ({ variant = 'spinner', message }) => {
  if (variant === 'spinner') {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto mb-2" />
          <p className="text-sm text-text-secondary">
            {message || 'Loading...'}
          </p>
        </div>
      </div>
    )
  }

  if (variant === 'emptyState') {
    return (
      <div className="flex items-center justify-center p-12">
        <div className="text-center">
          <Database className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-text-primary mb-2">
            No data available
          </h3>
          <p className="text-sm text-text-secondary max-w-sm">
            {message || 'There\'s no data to display at the moment.'}
          </p>
        </div>
      </div>
    )
  }

  return null
}

export default DataLoader