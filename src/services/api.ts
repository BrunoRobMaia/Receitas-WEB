import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const rotasPublicas = ["/api/login", "/api/usuario/registrar"];
    const isRotaPublica = rotasPublicas.some((rota) =>
      error.config?.url?.includes(rota),
    );

    if (error.response?.status === 401 && !isRotaPublica) {
      localStorage.removeItem("token");
      localStorage.removeItem("usuario");
      window.location.href = "/login";
    }

    return Promise.reject(error);
  },
);

export default api;
