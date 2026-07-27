import axios from "axios";
import { getToken } from "../services/tokenService";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

// Request Interceptor
api.interceptors.request.use(
    (config) => {

        const token = getToken();

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;

    },
    (error) => Promise.reject(error)
);

// Response Interceptor
api.interceptors.response.use(
    (response) => response,

    (error) => {

        const status = error.response?.status;
        const url = error.config?.url || "";

        // Redirect only for protected APIs
        if (
            status === 401 &&
            !url.startsWith("/api/auth")
        ) {

            localStorage.removeItem(
                import.meta.env.VITE_TOKEN_KEY
            );

            window.location.href = "/login";
        }

        return Promise.reject(error);
    }
);

export default api;