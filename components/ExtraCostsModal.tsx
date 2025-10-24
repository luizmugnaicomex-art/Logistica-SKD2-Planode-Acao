import React from 'react';

interface ExtraCostItemData {
    label: string;
    value: number;
}

interface ExtraCostsModalProps {
    isOpen: boolean;
    onClose: () => void;
    modelName: string;
    extraCosts: ExtraCostItemData[];
    totalExtraCost: number;
    t: (key: string) => string;
}

const ExtraCostsModal: React.FC<ExtraCostsModalProps> = ({ isOpen, onClose, modelName, extraCosts, totalExtraCost, t }) => {
    if (!isOpen) return null;
    
     const formatCurrency = (value: number) => {
        return new Intl.NumberFormat(t('locale') || 'pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
    };

    return (
        <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex justify-center items-center p-4 transition-opacity duration-300"
            onClick={onClose}
        >
            <div 
                className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col transform transition-all duration-300 scale-95 animate-modal-enter"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex justify-between items-center p-4 border-b border-slate-200 dark:border-slate-700">
                     <h2 className="text-lg font-bold text-slate-800 dark:text-white">{t('extra_costs_modal_title')} {modelName}</h2>
                    <button 
                        onClick={onClose} 
                        className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
                        aria-label="Close modal"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>
                </div>

                <div className="p-6 overflow-y-auto">
                    <div className="border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
                        <table className="w-full text-sm">
                            <thead className="bg-slate-100 dark:bg-slate-700">
                                <tr>
                                    <th className="p-3 text-left font-semibold text-slate-600 dark:text-slate-300">{t('extra_cost_item')}</th>
                                    <th className="p-3 text-right font-semibold text-slate-600 dark:text-slate-300">{t('extra_cost_value')}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {extraCosts.filter(item => item.value > 0).map(item => (
                                    <tr key={item.label} className="border-t border-slate-200 dark:border-slate-700">
                                        <td className="p-3 text-slate-700 dark:text-slate-300">{item.label}</td>
                                        <td className="p-3 text-right font-mono text-slate-800 dark:text-slate-100">{formatCurrency(item.value)}</td>
                                    </tr>
                                ))}
                            </tbody>
                            <tfoot className="bg-slate-100 dark:bg-slate-700">
                                <tr className="border-t-2 border-slate-300 dark:border-slate-600">
                                    <th className="p-3 text-left font-bold text-slate-800 dark:text-slate-100">{t('total_label')}</th>
                                    <th className="p-3 text-right font-bold font-mono text-slate-800 dark:text-slate-100">{formatCurrency(totalExtraCost)}</th>
                                </tr>
                            </tfoot>
                        </table>
                    </div>
                </div>
            </div>
            <style>{`
                @keyframes modal-enter {
                    from { opacity: 0; transform: scale(0.95); }
                    to { opacity: 1; transform: scale(1); }
                }
                .animate-modal-enter {
                    animation: modal-enter 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }
            `}</style>
        </div>
    );
};

export default ExtraCostsModal;
