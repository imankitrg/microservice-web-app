
"use client";

import { useState } from "react";
import { registerUser } from "@/services/api/authApi";

export default function useAuth() {
    const [loading, setLoading] = useState(false);
    const [response, setResponse] = useState(null);
    const [error, setError] = useState(null);

    const register = async (userData) => {
        try {
            setLoading(true);
            setError(null);
            setResponse(null);

            const result = await registerUser(userData);

            setResponse(result);

            return result;
        } catch (err) {
            setError(err.message);
            return null;
        } finally {
            setLoading(false);
        }
    };

    return {
        register,
        loading,
        response,
        error,
    };
}
