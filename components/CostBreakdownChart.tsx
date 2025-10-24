import React from 'react';

interface ChartDataItem {
    value: number;
    color: string;
}

interface CostBreakdownChartProps {
    data: ChartDataItem[];
    fobPercentage: number;
    fobLabel: string;
}

const CostBreakdownChart: React.FC<CostBreakdownChartProps> = ({ data, fobPercentage, fobLabel }) => {
    const total = data.reduce((sum, item) => sum + item.value, 0);
    if (total === 0) {
        return <div className="w-40 h-40 rounded-full bg-slate-200 dark:bg-slate-700" />;
    }

    let cumulativePercentage = 0;
    const gradientParts = data.map(item => {
        const percentage = (item.value / total) * 100;
        const start = cumulativePercentage;
        cumulativePercentage += percentage;
        return `${item.color} ${start}% ${cumulativePercentage}%`;
    });

    const conicGradient = `conic-gradient(${gradientParts.join(', ')})`;

    return (
        <div className="w-40 h-40 relative flex items-center justify-center">
            <div
                className="w-full h-full rounded-full"
                style={{ background: conicGradient }}
            />
            <div className="absolute w-[calc(100%-40px)] h-[calc(100%-40px)] bg-slate-100 dark:bg-slate-800 rounded-full flex flex-col items-center justify-center text-center p-2 shadow-inner">
                <span className="text-2xl font-bold text-slate-800 dark:text-slate-100">{fobPercentage.toFixed(1)}%</span>
                <span className="text-xs text-slate-500 dark:text-slate-400">{fobLabel}</span>
            </div>
        </div>
    );
};

export default CostBreakdownChart;
