import axiosClient from "./axiosClient";

const AI_URL = "/api/ai";

export const askAI = async (question) => {

    const response = await axiosClient.post(
        `${AI_URL}/chat`,
        {
            question,
        }
    );

    return response.data;

};