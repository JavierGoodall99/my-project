import React from 'react';
import { patients } from '../data/mockData';

const PatientProfile: React.FC = () => {
    const patient = patients.find(p => p.name === 'Jessica Taylor');

    if (!patient) return null;

    return (
        <div className="bg-white rounded-2xl shadow-sm p-4">
            <div className="flex flex-col items-center mb-4">
                <img
                    src={patient.profile_picture}
                    alt={patient.name}
                    className="w-28 h-28 rounded-full mb-3 object-cover"
                />
                <h2 className="text-xl font-bold text-gray-800">{patient.name}</h2>
            </div>

            <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                        <img src="/BirthIcon.svg" alt="Date of Birth" className="w-5 h-5" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Date Of Birth</p>
                        <p className="font-bold text-gray-800">August 23, 1996</p>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                        <img src="/FemaleIcon.svg" alt="Gender" className="w-5 h-5" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Gender</p>
                        <p className="font-bold text-gray-800">{patient.gender}</p>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                        <img src="/PhoneIcon.svg" alt="Contact" className="w-5 h-5" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Contact Info.</p>
                        <p className="font-bold text-gray-800">{patient.phone_number}</p>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                        <img src="/PhoneIcon.svg" alt="Emergency" className="w-5 h-5" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Emergency Contacts</p>
                        <p className="font-bold text-gray-800">{patient.emergency_contact}</p>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                        <img src="/InsuranceIcon.svg" alt="Insurance" className="w-5 h-5" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Insurance Provider</p>
                        <p className="font-bold text-gray-800">{patient.insurance_type}</p>
                    </div>
                </div>
            </div>

            <button className="w-full mt-4 bg-[#01F0D0] text-gray-900 font-bold py-2.5 rounded-full hover:brightness-95 transition-all text-sm">
                Show All Information
            </button>
        </div>
    );
};

export default PatientProfile;
