import React from 'react';
import type { ContainerInfo } from '../types';

interface ContainerCardProps {
    container: ContainerInfo;
    color: 'red' | 'orange' | 'yellow' | 'green' | 'purple';
    t: (key: string) => string;
}

const borderColors = {
    red: 'border-red-400',
    orange: 'border-orange-400',
    yellow: 'border-yellow-400',
    green: 'border-green-400',
    purple: 'border-purple-400',
};

const daysLeftColors = {
    red: 'text-red-600 dark:text-red-400',
    orange: 'text-orange-600 dark:text-orange-400',
    yellow: 'text-yellow-600 dark:text-yellow-400',
    green: 'text-green-600 dark:text-green-400',
    purple: 'text-purple-600 dark:text-purple-400',
}

const ContainerCard: React.FC<ContainerCardProps> = ({ container, color, t }) => {
    return (
        <div className={`bg-white dark:bg-slate-800 p-3 rounded-lg shadow-sm border-l-4 ${borderColors[color]} mb-3`}>
            <div className="flex justify-between items-start">
                <p className="font-bold text-sm text-slate-800 dark:text-slate-100">{container.id}</p>
                <span className="text-xs font-semibold bg-slate-200 dark:bg-slate-600 text-slate-600 dark:text-slate-200 px-2 py-1 rounded-full">{container.status}</span>
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-2 space-y-1">
                <p>PO: {container.po}</p>
                <p>Vessel: {container.vessel}</p>
                <p>Deadline: {container.deadline}</p>
            </div>
            <div className="text-right mt-2">
                <p className={`text-sm font-bold ${daysLeftColors[color]}`}>{t('days_left').replace('{count}', container.daysLeft.toString())}</p>
            </div>
        </div>
    );
};

export default ContainerCard;
