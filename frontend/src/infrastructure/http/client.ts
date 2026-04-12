import axios from "axios";
import type { AxiosInstance } from "axios";
import type { AxiosRequestConfig } from "axios";
import type { AxiosResponse } from "axios";
import { API_BASE_URL } from "../config/env";

export type ApiError = Error & {
  status?: number;
  details?: unknown;
};

// 1. Base Configuration
const config: AxiosRequestConfig = {
  baseURL: API_BASE_URL || "http://localhost:3000/api/v1",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
  withCredentials: true,
};

// 2. Create Instance
const apiClient: AxiosInstance = axios.create(config);

const getErrorMessage = (message: unknown) => {
  if (typeof message === "string") {
    return message;
  }

  if (Array.isArray(message)) {
    return message.join(", ");
  }

  return "Something went wrong";
};

apiClient.interceptors.response.use(
  (response: AxiosResponse) => response.data, // Return data directly
  (error) => {
    const apiError = new Error(
      getErrorMessage(error.response?.data?.message),
    ) as ApiError;

    apiError.status = error.response?.status;
    apiError.details = error.response?.data;

    return Promise.reject(apiError);
  },
);

export default apiClient;
