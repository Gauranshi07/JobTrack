import React from 'react'
import './Sidebar.css'
import {BriefcaseBusiness, LayoutDashboard, Calendar, BarChart} from 'lucide-react'

const Sidebar = () => {
  return (
    <div className="sidebar">
        <div className="sidebar-logo">
            <div className="logo-icon">
                <BriefcaseBusiness size={24} color="#09092F" />
            </div>
            <h1>JobTrack</h1>
        </div>
        <div className="sidebar-menu">
            <ul>
                <li className="active"><a href=""><LayoutDashboard /> Dashboard</a></li>
                <li><a href=""><BriefcaseBusiness /> Applications</a></li>
                <li><a href=""><Calendar /> Interviews</a></li>
                <li><a href=""><BarChart /> Analytics</a></li>
            </ul>
        </div>
    </div>
  )
}

export default Sidebar;