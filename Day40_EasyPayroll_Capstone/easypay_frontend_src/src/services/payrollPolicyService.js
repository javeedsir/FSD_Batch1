import api from "./api";

// Get all payroll policies
export const getAllPolicies = async () => {
    const response = await api.get("/v1/payroll-policies");
    return response.data;
};

// Get policy by ID
export const getPolicyById = async (id) => {
    const response = await api.get(`/v1/payroll-policies/${id}`);
    return response.data;
};

export const createPolicy = async (policy) => {
    const response = await api.post("/v1/payroll-policies", policy);
    return response.data;
};
// Update policy
export const updatePolicy = async (id, policy) => {
    const response = await api.put(`/v1/payroll-policies/${id}`, policy);
    return response.data;
};

// Activate policy
export const activatePolicy = async (id) => {
    const response = await api.put(`/v1/payroll-policies/${id}/activate`);
    return response.data;
};