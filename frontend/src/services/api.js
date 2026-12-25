import axios from "axios";

const baseURL =
  process.env.REACT_APP_API_URL && process.env.REACT_APP_API_URL !== "undefined"
    ? process.env.REACT_APP_API_URL
    : "https://product-based.errorr990551.workers.dev/api";

const api = axios.create({
  baseURL,
  timeout: 30000,
});

// Resumes and photos can take a while on a slow phone connection
export const UPLOAD_TIMEOUT = { timeout: 120000 };

export default api;
