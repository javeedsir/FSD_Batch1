import axios from "axios";

const API_URL = "http://localhost:8081/reservations";

const getAuthHeader = () => ({
    headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
    }
});


export const reserveBook = (reservationData) => {

    return axios.post(
        API_URL,
        reservationData,
        getAuthHeader()
    );

};

export const getReservationsByUser = (userId) => {

    return axios.get(
        `${API_URL}/user/${userId}`,
        getAuthHeader()
    );

};

export const cancelReservation = (reservationId) => {

    return axios.put(
        `${API_URL}/cancel/${reservationId}`,
        {},
        getAuthHeader()
    );

};

export const getAllReservations = () => {

    return axios.get(
        API_URL,
        getAuthHeader()
    );
};