import axios from "axios";

const api = axios.create({
  baseURL: "/api",
});

// Automatically attach the JWT token (if present) to every request.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("oo_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// If a request comes back unauthorized, clear the stale token.
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem("oo_token");
      localStorage.removeItem("oo_user");
    }
    return Promise.reject(err);
  }
);

export default api;
