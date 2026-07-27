const TOKEN_KEY = import.meta.env.VITE_TOKEN_KEY;
const USER_KEY = "expenseai_user";

/* ---------------- TOKEN ---------------- */

export const saveToken = (token) => {
    localStorage.setItem(TOKEN_KEY, token);
};

export const getToken = () => {
    return localStorage.getItem(TOKEN_KEY);
};

export const removeToken = () => {
    localStorage.removeItem(TOKEN_KEY);
};

/* ---------------- USER ---------------- */

export const saveUser = (user) => {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
};

export const getUser = () => {
    const user = localStorage.getItem(USER_KEY);

    return user ? JSON.parse(user) : null;
};

export const removeUser = () => {
    localStorage.removeItem(USER_KEY);
};

/* ---------------- AUTH ---------------- */

export const isLoggedIn = () => {
    return getToken() !== null;
};

export const clearAuth = () => {
    removeToken();
    removeUser();
};