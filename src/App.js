import React, { useState } from 'react';
import PatientCard from './PatientCard';
import './App.css';

const App = () => {
  const [isAdmitted, setIsAdmitted] = useState(true);

  const patientData = {
    id: 'P1024',
    name: 'Suresh Kumar',
    age: 45,
    ward: 'ICU-3',
    status: isAdmitted ? 'Admitted' : 'Discharged'
  };

  const handleToggleStatus = () => {
    setIsAdmitted(!isAdmitted);
  };

  return (
    <div className="dashboard-container">
      <h1>Hospital Patient Monitor</h1>
      <PatientCard 
        patient={patientData} 
        onToggle={handleToggleStatus} 
      />
    </div>
  );
};

export default App;