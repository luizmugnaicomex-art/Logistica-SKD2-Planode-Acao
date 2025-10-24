import React from 'react';

interface DonutChartProps {
    title: string;
    percentage: number;
    t: (key: string) => string;
}

const DonutChart: React.FC<DonutChartProps> = ({ title, percentage, t }) => {
    const size = 180;
    const strokeWidth = 20;
    const center = size / 2;
    const radius = center - strokeWidth / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percentage / 100) * circumference;

    return (
        <div className="flex flex-col items-center gap-4">
            <h4 className="text-lg font-bold text-slate-700 dark:text-slate-200">{title}</h4>
            <div className="relative" style={{ width: size, height: size }}>
                <svg className="w-full h-full" viewBox={`0 0 ${size} ${size}`}>
                    <circle
                        className="text-slate-200 dark:text-slate-700"
                        stroke="currentColor"
                        strokeWidth={strokeWidth}
                        fill="transparent"
                        r={radius}
                        cx={center}
                        cy={center}
                    />
                    <circle
                        className="text-red-500"
                        stroke="currentColor"
                        strokeWidth={strokeWidth}
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                        strokeLinecap="round"
                        fill="transparent"
                        r={radius}
                        cx={center}
                        cy={center}
                        transform={`rotate(-90 ${center} ${center})`}
                        style={{ transition: 'stroke-dashoffset 0.5s ease-out' }}
                    />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-3xl font-extrabold text-slate-800 dark:text-slate-100">
                        {percentage.toFixed(1)}%
                    </span>
                </div>
            </div>
            <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500"></span>
                    <span>{t('quota_legend_used')}</span>
                </div>
                {percentage < 100 && (
                     <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full bg-green-500"></span>
                        <span>{t('quota_legend_balance')}</span>
                    </div>
                )}
            </div>
        </div>
    );
};

export default DonutChart;