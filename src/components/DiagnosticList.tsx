import React from 'react';

import { Patient } from '../types';

const DiagnosticList: React.FC<{ patient: Patient }> = ({ patient }) => {
    if (!patient || !patient.diagnostic_list) return null;

    return (
        <div className="bg-white rounded-2xl shadow-sm p-4 overflow-hidden">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Diagnostic List</h2>

            <div className="overflow-x-auto max-h-[200px] custom-scrollbar">
                <table className="w-full text-left border-collapse">
                    <thead className="sticky top-0 bg-white">
                        <tr className="bg-gray-100 rounded-full">
                            <th className="py-3 px-4 font-bold text-gray-700 first:rounded-l-lg">Problem/Diagnosis</th>
                            <th className="py-3 px-4 font-bold text-gray-700">Description</th>
                            <th className="py-3 px-4 font-bold text-gray-700 last:rounded-r-lg">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {patient.diagnostic_list.map((item, index) => (
                            <tr key={index} className="border-b border-gray-50 last:border-0 hover:bg-gray-50">
                                <td className="py-3 px-4 font-medium text-gray-800 text-sm">{item.name}</td>
                                <td className="py-3 px-4 text-gray-600 text-sm">{item.description}</td>
                                <td className="py-3 px-4 text-gray-800 text-sm">{item.status}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default DiagnosticList;
