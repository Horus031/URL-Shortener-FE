import type { LinkList, ShortLinkResponse } from "@/types/link";
import api from "../apiRequest";

export const getAllUrls = async (page: number, pageSize?: number, userId?: string): Promise<LinkList | null> => {
  const response = await api.get<LinkList | null>("/Url", {
    params: {
      page,
      pageSize,
      userId
    },
  });
  return response.data;
}

export const createUrlForUser = async (originalUrl: string, customCode?: string, userId: string = ""): Promise<ShortLinkResponse | null> => {
  const response = await api.post<ShortLinkResponse | null>("/Url", { originalUrl, customCode, userId });
  return response.data;
};

export const createUrlForVisitor = async (originalUrl: string): Promise<ShortLinkResponse | null> => {
  const response = await api.post<ShortLinkResponse | null>("/Url", { originalUrl });
  return response.data;
};
