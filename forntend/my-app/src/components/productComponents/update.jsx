
"use client";

import { useState } from "react";
import useProduct from "@/hooks/useProduct";

export default function UpdateProduct() {
    const {
        getProduct,
        updateProduct,
        loading,
        response,
        error,
    } = useProduct();

    const [productId, setProductId] = useState("");

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        price: "",
        stock: "",
        category: "",
    });

    const [productFound, setProductFound] = useState(false);
    const [message, setMessage] = useState("");

    // Get Product
    const handleSearch = async (e) => {
        e.preventDefault();

        setMessage("");
        setProductFound(false);

        const result = await getProduct(productId);

        if (result?.ok) {
            const product = result.data.product;

            setFormData({
                name: product.name || "",
                description: product.description || "",
                price: product.price ?? "",
                stock: product.stock ?? "",
                category: product.category || "",
            });

            setProductFound(true);
        }
    };

    // Handle Input
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Update Product
    const handleUpdate = async (e) => {
        e.preventDefault();

        const result = await updateProduct(productId, {
            ...formData,
            price: Number(formData.price),
            stock: Number(formData.stock),
        });

        if (result?.ok) {
            setMessage(result.data.message);
        }
    };

    return (
        <div className="w-full max-w-xl rounded-xl border p-6">

            <h2 className="mb-6 text-2xl font-bold">
                Update Product
            </h2>

            {/* Search Product */}

            <form onSubmit={handleSearch} className="mb-6 space-y-4">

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

            {/* Update Form */}

            {productFound && (
                <form onSubmit={handleUpdate} className="space-y-4">

                    <input
                        type="text"
                        name="name"
                        placeholder="Product Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full rounded-lg border p-3"
                    />

                    <textarea
                        name="description"
                        placeholder="Description"
                        value={formData.description}
                        onChange={handleChange}
                        required
                        className="w-full rounded-lg border p-3"
                    />

                    <input
                        type="number"
                        name="price"
                        placeholder="Price"
                        value={formData.price}
                        onChange={handleChange}
                        min="0"
                        required
                        className="w-full rounded-lg border p-3"
                    />

                    <input
                        type="number"
                        name="stock"
                        placeholder="Stock"
                        value={formData.stock}
                        onChange={handleChange}
                        min="0"
                        required
                        className="w-full rounded-lg border p-3"
                    />

                    <input
                        type="text"
                        name="category"
                        placeholder="Category"
                        value={formData.category}
                        onChange={handleChange}
                        required
                        className="w-full rounded-lg border p-3"
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-lg bg-blue-600 p-3 text-white disabled:opacity-50"
                    >
                        {loading ? "Updating..." : "Update Product"}
                    </button>

                </form>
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
