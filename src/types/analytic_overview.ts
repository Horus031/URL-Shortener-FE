type Browser = {
    browser: string;
    clicks: number;
    percentage: number;
}

type TopLinks = {
    shortCode: string;
    clicks: 2;
}

export type AnalyticsOverview = {
    totalClicks: number;
    totalLinks: number;
    totalUsers: number;
    browsers : Browser[];
    topLinks: TopLinks[];
}