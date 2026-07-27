import axiosClient from "./axiosClient";


export const askAI = async (question) => {

    const response = await axiosClient.post(
        "/ai/chat",
        {
            question
        }
    );

    return response.data;

};