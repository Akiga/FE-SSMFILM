import API from "./api";

export const addHistory = (data) =>
  API.post("/history", data, { skipAuthRedirect: true });

export const getHistory = () => API.get("/history");

export const removeHistory = (slug) => API.delete(`/history/${slug}`);
