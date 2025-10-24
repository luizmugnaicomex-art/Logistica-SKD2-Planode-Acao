import React from 'react';
import type { ContainerColumnData } from '../types';
import ContainerCard from './ContainerCard';

interface ContainerColumnProps {
    column: ContainerColumnData;
    t: (key: string) => string;
}

const bgColors = {
    red: 'bg-red-100 dark:bg-red-900/50',
    orange: 'bg-orange-100 dark:bg-orange-900/50',
    yellow: 'bg-yellow-100 dark:bg-yellow-900/50',
    green: 'bg-green-100 dark:bg-green-900/50',
    purple: 'bg-purple-100 dark:bg-purple-900/50',
};

const textColors = {
    red: 'text-red-800 dark:text-red-200',
    orange: 'text-orange-800 dark:text-orange-200',
    yellow: 'text-yellow-800 dark:text-yellow-200',
    green: 'text-green-800 dark:text-green-200',
    purple: 'text-purple-800 dark:text-purple-200',
}

const ContainerColumn: React.FC<ContainerColumnProps> = ({ column, t }) => {
    return (
        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-2 flex-1 min-w-[280px]">
            <h4 className={`text-xs font-bold uppercase p-2 rounded-md text-center ${bgColors[column.color]} ${textColors[column.color]}`}>{column.title}</h4>
            <div className="mt-2 space-y-2 h-96 overflow-y-auto pr-1">
                {column.containers.length > 0 ? (
                    column.containers.map(container => (
                        <ContainerCard key={container.id} container={container} color={column.color} t={t} />
                    ))
                ) : (
                     <div className="flex items-center justify-center h-full">
                        <p className="text-sm text-slate-400 dark:text-slate-500">{t('no_containers')}</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ContainerColumn;
