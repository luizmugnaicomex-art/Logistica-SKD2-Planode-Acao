import React from 'react';
import { SparklesIcon } from './Icons';

interface SectionCardProps {
    sectionKey: string;
    title: string;
    focusText: string;
    onSummarize: () => void;
    children: React.ReactNode;
    t: (key: string) => string;
}

const SectionCard: React.FC<SectionCardProps> = ({ sectionKey, title, focusText, onSummarize, children, t }) => {
    const titleMatch = title.match(/^(\d+)\.\s*(.*)/);

    return (
        <section id={sectionKey} className="p-6 md:p-8 bg-white dark:bg-slate-800/50 rounded-lg shadow-lg ring-1 ring-slate-200 dark:ring-slate-700">
            <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
                <div className="flex-1">
                     <div className="flex items-start md:items-center mb-4 border-b-4 border-orange-500 pb-3">
                        {titleMatch ? (
                            <>
                                <span className="bg-orange-500 text-white text-xl font-bold w-10 h-10 flex items-center justify-center rounded-md mr-4 flex-shrink-0">{titleMatch[1]}</span>
                                <h2 className="text-2xl md:text-3xl font-bold text-slate-800 dark:text-white" dangerouslySetInnerHTML={{ __html: titleMatch[2] }}/>
                            </>
                        ) : (
                             <h2 className="text-2xl md:text-3xl font-bold text-slate-800 dark:text-white" dangerouslySetInnerHTML={{ __html: title }}/>
                        )}
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 italic" dangerouslySetInnerHTML={{ __html: focusText }}/>
                </div>
                <button
                    onClick={onSummarize}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-500 to-yellow-400 text-white font-semibold rounded-lg shadow-md hover:shadow-lg hover:scale-105 transform transition-all duration-300"
                >
                    <SparklesIcon />
                    {t('summarize_section')}
                </button>
            </div>
            
            <div className="mt-6">
                {children}
            </div>
        </section>
    );
};

export default SectionCard;