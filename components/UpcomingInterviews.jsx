import React from 'react'
import './UpcomingInterviews.css'
import {ArrowRight} from 'lucide-react'
import InterviewItem from './InterviewItem.jsx'

const UpcomingInterviews = () => {
  return (
    <div className="upcoming-interviews">
        <div className="upcoming-interviews-header">
            <h1>Upcoming Interviews</h1>
            <p>View All <ArrowRight size={18} color="#2563EB" /></p>
        </div>
        <hr></hr>
        <div className="upcoming-interviews-list">
            <InterviewItem company="Google" title="Software Engineer" date="12" month="DEC" status="Upcoming" round="Technical Round 1" color="#69a3ee" statusbg="#d7e6fb"/>
            <hr></hr>
            <InterviewItem company="Microsoft" title="Full Stack Engineer" date="15" month="DEC" status="Scheduled" round="HR Round" color="#8a6bc9" statusbg="#e8defe"/>
            <hr></hr>
            <InterviewItem company="Facebook" title="Backend Developer" date="20" month="DEC" status="Upcoming" round="Online Assessment" color="#509f7a" statusbg="#E6F7EF"/>
        </div>
    </div>
  )
}

export default UpcomingInterviews