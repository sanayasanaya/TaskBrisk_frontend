import axios from "axios";

const BASE_URL = "http://127.0.0.1:8000"; 
const api = axios.create({
  baseURL: BASE_URL,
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
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/";
    }
    return Promise.reject(error);
  }
);

export const apiPost = async (url, data) => {
  try {
    const res = await api.post(url, data);
    return { ok: true, data: res.data };
  } catch (err) {
    return {
      ok: false,
      data: err.response?.data || { error: "Something went wrong" },
    };
  }
};

export const apiGet = async (url) => {
  try {
    const res = await api.get(url);
    return { ok: true, data: res.data };
  } catch (err) {
    return {
      ok: false,
      data: err.response?.data || { error: "Something went wrong" },
    };
  }
};

export const HOME_API = async (body) => {
  return apiGet("/api/member/home/");  
};