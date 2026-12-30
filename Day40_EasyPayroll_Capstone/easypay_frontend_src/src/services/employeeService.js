import api from "./api";

export const getAllEmployees = async () => {

    const response = await api.get("/v1/employees");

    return response.data;

};

export const getEmployeeById = async (id) => {

    const response = await api.get(`/v1/employees/${id}`);

    return response.data;

};

export const addEmployee = async (employee) => {

    const response = await api.post("/v1/employees", employee);

    return response.data;

};

export const updateEmployee = async (id, employee) => {

    const response = await api.put(`/v1/employees/${id}`, employee);

    return response.data;

};

export const deleteEmployee = async (id) => {

    await api.delete(`/v1/employees/${id}`);

};
export const terminateEmployee = async (id) => {

    const response = await api.put(

        `/v1/employees/${id}/terminate`

    );

    return response.data;

};