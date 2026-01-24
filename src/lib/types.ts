export type TJobItem = {
    badgeLetters: string;
    company: string;
    daysAgo: number;
    id: number;
    relevanceScore: number;
    title: string;
};

export type TJobItemExpanded = TJobItem & {
    companyURL: string;
    coverImgURL: string;
    description: string;
    duration: string;
    location: string;
    qualifications: string[];
    relevanceScore: number;
    reviews: string[];
    salary: string;
};

export type TsortBy = 'relevant' | 'recent';

export type TPageDirection = 'previous' | 'next';
