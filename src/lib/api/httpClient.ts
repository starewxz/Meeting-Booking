import axios from "axios";
import {
  clearStoredAccessToken,
  getStoredAccessToken,
  notifyUnauthorizedResponse,
} from "./tokenStorage";

/**
 * Endpoints that are called before a session exists. A 401 from one of these
 * means "wrong credentials", not "your session expired" — it must not clear
 * tokens or trigger the global logout flow.
 */
const UNAUTHENTICATED_ENDPOINTS = ["/auth/login", "/auth/register"];

function isUnauthenticatedEndpoint(requestUrl: string | undefined): boolean {
  if (!requestUrl) return false;
  return UNAUTHENTICATED_ENDPOINTS.some((endpoint) => requestUrl.includes(endpoint));
}

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

apiClient.interceptors.request.use((config) => {
  const accessToken = getStoredAccessToken();
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    const isUnauthorized =
      axios.isAxiosError(error) && error.response?.status === 401;

    if (isUnauthorized && !isUnauthenticatedEndpoint(error.config?.url)) {
      clearStoredAccessToken();
      notifyUnauthorizedResponse();
    }

    return Promise.reject(error);
  },
);
