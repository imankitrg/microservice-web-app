
"use client";

import { useEffect } from "react";
import useProduct from "@/hooks/useProduct";

export default function GetAllProducts() {
    const { getAll, getOne, loading, response, error } = useProduct();

    useEffect(() => {
        getAll();
    }, []);

    const products = response?.data?.products || [];

    console.log(products?._id);

    return (
        <div className="w-full rounded-xl border p-6">

            <div className="mb-6 flex items-center justify-between">
                <h2 className="text-2xl font-bold">
                    All Products
                </h2>

                <button
                    onClick={getAll}
                    disabled={loading}
                    className="rounded-lg bg-black px-4 py-2 text-white disabled:opacity-50"
                >
                    {loading ? "Loading..." : "Refresh"}
                </button>
            </div>

            {loading && (
                <p className="py-4 text-center">
                    Loading products...
                </p>
            )}

            {error && (
                <p className="text-red-500">
                    {error}
                </p>
            )}

            {!loading && !error && products.length === 0 && (
                <p className="py-6 text-center text-gray-500">
                    No products found.
                </p>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

                {products.map((product) => (
                    <div
                        key={product._id}
                        className="rounded-lg border p-4"
                    >
                        <h3 className="text-lg font-semibold">
                            {product.name}
                        </h3>

                        <p className="mt-2 text-sm text-gray-500">
                            {product.description}
                        </p>

                        <div className="mt-4 space-y-2 text-sm">

                            <p>
                                <strong>Product ID:</strong>
                                <span className="ml-2 break-all text-blue-600">
                                    {product._id}
                                </span>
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
                ))}

            </div>
        </div>
    );
}
