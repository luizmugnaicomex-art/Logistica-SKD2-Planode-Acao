import React from 'react';

interface DemurrageSummaryCardProps {
    title: string;
    value: string;
    description: string;
    color: 'red' | 'amber' | 'yellow' | 'green' | 'slate';
}

const colorClasses = {
    red: 'text-red-600 dark:text-red-400',
    amber: 'text-amber-600 dark:text-amber-400',
    yellow: 'text-yellow-600 dark:text-yellow-400',
    green: 'text-green-600 dark:text-green-400',
    slate: 'text-slate-800 dark:text-slate-200',
};

const DemurrageSummaryCard: React.FC<DemurrageSummaryCardProps> = ({ title, value, description, color }) => {
    // Remove trailing '.00' to ensure the value fits in the card
    const formattedValue = value.endsWith('.00') ? value.slice(0, -3) : value;

    return (
        <div className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-md ring-1 ring-slate-200 dark:ring-slate-700 text-center">
            <p className={`text-sm font-semibold ${colorClasses[color]}`}>{title}</p>
            <p className={`text-3xl font-extrabold my-1 ${colorClasses[color]}`}>{formattedValue}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{description}</p>
        </div>
    );
};

export default DemurrageSummaryCard;