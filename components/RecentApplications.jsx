import React from 'react'
import {ArrowRight} from 'lucide-react'
import './RecentApplications.css'
import ApplicationItem from './ApplicationItem.jsx'

const RecentApplications = () => {
  return (
    <div className="recent-applications">
    <div className="main-content">
        <h2>Recent Applications</h2>
        <h3>View All <ArrowRight size={18} color="#2563EB" /></h3>
    </div>
    <hr></hr>
    <div className="applications-list">
        <ApplicationItem company="Google" title="Software Engineer" date="08 Dec 2026" status="Applied" color="#69a3ee" statusBg="#d7e6fb"/>
        <hr></hr>
        <ApplicationItem company="Microsoft" title="Full Stack Engineer" date="07 Dec 2026" status="Interview" color="#8a6bc9" statusBg="#e8defe"/>
        <hr></hr>
        <ApplicationItem company="Facebook" title="Backend Developer" date="3 Dec 2026" status="Selected" color="#509f7a" statusBg="#E6F7EF"/>
        <hr></hr>
        <ApplicationItem company="Amazon" title="Frontend Developer" date="1 Dec 2026" status="Rejected" color="#c24040" statusBg="#FDECEC"/>
    </div>
    </div>
  )
}

export default RecentApplications