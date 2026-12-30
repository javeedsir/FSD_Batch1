import axios from "axios";

const API_URL = "http://localhost:8081";

export const registerUser = (userData) => {
    return axios.post(`${API_URL}/auth/register`,userData);
};

export const loginUser = (loginData) => {
    return axios.post(`${API_URL}/auth/login`,loginData);
};