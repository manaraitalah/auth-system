import api from "../api/axios-config";

export const authService = {
  login: async (email: string, password: string) => {
    const res = await api.post("/auth/login", { email, password });
    return res.data;
  },

  logout: async () => {
    return api.post("/auth/logout");
  },

  getProfile: async () => {
    const res = await api.get("/auth/me");
    return res.data;
  },
};
