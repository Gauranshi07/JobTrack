import React from 'react'
import {Routes,Route, useLocation} from 'react-router-dom'
import { v4 as uuidv4 } from 'uuid';
import Sidebar from '.././components/Sidebar.jsx'
import Navbar from '.././components/Navbar.jsx'
import './App.css'
import Dashboard from '../pages/Dashboard.jsx'
import {useState, useEffect} from 'react'
import AddApplication from '.././components/AddApplication.jsx'
import AddInterview from '.././components/AddInterview.jsx'
import Applications from '../pages/Applications.jsx'
import Interviews from '../pages/Interviews.jsx'
import Analytics from '../pages/Analytics.jsx'

const App = () => {

  const [modalType, setModalType] = useState(null);
  const [editingApplication, setEditingApplication] = useState(null);
  const [editingInterview, setEditingInterview] = useState(null);
  const [applications,setApplications]=useState(()=>{
    let dataAppli=localStorage.getItem("applications")
    if(dataAppli===null){
      return []
    }
    else{
      return JSON.parse(dataAppli)
    }
  });

  const [interviews,setInterviews]=useState(()=>{
    let dataInter=localStorage.getItem("interviews")
    if(dataInter===null){
      return []
    }
    else{
      return JSON.parse(dataInter)
    }
  });
  const location=useLocation();

  useEffect(()=>{
    localStorage.setItem("applications",JSON.stringify(applications))
    localStorage.setItem("interviews",JSON.stringify(interviews))
  },[applications,interviews])

  function openHandler(type){
      setModalType(type);
  }
  function closeModal(){
      setModalType(null);
  }
  
  function handleApplicationData(newApplication){
    let applicationData ={id: uuidv4(), ...newApplication}
    setApplications((currState)=>{
       return [...currState, applicationData]
    })
    closeModal();
  }

  function handleInterviewData(newInterview){
    let interviewData={id : uuidv4(), ...newInterview}
    setInterviews((currState)=>{
      return [...currState, interviewData]
    })
    closeModal();
  }

  function deleteApplication(id){
    setApplications((delAppli)=>(delAppli.filter(application=> application.id != id)))
  }

  function deleteInterview(id){
    setInterviews((delInter)=>(delInter.filter(interview => interview.id != id)))
  }

  function handleEditApplication(application){
    console.log("Edit clicked:", application);
    setEditingApplication(application)
    setModalType("application")
  }

  function handleUpdateApplication(updatedApplication){
    setApplications((currApplication)=>{ 
    return currApplication.map((application)=> {
     if( application.id === updatedApplication.id){
      return updatedApplication;
     }
     else{
      return application;
     }
    })
  }
)}

function handleEditInterview(interview){
  setEditingInterview(interview)
  setModalType("interview")
}

function handleUpdatedInterview(updatedInterview){
  setInterviews((currInterview)=>{
    return currInterview.map((interview) => {
      if(interview.id === updatedInterview.id){
        return updatedInterview;
      }
      else{
        return interview;
      }
    })
  })
}

  let pageTitle = "Dashboard";
  let pageSubTitle = "Track your job search progress and stay on top of your opportunities.";

    if(location.pathname === "/"){
      pageTitle = "Dashboard"
      pageSubTitle = "Track your job search progress and stay on top of your opportunities.";
    }
    else if(location.pathname === "/application"){
      pageTitle = "My Applications"
      pageSubTitle = "Track and manage all your job applications.";
    }
    else if(location.pathname === "/interview"){
      pageTitle = "My Interviews"
      pageSubTitle = "Track and manage all your job interviews.";
    }
    else if(location.pathname === "/analytic"){
      pageTitle = "Analytics"
      pageSubTitle = "Get insights into your job search progress and track your application performance.";
    }

  return (
    <div className="app-container">
      <Sidebar/>
      <div className="main-content">
        <Navbar handleModal={openHandler} title={pageTitle} subTitle={pageSubTitle} />
        {modalType==="application" && (<AddApplication closeModal={closeModal} addApplication={handleApplicationData} editingApplication={editingApplication} updatedApplication={handleUpdateApplication} />)}
        {modalType==="interview" && (<AddInterview closeModal={closeModal} addInterview={handleInterviewData} editingInterview={editingInterview} updatedInterview={handleUpdatedInterview} />)}
        <Routes >
          <Route path="/" element={<Dashboard applications={applications} interviews={interviews} deleteAppli={deleteApplication} deleteInter={deleteInterview} editAppli={handleEditApplication} editInter={handleEditInterview} />} />
          <Route path="/application" element={<Applications applications={applications} deleteAppli={deleteApplication} editAppli={handleEditApplication} />} />
          <Route path="/interview" element={<Interviews interviews={interviews} deleteInter={deleteInterview} editInter={handleEditInterview} />} />
          <Route path="/analytic" element={<Analytics interviews={interviews} applications={applications}/>} />
        </Routes>
      </div>
    </div>
  )
}

export default App