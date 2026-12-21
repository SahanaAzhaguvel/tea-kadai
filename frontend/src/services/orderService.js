import api from "./api";

export const createOrder = (data) => api.post("/api/orders/create", data);
export const getMyOrders = () => api.get("/api/orders/viewMyOrders");