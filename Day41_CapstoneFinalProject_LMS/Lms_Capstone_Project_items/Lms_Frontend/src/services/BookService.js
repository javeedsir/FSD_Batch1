import axios from "axios";

const API_URL = "http://localhost:8081/books";


const getAuthHeader = () => ({
    headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
});


export const getAllBooks = () => {
    return axios.get(API_URL, getAuthHeader());
};


export const getBookById = (id) => {
    return axios.get(`${API_URL}/${id}`, getAuthHeader());
};

export const addBook = (book) => {
    return axios.post(
        API_URL,
        book,
        getAuthHeader()
    );
};
export const updateBook = (id, book) => {
    return axios.put(
        `${API_URL}/${id}`,
        book,
        getAuthHeader()
    );
};


export const deleteBook = (id) => {
    return axios.delete(
        `${API_URL}/${id}`,
        getAuthHeader()
    );
};