type Link = {
    clickCount: number;
    createdAt: Date;
    originalUrl: string;
    shortCode: string;
}

export type LinkList = {
    links: Link[];
    totalCount: number;
}

export type ShortLinkResponse = {
    shortCode: string;
    shortUrl: string;
    originalUrl: string;
    message: string;
}