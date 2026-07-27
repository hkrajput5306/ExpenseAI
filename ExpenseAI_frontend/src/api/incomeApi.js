import axiosClient from "./axiosClient";

const INCOME_URL = "/api/income";

export const getAllIncome = async () => {
    const response = await axiosClient.get(INCOME_URL);
    return response.data.data;
};

export const getIncomeById = async (id) => {
    const response = await axiosClient.get(`${INCOME_URL}/${id}`);
    return response.data.data;
};

export const createIncome = async (income) => {
    const response = await axiosClient.post(INCOME_URL, income);
    return response.data.data;
};

export const updateIncome = async (id, income) => {
    const response = await axiosClient.put(`${INCOME_URL}/${id}`, income);
    return response.data.data;
};

export const deleteIncome = async (id) => {
    const response = await axiosClient.delete(`${INCOME_URL}/${id}`);
    return response.data;
};