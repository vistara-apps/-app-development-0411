import React from 'react'

const Card = ({ children, className = '', onClick, ...props }) => {
  return (
    <div 
      className={`card p-6 ${onClick ? 'cursor-pointer' : ''} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  )
}

export default Card