import React from 'react'

const ProgressBar = ({ progress, className = '' }) => {
  return (
    <div className={`w-full bg-border rounded-full h-2 ${className}`}>
      <div 
        className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-300"
        style={{ width: `${Math.min(progress, 100)}%` }}
      />
    </div>
  )
}

export default ProgressBar