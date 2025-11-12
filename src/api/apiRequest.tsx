import type { User } from "@/types/user";
import axios, { type AxiosRequestConfig, type AxiosResponse } from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_GATEWAY, 
  timeout: 10000,
});

// Optional: Add token automatically
api.interceptors.request.use(
  (config) => {
    const storedUser: User = JSON.parse(localStorage.getItem("user") ?? "null");
    const token = storedUser.accessToken;
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Optional: Global response handler
api.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error) => {
    // Handle refresh token logic here if needed
    return Promise.reject(error);
  }
);

export async function apiRequest<T>(
  url: string,
  options?: AxiosRequestConfig
): Promise<T> {
  const response = await api(url, options);
  return response.data as T;
}

export default api;
