import axios from "axios";

const http = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:8080",
    headers: { "Content-Type": "application/json" }
});

// Attach token to every request except login/register
http.interceptors.request.use((config) => {
    const isAuthRoute = config.url.includes("/login") || config.url.includes("/registration");
    const token = localStorage.getItem("token");
    if (token && !isAuthRoute) {
        config.headers.Authorization = "Bearer " + token;
    }
    return config;
});

// On 401/403: clear session and redirect to login with a message
http.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && (error.response.status === 401 || error.response.status === 403)) {
            // Only redirect if we had a token (avoid loops on the login page itself)
            if (localStorage.getItem("token")) {
                localStorage.clear();
                // Only redirect if we're not already on the login page
                if (!window.location.pathname.includes("/") || window.location.pathname !== "/") {
                    window.location.href = "/?sessionExpired=1";
                }
            }
        }
        return Promise.reject(error);
    }
);

export default http;
