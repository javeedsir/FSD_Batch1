import axios from "axios";

const API_URL = "http://localhost:8081/categories";

const getAuthHeader = () => ({
    headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
});

export const getAllCategories = () => {
    return axios.get(API_URL, getAuthHeader());
};

export const getCategoryById = (id) => {
    return axios.get(`${API_URL}/${id}`, getAuthHeader());
};

export const addCategory = (category) => {
    return axios.post(API_URL, category, getAuthHeader());
};

export const updateCategory = (id, category) => {
    return axios.put(`${API_URL}/${id}`, category, getAuthHeader());
};

export const deleteCategory = (id) => {
    return axios.delete(`${API_URL}/${id}`, getAuthHeader());
};