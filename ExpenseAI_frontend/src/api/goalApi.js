import axiosClient from "./axiosClient";

const GOALS_URL = "/api/goals";

/**
 * Get all goals
 */
export const getGoals = async () => {
    const response = await axiosClient.get(GOALS_URL);
    return response.data;
};

/**
 * Get goal by id
 */
export const getGoalById = async (id) => {
    const response = await axiosClient.get(`${GOALS_URL}/${id}`);
    return response.data;
};

/**
 * Create goal
 */
export const createGoal = async (goal) => {
    const response = await axiosClient.post(GOALS_URL, goal);
    return response.data;
};

/**
 * Update goal
 */
export const updateGoal = async (id, goal) => {
    const response = await axiosClient.put(`${GOALS_URL}/${id}`, goal);
    return response.data;
};

/**
 * Delete goal
 */
export const deleteGoal = async (id) => {
    await axiosClient.delete(`${GOALS_URL}/${id}`);
};

/**
 * Add money to goal
 */
export const addMoneyToGoal = async (id, amount) => {
    const response = await axiosClient.patch(
        `${GOALS_URL}/${id}/add-money`,
        {
            amount,
        }
    );

    return response.data;
};