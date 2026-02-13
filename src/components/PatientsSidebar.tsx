import React from 'react';

import { Patient } from '../types';

interface PatientsSidebarProps {
    patients: Patient[];
}

const PatientsSidebar: React.FC<PatientsSidebarProps> = ({ patients }) => {
    return (
        <div className="bg-white rounded-2xl shadow-sm h-full flex flex-col overflow-hidden">
            <div className="p-5 flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-800">Patients</h2>
                <img src="/search_FILL0_wght300_GRAD0_opsz24.svg" alt="Search" className="w-5 h-5 cursor-pointer" />
            </div>

            <div className="overflow-y-auto flex-1 custom-scrollbar">
                {patients.map((patient, index) => (
                    <div
                        key={index}
                        className={`flex items-center justify-between px-5 py-3 cursor-pointer hover:bg-teal-50 transition-colors ${patient.name === 'Jessica Taylor' ? 'bg-[#D8FCF7]' : ''}`}
                    >
                        <div className="flex items-center gap-3">
                            <img
                                src={patient.profile_picture}
                                alt={patient.name}
                                className="w-12 h-12 rounded-full object-cover"
                            />
                            <div>
                                <p className="font-bold text-gray-800">{patient.name}</p>
                                <p className="text-sm text-gray-500">{patient.gender}, {patient.age}</p>
                            </div>
                        </div>
                        <img src="/more_horiz_FILL0_wght300_GRAD0_opsz24.svg" alt="More" className="w-5 h-5" />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PatientsSidebar;
