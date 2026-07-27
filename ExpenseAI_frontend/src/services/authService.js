import { loginUser, registerUser } from "../api/authApi";
import {
    saveToken,
    saveUser,
    clearAuth
} from "./tokenService";

export const login = async (credentials) => {

    const response = await loginUser(credentials);

    if (response.success) {

        saveToken(response.data.token);

        saveUser({
            fullName: response.data.fullName,
            email: response.data.email
        });
    }

    return response;
};

export const register = async (user) => {

    return await registerUser(user);

};

export const logout = () => {

    clearAuth();

};