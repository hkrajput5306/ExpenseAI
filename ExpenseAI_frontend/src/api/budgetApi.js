import axiosClient from "./axiosClient";

export const getCurrentBudget = async () => {
    const response = await axiosClient.get("/budgets/current");
    return response.data.data;
};

export const getBudget = async (year, month) => {
    const response = await axiosClient.get(`/budgets/${year}/${month}`);
    return response.data.data;
};

export const createBudget = async (budget) => {
    const response = await axiosClient.post("/budgets", budget);
    return response.data.data;
};

export const updateBudget = async (id, budget) => {
    const response = await axiosClient.put(`/budgets/${id}`, budget);
    return response.data.data;
};