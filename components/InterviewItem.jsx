import React from 'react'
import './InterviewItem.css'
import {Pencil, Trash2} from 'lucide-react'

const InterviewItem = ({company,title,status,date,round,color,statusbg,onEdit,onDelete}) => {

    const dateObj = new Date(date + "T00:00:00");
    const day = dateObj.getDate();
    const monthName = dateObj.toLocaleString("en-US", { month: "short" }).toUpperCase();

  return (
    <div className="interview-item">
        <div className="interview-item-info">
        <div className="interview-item-date">
            <p style={{color:color,backgroundColor:statusbg}}><span style={{fontSize: '15px' , fontWeight: '700'}}>{day}</span>{monthName}</p>
        </div>
        <div className="interview-item-header">
            <h1>{company}</h1>
            <h3 style={{fontSize: '14px'}}>{title}</h3>
            <h4 style={{fontSize: '12px'}}>{round}</h4>
        </div>
        </div>

        <div className="interview-parent">
        <div className="interview-item-body">
            <p style={{ color: color, backgroundColor: statusbg }}>{status}</p>
        </div>
        <div className="interview-item-button">
          <button className="edit" onClick={onEdit}><Pencil size={16} /></button>
          <button className="delete" onClick={onDelete}><Trash2 size={16} /></button>
        </div>
        </div>
    </div>
  )
}

export default InterviewItem