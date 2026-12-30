import api from "./api";

export const getAllLeaves = async () => {
    const response = await api.get("/v1/leaves");
    return response.data;
};

export const getLeaveById = async (id) => {
    const response = await api.get(`/v1/leaves/${id}`);
    return response.data;
};

export const getLeavesByEmployee = async (employeeId) => {
    const response = await api.get(`/v1/leaves/employee/${employeeId}`);
    return response.data;
};

export const applyLeave = async (leave) => {
    const response = await api.post("/v1/leaves", leave);
    return response.data;
};

export const approveLeave = async (id) => {

    const response = await api.put(

        `/v1/leaves/${id}/approve`

    );

    return response.data;

};

export const rejectLeave = async (id) => {

    const response = await api.put(

        `/v1/leaves/${id}/reject`

    );

    return response.data;

};