import type { UserInfo } from "@/types/user";
import api from "../apiRequest";

export const getAllUsers = async (): Promise<UserInfo[] | null> => {
    const response = await api.get<UserInfo[] | null>("/users"); 
    return response.data;
};