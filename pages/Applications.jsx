import React from 'react'
import {Search } from 'lucide-react'
import ApplicationItem from '../components/ApplicationItem'
import {useState} from 'react'
import './Applications.css'

const Applications = ({applications, deleteAppli, editAppli}) => {
  const [searchTerm , setSearchTerm] = useState("")
  const [selectedStatus,setSelectedStatus] = useState("All")

  function handleSearchInput(evt){
    setSearchTerm(evt.target.value)
  }

  let filteredApplication = applications.filter((application)=>{
    if((application.companyName.toLowerCase().includes(searchTerm.toLowerCase()) || application.jobRole.toLowerCase().includes(searchTerm.toLowerCase())) && (selectedStatus==="All" || application.status===selectedStatus)){
      return true;
    }
  })

  return (
    <div className="applications-page">
      {/* <div className="heading">
        <h1>My Applications</h1>
        <p>{applications.length === 0 ? "No applications yet" : `${applications.length} Applications`}</p>
      </div>

      <div className="sub-heading">Track and manage all your job applications</div> */}

      <div className="search-input">
        <Search size={18}/>
        <input placeholder=" Search Company and Role... " type="text" value={searchTerm} onChange={handleSearchInput}></input>
      </div>

      <div className="status-filters">
        <ul>
          <li><a className={selectedStatus === "All" ? "active-filter" : ""} onClick={()=>{setSelectedStatus("All")}}>All</a></li>
          <li><a className={selectedStatus === "Applied" ? "active-filter" : ""} onClick={()=>{setSelectedStatus("Applied")}}>Applied</a></li>
          <li><a className={selectedStatus === "Assessment" ? "active-filter" : ""} onClick={()=>{setSelectedStatus("Assessment")}}>Assessment</a></li>
          <li><a className={selectedStatus === "Interview" ? "active-filter" : ""} onClick={()=>{setSelectedStatus("Interview")}}>Interview</a></li>
          <li><a className={selectedStatus === "Selected" ? "active-filter" : ""} onClick={()=>{setSelectedStatus("Selected")}}>Selected</a></li>
          <li><a className={selectedStatus === "Rejected" ? "active-filter" : ""} onClick={()=>{setSelectedStatus("Rejected")}}>Rejected</a></li>
        </ul>
      </div>

      <div className="application-sec">
         {
          filteredApplication.map((application)=>{

            let color= "#3575C5" ;
            let statusBg= "#D5E6FF" ;

            if(application.status==="Applied"){
              color="#3575C5"
              statusBg="#D5E6FF"
            }
            else if(application.status==="Rejected"){
              color="#D45B62"
              statusBg="#FAD8DC"
            }
            else if(application.status==="Assessment"){
              color="#E6A23C"
              statusBg="#FFF0CC"
            }
            else if(application.status==="Interview"){
              color="#8055C7"
              statusBg="#E5D8FF"
            }
            else if(application.status==="Selected"){
              color="#269568"
              statusBg="#D0F0DF"
            }
            
            return(
              <div>
            <ApplicationItem company={application.companyName}
                  title={application.jobRole}
                  date={application.applicationDate}
                  status={application.status}
                  color={color}
                  statusBg={statusBg}
                  onDelete={()=> deleteAppli(application.id)}
                  id={application.id}
                  onEdit={()=> editAppli(application)}
            />
            <hr></hr>
            </div>
          )})
        }
      </div>
    </div>
  )
}

export default Applications