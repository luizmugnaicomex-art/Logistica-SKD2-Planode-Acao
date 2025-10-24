import React from 'react';
import type { ArrivalCardData } from '../types';
import { DocumentIcon, DollarIcon, CarIcon } from './Icons';

interface ArrivalCardProps {
    data: ArrivalCardData;
    t: (key: string) => any;
}

const typeStyles = {
    EV: {
        border: 'border-green-500',
        tagBg: 'bg-green-100 dark:bg-green-900/50',
        tagText: 'text-green-800 dark:text-green-200',
    },
    PHEV: {
        border: 'border-blue-500',
        tagBg: 'bg-blue-100 dark:bg-blue-900/50',
        tagText: 'text-blue-800 dark:text-blue-200',
    }
};

const ArrivalCard: React.FC<ArrivalCardProps> = ({ data, t }) => {
    const styles = typeStyles[data.type];
    const numberFormatter = new Intl.NumberFormat('de-DE');

    return (
        <div className={`flex-shrink-0 w-72 bg-white dark:bg-slate-800 rounded-lg shadow-md border-l-4 ${styles.border} p-4`}>
            <div className="flex justify-between items-center mb-4">
                <h4 className="font-bold text-slate-800 dark:text-slate-100">{data.month}</h4>
                <span className={`px-3 py-1 text-sm font-semibold rounded-full ${styles.tagBg} ${styles.tagText}`}>
                    {data.type}
                </span>
            </div>
            <div className="grid grid-cols-[auto,1fr] items-center gap-y-3 gap-x-4 text-slate-600 dark:text-slate-300">
                {/* Orders */}
                <div className="flex items-center gap-2">
                    <DocumentIcon className="w-5 h-5 text-slate-400 flex-shrink-0" />
                    <span>{t('arrival_orders')}</span>
                </div>
                <span className="font-bold text-slate-800 dark:text-slate-100 text-right">{numberFormatter.format(data.orders)}</span>

                {/* Value */}
                <div className="flex items-center gap-2">
                    <DollarIcon className="w-5 h-5 text-slate-400 flex-shrink-0" />
                    <span>{t('arrival_value')}</span>
                </div>
                <span className="font-bold text-slate-800 dark:text-slate-100 text-right">{data.value}</span>

                {/* Vehicles */}
                <div className="flex items-center gap-2">
                    <CarIcon className="w-5 h-5 text-slate-400 flex-shrink-0" />
                    <span>{t('arrival_vehicles')}</span>
                </div>
                <span className="font-bold text-slate-800 dark:text-slate-100 text-right">{numberFormatter.format(data.vehicles)}</span>
            </div>
        </div>
    );
};

export default ArrivalCard;