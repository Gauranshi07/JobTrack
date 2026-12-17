import React from 'react'
import { NavLink } from 'react-router-dom'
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
                <li><NavLink to="/" className={({isActive}) => isActive ? "active" : ""}><LayoutDashboard /> Dashboard</NavLink></li>
                <li><NavLink to="/application"><BriefcaseBusiness /> Applications</NavLink></li>
                <li><NavLink to="/interview"><Calendar /> Interviews</NavLink></li>
                <li><NavLink to=""><BarChart /> Analytics</NavLink></li>
            </ul>
        </div>
    </div>
  )
}

export default Sidebar;