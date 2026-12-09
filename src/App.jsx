import React from 'react'
import Sidebar from '.././components/Sidebar.jsx'
import Navbar from '.././components/Navbar.jsx'
import './App.css'

const App = () => {
  return (
    <div className="app-container">
      <Sidebar/>
      <div className="main-content">
        <Navbar/>
      </div>
    </div>
  )
}

export default App