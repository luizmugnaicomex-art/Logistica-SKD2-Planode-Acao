import React from 'react';
import { QuotaIcon } from './Icons';
import type { QuotaData } from '../types';

interface QuotaCardProps {
    title: string;
    data: QuotaData;
    t: (key: string) => string;
}

const QuotaCard: React.FC<QuotaCardProps> = ({ title, data, t }) => {
    return (
        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg shadow-md flex flex-col">
            <div className="p-6 flex-grow">
                <div className="flex items-center gap-2 mb-4">
                    <QuotaIcon className="w-6 h-6 text-blue-500" />
                    <h3 className="text-lg font-bold text-slate-700 dark:text-slate-200">{title}</h3>
                </div>

                <div className="text-center mb-4">
                    <p className="text-sm text-slate-500 dark:text-slate-400">{t('quota_total')}</p>
                    <p className="text-3xl font-bold text-slate-800 dark:text-slate-100">{data.total}</p>
                </div>

                <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm mb-4">
                    <div>
                        <p className="text-slate-500 dark:text-slate-400">{t('quota_used_usd')}</p>
                        <p className="font-semibold text-red-600 dark:text-red-400">{data.used_usd}</p>
                    </div>
                    <div>
                        <p className="text-slate-500 dark:text-slate-400">{t('quota_used_vehicles')}</p>
                        <p className="font-semibold text-red-600 dark:text-red-400">{data.used_vehicles}</p>
                    </div>
                    <div>
                        <p className="text-slate-500 dark:text-slate-400">{t('quota_released')}</p>
                        <p className="font-semibold text-slate-700 dark:text-slate-300">{data.released}</p>
                    </div>
                    <div>
                        <p className="text-slate-500 dark:text-slate-400">{t('quota_not_released')}</p>
                        <p className="font-semibold text-slate-700 dark:text-slate-300">{data.not_released}</p>
                    </div>
                </div>

                <div className="text-center pt-4 border-t border-slate-200 dark:border-slate-700">
                    <p className="text-sm text-slate-500 dark:text-slate-400">{t('quota_balance')}</p>
                    <p className="text-4xl font-extrabold text-green-600 dark:text-green-400">{data.balance}</p>
                </div>
            </div>

            <div className="bg-slate-800 dark:bg-slate-900 text-white rounded-b-lg p-3 flex justify-between items-center">
                <span className="font-bold text-lg">{data.footer_value}</span>
                <span className="font-bold text-lg">{data.footer_count}</span>
            </div>
        </div>
    );
};

export default QuotaCard;
