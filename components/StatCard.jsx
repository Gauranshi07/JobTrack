import React from 'react'
import './StatCard.css'

const StatCard = ({icon,count,title,color,iconColor,iconBg}) => {
  return (
    <div className="statcard" style={{backgroundColor:color}}>
        <div className="statcard-icon" style={{color:iconColor, backgroundColor:iconBg}}>{icon}</div>
        <h2>{count}</h2>
        <p>{title}</p>
    </div>
  )
}

export default StatCard