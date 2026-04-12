import apiClient from "../../../infrastructure/http/client";
import type { AuthResponse } from "./types";
import type { LoginDTO } from "./types";

export const loginUser = async (data: LoginDTO): Promise<AuthResponse> => {
  return apiClient.post("/auth/login", data) as Promise<AuthResponse>;
};
