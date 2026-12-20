import React from 'react'
import './UpcomingInterviews.css'
import {ArrowRight} from 'lucide-react'
import InterviewItem from './InterviewItem.jsx'

const UpcomingInterviews = ({interviews,deleteInter,editInter}) => {
  return (
    <div className="upcoming-interviews">
        <div className="upcoming-interviews-header">
            <h1>Upcoming Interviews</h1>
            <p>View All <ArrowRight size={18} color="#2563EB" /></p>
        </div>
        <hr></hr>
        <div className="upcoming-interviews-list">
            {
            interviews.map((interview)=>{
              let color="#8055C7"
              let statusbg="#E5D8FF"

              if(interview.status==="Scheduled"){
                color="#8055C7"
                statusbg="#E5D8FF"
              }
              else if(interview.status==="Completed"){
                color="#269568"
                statusbg="#D0F0DF"
              }
              else if(interview.status==="Cancelled"){
                color="#D45B62"
                statusbg="#FAD8DC"
              }
              return(
                <div>
                  <InterviewItem company={interview.companyName}
                  title={interview.jobRole}
                  date={interview.interviewDate}
                  round={interview.interviewRound}
                  status={interview.status}
                  color={color}
                  statusbg={statusbg}
                  id={interview.id}
                  onDelete={()=> deleteInter(interview.id)}
                  onEdit={()=> editInter(interview)}
                  />
                  <hr></hr>

                </div>
              )
            })
          }
        </div>
    </div>
  )
}

export default UpcomingInterviews