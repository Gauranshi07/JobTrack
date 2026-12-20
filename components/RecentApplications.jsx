import React from 'react'
import {ArrowRight} from 'lucide-react'
import './RecentApplications.css'
import ApplicationItem from './ApplicationItem.jsx'

const RecentApplications = ({applications,deleteAppli,editAppli}) => {
  return (
    <div className="recent-applications">
    <div className="main-content">
        <h2>Recent Applications</h2>
        <h3>View All <ArrowRight size={18} color="#2563EB" /></h3>
    </div>
    <hr></hr>
    <div className="applications-list">

        {/* <ApplicationItem company="Google" title="Software Engineer" date="08 Dec 2026" status="Applied" color="#69a3ee" statusBg="#d7e6fb"/>
        <hr></hr>
        <ApplicationItem company="Facebook" title="Backend Developer" date="3 Dec 2026" status="Selected" color="#509f7a" statusBg="#E6F7EF"/>
        <hr></hr> */}

        {
          applications.map((application)=>{

            let color= "#3575C5" ;
            let statusBg= "#D5E6FF" ;

            if(application.status==="Applied"){
              color="#3575C5"
              statusBg="#D5E6FF"
            }
            else if(application.status==="Rejected"){
              color="#D45B62"
              statusBg="#FAD8DC"
            }
            else if(application.status==="Assessment"){
              color="#E6A23C"
              statusBg="#FFF0CC"
            }
            else if(application.status==="Interview"){
              color="#8055C7"
              statusBg="#E5D8FF"
            }
            else if(application.status==="Selected"){
              color="#269568"
              statusBg="#D0F0DF"
            }
            
            return(
              <div>
            <ApplicationItem company={application.companyName}
                  title={application.jobRole}
                  date={application.applicationDate}
                  status={application.status}
                  color={color}
                  statusBg={statusBg}
                  id={application.id}
                  onDelete={()=> deleteAppli(application.id)}
                  onEdit={()=> editAppli(application)}
            />
            <hr></hr>
            </div>
          )})
        }
    </div>
    </div>
  )
}

export default RecentApplications