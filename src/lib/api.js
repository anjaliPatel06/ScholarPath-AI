import axios from "axios";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8001";

const AUTH_SKIP_REFRESH_PATHS = [
  "/api/v1/auth/login",
  "/api/v1/auth/register",
  "/api/v1/auth/refresh",
  "/api/v1/auth/logout",
];

let accessTokenRef = null;
let tokenRefreshedHandler = null;
let authFailureHandler = null;
let refreshInFlight = null;

export function setApiAccessToken(token) {
  accessTokenRef = token || null;
}

export function getApiAccessToken() {
  return accessTokenRef;
}

export function registerApiAuthHandlers({ onTokenRefreshed, onAuthFailure }) {
  tokenRefreshedHandler = onTokenRefreshed || null;
  authFailureHandler = onAuthFailure || null;
}

export function extractApiErrorMessage(
  error,
  fallback = "Something went wrong. Please try again."
) {
  const detail = error?.response?.data?.detail;
  if (typeof detail === "string" && detail.trim()) {
    return detail;
  }
  if (Array.isArray(detail) && detail.length > 0) {
    const first = detail[0];
    if (typeof first?.msg === "string") {
      return first.msg;
    }
  }
  if (typeof error?.message === "string" && error.message.trim()) {
    if (error.message === "Network Error") {
      return "Unable to connect to the server. Please verify the backend is running.";
    }
    return error.message;
  }
  return fallback;
}

export const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

export function requestRefreshToken() {
  if (!refreshInFlight) {
    refreshInFlight = api
      .post("/api/v1/auth/refresh")
      .then((response) => {
        const nextToken = response.data?.access_token || null;
        setApiAccessToken(nextToken);
        if (typeof tokenRefreshedHandler === "function") {
          tokenRefreshedHandler(response.data);
        }
        return response.data;
      })
      .finally(() => {
        refreshInFlight = null;
      });
  }
  return refreshInFlight;
}

api.interceptors.request.use(
  (config) => {
    const url = config.url || "";
    const isPublicOrRefresh = AUTH_SKIP_REFRESH_PATHS.some((path) =>
      url.includes(path)
    );

    if (!isPublicOrRefresh && accessTokenRef) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${accessTokenRef}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error?.config;
    const statusCode = error?.response?.status;
    const url = originalRequest?.url || "";

    const shouldSkipRefresh = AUTH_SKIP_REFRESH_PATHS.some((path) =>
      url.includes(path)
    );

    if (
      statusCode === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !shouldSkipRefresh
    ) {
      originalRequest._retry = true;

      try {
        const refreshData = await requestRefreshToken();
        const nextToken = refreshData?.access_token;
        if (!nextToken) {
          throw new Error("Missing access token in refresh response");
        }

        originalRequest.headers = originalRequest.headers || {};
        originalRequest.headers.Authorization = `Bearer ${nextToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        setApiAccessToken(null);
        if (typeof authFailureHandler === "function") {
          authFailureHandler();
        }
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
