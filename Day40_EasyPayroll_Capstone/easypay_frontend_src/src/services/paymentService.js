import api from "./api";

export const getAllPayments = async () => {
    const response = await api.get("/v1/payments");
    return response.data;
};

export const getPaymentById = async (id) => {
    const response = await api.get(`/v1/payments/${id}`);
    return response.data;
};

export const createPayment = async (payment) => {
    const response = await api.post("/v1/payments", payment);
    return response.data;
};

export const markPaymentSuccess = async (id) => {
    const response = await api.put(`/v1/payments/${id}/success`);
    return response.data;
};

export const markPaymentFailed = async (id) => {
    const response = await api.put(`/v1/payments/${id}/failed`);
    return response.data;
};