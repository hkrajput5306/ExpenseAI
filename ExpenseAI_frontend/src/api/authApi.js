import axiosClient from "./axiosClient";

const AUTH_URL = "/auth";


export const registerUser = async (userData) => {

    const response = await axiosClient.post(
        `${AUTH_URL}/register`,
        userData
    );

    return response.data;
};



export const loginUser = async (credentials) => {

    try {

        const response = await axiosClient.post(
            `${AUTH_URL}/login`,
            credentials
        );

        return response.data;


    } catch(error) {

        console.log(
            "LOGIN API ERROR:",
            error.response?.data
        );


        throw error;
    }
};