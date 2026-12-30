import api from "./api";

export const getDashboardData = async () => {

    const response = await api.get("/v1/dashboard");

    return response.data;

};