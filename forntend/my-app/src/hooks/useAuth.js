
"use client";

import { useState } from "react";

import {
    registerUser,
    loginUser,
    getProfile,
    updateProfile,
    deleteUser,
} from "@/services/api/authApi";

export default function useAuth() {
    const [loading, setLoading] = useState(false);
    const [response, setResponse] = useState(null);
    const [error, setError] = useState(null);

    const handleRequest = async (apiCall) => {
        try {
            setLoading(true);
            setError(null);
            setResponse(null);

            const result = await apiCall();

            setResponse(result);

            if (!result.ok) {
                setError(result.data.message);
                return null;
            }

            return result;
        } catch (err) {
            setError(err.message);
            return null;
        } finally {
            setLoading(false);
        }
    };

    // Register
    const register = (userData) => {
        return handleRequest(() => registerUser(userData));
    };

    // Login
    const login = async (userData) => {
        const result = await handleRequest(() => loginUser(userData));

        if (result?.ok && result.data.token) {
            localStorage.setItem("token", result.data.token);
        }

        return result;
    };

    // Get Profile
    const profile = (id) => {
        return handleRequest(() => getProfile(id));
    };

    // Update Profile
    const update = (userData) => {
        return handleRequest(() => updateProfile(userData));
    };

    // Delete User
    const remove = async () => {
        const result = await handleRequest(() => deleteUser());

        if (result?.ok) {
            localStorage.removeItem("token");
        }

        return result;
    };

    // Logout
    const logout = () => {
        localStorage.removeItem("token");
        setResponse(null);
        setError(null);
    };

    return {
        register,
        login,
        profile,
        update,
        remove,
        logout,
        loading,
        response,
        error,
    };
}
