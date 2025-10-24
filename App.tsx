import React, { useState, useEffect, useCallback } from 'react';
import { translations, sectionContents } from './constants';
import type { Language, SectionKey, TableHeader, TableRow, ImageInfo, QuotaData, DemurrageSummary, ContainerColumnData, ArrivalCardData, SKDCostData } from './types';
import { summarizeText } from './services/geminiService';
import Navbar from './components/Navbar';
import SectionCard from './components/SectionCard';
import GeminiSummaryModal from './components/GeminiSummaryModal';
import InteractiveTable from './components/InteractiveTable';
import { FooterLogo } from './components/FooterLogo';
import ImageModal from './components/ImageModal';
import QuotaCard from './components/QuotaCard';
import DonutChart from './components/DonutChart';
import DemurrageSummaryCard from './components/DemurrageSummaryCard';
import ContainerColumn from './components/ContainerColumn';
import ArrivalCard from './components/ArrivalCard';
import ImageUploadCard from './components/ImageUploadCard';
import SKDCostCard from './components/SKDCostCard';
import ExtraCostsModal from './components/ExtraCostsModal';
import { ShieldCheckIcon, CalendarDaysIcon, WarehouseIcon, ClockIcon, UsersIcon, TruckIcon, XCircleIcon } from './components/Icons';

const App: React.FC = () => {
    const [theme, setTheme] = useState<'light' | 'dark'>('light');
    const [language, setLanguage] = useState<Language>('pt-BR');

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [summary, setSummary] = useState('');
    const [summaryTitle, setSummaryTitle] = useState('');
    const [isLoadingSummary, setIsLoadingSummary] = useState(false);
    const [summaryError, setSummaryError] = useState<string | null>(null);
    const [selectedImage, setSelectedImage] = useState<ImageInfo | null>(null);
    const [galleryImages, setGalleryImages] = useState<ImageInfo[]>([]);

    const [isExtraCostsModalOpen, setIsExtraCostsModalOpen] = useState(false);
    const [selectedSkdCostData, setSelectedSkdCostData] = useState<SKDCostData | null>(null);


    useEffect(() => {
        const userPrefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        setTheme(userPrefersDark ? 'dark' : 'light');
    }, []);

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [theme]);

    const toggleTheme = () => {
        setTheme(theme === 'light' ? 'dark' : 'light');
    };

    const t = useCallback((key: string): any => {
        const value = translations[language][key];
        return value !== undefined ? value : key;
    }, [language]);
    
    useEffect(() => {
        setGalleryImages(t('sec2_images') as ImageInfo[]);
    }, [t, language]);

    const handleImageUpload = useCallback((files: FileList | null) => {
        if (!files) return;

        const newImages: ImageInfo[] = Array.from(files).map(file => ({
            src: URL.createObjectURL(file),
            alt: file.name,
        }));

        setGalleryImages(prevImages => [...prevImages, ...newImages]);
    }, []);


    const handleSummarize = async (sectionKey: SectionKey, sectionTitle: string) => {
        setSummary('');
        setSummaryTitle(sectionTitle);
        setSummaryError(null);
        setIsLoadingSummary(true);
        setIsModalOpen(true);

        try {
            const contentToSummarize = sectionContents[language][sectionKey];
            const result = await summarizeText(contentToSummarize, language);
            setSummary(result);
        } catch (error) {
            console.error("Error summarizing content:", error);
            setSummaryError("Failed to generate summary. Please check your API key and try again.");
        } finally {
            setIsLoadingSummary(false);
        }
    };

    const handleOpenExtraCosts = (data: SKDCostData) => {
        setSelectedSkdCostData(data);
        setIsExtraCostsModalOpen(true);
    };

    const createMarkup = (htmlString: string) => {
        return { __html: htmlString };
    };

    return (
        <div className="min-h-screen text-slate-900 dark:text-slate-200 transition-colors duration-300">
            <Navbar
                language={language}
                setLanguage={setLanguage}
                theme={theme}
                toggleTheme={toggleTheme}
                t={t}
            />

            <main className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <header className="text-center mb-16 pt-8">
                    <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4" dangerouslySetInnerHTML={createMarkup(t('main_title'))} />
                    <p className="text-xl md:text-2xl font-medium text-slate-600 dark:text-slate-300" dangerouslySetInnerHTML={createMarkup(t('main_subtitle'))} />
                </header>
                
                <div className="space-y-16">
                    <SectionCard sectionKey="historia" title={t('sec1_title')} focusText={t('sec1_focus')} onSummarize={() => handleSummarize('historia', t('sec1_title'))} t={t}>
                        <div className="grid md:grid-cols-2 gap-8">
                            <div>
                                <h3 className="text-2xl font-semibold text-slate-700 dark:text-slate-200 mb-3" dangerouslySetInnerHTML={createMarkup(t('sec1_1_title'))} />
                                <ul className="list-disc pl-5 space-y-2 text-slate-600 dark:text-slate-300">
                                    <li dangerouslySetInnerHTML={createMarkup(t('sec1_1_li1'))} />
                                    <li dangerouslySetInnerHTML={createMarkup(t('sec1_1_li2'))} />
                                    <li dangerouslySetInnerHTML={createMarkup(t('sec1_1_li3'))} />
                                </ul>
                            </div>
                            <div className="bg-orange-50 dark:bg-orange-900/50 p-6 rounded-lg border-l-4 border-orange-500">
                                <h3 className="text-2xl font-semibold text-slate-700 dark:text-slate-200 mb-3" dangerouslySetInnerHTML={createMarkup(t('sec1_2_title'))} />
                                <p className="text-slate-600 dark:text-slate-400 mb-4" dangerouslySetInnerHTML={createMarkup(t('sec1_2_p'))} />
                                <ul className="space-y-2 font-medium">
                                    <li className="text-green-600 dark:text-green-400" dangerouslySetInnerHTML={createMarkup(t('sec1_2_li1'))} />
                                    <li className="text-red-600 dark:text-red-400" dangerouslySetInnerHTML={createMarkup(t('sec1_2_li2'))} />
                                    <li className="text-orange-600 dark:text-orange-400" dangerouslySetInnerHTML={createMarkup(t('sec1_2_li3'))} />
                                </ul>
                            </div>
                        </div>
                    </SectionCard>

                    <SectionCard sectionKey="eficiencia" title={t('sec2_title')} focusText={t('sec2_focus')} onSummarize={() => handleSummarize('eficiencia', t('sec2_title'))} t={t}>
                         <div className="grid md:grid-cols-2 gap-8">
                            <div className="p-6 rounded-lg border-l-4 border-green-500 bg-green-50 dark:bg-green-900/50 shadow-md">
                                <h3 className="text-2xl font-semibold text-slate-700 dark:text-slate-200 mb-3" dangerouslySetInnerHTML={createMarkup(t('sec2_1_title'))}/>
                                <ul className="list-disc pl-5 space-y-2 text-slate-700 dark:text-slate-300">
                                    <li dangerouslySetInnerHTML={createMarkup(t('sec2_1_li1'))}/>
                                    <li dangerouslySetInnerHTML={createMarkup(t('sec2_1_li2'))}/>
                                    <li dangerouslySetInnerHTML={createMarkup(t('sec2_1_li3'))}/>
                                </ul>
                            </div>
                            <div className="p-6 rounded-lg border-l-4 border-gray-400 bg-gray-50 dark:bg-gray-800/50 shadow-md">
                                <h3 className="text-2xl font-semibold text-slate-700 dark:text-slate-200 mb-3" dangerouslySetInnerHTML={createMarkup(t('sec2_2_title'))}/>
                                <ul className="list-disc pl-5 space-y-2 text-slate-700 dark:text-slate-300">
                                    <li dangerouslySetInnerHTML={createMarkup(t('sec2_2_li1'))}/>
                                    <li dangerouslySetInnerHTML={createMarkup(t('sec2_2_li2'))}/>
                                    <li dangerouslySetInnerHTML={createMarkup(t('sec2_2_li3'))}/>
                                    <li dangerouslySetInnerHTML={createMarkup(t('sec2_2_li4'))}/>
                                </ul>
                            </div>
                        </div>
                        <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-700">
                           <h4 className="text-xl font-semibold text-slate-700 dark:text-slate-200 mb-4" dangerouslySetInnerHTML={createMarkup(t('sec2_gallery_title'))} />
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                                <ImageUploadCard onFilesSelected={handleImageUpload} t={t} />
                                {galleryImages.map((image) => (
                                    <button 
                                        key={image.src}
                                        onClick={() => setSelectedImage(image)}
                                        className="block rounded-lg overflow-hidden shadow-md hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
                                        aria-label={`View image: ${image.alt}`}
                                    >
                                        <img src={image.src} alt={image.alt} className="w-full h-32 object-cover" loading="lazy" />
                                    </button>
                                ))}
                            </div>
                        </div>
                    </SectionCard>

                     <SectionCard sectionKey="custo" title={t('sec3_title')} focusText={t('sec3_focus')} onSummarize={() => handleSummarize('custo', t('sec3_title'))} t={t}>
                        <div className="mb-12">
                            <div className="grid md:grid-cols-2 gap-8 mb-12">
                                <QuotaCard title={t('quota_ev_title')} data={t('quota_ev_data')} t={t} />
                                <QuotaCard title={t('quota_phev_title')} data={t('quota_phev_data')} t={t} />
                            </div>
                            <div className="p-6 bg-white dark:bg-slate-800/50 rounded-lg shadow-lg ring-1 ring-slate-200 dark:ring-slate-700">
                                <div className="text-center mb-8">
                                    <h3 className="text-2xl font-semibold text-slate-700 dark:text-slate-200"
                                        dangerouslySetInnerHTML={createMarkup(t('quota_viz_title'))} />
                                </div>
                                <div className="grid md:grid-cols-2 gap-8">
                                    <DonutChart title={t('quota_ev_title')} percentage={(t('quota_ev_data') as QuotaData).percentage} t={t} />
                                    <DonutChart title={t('quota_phev_title')} percentage={(t('quota_phev_data') as QuotaData).percentage} t={t} />
                                </div>
                            </div>
                        </div>

                        <div className="mb-12 pt-8 border-t border-slate-200 dark:border-slate-700">
                            <h3 className="text-2xl font-semibold text-slate-700 dark:text-slate-200 mb-4" dangerouslySetInnerHTML={createMarkup(t('arrival_title'))}/>
                            <div className="mb-6 flex flex-wrap gap-4 items-center">
                                <p className="font-semibold text-slate-600 dark:text-slate-300" dangerouslySetInnerHTML={createMarkup(t('arrival_tax_info_title'))} />
                                <div className="flex gap-4">
                                    <div className="bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-200 text-sm font-medium px-3 py-1 rounded-full" dangerouslySetInnerHTML={createMarkup(t('arrival_tax_info_ev'))} />
                                    <div className="bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200 text-sm font-medium px-3 py-1 rounded-full" dangerouslySetInnerHTML={createMarkup(t('arrival_tax_info_phev'))} />
                                </div>
                            </div>
                            <div className="flex gap-4 pb-4 -mx-4 px-4 overflow-x-auto">
                                {(t('arrivals_data') as ArrivalCardData[]).map((cardData, index) => (
                                    <ArrivalCard key={index} data={cardData} t={t} />
                                ))}
                            </div>
                        </div>

                        <div className="space-y-8">
                            <div>
                                <h3 className="text-2xl font-semibold text-slate-700 dark:text-slate-200 mb-3" dangerouslySetInnerHTML={createMarkup(t('sec3_1_title'))}/>
                                <ul className="list-disc pl-5 space-y-2 mb-8 text-slate-700 dark:text-slate-300">
                                    <li className="font-bold text-red-600 dark:text-red-400" dangerouslySetInnerHTML={createMarkup(t('sec3_1_li1'))}/>
                                    <li dangerouslySetInnerHTML={createMarkup(t('sec3_1_li2'))}/>
                                </ul>
                            </div>
                             <div>
                                <h3 className="text-2xl font-semibold text-slate-700 dark:text-slate-200 mb-4" dangerouslySetInnerHTML={createMarkup(t('sec3_2_title'))}/>
                                <InteractiveTable
                                    headers={t('table3_headers')}
                                    data={t('table3_data')}
                                    initialSortKey="risk"
                                />
                            </div>
                        </div>
                    </SectionCard>
                    
                     <SectionCard sectionKey="skd_costs" title={t('sec4_title')} focusText={t('sec4_focus')} onSummarize={() => handleSummarize('skd_costs', t('sec4_title'))} t={t}>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {(t('skd_costs_data') as SKDCostData[]).map(data => (
                                <SKDCostCard 
                                    key={data.model} 
                                    data={data} 
                                    t={t}
                                />
                            ))}
                        </div>
                    </SectionCard>

                     <SectionCard sectionKey="cenario" title={t('sec5_title')} focusText={t('sec5_focus')} onSummarize={() => handleSummarize('cenario', t('sec5_title'))} t={t}>
                        <div className="space-y-8">
                            <div className="mt-12">
                                <h3 className="text-2xl font-semibold text-slate-700 dark:text-slate-200 mb-6 text-center" dangerouslySetInnerHTML={createMarkup(t('sec5_demurrage_title'))}/>
                                
                                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
                                    {(t('demurrage_summary_cards') as DemurrageSummary[]).map((card, index) => (
                                        <DemurrageSummaryCard key={index} {...card} />
                                    ))}
                                </div>

                                <div className="flex flex-row gap-4 overflow-x-auto pb-4">
                                    {(t('demurrage_columns') as ContainerColumnData[]).map((column, index) => (
                                        <ContainerColumn key={index} column={column} t={t} />
                                    ))}
                                </div>
                            </div>

                            <div className="pt-8 border-t border-slate-200 dark:border-slate-700">
                                <h3 className="text-2xl font-semibold text-slate-700 dark:text-slate-200 mb-4" dangerouslySetInnerHTML={createMarkup(t('sec5_1_title'))}/>
                                <InteractiveTable 
                                    headers={t('table5_1_headers')}
                                    data={t('table5_1_data')}
                                    initialSortKey="front"
                                />
                            </div>

                            <div>
                                <h3 className="text-2xl font-semibold text-slate-700 dark:text-slate-200 mb-3" dangerouslySetInnerHTML={createMarkup(t('sec5_2_title'))}/>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li dangerouslySetInnerHTML={createMarkup(t('sec5_2_li1'))}/>
                                    <li dangerouslySetInnerHTML={createMarkup(t('sec5_2_li2'))}/>
                                    <li dangerouslySetInnerHTML={createMarkup(t('sec5_2_li3'))}/>
                                </ul>
                            </div>

                            <div>
                                <h3 className="text-2xl font-semibold text-slate-700 dark:text-slate-200 mb-4" dangerouslySetInnerHTML={createMarkup(t('sec5_3_title'))}/>
                                <InteractiveTable 
                                    headers={t('table5_3_headers')}
                                    data={t('table5_3_data')}
                                    initialSortKey="kpi"
                                />
                            </div>
                        </div>
                    </SectionCard>
                    
                    <SectionCard sectionKey="analise" title={t('sec6_title')} focusText={t('sec6_focus')} onSummarize={() => handleSummarize('analise', t('sec6_title'))} t={t}>
                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="p-6 bg-green-50 dark:bg-green-900/50 rounded-lg border-l-4 border-green-500">
                                <h3 className="text-xl font-bold text-green-800 dark:text-green-300 mb-4" dangerouslySetInnerHTML={createMarkup(t('sec6_internal_title'))}/>
                                <div className="space-y-4">
                                    <div className="flex items-start gap-3">
                                        <ShieldCheckIcon className="w-8 h-8 text-green-500 dark:text-green-400 flex-shrink-0 mt-1"/>
                                        <div>
                                            <p className="font-semibold text-slate-800 dark:text-green-200" dangerouslySetInnerHTML={createMarkup(t('sec6_item_demurrage_title'))} />
                                            <p className="text-sm text-slate-600 dark:text-slate-300" dangerouslySetInnerHTML={createMarkup(t('sec6_item_demurrage_desc'))} />
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <CalendarDaysIcon className="w-8 h-8 text-green-500 dark:text-green-400 flex-shrink-0 mt-1"/>
                                        <div>
                                            <p className="font-semibold text-slate-800 dark:text-green-200" dangerouslySetInnerHTML={createMarkup(t('sec6_item_negotiation_title'))} />
                                            <p className="text-sm text-slate-600 dark:text-slate-300" dangerouslySetInnerHTML={createMarkup(t('sec6_item_negotiation_desc'))} />
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <WarehouseIcon className="w-8 h-8 text-green-500 dark:text-green-400 flex-shrink-0 mt-1"/>
                                        <div>
                                            <p className="font-semibold text-slate-800 dark:text-green-200" dangerouslySetInnerHTML={createMarkup(t('sec6_item_buffer_title'))} />
                                            <p className="text-sm text-slate-600 dark:text-slate-300" dangerouslySetInnerHTML={createMarkup(t('sec6_item_buffer_desc'))} />
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <ClockIcon className="w-8 h-8 text-green-500 dark:text-green-400 flex-shrink-0 mt-1"/>
                                        <div>
                                            <p className="font-semibold text-slate-800 dark:text-green-200" dangerouslySetInnerHTML={createMarkup(t('sec6_item_hours_title'))} />
                                            <p className="text-sm text-slate-600 dark:text-slate-300" dangerouslySetInnerHTML={createMarkup(t('sec6_item_hours_desc'))} />
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <UsersIcon className="w-8 h-8 text-green-500 dark:text-green-400 flex-shrink-0 mt-1"/>
                                        <div>
                                            <p className="font-semibold text-slate-800 dark:text-green-200" dangerouslySetInnerHTML={createMarkup(t('sec6_item_support_title'))} />
                                            <p className="text-sm text-slate-600 dark:text-slate-300" dangerouslySetInnerHTML={createMarkup(t('sec6_item_support_desc'))} />
                                        </div>
                                    </div>
                                     <div className="flex items-start gap-3">
                                        <TruckIcon className="w-8 h-8 text-green-500 dark:text-green-400 flex-shrink-0 mt-1"/>
                                        <div>
                                            <p className="font-semibold text-slate-800 dark:text-green-200" dangerouslySetInnerHTML={createMarkup(t('sec6_item_unloading_title'))} />
                                            <p className="text-sm text-slate-600 dark:text-slate-300" dangerouslySetInnerHTML={createMarkup(t('sec6_item_unloading_desc'))} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="p-6 bg-red-50 dark:bg-red-900/50 rounded-lg border-l-4 border-red-500">
                                <h3 className="text-xl font-bold text-red-800 dark:text-red-300 mb-4" dangerouslySetInnerHTML={createMarkup(t('sec6_external_title'))}/>
                                <ul className="space-y-3">
                                    <li className="flex items-center gap-3 text-slate-800 dark:text-red-200"><XCircleIcon className="w-6 h-6 text-red-500 dark:text-red-400"/> {t('sec6_ext_item1')}</li>
                                    <li className="flex items-center gap-3 text-slate-800 dark:text-red-200"><XCircleIcon className="w-6 h-6 text-red-500 dark:text-red-400"/> {t('sec6_ext_item2')}</li>
                                    <li className="flex items-center gap-3 font-bold text-slate-800 dark:text-red-200"><XCircleIcon className="w-6 h-6 text-red-500 dark:text-red-400"/> {t('sec6_ext_item3')}</li>
                                    <li className="flex items-center gap-3 text-slate-800 dark:text-red-200"><XCircleIcon className="w-6 h-6 text-red-500 dark:text-red-400"/> {t('sec6_ext_item4')}</li>
                                </ul>
                            </div>
                        </div>

                        <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-700 text-center">
                            <h3 className="text-2xl font-semibold mb-4 text-slate-800 dark:text-orange-200" dangerouslySetInnerHTML={createMarkup(t('sec6_1_title'))}/>
                            <p className="text-lg md:text-xl font-medium text-slate-600 dark:text-slate-300 max-w-4xl mx-auto" dangerouslySetInnerHTML={createMarkup(t('sec6_p1'))}/>
                            <p className="text-lg md:text-xl mt-4 font-bold text-red-600 dark:text-red-300" dangerouslySetInnerHTML={createMarkup(t('sec6_p2'))}/>
                            <p className="text-xl md:text-2xl mt-2 text-slate-800 dark:text-slate-100 max-w-4xl mx-auto" dangerouslySetInnerHTML={createMarkup(t('sec6_p3'))}/>
                        </div>
                    </SectionCard>

                     <SectionCard sectionKey="solucoes" title={t('sec7_title')} focusText={t('sec7_focus')} onSummarize={() => handleSummarize('solucoes', t('sec7_title'))} t={t}>
                        <div className="space-y-8">
                            <div className="p-6 bg-blue-50 dark:bg-blue-900/50 rounded-lg border-l-8 border-blue-600 shadow-md">
                                <h3 className="text-2xl font-bold text-blue-800 dark:text-blue-200 mb-3" dangerouslySetInnerHTML={createMarkup(t('sec7_a_title'))}/>
                                <ul className="list-disc pl-5 space-y-2 text-gray-700 dark:text-gray-300">
                                    <li dangerouslySetInnerHTML={createMarkup(t('sec7_a_li1'))}/>
                                    <li dangerouslySetInnerHTML={createMarkup(t('sec7_a_li2'))}/>
                                    <li dangerouslySetInnerHTML={createMarkup(t('sec7_a_li3'))}/>
                                </ul>
                            </div>
                             <div className="p-6 bg-red-50 dark:bg-red-900/50 rounded-lg border-l-8 border-red-600 shadow-md">
                                <h3 className="text-2xl font-bold text-red-800 dark:text-red-200 mb-3" dangerouslySetInnerHTML={createMarkup(t('sec7_b_title'))}/>
                                <ul className="list-disc pl-5 space-y-2 text-gray-700 dark:text-gray-300">
                                    <li dangerouslySetInnerHTML={createMarkup(t('sec7_b_li1'))}/>
                                    <li dangerouslySetInnerHTML={createMarkup(t('sec7_b_li2'))}/>
                                </ul>
                            </div>
                            <div className="p-6 bg-green-50 dark:bg-green-900/50 rounded-lg border-l-8 border-green-600 shadow-md">
                                <h3 className="text-2xl font-bold text-green-800 dark:text-green-200 mb-3" dangerouslySetInnerHTML={createMarkup(t('sec7_c_title'))}/>
                                <ul className="list-disc pl-5 space-y-2 text-gray-700 dark:text-gray-300">
                                    <li dangerouslySetInnerHTML={createMarkup(t('sec7_c_li1'))}/>
                                    <li dangerouslySetInnerHTML={createMarkup(t('sec7_c_li2'))}/>
                                    <li dangerouslySetInnerHTML={createMarkup(t('sec7_c_li3'))}/>
                                </ul>
                            </div>
                        </div>
                    </SectionCard>
                    
                    <SectionCard sectionKey="proximos_passos" title={t('sec8_title')} focusText={t('sec8_focus')} onSummarize={() => handleSummarize('proximos_passos', t('sec8_title'))} t={t}>
                        <p className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-6" dangerouslySetInnerHTML={createMarkup(t('sec8_p'))}/>
                        <ol className="list-decimal pl-5 space-y-4 text-gray-800 dark:text-gray-300 text-lg">
                            <li className="font-bold text-red-700 dark:text-red-400" dangerouslySetInnerHTML={createMarkup(t('sec8_li1'))}/>
                            <li className="font-bold text-orange-700 dark:text-orange-400" dangerouslySetInnerHTML={createMarkup(t('sec8_li2'))}/>
                            <li className="font-bold text-orange-700 dark:text-orange-400" dangerouslySetInnerHTML={createMarkup(t('sec8_li4'))}/>
                            <li className="font-bold text-green-700 dark:text-green-400" dangerouslySetInnerHTML={createMarkup(t('sec8_li3'))}/>
                        </ol>
                    </SectionCard>
                </div>
            </main>
            
            <footer className="bg-gradient-to-r from-orange-500 to-yellow-400 text-white mt-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-20">
                    <p 
                        className="text-xl md:text-2xl font-extrabold italic tracking-wider [text-shadow:1px_1px_3px_rgba(0,0,0,0.6)]"
                        dangerouslySetInnerHTML={createMarkup(t('footer_slogan'))} 
                    />
                    <FooterLogo className="w-12 h-12 text-white/60" />
                </div>
            </footer>

            <GeminiSummaryModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={summaryTitle}
                summary={summary}
                isLoading={isLoadingSummary}
                error={summaryError}
            />

            <ImageModal
                src={selectedImage?.src ?? null}
                alt={selectedImage?.alt ?? null}
                onClose={() => setSelectedImage(null)}
            />

            <ExtraCostsModal
                isOpen={isExtraCostsModalOpen}
                onClose={() => setIsExtraCostsModalOpen(false)}
                modelName={selectedSkdCostData?.model || ''}
                extraCosts={
                    selectedSkdCostData?.extraCostsBreakdown.map(item => ({
                        label: t(item.labelKey),
                        value: item.value
                    })) || []
                }
                totalExtraCost={
                    selectedSkdCostData?.costBreakdown.find(i => i.labelKey === 'custos_extras')?.value || 0
                }
                t={t}
            />

        </div>
    );
};

export default App;