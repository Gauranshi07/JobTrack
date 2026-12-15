import React from 'react'
import {Search, Bell,Plus} from 'lucide-react'
import './Navbar.css'

const Navbar = ({handleModal}) => {
  return (
    <div className="navbar">
        <div className="navbar-title">
            <h1>Dashboard</h1>
            <h3>Track your job search progress and stay on top of your opportunities.</h3>
        </div>
        <div className="navbar-profile">
          <button className="navbar-profile-button" onClick={()=> handleModal("application")}>
            <Plus size={20}/>Add Application
          </button>
          <button className="navbar-profile-button" onClick={()=> handleModal("interview")}>
            <Plus size={20}/>Add Interview
          </button>
          <Search size={24}/>
          <Bell size={24} />
          <span>G</span>
        </div>
    </div>
  )
}

export default Navbar