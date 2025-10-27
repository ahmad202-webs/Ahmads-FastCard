import axios from "axios";

export function GetToken() {
  return localStorage.getItem("Token");
}

export function SaveToken(token) {
  localStorage.setItem("Token", token);
}

export const baseApi = "https://store-api.softclub.tj";

export const token = localStorage.getItem("Token");

export const MyAxios = axios.create({
  baseURL: baseApi,
}); 

MyAxios.interceptors.request.use(
  (config) => {
    const token = GetToken();
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);
