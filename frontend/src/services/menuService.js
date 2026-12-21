import api from "./api";

export const getMenuItems = () => api.get("/api/menu");

