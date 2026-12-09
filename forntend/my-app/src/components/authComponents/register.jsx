
"use client";

import { useState } from "react";
import useAuth from "@/hooks/useAuth";

export default function Register() {
    const { register, loading, response, error } = useAuth();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const result = await register(form);

        if (result?.ok) {
            setForm({
                name: "",
                email: "",
                password: "",
            });
        }
    };

    return (
        <div className="w-full max-w-md rounded-xl border p-6 shadow-lg">

            <h2 className="mb-6 text-2xl font-bold">
                Create Account
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">

                <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border p-3"
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border p-3"
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border p-3"
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-lg bg-black p-3 font-semibold text-white disabled:opacity-50"
                >
                    {loading ? "Registering..." : "Register"}
                </button>

            </form>

            {error && (
                <p className="mt-4 text-red-500">
                    {error}
                </p>
            )}

            {response?.ok && (
                <p className="mt-4 text-green-600">
                    {response.data.message}
                </p>
            )}

        </div>
    );
}
