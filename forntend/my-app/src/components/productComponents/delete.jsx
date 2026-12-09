
"use client";

import { useState } from "react";
import useProduct from "@/hooks/useProduct";

export default function DeleteProduct() {
    const {
        getProduct,
        deleteProduct,
        loading,
        error,
    } = useProduct();

    const [productId, setProductId] = useState("");
    const [product, setProduct] = useState(null);
    const [message, setMessage] = useState("");

    // Find Product
    const handleSearch = async (e) => {
        e.preventDefault();

        setProduct(null);
        setMessage("");

        const result = await getProduct(productId);

        if (result?.ok) {
            setProduct(result.data.product);
        }
    };

    // Delete Product
    const handleDelete = async () => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmDelete) return;

        const result = await deleteProduct(productId);

        if (result?.ok) {
            setProduct(null);
            setProductId("");
            setMessage(result.data.message);
        }
    };

    return (
        <div className="w-full max-w-xl rounded-xl border p-6">

            <h2 className="mb-6 text-2xl font-bold">
                Delete Product
            </h2>

            {/* Search Product */}

            <form onSubmit={handleSearch} className="space-y-4">

                <input
                    type="text"
                    placeholder="Enter Product ID"
                    value={productId}
                    onChange={(e) => setProductId(e.target.value)}
                    required
                    className="w-full rounded-lg border p-3"
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-lg bg-black p-3 text-white disabled:opacity-50"
                >
                    {loading ? "Searching..." : "Find Product"}
                </button>

            </form>

            {/* Product Details */}

            {product && (
                <div className="mt-6 rounded-lg border p-4">

                    <h3 className="text-xl font-bold">
                        {product.name}
                    </h3>

                    <p className="mt-2 text-gray-500">
                        {product.description}
                    </p>

                    <div className="mt-4 space-y-2 text-sm">
                        <p>
                            <strong>Price:</strong> ₹{product.price}
                        </p>

                        <p>
                            <strong>Stock:</strong> {product.stock}
                        </p>

                        <p>
                            <strong>Category:</strong> {product.category}
                        </p>
                    </div>

                    <button
                        onClick={handleDelete}
                        disabled={loading}
                        className="mt-5 w-full rounded-lg bg-red-600 p-3 font-semibold text-white disabled:opacity-50"
                    >
                        {loading ? "Deleting..." : "Delete Product"}
                    </button>

                </div>
            )}

            {error && (
                <p className="mt-4 text-sm text-red-500">
                    {error}
                </p>
            )}

            {message && (
                <p className="mt-4 text-sm text-green-600">
                    {message}
                </p>
            )}

        </div>
    );
}
