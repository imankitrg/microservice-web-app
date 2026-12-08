
"use client";

import { useState } from "react";
import { productApi } from "@/services/api/productApi";

export default function useProduct() {
    const [loading, setLoading] = useState(false);
    const [response, setResponse] = useState(null);
    const [error, setError] = useState(null);

    const request = async (method, endpoint, body = null) => {
        try {
            setLoading(true);
            setError(null);
            setResponse(null);

            const result = await productApi(endpoint, {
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

    const createProduct = (data) =>
        request("POST", "/create", data);

    const getProducts = () =>
        request("GET", "/");

    const getProduct = (id) =>
        request("GET", `/${id}`);

    const updateProduct = (id, data) =>
        request("PUT", `/${id}`, data);

    const deleteProduct = (id) =>
        request("DELETE", `/${id}`);

    return {
        createProduct,
        getProducts,
        getProduct,
        updateProduct,
        deleteProduct,
        loading,
        response,
        error,
    };
}
