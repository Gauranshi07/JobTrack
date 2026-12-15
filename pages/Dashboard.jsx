import React from 'react'
import StatCard from '../components/StatCard.jsx'
import {BriefcaseBusiness, Send, Calendar, Trophy, X} from 'lucide-react'
import RecentApplications from '../components/RecentApplications.jsx'
import './Dashboard.css'
import UpcomingInterviews from '../components/UpcomingInterviews.jsx'


const Dashboard = ({applications,interviews}) => {
  return (
    <div className="dashboard">
        <div className="statcards">
        <StatCard icon={<BriefcaseBusiness />} count="24" title="Total Applications" color="#EEF0FF" iconColor="#5145CD" iconBg="#DCDFFF"/>
        <StatCard icon={<Send />} count="12" title="Applied" color="#E8F2FF" iconColor="#3575C5" iconBg="#D5E6FF"/>
        <StatCard icon={<Calendar />} count="5" title="Interviews" color="#F1EAFF" iconColor="#8055C7" iconBg="#E5D8FF"/>
        <StatCard icon={<Trophy />} count="3" title="Offers" color="#E6F7EF" iconColor="#269568" iconBg="#D0F0DF"/>
        <StatCard icon={<X />} count="1" title="Rejected" color="#FDECEC" iconColor="#D45B62" iconBg="#FAD8DC"/>
        </div>
        <div className="applications-interview-section">
            <RecentApplications applications={applications}/>
            <UpcomingInterviews interviews={interviews} />
        </div>
    </div>
  )
}

export default Dashboard