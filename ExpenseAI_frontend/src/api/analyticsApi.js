import axiosClient from "./axiosClient";


const BASE_URL = "/analytics";


export const getCategoryAnalytics = async () => {

    const response = await axiosClient.get(
        `${BASE_URL}/category`
    );

    return response.data;

};



export const getMonthlyAnalytics = async () => {

    const response = await axiosClient.get(
        `${BASE_URL}/monthly`
    );

    return response.data;

};



export const getAnalytics = async () => {

    const response = await axiosClient.get(
        BASE_URL
    );

    return response.data;

};



export const getSavingsAnalytics = async () => {

    const response = await axiosClient.get(
        `${BASE_URL}/savings`
    );

    return response.data;

};



export const getFinancialHealth = async () => {

    const response = await axiosClient.get(
        `${BASE_URL}/financial-health`
    );

    return response.data;

};