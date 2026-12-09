
import axios, {
  AxiosError,
  InternalAxiosRequestConfig,
} from "axios";
import { tokenManager } from "@/features/auth/tokenManager";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

if (!API_BASE_URL) {
  throw new Error("API base URL is missing");
}


const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  withCredentials: true,
  headers: {
    Accept: "application/json",
  },
});

// Separate client: refresh requests must not enter
// the main Axios response interceptor again.
const refreshClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  withCredentials: true,
  headers: {
    Accept: "application/json",
  },
});

type RefreshResponse = {
  success: boolean;
  payload: {
    accessToken: string;
    user: {
      id: string;
      name: string;
      email: string;
      role: "student" | "recruiter" | "admin";
      status: "active" | "blocked";
    };
  };
};

type RefreshPayload = RefreshResponse["payload"];

let refreshPromise: Promise<RefreshPayload> | null = null;

export function refreshSession(): Promise<RefreshPayload> {
  if (!refreshPromise) {
    const requestRefresh = () =>
      refreshClient.post<RefreshResponse>("/auth/refresh");
    const refreshRequest =
      typeof navigator !== "undefined" && navigator.locks
        ? navigator.locks
            .request("pms-refresh-token", requestRefresh)
            .then((response) => response)
        : requestRefresh();

    refreshPromise = refreshRequest
      .then(({ data }) => {
        if (!data.success || !data.payload?.accessToken) {
          throw new Error("Unable to restore session");
        }

        tokenManager.setAccessToken(data.payload.accessToken);

        return data.payload;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
}

axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = tokenManager.getAccessToken();

    if (token) {
      config.headers.set("Authorization", `Bearer ${token}`);
    }

    return config;
  },

  (error: AxiosError) => Promise.reject(error),
);


axiosInstance.interceptors.response.use(
  (response) => response,

  async (error: AxiosError) => {
    const originalRequest = error.config;

    if (!originalRequest || error.response?.status !== 401) {
      return Promise.reject(error);
    }

    const requestUrl = originalRequest.url ?? "";

    const isAuthEndpoint =
      requestUrl.includes("/auth/login") ||
      requestUrl.includes("/auth/refresh") ||
      requestUrl.includes("/auth/logout");

    if (isAuthEndpoint) {
      return Promise.reject(error);
    }

    if (originalRequest._retry) {
      tokenManager.clearAccessToken();

      if (typeof window !== "undefined") {
        window.dispatchEvent(new Event("auth:session-expired"));
      }

      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      const refreshedSession = await refreshSession();

      originalRequest.headers.set(
        "Authorization",
        `Bearer ${refreshedSession.accessToken}`,
      );

      return axiosInstance(originalRequest);
    } catch (refreshError) {
      tokenManager.clearAccessToken();

      if (typeof window !== "undefined") {
        window.dispatchEvent(new Event("auth:session-expired"));
      }

      return Promise.reject(refreshError);
    }
  },
);

export default axiosInstance;
