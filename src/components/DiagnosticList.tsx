import React from 'react';
import { patients } from '../data/mockData';

const DiagnosticList: React.FC = () => {
    const patient = patients.find(p => p.name === 'Jessica Taylor');

    if (!patient || !patient.diagnostic_list) return null;

    return (
        <div className="bg-white rounded-2xl shadow-sm p-6 overflow-hidden">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Diagnostic List</h2>

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-100 rounded-full">
                            <th className="py-4 px-6 font-bold text-gray-700 first:rounded-l-full">Problem/Diagnosis</th>
                            <th className="py-4 px-6 font-bold text-gray-700">Description</th>
                            <th className="py-4 px-6 font-bold text-gray-700 last:rounded-r-full">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {patient.diagnostic_list.map((item, index) => (
                            <tr key={index} className="border-b border-gray-50 last:border-0 hover:bg-gray-50">
                                <td className="py-4 px-6 font-medium text-gray-800">{item.name}</td>
                                <td className="py-4 px-6 text-gray-600">{item.description}</td>
                                <td className="py-4 px-6 text-gray-800">{item.status}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default DiagnosticList;
