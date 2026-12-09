
"use client";

import { useEffect, useState } from "react";
import useAuth from "@/hooks/useAuth";

export default function UpdateProfile() {
    const {
        profile,
        update,
        loading,
        response,
        error,
    } = useAuth();

    const [form, setForm] = useState({
        name: "",
        email: "",
    });

    const [success, setSuccess] = useState("");

    useEffect(() => {
        const fetchProfile = async () => {
            const result = await profile();

            if (result?.ok) {
                setForm({
                    name: result.data.user.name || "",
                    email: result.data.user.email || "",
                });
            }
        };

        fetchProfile();
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setSuccess("");

        const result = await update(form);

        if (result?.ok) {
            setSuccess(result.data.message);
        }
    };

    return (
        <div className="w-full max-w-md rounded-xl border p-6 shadow-lg">

            <h2 className="mb-6 text-2xl font-bold">
                Update Profile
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

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-lg bg-black p-3 font-semibold text-white disabled:opacity-50"
                >
                    {loading ? "Updating..." : "Update Profile"}
                </button>

            </form>

            {error && (
                <p className="mt-4 text-red-500">
                    {error}
                </p>
            )}

            {success && (
                <p className="mt-4 text-green-600">
                    {success}
                </p>
            )}

        </div>
    );
}
