import React from 'react';

const PatientCard = ({ patient, onToggle }) => {
  return (
    <div className="patient-card">
      <h2>Patient Profile</h2>
      <hr />
      <div className="info-group">
        <p><strong>Patient ID:</strong> {patient.id}</p>
        <p><strong>Name:</strong> {patient.name}</p>
        <p><strong>Age:</strong> {patient.age}</p>
        <p><strong>Ward:</strong> {patient.ward}</p>
        <p>
          <strong>Status: </strong> 
          <span className={patient.status === 'Admitted' ? 'status-admitted' : 'status-discharged'}>
             {patient.status}
          </span>
        </p>
      </div>
      <button className="toggle-btn" onClick={onToggle}>
        Update Status
      </button>
    </div>
  );
};

export default PatientCard;