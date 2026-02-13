import React from 'react';
import Header from './components/Header';
import PatientsSidebar from './components/PatientsSidebar';
import DiagnosisHistory from './components/DiagnosisHistory';
import DiagnosticList from './components/DiagnosticList';
import PatientProfile from './components/PatientProfile';
import LabResults from './components/LabResults';
import { usePatientData } from './hooks/usePatientData';

function App() {
  const { patients, loading, error } = usePatientData();

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-100">
        <p className="text-xl font-bold text-gray-600">Loading patient data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-100">
        <p className="text-xl font-bold text-red-500">Error: {error}</p>
      </div>
    );
  }

  // Find Jessica Taylor to display her data
  const selectedPatient = patients.find(p => p.name === 'Jessica Taylor') || patients[0];

  return (
    <div className="h-screen bg-gray-100 flex flex-col font-sans overflow-hidden">
      <Header />

      <main className="flex-1 px-[18px] pb-[18px] flex flex-row gap-[18px] min-h-0 justify-center">
        {/* Left Sidebar - Patients */}
        <div className="w-[270px] shrink-0 min-h-0">
          <PatientsSidebar patients={patients} />
        </div>

        {/* Middle Content - Diagnosis History & List */}
        <div className="flex-1 flex flex-col gap-[18px] overflow-y-auto custom-scrollbar min-h-0 max-w-[766px]">
          {selectedPatient && (
            <>
              <DiagnosisHistory patient={selectedPatient} />
              <DiagnosticList patient={selectedPatient} />
            </>
          )}
        </div>

        {/* Right Sidebar - Profile & Lab Results */}
        <div className="w-[367px] shrink-0 flex flex-col gap-[18px] overflow-y-auto custom-scrollbar min-h-0">
          {selectedPatient && (
            <>
              <PatientProfile patient={selectedPatient} />
              <LabResults patient={selectedPatient} />
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
