
import React, { useState, useMemo } from 'react';
import type { TableHeader, TableRow } from '../types';
import { SortIcon, SortUpIcon, SortDownIcon } from './Icons';

interface InteractiveTableProps {
    headers: TableHeader[];
    data: TableRow[];
    initialSortKey?: string;
}

const InteractiveTable: React.FC<InteractiveTableProps> = ({ headers, data, initialSortKey }) => {
    const [filter, setFilter] = useState('');
    const [sortConfig, setSortConfig] = useState<{ key: string; direction: 'asc' | 'desc' } | null>(
        initialSortKey ? { key: initialSortKey, direction: 'asc' } : null
    );

    const stripHtml = (html: string) => {
        if (typeof DOMParser === 'undefined') {
            return html.replace(/<[^>]*>?/gm, '');
        }
        const doc = new DOMParser().parseFromString(html, 'text/html');
        return doc.body.textContent || "";
    };

    const sortedAndFilteredData = useMemo(() => {
        let filteredData = [...data];

        if (filter) {
            filteredData = data.filter(row => {
                return Object.values(row).some(value => 
                    stripHtml(String(value)).toLowerCase().includes(filter.toLowerCase())
                );
            });
        }

        if (sortConfig !== null) {
            filteredData.sort((a, b) => {
                const aValue = stripHtml(String(a[sortConfig.key]));
                const bValue = stripHtml(String(b[sortConfig.key]));
                
                if (aValue < bValue) {
                    return sortConfig.direction === 'asc' ? -1 : 1;
                }
                if (aValue > bValue) {
                    return sortConfig.direction === 'asc' ? 1 : -1;
                }
                return 0;
            });
        }

        return filteredData;
    }, [data, filter, sortConfig]);

    const handleSort = (key: string) => {
        let direction: 'asc' | 'desc' = 'asc';
        if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };

    const getSortIcon = (key: string) => {
        if (!sortConfig || sortConfig.key !== key) {
            return <SortIcon className="w-4 h-4 ml-2 text-slate-400" />;
        }
        if (sortConfig.direction === 'asc') {
            return <SortUpIcon className="w-4 h-4 ml-2 text-orange-500" />;
        }
        return <SortDownIcon className="w-4 h-4 ml-2 text-orange-500" />;
    };

    return (
        <div className="space-y-4">
            <input
                type="text"
                placeholder="Filter table..."
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                aria-label="Filter table data"
                className="w-full max-w-xs px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <div className="overflow-x-auto rounded-lg shadow-md border border-slate-200 dark:border-slate-700">
                <table className="w-full text-sm">
                    <thead className="bg-slate-100 dark:bg-slate-800">
                        <tr>
                            {headers.map(header => (
                                <th key={header.key} className="p-3 text-left font-semibold">
                                    {header.sortable ? (
                                        <button 
                                            className="flex items-center"
                                            onClick={() => handleSort(header.key)}
                                            aria-label={`Sort by ${header.label}`}
                                        >
                                            {header.label}
                                            {getSortIcon(header.key)}
                                        </button>
                                    ) : (
                                        header.label
                                    )}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {sortedAndFilteredData.map((row, rowIndex) => (
                            <tr key={rowIndex} className={`border-t border-slate-200 dark:border-slate-700 ${row.className || ''}`}>
                                {headers.map(header => (
                                    <td key={`${header.key}-${rowIndex}`} className="p-3" dangerouslySetInnerHTML={{ __html: row[header.key] || '' }} />
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default InteractiveTable;