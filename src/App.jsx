import React from 'react'
import Sidebar from '.././components/Sidebar.jsx'
import Navbar from '.././components/Navbar.jsx'
import './App.css'
import Dashboard from '../pages/Dashboard.jsx'
import {useState} from 'react'
import AddApplication from '.././components/AddApplication.jsx'
import AddInterview from '.././components/AddInterview.jsx'

const App = () => {

  const [modalType, setModalType] = useState(null);
  const [applications,setApplications]=useState([]);
  const [interviews,setInterviews]=useState([]);

  function openHandler(type){
      setModalType(type);
  }
  function closeModal(){
      setModalType(null);
  }
  
  function handleApplicationData(newApplication){
    setApplications((currState)=>{
       return [...currState, newApplication]
    })
    closeModal();
  }

  function handleInterviewData(newInterview){
    setInterviews((currState)=>{
      return [...currState, newInterview]
    })
    closeModal();
  }
  return (
    <div className="app-container">
      <Sidebar/>
      <div className="main-content">
        <Navbar handleModal={openHandler}/>
        {modalType==="application" && (<AddApplication closeModal={closeModal} addApplication={handleApplicationData} />)}
        {modalType==="interview" && (<AddInterview closeModal={closeModal} addInterview={handleInterviewData} />)}
        <Dashboard applications={applications} interviews={interviews} />
      </div>
    </div>
  )
}

export default App