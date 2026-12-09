
"use client";

import { useState } from "react";
import useOrder from "@/hooks/useOrder";

export default function CreateOrder() {
    const { create, loading, response, error } = useOrder();

    const [formData, setFormData] = useState({
        userId: "",
        product: "",
        quantity: "",
        price: "",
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
            userId: formData.userId,
            product: formData.product,
            quantity: Number(formData.quantity),
            price: Number(formData.price),
        });

        if (result?.ok) {
            setFormData({
                userId: "",
                product: "",
                quantity: "",
                price: "",
            });
        }
    };

    const inputStyle = "w-full rounded-lg border border-[#303030] bg-[#1b1b1b] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-green-500";

    return (
        <div className="w-full space-y-6">

            {/* Header */}
            <div>
                <h2 className="text-xl font-bold text-white">
                    Create New Order
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                    Enter order details to create a new order.
                </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">

                {/* User ID */}
                <div>
                    <label className="mb-2 block text-sm font-medium text-gray-300">
                        User ID
                    </label>

                    <input
                        type="text"
                        name="userId"
                        placeholder="Enter user ID"
                        value={formData.userId}
                        onChange={handleChange}
                        className={inputStyle}
                        required
                    />
                </div>

                {/* Product */}
                <div>
                    <label className="mb-2 block text-sm font-medium text-gray-300">
                        Product Name
                    </label>

                    <input
                        type="text"
                        name="product"
                        placeholder="Enter product name"
                        value={formData.product}
                        onChange={handleChange}
                        className={inputStyle}
                        required
                    />
                </div>

                {/* Quantity and Price */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-300">
                            Quantity
                        </label>

                        <input
                            type="number"
                            name="quantity"
                            placeholder="Enter quantity"
                            value={formData.quantity}
                            onChange={handleChange}
                            min="1"
                            className={inputStyle}
                            required
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-300">
                            Price (₹)
                        </label>

                        <input
                            type="number"
                            name="price"
                            placeholder="Enter price"
                            value={formData.price}
                            onChange={handleChange}
                            min="0"
                            className={inputStyle}
                            required
                        />
                    </div>

                </div>

                {/* Order Summary */}
                {formData.quantity !== "" && formData.price !== "" && (
                    <div className="flex items-center justify-between rounded-lg border border-[#303030] bg-[#191919] p-4">
                        <span className="text-sm text-gray-400">
                            Estimated Total
                        </span>

                        <span className="text-lg font-bold text-green-400">
                            ₹{(
                                Number(formData.quantity) *
                                Number(formData.price)
                            ).toLocaleString("en-IN")}
                        </span>
                    </div>
                )}

                {/* Submit */}
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-lg bg-green-500 px-5 py-3 text-sm font-bold text-black transition hover:bg-green-400 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {loading ? "Creating Order..." : "Create Order"}
                </button>

            </form>

            {/* Success */}
            {response?.ok && (
                <div className="rounded-lg border border-green-500/20 bg-green-500/10 p-4">
                    <p className="text-sm font-medium text-green-400">
                        ✓ Order created successfully!
                    </p>
                </div>
            )}

            {/* Error */}
            {error && (
                <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-4">
                    <p className="text-sm text-red-400">
                        {error}
                    </p>
                </div>
            )}

        </div>
    );
}
