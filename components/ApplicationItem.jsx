import React from 'react'
import './ApplicationItem.css'
import {Pencil, Trash2} from 'lucide-react'

const ApplicationItem = ({company,title,date,status,color,statusBg,onEdit,onDelete}) => {
  return (
    <div className="application-item">
      <div className="application-parent">
        <div className="application-item-header">
            <h1>{company}</h1>
            <h3>{title}</h3>
        </div>
        <div className="application-item-body">
            <h2>{date}</h2>
            <p style={{ color: color, backgroundColor: statusBg }}>{status}</p>
        </div>
        </div>
        <div className="application-item-button">
          <button className="edit" onClick={onEdit}><Pencil size={16} /></button>
          <button className="delete" onClick={onDelete}><Trash2 size={16} /></button>
        </div>
    </div>
  )
}

export default ApplicationItem