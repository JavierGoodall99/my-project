import React from 'react';

interface VitalsCardProps {
    icon: string | React.ReactNode;
    title: string;
    value: string;
    unit?: string;
    status: string;
    bgColor: string;
}

const VitalsCard: React.FC<VitalsCardProps> = ({ icon, title, value, unit, status, bgColor }) => {
    return (
        <div className={`rounded-xl p-3 flex flex-col justify-between ${bgColor}`}>
            <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center mb-3 shadow-sm">
                {typeof icon === 'string' ? (
                    <img src={icon} alt={title} className="w-8 h-8" />
                ) : (
                    icon
                )}
            </div>
            <div>
                <p className="font-medium text-gray-700 text-sm mb-1">{title}</p>
                <h3 className="text-2xl font-bold text-gray-900">
                    {value} {unit && <span className="text-base font-normal text-gray-600">{unit}</span>}
                </h3>
                <p className="text-xs text-gray-800 mt-1 flex items-center gap-1">
                    {status === 'Lower than Average' && <span>▼</span>}
                    {status}
                </p>
            </div>
        </div>
    );
};

export default VitalsCard;
