import React from 'react';
import { patients } from '../data/mockData';

const LabResults: React.FC = () => {
    const patient = patients.find(p => p.name === 'Jessica Taylor');

    return (
        <div className="bg-white rounded-2xl shadow-sm p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Lab Results</h2>

            <div className="flex flex-col gap-1 h-48 overflow-y-auto custom-scrollbar">
                {patient?.lab_results && patient.lab_results.map((result, index) => (
                    <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 transition-colors cursor-pointer rounded-lg group">
                        <span className="text-gray-700 font-medium">{result}</span>
                        <img src="/download_FILL0_wght300_GRAD0_opsz24 (1).svg" alt="Download" className="w-5 h-5 opacity-80 group-hover:opacity-100" />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default LabResults;
