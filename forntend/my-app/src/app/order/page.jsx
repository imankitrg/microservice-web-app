
"use client";

import { useState } from "react";
import useOrder from "@/hooks/useOrder";

export default function OrderPage() {
    const { createOrder, loading, response, error } = useOrder();

    const [form, setForm] = useState({
        userId: "",
        product: "",
        quantity: "",
        price: "",
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        await createOrder({
            ...form,
            quantity: Number(form.quantity),
            price: Number(form.price),
        });
    };

    return (
        <main>
            <h1>Order Management</h1>

            <form onSubmit={handleSubmit}>
                <input
                    name="userId"
                    placeholder="User ID"
                    value={form.userId}
                    onChange={handleChange}
                    required
                />

                <input
                    name="product"
                    placeholder="Product Name"
                    value={form.product}
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    name="quantity"
                    placeholder="Quantity"
                    value={form.quantity}
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    name="price"
                    placeholder="Price"
                    value={form.price}
                    onChange={handleChange}
                    required
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Creating..." : "Create Order"}
                </button>
            </form>

            {error && <p>Error: {error}</p>}

            {response && (
                <div>
                    <h3>API Response</h3>

                    <p>Status: {response.status}</p>
                    <p>Success: {String(response.ok)}</p>

                    <pre>
                        {JSON.stringify(response.data, null, 2)}
                    </pre>
                </div>
            )}
        </main>
    );
}
