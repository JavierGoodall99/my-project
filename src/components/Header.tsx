import React from 'react';

const Header: React.FC = () => {
    return (
        <header className="bg-white rounded-[70px] px-8 py-3 flex items-center justify-between shadow-sm mb-[18px] mx-[18px] mt-[18px]">
            {/* Logo */}
            <div className="flex items-center gap-2">
                <img src="/TestLogo.svg" alt="Tech.Care Logo" className="h-10" />
            </div>

            {/* Navigation */}
            <nav className="flex items-center gap-6">
                <a href="#" className="flex items-center gap-2 text-gray-600 hover:text-emerald-500 font-medium py-2 px-3 rounded-full transition-colors">
                    <img src="/home_FILL0_wght300_GRAD0_opsz24.svg" alt="Overview" className="w-5 h-5" />
                    <span>Overview</span>
                </a>
                <a href="#" className="flex items-center gap-2 bg-[#01F0D0] text-gray-900 px-4 py-2 rounded-full font-medium">
                    <img src="/group_FILL0_wght300_GRAD0_opsz24.svg" alt="Patients" className="w-5 h-5" />
                    <span>Patients</span>
                </a>
                <a href="#" className="flex items-center gap-2 text-gray-600 hover:text-emerald-500 font-medium py-2 px-3 rounded-full transition-colors">
                    <img src="/calendar_today_FILL0_wght300_GRAD0_opsz24.svg" alt="Schedule" className="w-5 h-5" />
                    <span>Schedule</span>
                </a>
                <a href="#" className="flex items-center gap-2 text-gray-600 hover:text-emerald-500 font-medium py-2 px-3 rounded-full transition-colors">
                    <img src="/chat_bubble_FILL0_wght300_GRAD0_opsz24.svg" alt="Message" className="w-5 h-5" />
                    <span>Message</span>
                </a>
                <a href="#" className="flex items-center gap-2 text-gray-600 hover:text-emerald-500 font-medium py-2 px-3 rounded-full transition-colors">
                    <img src="/credit_card_FILL0_wght300_GRAD0_opsz24.svg" alt="Transactions" className="w-5 h-5" />
                    <span>Transactions</span>
                </a>
            </nav>

            {/* User Actions */}
            <div className="flex items-center gap-3">
                <div className="flex items-center gap-3">
                    <img
                        src="/senior-woman-doctor-and-portrait-smile-for-health-2023-11-27-05-18-16-utc.png"
                        alt="Dr. Jose Simmons"
                        className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                        <p className="text-sm font-bold text-gray-800">Dr. Jose Simmons</p>
                        <p className="text-xs text-gray-500">General Practitioner</p>
                    </div>
                </div>
                <div className="border-l border-gray-300 h-8 mx-2"></div>
                <div className='flex items-center gap-2'>
                    <img src="/settings_FILL0_wght300_GRAD0_opsz24.svg" alt="Settings" className="w-5 h-5 cursor-pointer" />
                    <img src="/more_vert_FILL0_wght300_GRAD0_opsz24.svg" alt="More" className="w-5 h-5 cursor-pointer" />
                </div>
            </div>
        </header>
    );
};

export default Header;
