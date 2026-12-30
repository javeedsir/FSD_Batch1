import axios from "axios";

const API_URL = "http://localhost:8081/borrowRecords";

const getAuthHeader = () => ({ headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
    } });

export const borrowBook = (borrowData) => {

    const token = localStorage.getItem("token");

    return axios.post(
        `${API_URL}/borrow`,
        borrowData,
        getAuthHeader()
    );
};

export const getBorrowHistory = (userId) => {

    return axios.get(
        `${API_URL}/user/${userId}`,
        getAuthHeader()
    );

};

export const returnBook = (borrowId) => {

    return axios.put(
        `${API_URL}/return/${borrowId}`,
        {},
        getAuthHeader()
    );

};

export const getAllBorrowRecords = () => {

    return axios.get(
        API_URL,
        getAuthHeader()
    );

};