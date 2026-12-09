
"use client";

import { useState } from "react";

import {
    createProduct,
    getallProduct,
    getoneProduct,
    updateProduct,
    deleteProduct,
} from "@/services/api/productApi";

export default function useProduct() {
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

    // Create Product
    const create = (productData) => {
        return handleRequest(() => createProduct(productData));
    };

    // Get All Products
    const getAll = () => {
        return handleRequest(() => getallProduct());
    };

    // Get Single Product
    const getOne = (id) => {
        return handleRequest(() => getoneProduct(id));
    };

    // Update Product
    const update = (id, productData) => {
        return handleRequest(() => updateProduct(id, productData));
    };

    // Delete Product
    const remove = (id) => {
        return handleRequest(() => deleteProduct(id));
    };

    return {
        create,
        getAll,
        getOne,
        update,
        remove,
        loading,
        response,
        error,
    };
}
