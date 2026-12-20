import React from 'react'
import {X} from 'lucide-react'
import {useState,useEffect} from 'react'
import './AddApplication.css'

const AddInterview = ({closeModal,addInterview,editingInterview,updatedInterview}) => {
  const [formData,setFormData] = useState({
      companyName: "",
      jobRole: "",
      interviewDate: "",
      interviewRound: "Technical Round 1",
      status: "Scheduled"
})

function handleFormData(evt){
  setFormData((currData)=>{
    return { ...currData, [evt.target.name] : evt.target.value}
 })
}

useEffect(()=>{
  if(editingInterview){
    setFormData({
      companyName: editingInterview.companyName,
      jobRole: editingInterview.jobRole,
      interviewDate: editingInterview.interviewDate,
      interviewRound: editingInterview.interviewRound,
      status: editingInterview.status
  })
  }
  else{
    setFormData({
      companyName: "",
      jobRole: "",
      interviewDate: "",
      interviewRound: "Technical Round 1",
      status: "Scheduled"
  })
  }
},[editingInterview])

function handleFormSubmit(evt){
  evt.preventDefault();
  if(editingInterview){
    updatedInterview({...formData, id: editingInterview.id})
  }
  else{
    addInterview(formData);
  }
  closeModal();
  setFormData({
      companyName: "",
      jobRole: "",
      interviewDate: "",
      interviewRound: "Technical Round 1",
      status: "Scheduled"
  })
}
  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <div className="modal-header">
          <h2>Add New Interview</h2>
          <X onClick={closeModal} />
        </div>
        <div className="modal-form">
          <form onSubmit={handleFormSubmit}>
          <label htmlFor="company-name">Company Name</label>
          <input type="text" placeholder="Company Name" name="companyName" id="company-name" value={formData.companyName} onChange={handleFormData} required />

          <label htmlFor="job-role">Job Role</label>
          <input type="text" placeholder="Job Role" name="jobRole" id="job-role" value={formData.jobRole} onChange={handleFormData} required />

          <label htmlFor="application-date">Interview Date</label>
          <input type="date" name="interviewDate" id="application-date" value={formData.interviewDate} onChange={handleFormData} required/>

          <label htmlFor="interviewRound">Interview Round</label>
          <select name="interviewRound" id="interviewRound" value={formData.interviewRound} onChange={handleFormData} required>
            <option value="Technical Round 1">Technical Round 1</option>
            <option value="Technical Round 2">Technical Round 2</option>
            <option value="HR Round">HR Round</option>
            <option value="Managerial Round">Managerial Round</option>
            <option value="Others">Others</option>
          </select>

          <label htmlFor="status">Status</label>
          <select name="status" id="status" value={formData.status} onChange={handleFormData} required>
            <option value="Scheduled">Scheduled</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        <div className="modal-footer">
          <button className="cancel-button" type="button" onClick={closeModal}>
            Cancel
          </button>
          <button className="submit-button" type="submit">
            Save Interview
          </button>
        </div>
        </form>
        </div>
      </div>
    </div>
  )
}

export default AddInterview