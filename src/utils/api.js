import axios from "axios";
import { getToken } from "./auth";

// ✅ Create Axios instance
const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api/", // Backend API root
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// ✅ Interceptor: Attach JWT token to protected routes
api.interceptors.request.use(
  (config) => {
    const token = getToken();

    // Public endpoints (no token required)
    const publicEndpoints = [
      "accounts/signup",
      "accounts/login",
      "books/",
      "books",
      "authors/",
      "authors",
    ];

    const isPublic = publicEndpoints.some((endpoint) =>
      config.url.includes(endpoint)
    );

    if (!isPublic && token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Allow form-data for file uploads (e.g., book cover images)
    if (config.data instanceof FormData) {
      config.headers["Content-Type"] = "multipart/form-data";
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// ✅ Interceptor: Handle global API errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const { status, data } = error.response;

      console.error("📡 API Error:", data || "Unknown server error");

      switch (status) {
        case 400:
          alert("⚠️ Bad Request — check your input.");
          break;
        case 401:
          alert("🔒 Unauthorized — please login again.");
          break;
        case 403:
          alert("🚫 Forbidden — admin access required.");
          break;
        case 404:
          alert("❓ Resource not found.");
          break;
        case 500:
          alert("💥 Server error — contact the backend team.");
          break;
        default:
          alert("Unexpected error occurred.");
      }
    } else {
      console.error("🌐 Network Error:", error.message);
      alert("Network error — check your internet connection.");
    }

    return Promise.reject(error);
  }
);

export default api;
