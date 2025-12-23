import { useMutation } from "@tanstack/react-query";
import { POST } from "./axiosInstance";
import { API_URL } from "../constants/coreUrl";

type loginPayload = {
  username: string;
  password: string;
};
type loginRes = {
  status: string;
  message: string;
  user_id: string;
  name: string;
  last_login: string;
};
export const useLogin = () =>
  useMutation({
    mutationFn: (payload: loginPayload) =>
      POST<loginRes>({
        url: API_URL.login,
        data: payload,
      }),
  });
