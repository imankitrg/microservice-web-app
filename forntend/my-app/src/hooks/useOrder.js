
"use client";

import { useState } from "react";

import {
    createOrder,
    getAllOrders,
} from "@/services/api/orderApi";

export default function useOrder() {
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

    // Create Order
    const create = (orderData) => {
        return handleRequest(() => createOrder(orderData));
    };

    // Get All Orders
    const getAll = () => {
        return handleRequest(() => getAllOrders());
    };

    return {
        create,
        getAll,
        loading,
        response,
        error,
    };
}
