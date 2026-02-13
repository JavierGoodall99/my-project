import React from 'react';
import Header from './components/Header';
import PatientsSidebar from './components/PatientsSidebar';
import DiagnosisHistory from './components/DiagnosisHistory';
import DiagnosticList from './components/DiagnosticList';
import PatientProfile from './components/PatientProfile';
import LabResults from './components/LabResults';

function App() {
  return (
    <div className="h-screen bg-gray-100 flex flex-col font-sans overflow-hidden">
      <Header />

      <main className="flex-1 px-4 pb-4 flex flex-row gap-4 min-h-0">
        {/* Left Sidebar - Patients */}
        <div className="w-[280px] shrink-0 min-h-0">
          <PatientsSidebar />
        </div>

        {/* Middle Content - Diagnosis History & List */}
        <div className="flex-1 flex flex-col gap-4 overflow-y-auto custom-scrollbar min-h-0">
          <DiagnosisHistory />
          <DiagnosticList />
        </div>

        {/* Right Sidebar - Profile & Lab Results */}
        <div className="w-[280px] shrink-0 flex flex-col gap-4 overflow-y-auto custom-scrollbar min-h-0">
          <PatientProfile />
          <LabResults />
        </div>
      </main>
    </div>
  );
}

export default App;
