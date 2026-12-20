import React from 'react'
import {Search } from 'lucide-react'
import InterviewItem from './../components/InterviewItem'
import {useState} from 'react'
import './Applications.css'

const Interviews = ({interviews,deleteInter,editInter}) => {
  const [searchTerm , setSearchTerm] = useState("")
  const [selectedStatus,setSelectedStatus] = useState("All")

  function handleSearchInput(evt){
    setSearchTerm(evt.target.value)
  }

  let filteredInterview = interviews.filter((interview)=>{
    if((interview.companyName.toLowerCase().includes(searchTerm.toLowerCase()) || interview.jobRole.toLowerCase().includes(searchTerm.toLowerCase())) && (selectedStatus==="All" || interview.status===selectedStatus)){
      return true;
    }
  })

  return (
    <div className="applications-page">
      {/* <div className="heading">
        <h1>My Interviews</h1>
        <p>{interviews.length === 0 ? "No interviews yet" : `${interviews.length} Interviews`}</p>
      </div>

      <div className="sub-heading">Track and manage all your job interviews</div> */}

      <div className="search-input">
        <Search size={18}/>
        <input placeholder=" Search Company and Role... " type="text" value={searchTerm} onChange={handleSearchInput}></input>
      </div>

      <div className="status-filters">
        <ul>
          <li><a className={selectedStatus === "All" ? "active-filter" : ""} onClick={()=>{setSelectedStatus("All")}}>All</a></li>
          <li><a className={selectedStatus === "Scheduled" ? "active-filter" : ""} onClick={()=>{setSelectedStatus("Scheduled")}}>Scheduled</a></li>
          <li><a className={selectedStatus === "Completed" ? "active-filter" : ""} onClick={()=>{setSelectedStatus("Completed")}}>Completed</a></li>
          <li><a className={selectedStatus === "Cancelled" ? "active-filter" : ""} onClick={()=>{setSelectedStatus("Cancelled")}}>Cancelled</a></li>
        </ul>
      </div>

      <div className="application-sec">
         {
            filteredInterview.map((interview)=>{
              let color="#8055C7"
              let statusbg="#E5D8FF"

              if(interview.status==="Scheduled"){
                color="#8055C7"
                statusbg="#E5D8FF"
              }
              else if(interview.status==="Completed"){
                color="#269568"
                statusbg="#D0F0DF"
              }
              else if(interview.status==="Cancelled"){
                color="#D45B62"
                statusbg="#FAD8DC"
              }
              return(
                <div>
                  <InterviewItem company={interview.companyName}
                  title={interview.jobRole}
                  date={interview.interviewDate}
                  round={interview.interviewRound}
                  status={interview.status}
                  color={color}
                  statusbg={statusbg}
                  onDelete={()=> deleteInter(interview.id)}
                  id={interview.id}
                  onEdit={()=> editInter(interview)}
                  />
                  <hr></hr>

                </div>
              )
            })
          }
      </div>
    </div>
  )
}

export default Interviews