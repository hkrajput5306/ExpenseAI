import axiosClient from "./axiosClient";

const AUTH_URL = "/api/auth";

export const registerUser = async (userData) => {
    const response = await axiosClient.post(
        `${AUTH_URL}/register`,
        userData
    );

    return response.data;
};

export const loginUser = async (credentials) => {
    const response = await axiosClient.post(
        `${AUTH_URL}/login`,
        credentials
    );

    return response.data;
};