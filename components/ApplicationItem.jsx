import React from 'react'
import './ApplicationItem.css'

const ApplicationItem = ({company,title,date,status,color,statusBg}) => {
  return (
    <div className="application-item">
        <div className="application-item-header">
            <h1>{company}</h1>
            <h3>{title}</h3>
        </div>
        <div className="application-item-body">
            <h2>{date}</h2>
            <p style={{ color: color, backgroundColor: statusBg }}>{status}</p>
        </div>
    </div>
  )
}

export default ApplicationItem