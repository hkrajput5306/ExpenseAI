import axiosClient from "./axiosClient";

const EXPENSES_URL = "/api/expenses";


// All expenses history (Reports page)
export const getAllExpenses = async () => {

    const response = await axiosClient.get(
        EXPENSES_URL
    );

    return response.data.data;
};



// Current month expenses (Dashboard / Expense page)
export const getCurrentMonthExpenses = async () => {

    const response = await axiosClient.get(
        `${EXPENSES_URL}/current-month`
    );

    return response.data.data;
};



export const getExpenseById = async (id) => {

    const response = await axiosClient.get(
        `${EXPENSES_URL}/${id}`
    );

    return response.data.data;
};



export const createExpense = async (expense) => {

    const response = await axiosClient.post(
        EXPENSES_URL,
        expense
    );

    return response.data.data;
};



export const updateExpense = async (id, expense) => {

    const response = await axiosClient.put(
        `${EXPENSES_URL}/${id}`,
        expense
    );

    return response.data.data;
};



export const deleteExpense = async (id) => {

    const response = await axiosClient.delete(
        `${EXPENSES_URL}/${id}`
    );

    return response.data;
};