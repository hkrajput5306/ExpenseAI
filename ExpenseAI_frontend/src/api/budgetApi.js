import axiosClient from "./axiosClient";

const BUDGETS_URL = "/api/budgets";

export const getCurrentBudget = async () => {
    const response = await axiosClient.get(`${BUDGETS_URL}/current`);
    return response.data.data;
};

export const getBudget = async (year, month) => {
    const response = await axiosClient.get(`${BUDGETS_URL}/${year}/${month}`);
    return response.data.data;
};

export const createBudget = async (budget) => {
    const response = await axiosClient.post(BUDGETS_URL, budget);
    return response.data.data;
};

export const updateBudget = async (id, budget) => {
    const response = await axiosClient.put(`${BUDGETS_URL}/${id}`, budget);
    return response.data.data;
};