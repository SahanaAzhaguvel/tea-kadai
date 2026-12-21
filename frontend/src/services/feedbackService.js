import api from "./api";

export const submitFeedback = (data) => api.post("/api/feedback/submit", data);