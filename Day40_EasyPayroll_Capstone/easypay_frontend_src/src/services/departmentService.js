import api from "./api";

export const getAllDepartments = async () => {

    const response = await api.get("/v1/departments");

    return response.data;

};

export const addDepartment = async (department) => {

    const response = await api.post("/v1/departments", department);

    return response.data;

};

export const updateDepartment = async (id, department) => {

    const response = await api.put(`/v1/departments/${id}`, department);

    return response.data;

};

export const deleteDepartment = async (id) => {

    await api.delete(`/v1/departments/${id}`);

};

export const getDepartmentById = async (id) => {

    const response = await api.get(`/v1/departments/${id}`);

    return response.data;

};