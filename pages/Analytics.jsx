import React from 'react'
import StatCard from '../components/StatCard'
import {BriefcaseBusiness, Send, Calendar, Trophy, X,ClipboardCheck} from 'lucide-react'
import { PieChart, Pie, Cell, Tooltip, Legend } from 'recharts'
import "./Analytics.css"

const Analytics = ({applications,interviews}) => {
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

        let statusData = [{name:"Applied", value: stats.Applied},
            {name:"Assessment", value: stats.Assessment},
            {name:"Selected", value: stats.Offer},
            {name:"Interview", value: stats.Interview},
            {name:"Rejected", value: stats.Rejected}
        ]

        let colors=["#5145CD", "#E6A23C", "#269568", "#8055C7" ,"#D45B62" ]

  return (
    <div className="analytics-page">
        <div className="statcards">
        <StatCard icon={<BriefcaseBusiness />} count={stats.totalApplication} title="Total Applications" color="#EEF0FF" iconColor="#5145CD" iconBg="#DCDFFF"/>
        <StatCard icon={<Calendar />} count={stats.Interview} title="Interviews" color="#F1EAFF" iconColor="#8055C7" iconBg="#E5D8FF"/>
        <StatCard icon={<Trophy />} count={stats.Offer} title="Offers" color="#E6F7EF" iconColor="#269568" iconBg="#D0F0DF"/>
        <StatCard icon={<X />} count={stats.Rejected} title="Rejected" color="#FDECEC" iconColor="#D45B62" iconBg="#FAD8DC"/>
        </div>

        <div className="charts">
            <div className="pie-chart">
                <h1 className="chart-title">Application Status Distribution</h1>
                <PieChart width={500} height={300}>
                    <Pie data={statusData} dataKey="value" nameKey="name" innerRadius="50%" outerRadius="80%" >
                        {statusData.map((status,idx)=>{
                            return <Cell key={status.name} fill={colors[idx]}/>
                        })}
                    </Pie>
                    <text x="38%" y="47%" textAnchor="middle" dominantBaseline="middle" fill="#09092F" fontSize="28" fontWeight="700" >
                        {stats.totalApplication}
                    </text>
                    <text x="38%" y="56%" textAnchor="middle" dominantBaseline="middle" fill="#85859A" fontSize="12" >
                        Applications
                    </text>
                    <Tooltip/>
                    <Legend layout="vertical" align= "right" verticalAlign="middle" />
                </PieChart>
            </div>
        </div>
    </div>
  )
}

export default Analytics