export type Language = 'pt-BR' | 'en-US' | 'zh-CN';

export interface TableHeader {
    key: string;
    label: string;
    sortable?: boolean;
}

export interface TableRow {
    [key:string]: string;
}

export interface ImageInfo {
    src: string;
    alt: string;
}

export interface QuotaData {
    total: string;
    used_usd: string;
    used_vehicles: string;
    released: string;
    not_released: string;
    balance: string;
    footer_value: string;
    footer_count: string;
    percentage: number;
}

export interface DemurrageSummary {
    title: string;
    value: string;
    description: string;
    color: 'red' | 'amber' | 'yellow' | 'green' | 'slate';
}

export interface ContainerInfo {
    id: string;
    po: string;
    vessel: string;
    deadline: string;
    status: string;
    daysLeft: number;
}

export interface ContainerColumnData {
    title: string;
    containers: ContainerInfo[];
    color: 'red' | 'orange' | 'yellow' | 'green' | 'purple';
}

export interface ArrivalCardData {
    month: string;
    type: 'EV' | 'PHEV';
    orders: number;
    value: string;
    vehicles: number;
}


export interface CostBreakdownItem {
    labelKey: string;
    value: number;
    color: string;
}

export interface ExtraCostItem {
    labelKey: string;
    value: number;
}

export interface SKDCostData {
    model: string;
    vehicleCount: number;
    costPerUnit: number;
    totalCost: number;
    fobPercentage: number;
    costBreakdown: CostBreakdownItem[];
    analysisKey: string;
    extraCostsBreakdown: ExtraCostItem[];
}

export type TranslationValue = string | TableHeader[] | TableRow[] | ImageInfo[] | QuotaData | DemurrageSummary[] | ContainerColumnData[] | ArrivalCardData[] | SKDCostData[];

export type Translations = {
    [lang in Language]: {
        [key: string]: TranslationValue;
    };
};

export type SectionKey = 'historia' | 'eficiencia' | 'custo' | 'skd_costs' | 'cenario' | 'analise' | 'solucoes' | 'proximos_passos';

export type SectionContent = {
    [lang in Language]: {
        [key in SectionKey]: string;
    }
}