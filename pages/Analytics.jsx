import React from 'react'
import StatCard from '../components/StatCard'
import {BriefcaseBusiness, Calendar, Trophy, X } from 'lucide-react'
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

        let interStats = interviews.reduce((acc,interview)=>{
            if(interview.status==="Scheduled"){
                acc.Scheduled++;
            }
            else if(interview.status==="Completed"){
                acc.Completed++;
            }
            else if(interview.status==="Cancelled"){
                acc.Cancelled++;
            }
            return acc;
        },{
            totalInterview: interviews.length,
            Scheduled: 0,
            Completed: 0,
            Cancelled: 0
        })

        let interStatusData = [{name:"Scheduled" , value:interStats.Scheduled},
            {name:"Completed" , value: interStats.Completed},
            {name: "Cancelled" , value: interStats.Cancelled}
        ]

  return (
    <div className="analytics-page">
        <div className="statcards">
        <StatCard icon={<BriefcaseBusiness />} count={stats.totalApplication} title="Total Applications" color="#EEF0FF" iconColor="#5145CD" iconBg="#DCDFFF"/>
        <StatCard icon={<Calendar />} count={interStats.totalInterview} title="Interviews" color="#F1EAFF" iconColor="#8055C7" iconBg="#E5D8FF"/>
        <StatCard icon={<Trophy />} count={stats.Offer} title="Offers" color="#E6F7EF" iconColor="#269568" iconBg="#D0F0DF"/>
        <StatCard icon={<X />} count={stats.Rejected} title="Rejected" color="#FDECEC" iconColor="#D45B62" iconBg="#FAD8DC"/>
        </div>

        <div className="charts">
            <div className="application-pie-chart">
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

            <div className="interview-pie-chart">
                <h1 className="chart-title">Interview Status Distribution</h1>
                <PieChart width={500} height={300}>
                    <Pie data={interStatusData} dataKey="value" nameKey="name" innerRadius="50%" outerRadius="80%" >
                        {interStatusData.map((status,idx)=>{
                            return <Cell key={status.name} fill={colors[idx]}/>
                        })}
                    </Pie>
                    <text x="38%" y="47%" textAnchor="middle" dominantBaseline="middle" fill="#09092F" fontSize="28" fontWeight="700" >
                        {interStats.totalInterview}
                    </text>
                    <text x="38%" y="56%" textAnchor="middle" dominantBaseline="middle" fill="#85859A" fontSize="12" >
                        Interviews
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