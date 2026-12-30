import api from "./api";

export const getAllPayrolls = () => {
    return api.get("/v1/payrolls");
};

export const getPayrollById = (id) => {
    return api.get(`/v1/payrolls/${id}`);
};

export const createPayroll = (data) =>

    api.post("/v1/payrolls", data);


export const verifyPayroll = (id) => {
    return api.put(`/v1/payrolls/${id}/verify`);
};


export const processPayroll = (id) => {
    return api.put(`/v1/payrolls/${id}/process`);
};


export const getEmployeePayroll = (employeeId) => {
    return api.get(`/v1/payrolls/employee/${employeeId}`);
};