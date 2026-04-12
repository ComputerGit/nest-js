import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useLocation, useNavigate } from "react-router-dom";
import { loginUser } from "./api";
import type { LoginDTO } from "./types";
import { AUTH_QUERY_KEY } from "../session/useCurrentUser";

const getDefaultRoute = (role: string) =>
  role.toUpperCase() === "ADMIN" ? "/admin" : "/workspace";

export const useLogin = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as { from?: { pathname?: string } } | null;

  return useMutation({
    mutationFn: (data: LoginDTO) => loginUser(data),
    onSuccess: (data) => {
      queryClient.setQueryData(AUTH_QUERY_KEY, data.user);

      const destination =
        state?.from?.pathname || getDefaultRoute(data.user.role);
      navigate(destination, { replace: true });
    },
    onError: (error) => {
      console.error("Login Failed", error);
    },
  });
};
