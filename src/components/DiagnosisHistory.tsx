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

import { Patient } from '../types';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);

const DiagnosisHistory: React.FC<{ patient: Patient }> = ({ patient }) => {

    const diagnosisHistory = patient.diagnosis_history || [];
    // Take the last 6 months for the chart, reversing to show chronological order
    const chartHistory = diagnosisHistory.slice(0, 6).reverse();

    const data = {
        labels: chartHistory.map((entry) => `${entry.month.slice(0, 3)}, ${entry.year}`),
        datasets: [
            {
                label: 'Systolic',
                data: chartHistory.map((entry) => entry.blood_pressure.systolic.value),
                borderColor: '#E66FD2', // Pink
                backgroundColor: '#E66FD2',
                tension: 0.4,
                pointRadius: 6,
                pointHoverRadius: 8,
            },
            {
                label: 'Diastolic',
                data: chartHistory.map((entry) => entry.blood_pressure.diastolic.value),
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
            legend: { display: false },
            title: { display: false },
        },
        scales: {
            y: {
                beginAtZero: false,
                min: 60,
                max: 180,
                grid: { color: '#E5E7EB' },
                ticks: { stepSize: 20 }
            },
            x: {
                grid: { display: false }
            }
        },
    };

    // Latest stats (first entry in the array)
    const latestStats = diagnosisHistory[0];

    return (
        <div className="bg-white rounded-2xl shadow-sm p-5">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Diagnosis History</h2>

            {/* Chart Section */}
            <div className="bg-[#F4F0FE] rounded-xl p-3 mb-4 flex flex-col lg:flex-row gap-3">
                <div className="flex-1 font-bold text-gray-700 font-manrope">
                    <div className="flex justify-between items-center mb-2">
                        <h3 className="text-lg font-bold text-gray-700">Blood Pressure</h3>
                        <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-600">Last 6 months</span>
                            <img src="/ArrowDown.svg" alt="arrow" className="w-3 h-3" />
                        </div>
                    </div>
                    <div className="relative h-[200px] w-full">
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
                        <span className='text-3xl font-bold text-gray-800'>{latestStats?.blood_pressure.systolic.value || '--'}</span>
                        <div className='flex items-center gap-2'>
                            {latestStats?.blood_pressure.systolic.levels === 'Higher than Average' ? (
                                <span className='text-sm text-gray-600 flex items-center gap-1'><span className='text-xs'>▲</span> Higher than Average</span>
                            ) : (
                                <span className='text-sm text-gray-600'>{latestStats?.blood_pressure.systolic.levels}</span>
                            )}
                        </div>
                    </div>

                    {/* Diastolic */}
                    <div className='flex flex-col gap-1'>
                        <div className='flex items-center gap-2 mb-1'>
                            <div className='w-3 h-3 rounded-full bg-[#8C6FE6]'></div>
                            <span className='font-bold text-gray-700 text-sm'>Diastolic</span>
                        </div>
                        <span className='text-3xl font-bold text-gray-800'>{latestStats?.blood_pressure.diastolic.value || '--'}</span>
                        <div className='flex items-center gap-2'>
                            {latestStats?.blood_pressure.diastolic.levels === 'Lower than Average' ? (
                                <span className='text-sm text-gray-600 flex items-center gap-1'><span className='text-xs'>▼</span> Lower than Average</span>
                            ) : (
                                <span className='text-sm text-gray-600'>{latestStats?.blood_pressure.diastolic.levels}</span>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Vitals Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <VitalsCard
                    icon="/respiratory rate.svg"
                    title="Respiratory Rate"
                    value={latestStats?.respiratory_rate.value?.toString() || '--'}
                    unit="bpm"
                    status={latestStats?.respiratory_rate.levels || 'Normal'}
                    bgColor="bg-[#E0F3FA]"
                />
                <VitalsCard
                    icon="/temperature.svg"
                    title="Temperature"
                    value={latestStats?.temperature.value?.toString() || '--'}
                    unit="°F"
                    status={latestStats?.temperature.levels || 'Normal'}
                    bgColor="bg-[#FFE6E6]"
                />
                <VitalsCard
                    icon="/HeartBPM.svg"
                    title="Heart Rate"
                    value={latestStats?.heart_rate.value?.toString() || '--'}
                    unit="bpm"
                    status={latestStats?.heart_rate.levels || 'Normal'}
                    bgColor="bg-[#FFE6F1]"
                />
            </div>
        </div>
    );
};

export default DiagnosisHistory;
