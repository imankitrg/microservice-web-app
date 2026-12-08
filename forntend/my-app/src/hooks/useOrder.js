
"use client";

import { useState } from "react";
import { orderApi } from "@/services/api/orderApi";

export default function useOrder() {
    const [loading, setLoading] = useState(false);
    const [response, setResponse] = useState(null);
    const [error, setError] = useState(null);

    const request = async (method, endpoint, body = null) => {
        try {
            setLoading(true);
            setError(null);
            setResponse(null);

            const result = await orderApi(endpoint, {
                method,
                headers: {
                    "Content-Type": "application/json",
                },
                ...(body && { body: JSON.stringify(body) }),
            });

            setResponse(result);
            return result;

        } catch (err) {
            setError(err.message);
            return null;

        } finally {
            setLoading(false);
        }
    };

    const createOrder = (data) =>
        request("POST", "/create", data);

    const getOrders = () =>
        request("GET", "/");

    return {
        createOrder,
        getOrders,
        loading,
        response,
        error,
    };
}
