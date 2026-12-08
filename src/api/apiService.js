import axiosInstance from "./axiosInstance";

async function apiService(method, url, data) {
  return await axiosInstance({
    method,
    url,
    data,
  });
}

export default apiService;