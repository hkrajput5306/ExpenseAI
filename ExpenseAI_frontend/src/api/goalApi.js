import axiosClient from "./axiosClient";

/**
 * Get all goals
 */
export const getGoals = async () => {
    const response = await axiosClient.get("/goals");
    return response.data;
};

/**
 * Get goal by id
 */
export const getGoalById = async (id) => {
    const response = await axiosClient.get(`/goals/${id}`);
    return response.data;
};

/**
 * Create goal
 */
export const createGoal = async (goal) => {
    const response = await axiosClient.post("/goals", goal);
    return response.data;
};

/**
 * Update goal
 */
export const updateGoal = async (id, goal) => {
    const response = await axiosClient.put(`/goals/${id}`, goal);
    return response.data;
};

/**
 * Delete goal
 */
export const deleteGoal = async (id) => {
    await axiosClient.delete(`/goals/${id}`);
};

/**
 * Add money to goal
 */
export const addMoneyToGoal = async (id, amount) => {
    const response = await axiosClient.patch(
        `/goals/${id}/add-money`,
        {
            amount,
        }
    );

    return response.data;
};