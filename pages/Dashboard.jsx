import React from 'react'
import StatCard from '../components/StatCard.jsx'
import {BriefcaseBusiness, Send, Calendar, Trophy, X,ClipboardCheck} from 'lucide-react'
import RecentApplications from '../components/RecentApplications.jsx'
import './Dashboard.css'
import UpcomingInterviews from '../components/UpcomingInterviews.jsx'


const Dashboard = ({applications,interviews,deleteAppli,deleteInter, editAppli, editInter}) => {

  let stats = applications.reduce((acc,application)=>{
          if(application.status=="Applied"){
            acc.Applied++;
          }
          else if(application.status=="Rejected"){
            acc.Rejected++;
          }
          else if(application.status=="Interview"){
            acc.Interview++;
          }
          else if(application.status=="Selected"){
            acc.Offer++;
          }
          else if(application.status=="Assessment"){
            acc.Assessment++;
          }
          return acc;
        },{
          totalApplication: applications.length,
          Applied: 0,
          Interview: 0,
          Offer: 0,
          Assessment: 0,
          Rejected: 0
        })
        
  return (
    <div className="dashboard">
        <div className="statcards">
        <StatCard icon={<BriefcaseBusiness />} count={stats.totalApplication} title="Total Applications" color="#EEF0FF" iconColor="#5145CD" iconBg="#DCDFFF"/>
        <StatCard icon={<Send />} count={stats.Applied} title="Applied" color="#E8F2FF" iconColor="#3575C5" iconBg="#D5E6FF"/>
        <StatCard icon={<Calendar />} count={stats.Interview} title="Interviews" color="#F1EAFF" iconColor="#8055C7" iconBg="#E5D8FF"/>
        <StatCard icon={<ClipboardCheck/>} count={stats.Assessment} title="Assessment" color="#FFF7E6" iconColor="#E6A23C" iconBg="#FCE8BD" />
        <StatCard icon={<Trophy />} count={stats.Offer} title="Offers" color="#E6F7EF" iconColor="#269568" iconBg="#D0F0DF"/>
        <StatCard icon={<X />} count={stats.Rejected} title="Rejected" color="#FDECEC" iconColor="#D45B62" iconBg="#FAD8DC"/>
        </div>
        <div className="applications-interview-section">
            <RecentApplications applications={applications} deleteAppli={deleteAppli} editAppli={editAppli} />
            <UpcomingInterviews interviews={interviews} deleteInter={deleteInter} editInter={editInter} />
        </div>
    </div>
  )
}

export default Dashboard