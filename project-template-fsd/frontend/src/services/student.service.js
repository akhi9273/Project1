const RAW_BASE =
  import.meta.env.VITE_API_BASE_URL ||
  "https://project1-backend-st89.onrender.com/api";

const API_BASE = RAW_BASE.replace(/\/+$/, "");
const API_URL = API_BASE.endsWith("/api")
  ? `${API_BASE}/students`
  : `${API_BASE}/api/students`;