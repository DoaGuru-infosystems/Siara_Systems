import axios from "axios";

/** Fired when an authenticated admin request comes back 401 (session expired). */
export const AUTH_EXPIRED_EVENT = "siara:auth-expired";

const api = axios.create({
  baseURL: "/api",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// Endpoints where a 401 is an expected answer, not an expired session.
const AUTH_ENDPOINTS = ["/auth/login", "/auth/logout", "/auth/me"];

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    const url = error?.config?.url || "";
    const isAuthEndpoint = AUTH_ENDPOINTS.some((path) => url.includes(path));

    if (status === 401 && !isAuthEndpoint && typeof window !== "undefined") {
      window.dispatchEvent(new Event(AUTH_EXPIRED_EVENT));
    }
    return Promise.reject(error);
  }
);

export default api;
