
"use client";

import { useState } from "react";
import useProduct from "@/hooks/useProduct";

export default function CreateProduct() {
    const { create, loading, response, error } = useProduct();

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        price: "",
        stock: "",
        category: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const result = await create({
            ...formData,
            price: Number(formData.price),
            stock: Number(formData.stock),
        });

        if (result?.ok) {
            setFormData({
                name: "",
                description: "",
                price: "",
                stock: "",
                category: "",
            });
        }
    };

    return (
        <div className="w-full max-w-xl rounded-xl border p-6">
            <h2 className="mb-6 text-2xl font-bold">
                Create Product
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">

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
                    placeholder="Product Description"
                    value={formData.description}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border p-3"
                />

                <input
                    type="number"
                    name="price"
                    placeholder="Product Price"
                    value={formData.price}
                    onChange={handleChange}
                    min="0"
                    required
                    className="w-full rounded-lg border p-3"
                />

                <input
                    type="number"
                    name="stock"
                    placeholder="Product Stock"
                    value={formData.stock}
                    onChange={handleChange}
                    min="0"
                    required
                    className="w-full rounded-lg border p-3"
                />

                <input
                    type="text"
                    name="category"
                    placeholder="Product Category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border p-3"
                />

                {error && (
                    <p className="text-sm text-red-500">
                        {error}
                    </p>
                )}

                {response?.ok && (
                    <p className="text-sm text-green-600">
                        {response.data.message}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-lg bg-black p-3 font-semibold text-white disabled:opacity-50"
                >
                    {loading ? "Creating..." : "Create Product"}
                </button>

            </form>
        </div>
    );
}
