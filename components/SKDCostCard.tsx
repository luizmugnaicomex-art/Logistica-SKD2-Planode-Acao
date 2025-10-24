import React from 'react';
import type { SKDCostData } from '../types';
import CostBreakdownChart from './CostBreakdownChart';

interface SKDCostCardProps {
    data: SKDCostData;
    t: (key: string) => any;
}

const SKDCostCard: React.FC<SKDCostCardProps> = ({ data, t }) => {

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat(t('locale') || 'pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
    };

    const formatInteger = (value: number) => {
        return new Intl.NumberFormat(t('locale') || 'pt-BR', { maximumFractionDigits: 0 }).format(value);
    };
    
    const formatCostPerUnitDisplay = (value: number) => {
        const locale = t('locale') || 'pt-BR';
        if (value >= 1000) {
            const thousands = value / 1000;
            const formatted = new Intl.NumberFormat(locale, {
                minimumFractionDigits: 1,
                maximumFractionDigits: 1,
            }).format(thousands);
            return `R$ ${formatted} ${t('thousand_abbr')}`;
        }
        return new Intl.NumberFormat(locale, {
            style: 'currency',
            currency: 'BRL',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(value);
    };
    
    return (
        <div className="bg-white dark:bg-slate-800/80 backdrop-blur-sm rounded-lg shadow-lg ring-1 ring-slate-200 dark:ring-slate-700 flex flex-col">
            <div className="p-4 bg-slate-100 dark:bg-slate-900/50 rounded-t-lg">
                <p className="text-2xl font-bold text-slate-500 dark:text-slate-400">BYD</p>
            </div>

            <div className="p-6 flex-grow space-y-6">
                <div className="flex justify-between items-center">
                    <h3 className="text-xl font-bold text-slate-800 dark:text-white">{data.model}</h3>
                    <div className="text-sm bg-slate-200 dark:bg-slate-700 px-3 py-1 rounded-md">
                        Todos os POs
                    </div>
                </div>

                <div className="grid grid-cols-2 text-center border-y border-slate-200 dark:border-slate-700 py-4">
                    <div>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{t('quantity_vehicles')}</p>
                        <p className="text-2xl font-extrabold text-slate-800 dark:text-white">{formatInteger(data.vehicleCount)}</p>
                    </div>
                    <div>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{t('cost_unit')}</p>
                        <p className="text-2xl font-extrabold text-slate-800 dark:text-white">{formatCostPerUnitDisplay(data.costPerUnit)}</p>
                    </div>
                </div>

                <div>
                    <div className="flex justify-between items-baseline mb-4">
                        <h4 className="font-semibold text-slate-800 dark:text-white">{t('cost_breakdown_title')}</h4>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                            {t('total_label')}: <span className="font-bold text-slate-700 dark:text-slate-200">{formatCurrency(data.totalCost)}</span>
                        </p>
                    </div>
                    <div className="flex flex-col gap-4 items-center">
                        <CostBreakdownChart
                            data={data.costBreakdown}
                            fobPercentage={data.fobPercentage}
                            fobLabel={t('fob_label')}
                        />
                        <div className="w-full max-w-sm space-y-2 text-sm">
                            {data.costBreakdown
                                .filter(item => item.value > 0)
                                .map(item => (
                                 <div key={item.labelKey} className="flex justify-between items-center p-1">
                                    <div className="flex items-center gap-2">
                                        <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }}></span>
                                        <span className="font-semibold text-slate-700 dark:text-slate-300">{t(item.labelKey)}</span>
                                    </div>
                                    <span className="font-mono text-slate-800 dark:text-slate-100 whitespace-nowrap">{formatCurrency(item.value)}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div>
                    <h4 className="font-semibold text-slate-800 dark:text-white mb-2">{t('cost_analysis_title')}</h4>
                    <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg text-sm text-slate-600 dark:text-slate-300">
                        <p>{t(data.analysisKey)}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SKDCostCard;