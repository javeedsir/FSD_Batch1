import axios from "axios";

const API_URL = "http://localhost:8081/users";

const authHeader = () => ({
    headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
    }
});

export const getAllUsers = () =>
    axios.get(API_URL, authHeader());

export const getUserById = (id) =>
    axios.get(`${API_URL}/${id}`, authHeader());

export const addUser = (user) =>
    axios.post(API_URL, user, authHeader());

export const updateUser = (id, user) =>
    axios.put(`${API_URL}/${id}`, user, authHeader());

export const deleteUser = (id) =>
    axios.delete(`${API_URL}/${id}`, authHeader());