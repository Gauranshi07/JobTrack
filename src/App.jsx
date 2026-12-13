import React from 'react'
import Sidebar from '.././components/Sidebar.jsx'
import Navbar from '.././components/Navbar.jsx'
import './App.css'
import Dashboard from '../pages/Dashboard.jsx'
import {useState} from 'react'
import AddApplication from '.././components/AddApplication.jsx'

const App = () => {

  const [showModal,setShowModal]=useState(false);
  const [applications,setApplications]=useState([]);

  function openHandler(){
      setShowModal(true);
  }
  function closeModal(){
      setShowModal(false);
  }
  
  function handleApplicationData(newApplication){
    setApplications((currState)=>{
       return [...currState, newApplication]
    })
    closeModal();
  }
  return (
    <div className="app-container">
      <Sidebar/>
      <div className="main-content">
        <Navbar handleModal={openHandler}/>
        { showModal && <AddApplication closeModal={closeModal} addApplication={handleApplicationData} />}
        <Dashboard applications={applications} />
      </div>
    </div>
  )
}

export default App