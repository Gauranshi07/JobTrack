import React from 'react'
import {X} from 'lucide-react'
import {useState, useEffect} from 'react'
import './AddApplication.css'

const AddApplication = ({closeModal,addApplication, editingApplication, updatedApplication}) => {
  const [formData,setFormData] = useState({
      companyName: "",
      jobRole: "",
      applicationDate: "",
      status: "Applied"
})

function handleFormData(evt){
  setFormData((currData)=>{
    return { ...currData, [evt.target.name] : evt.target.value}
 })
}

useEffect(()=>{
  if(editingApplication){
    setFormData({
      companyName: editingApplication.companyName,
      jobRole: editingApplication.jobRole,
      applicationDate: editingApplication.applicationDate,
      status: editingApplication.status
  })
  }
  else{
    setFormData({
      companyName: "",
      jobRole: "",
      applicationDate: "",
      status: "Applied"
  })
  }
},[editingApplication])

function handleFormSubmit(evt){
  evt.preventDefault();
  if(editingApplication){
    updatedApplication(
      {...formData, id : editingApplication.id}
    )
  }
  else{
    addApplication(formData);
  }
  closeModal();
  setFormData({
      companyName: "",
      jobRole: "",
      applicationDate: "",
      status: "Applied"
  })
}

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <div className="modal-header">
          <h2>Add New Application</h2>
          <X onClick={closeModal} />
        </div>
        <div className="modal-form">
          <form onSubmit={handleFormSubmit}>
          <label htmlFor="company-name">Company Name</label>
          <input type="text" placeholder="Company Name" name="companyName" id="company-name" value={formData.companyName} onChange={handleFormData} required />

          <label htmlFor="job-role">Job Role</label>
          <input type="text" placeholder="Job Role" name="jobRole" id="job-role" value={formData.jobRole} onChange={handleFormData} required />

          <label htmlFor="application-date">Application Date</label>
          <input type="date" name="applicationDate" id="application-date" value={formData.applicationDate} onChange={handleFormData} required/>

          <label htmlFor="status">Status</label>
          <select name="status" id="status" value={formData.status} onChange={handleFormData} required>
            <option value="Applied">Applied</option>
            <option value="Assessment">Assessment</option>
            <option value="Interview">Interview</option>
            <option value="Selected">Selected</option>
            <option value="Rejected">Rejected</option>
          </select>
        <div className="modal-footer">
          <button className="cancel-button" type="button" onClick={closeModal}>
            Cancel
          </button>
          <button className="submit-button" type="submit">
            Save Application
          </button>
        </div>
        </form>
        </div>
      </div>
    </div>
  )
}

export default AddApplication