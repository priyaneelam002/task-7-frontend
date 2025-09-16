import axios from "axios";
import { getToken, setToken, clearToken } from "./auth";

const api = axios.create({
  baseURL: "http://localhost:8080/auth",
});

// Attach access token to each request
api.interceptors.request.use((config) => {
  const token = getToken("accessToken");
  if (token) {
    config.headers["Authorization"] = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 errors & refresh token
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Only retry once
    if (
      error.response &&
      error.response.status === 401 &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;
      try {
        const refreshToken = getToken("refreshToken");
        if (!refreshToken) throw new Error("No refresh token found");

        // Request new access token
        const res = await axios.post(
          "http://localhost:8080/auth/refresh-token",
          { refreshToken }
        );

        setToken("accessToken", res.data.accessToken);

        // Update header and retry original request
        originalRequest.headers["Authorization"] = `Bearer ${res.data.accessToken}`;
        return api(originalRequest);
      } catch (err) {
        clearToken();
        window.location.href = "/login";
        return Promise.reject(err);
      }
    }
    return Promise.reject(error);
  }
);

export default api;
