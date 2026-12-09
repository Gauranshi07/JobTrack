import React from 'react'
import {Search, Bell} from 'lucide-react'
import './Navbar.css'

const Navbar = () => {
  return (
    <div className="navbar">
        <div className="navbar-title">
            <h1>Dashboard</h1>
            <h3>Welcome back! Here's your overview</h3>
        </div>
        <div className="navbar-profile">
            <Search size={30}/>
            <Bell size={30} />
            <span>G</span>
        </div>
    </div>
  )
}

export default Navbar