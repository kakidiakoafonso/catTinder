import { QueryClient } from "@tanstack/react-query";
import axios from "axios";
const catAPIKey =
  "live_yWGiv9oKXiQgJBmbbS0uKABJbV3sGlOUPwdIDDeROTXeRMenXrDYv8TjhGRSAk6N";
const baseURL = "https://api.thecatapi.com/v1";
export const axiosInstance = axios.create({
  baseURL,
  headers: {
    "x-api-key": catAPIKey,
  },
});

export const queryClient = new QueryClient();
