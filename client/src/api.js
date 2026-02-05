import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Attach headers globally
api.interceptors.request.use((config) => {
  config.headers["x-user-role"] = localStorage.getItem("userRole");
  config.headers["x-user-id"] = localStorage.getItem("userId");
  return config;
});

export default api;
