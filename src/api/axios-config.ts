import axios from "axios";
import { cookies } from "../utils/cookies";
import { error } from "console";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
  withCredentials: true,
});
api.interceptors.request.use((config) => {
  const token = cookies.get("access_token");
  if (token) config.headers.Authorization = `Bearer =${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const res = await api.post(
          "/auth/refresh",
          {},
          { withCredentials: true },
        );
        cookies.set("access_token", res.data.accessToken, 1); // 1 day
        originalRequest.headers.Authorization = `Bearer ${res.data.accessToken}`;
        return api(originalRequest);
      } catch (err) {
        cookies.remove("access_token");
        window.location.href = "/login";
      }
      return Promise.reject(error);
    }
  },
);

export default api;
