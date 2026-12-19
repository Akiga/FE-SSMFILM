import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

const AUTH_ERROR_CODES = new Set([
  "TOKEN_EXPIRED",
  "TOKEN_INVALID",
  "USER_NOT_FOUND",
  "NO_TOKEN",
]);

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
    config._hasToken = true;
    config._token = token;
  } else {
    config._hasToken = false;
    config._token = null;
  }

  return config;
});

API.interceptors.response.use(
  (response) => response,

  (error) => {
    const status = error.response?.status;
    const code = error.response?.data?.code;
    const sentToken = error.config?._token;
    const currentToken = localStorage.getItem("token");

    console.log("API ERROR:", {
      url: error.config?.url,
      status,
      data: error.response?.data,
    });

    // Chỉ xóa phiên đăng nhập khi backend xác nhận token thật sự hết hạn/không hợp lệ
    // (không logout khi lỗi DB/mạng, và không ghi đè nếu user vừa đăng nhập lại bằng token mới)
    const isRealAuthFailure =
      status === 401 &&
      error.config?._hasToken &&
      sentToken === currentToken &&
      (!code || AUTH_ERROR_CODES.has(code));

    if (isRealAuthFailure) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.dispatchEvent(new Event("auth-changed"));

      if (
        !error.config?.skipAuthRedirect &&
        window.location.pathname !== "/login"
      ) {
        window.location.href = "/login";
      }
    }

    return Promise.reject(error);
  }
);

export default API;
