import type { User } from "@/types/user";
import api from "../apiRequest";

export const login = async (email: string, password: string): Promise<User> => {
    const response = await api.post<User>("/auth/login", { email, password }); 
    return response.data;
};

export const register = async (firstName: string, lastName: string, email: string, password: string, phoneNumber: string): Promise<User> => {
    const response = await api.post<User>("/auth/register", { firstName, lastName, email, password, phoneNumber }); 
    return response.data;
};

export const refresh = async (refreshToken: string): Promise<string> => {
    const response = await api.post<string>("/auth/refresh", { refreshToken }); 
    return response.data;
};