
"use client";

import { useState } from "react";
import useAuth from "@/hooks/useAuth";

export default function Home() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
    });

    const { register, loading, response, error } = useAuth();

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        await register(form);
    };

    return (
        <main>
            <h1>Register</h1>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={handleChange}
                    required
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Registering..." : "Register"}
                </button>
            </form>

            {error && <p>Error: {error}</p>}

            {response && (
                <pre>
                    {JSON.stringify(response, null, 2)}
                </pre>
            )}
        </main>
    );
}
