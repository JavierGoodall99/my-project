import React from 'react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    ChartOptions
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import VitalsCard from './VitalsCard';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);

const DiagnosisHistory: React.FC = () => {

    const data = {
        labels: ['Oct, 2023', 'Nov, 2023', 'Dec, 2023', 'Jan, 2024', 'Feb, 2024', 'Mar, 2024'],
        datasets: [
            {
                label: 'Systolic',
                data: [120, 115, 160, 110, 150, 160],
                borderColor: '#E66FD2', // Pink
                backgroundColor: '#E66FD2',
                tension: 0.4,
                pointRadius: 6,
                pointHoverRadius: 8,
            },
            {
                label: 'Diastolic',
                data: [110, 65, 110, 90, 70, 78],
                borderColor: '#8C6FE6', // Purple
                backgroundColor: '#8C6FE6',
                tension: 0.4,
                pointRadius: 6,
                pointHoverRadius: 8,
            },
        ],
    };

    const options: ChartOptions<'line'> = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false, // We'll build a custom legend
            },
            title: {
                display: false,
            },
        },
        scales: {
            y: {
                beginAtZero: false,
                min: 60,
                max: 180,
                grid: {
                    color: '#E5E7EB', // Tailwind gray-200
                },
                ticks: {
                    stepSize: 20,
                }
            },
            x: {
                grid: {
                    display: false
                }
            }
        },
    };

    return (
        <div className="bg-white rounded-2xl shadow-sm p-4">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Diagnosis History</h2>

            {/* Chart Section */}
            <div className="bg-[#F4F0FE] rounded-xl p-4 mb-4 flex flex-col lg:flex-row gap-4">
                <div className="flex-1 font-bold text-gray-700 font-manrope">
                    <div className="flex justify-between items-center mb-3">
                        <h3 className="text-lg font-bold text-gray-700">Blood Pressure</h3>
                        <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-600">Last 6 months</span>
                            <img src="/ArrowDown.svg" alt="arrow" className="w-3 h-3" />
                        </div>
                    </div>
                    <div className="relative h-48 w-full">
                        <Line options={options} data={data} />
                    </div>
                </div>

                {/* Custom Legend / Stats */}
                <div className="w-full lg:w-48 flex flex-col gap-4 justify-center">
                    {/* Systolic */}
                    <div className='flex flex-col gap-1 border-b border-gray-300 pb-4'>
                        <div className='flex items-center gap-2 mb-1'>
                            <div className='w-3 h-3 rounded-full bg-[#E66FD2]'></div>
                            <span className='font-bold text-gray-700 text-sm'>Systolic</span>
                        </div>
                        <span className='text-3xl font-bold text-gray-800'>160</span>
                        <span className='text-sm text-gray-600'>▲ Higher than Average</span>
                    </div>

                    {/* Diastolic */}
                    <div className='flex flex-col gap-1'>
                        <div className='flex items-center gap-2 mb-1'>
                            <div className='w-3 h-3 rounded-full bg-[#8C6FE6]'></div>
                            <span className='font-bold text-gray-700 text-sm'>Diastolic</span>
                        </div>
                        <span className='text-3xl font-bold text-gray-800'>78</span>
                        <span className='text-sm text-gray-600'>▼ Lower than Average</span>
                    </div>
                </div>
            </div>

            {/* Vitals Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <VitalsCard
                    icon="/respiratory rate.svg"
                    title="Respiratory Rate"
                    value="20"
                    unit="bpm"
                    status="Normal"
                    bgColor="bg-[#E0F3FA]"
                />
                <VitalsCard
                    icon="/temperature.svg"
                    title="Temperature"
                    value="98.6"
                    unit="°F"
                    status="Normal"
                    bgColor="bg-[#FFE6E6]"
                />
                <VitalsCard
                    icon="/HeartBPM.svg"
                    title="Heart Rate"
                    value="78"
                    unit="bpm"
                    status="Lower than Average"
                    bgColor="bg-[#FFE6F1]"
                />
            </div>
        </div>
    );
};

export default DiagnosisHistory;
