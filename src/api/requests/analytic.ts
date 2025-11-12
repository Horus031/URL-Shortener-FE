import type { AnalyticsOverview } from "@/types/analytic_overview";
import api from "../apiRequest";

export const getAnalyticsOverview = async (): Promise<AnalyticsOverview> => {
    const response = await api.get<AnalyticsOverview>("/analytics/overviews");
    return response.data;
};