import axios from "axios";

const instance = axios.create({
  baseURL: "http://localhost:5000/api", // backend base URL
});

// Attach JWT token to every request if user is logged in
instance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default instance;
