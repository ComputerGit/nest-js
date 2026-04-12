import apiClient from "../../../infrastructure/http/client";
import type { AuthUser } from "../login/types";

export interface CurrentUserResponse {
  user: AuthUser;
}

export interface LogoutResponse {
  message: string;
}

export const getCurrentUser = async (): Promise<CurrentUserResponse> => {
  return apiClient.get("/auth/me") as Promise<CurrentUserResponse>;
};

export const logoutUser = async (): Promise<LogoutResponse> => {
  return apiClient.post("/auth/logout") as Promise<LogoutResponse>;
};
