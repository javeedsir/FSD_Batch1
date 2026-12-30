import api from "./api";

export const getAllUsers = async () => {

    const response = await api.get("/v1/users");

    return response.data;

};

export const getUserById = async (id) => {

    const response = await api.get(`/v1/users/${id}`);

    return response.data;

};

export const addUser = async (user) => {

    const response = await api.post("/v1/users", user);

    return response.data;

};

export const updateUser = async (id, user) => {

    const response = await api.put(`/v1/users/${id}`, user);

    return response.data;

};

export const disableUser = async (id) => {

    const response = await api.put(`/v1/users/${id}/disable`);

    return response.data;

};