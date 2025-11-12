export type User = {
    accessToken: string;
    refreshToken: string;
    userId: string;
    email: string;
    firstName: string;
    lastName: string;
    roles: string[];
    expiresIn: number;
}

export type UserInfo = {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber: string;
}