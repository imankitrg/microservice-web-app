
"use client";

import { useState } from "react";
import useAuth from "@/hooks/useAuth";

export default function Login() {
    const { login, loading, response, error } = useAuth();

    const [form, setForm] = useState({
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

        const result = await login(form);

        if (result?.ok) {
            setForm({
                email: "",
                password: "",
            });
        }
    };

    return (
        <div className="w-full max-w-md rounded-xl border p-6 shadow-lg">

            <h2 className="mb-6 text-2xl font-bold">
                Login
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">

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
                    {loading ? "Logging in..." : "Login"}
                </button>

            </form>

            {error && (
                <p className="mt-4 text-red-500">
                    {error}
                </p>
            )}

            {response?.ok && (
                <div className="mt-4 rounded-lg bg-green-50 p-3 text-green-700">
                    <p>{response.data.message}</p>
                    <p className="mt-1 text-sm">
                        Login successful! Token saved in localStorage.
                    </p>
                </div>
            )}

        </div>
    );
}
