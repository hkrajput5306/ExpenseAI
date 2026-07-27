import axiosClient from "./axiosClient";

export const getAllExpenses = async () => {
    const response = await axiosClient.get("/expenses");
    return response.data.data;
};

export const getExpenseById = async (id) => {
    const response = await axiosClient.get(`/expenses/${id}`);
    return response.data.data;
};

export const createExpense = async (expense) => {
    const response = await axiosClient.post("/expenses", expense);
    return response.data.data;
};

export const updateExpense = async (id, expense) => {
    const response = await axiosClient.put(`/expenses/${id}`, expense);
    return response.data.data;
};

export const deleteExpense = async (id) => {
    const response = await axiosClient.delete(`/expenses/${id}`);
    return response.data;
};