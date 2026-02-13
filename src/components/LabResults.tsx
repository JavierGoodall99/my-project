import React from 'react';

import { Patient } from '../types';

const LabResults: React.FC<{ patient: Patient }> = ({ patient }) => {
    return (
        <div className="bg-white rounded-2xl shadow-sm p-4 h-full flex flex-col">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Lab Results</h2>

            <div className="flex flex-col gap-2 overflow-y-auto custom-scrollbar flex-1 pr-2">
                {patient?.lab_results && patient.lab_results.map((result: string, index: number) => (
                    <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 transition-colors cursor-pointer rounded-lg group">
                        <span className="text-gray-700 font-medium text-sm">{result}</span>
                        <img src="/download_FILL0_wght300_GRAD0_opsz24 (1).svg" alt="Download" className="w-4 h-4 opacity-80 group-hover:opacity-100" />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default LabResults;
