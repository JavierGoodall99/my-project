import React from 'react';

import { Patient } from '../types';

const PatientProfile: React.FC<{ patient: Patient }> = ({ patient }) => {
    if (!patient) return null;

    // Helper to format date "August 23, 1996"
    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    return (
        <div className="bg-white rounded-2xl shadow-sm p-6 h-full flex flex-col overflow-y-auto custom-scrollbar">
            <div className="flex flex-col items-center mb-6">
                <img
                    src={patient.profile_picture}
                    alt={patient.name}
                    className="w-48 h-48 rounded-full mb-4 object-cover"
                />
                <h2 className="text-2xl font-bold text-gray-800">{patient.name}</h2>
            </div>

            <div className="flex flex-col gap-6 flex-1">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
                        <img src="/BirthIcon.svg" alt="Date of Birth" className="w-10 h-10" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Date Of Birth</p>
                        <p className="font-bold text-gray-800">{formatDate(patient.date_of_birth)}</p>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
                        <img src="/FemaleIcon.svg" alt="Gender" className="w-10 h-10" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Gender</p>
                        <p className="font-bold text-gray-800">{patient.gender}</p>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
                        <img src="/PhoneIcon.svg" alt="Contact" className="w-10 h-10" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Contact Info.</p>
                        <p className="font-bold text-gray-800">{patient.phone_number}</p>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
                        <img src="/PhoneIcon.svg" alt="Emergency" className="w-10 h-10" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Emergency Contacts</p>
                        <p className="font-bold text-gray-800">{patient.emergency_contact}</p>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
                        <img src="/InsuranceIcon.svg" alt="Insurance" className="w-10 h-10" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Insurance Provider</p>
                        <p className="font-bold text-gray-800">{patient.insurance_type}</p>
                    </div>
                </div>
            </div>

            <button className="w-full mt-8 bg-[#01F0D0] text-gray-900 font-bold py-3 rounded-full hover:brightness-95 transition-all">
                Show All Information
            </button>
        </div>
    );
};

export default PatientProfile;
