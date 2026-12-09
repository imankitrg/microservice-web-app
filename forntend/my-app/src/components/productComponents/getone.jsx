
"use client";

import { useState } from "react";
import useProduct from "@/hooks/useProduct";

export default function GetOneProduct() {
    const { getOne, loading, response, error } = useProduct();

    const [productId, setProductId] = useState("");

    const product = response?.data?.product;

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!productId.trim()) return;

        await getOne(productId.trim());
    };



    return (
        <div className="w-full max-w-xl rounded-xl border p-6">

            <h2 className="mb-6 text-2xl font-bold">
                Get Single Product
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">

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
                    className="w-full rounded-lg bg-black p-3 font-semibold text-white disabled:opacity-50"
                >
                    {loading ? "Searching..." : "Get Product"}
                </button>

            </form>

            {error && (
                <p className="mt-4 text-sm text-red-500">
                    {error}
                </p>
            )}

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
                            <strong>Product ID:</strong> {product._id}
                        </p>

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

                </div>
            )}

        </div>
    );
}
