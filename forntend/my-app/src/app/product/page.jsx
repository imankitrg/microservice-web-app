
"use client";

import { useState } from "react";
import useProduct from "@/hooks/useProduct";

export default function ProductPage() {
    const { createProduct, loading, response, error } = useProduct();

    const [form, setForm] = useState({
        name: "",
        description: "",
        price: "",
        stock: "",
        category: "",
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        await createProduct({
            ...form,
            price: Number(form.price),
            stock: Number(form.stock),
        });
    };

    return (
        <main>
            <h1>Product Management</h1>

            <form onSubmit={handleSubmit}>
                <input
                    name="name"
                    placeholder="Product Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                />

                <textarea
                    name="description"
                    placeholder="Description"
                    value={form.description}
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

                <input
                    type="number"
                    name="stock"
                    placeholder="Stock"
                    value={form.stock}
                    onChange={handleChange}
                    required
                />

                <input
                    name="category"
                    placeholder="Category"
                    value={form.category}
                    onChange={handleChange}
                    required
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Creating..." : "Create Product"}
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
