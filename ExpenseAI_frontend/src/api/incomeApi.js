import axiosClient from "./axiosClient";

export const getAllIncome = async () => {
    const response = await axiosClient.get("/income");
    return response.data.data;
};

export const getIncomeById = async (id) => {
    const response = await axiosClient.get(`/income/${id}`);
    return response.data.data;
};

export const createIncome = async (income) => {
    const response = await axiosClient.post("/income", income);
    return response.data.data;
};

export const updateIncome = async (id, income) => {
    const response = await axiosClient.put(`/income/${id}`, income);
    return response.data.data;
};

export const deleteIncome = async (id) => {
    const response = await axiosClient.delete(`/income/${id}`);
    return response.data;
};