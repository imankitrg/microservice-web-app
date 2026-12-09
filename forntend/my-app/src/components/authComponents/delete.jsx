
"use client";

import { useState } from "react";
import useAuth from "@/hooks/useAuth";

export default function DeleteUser() {
    const {
        remove,
        loading,
        response,
        error,
        logout,
    } = useAuth();

    const [confirm, setConfirm] = useState(false);
    const [success, setSuccess] = useState("");

    const handleDelete = async () => {
        setSuccess("");

        const result = await remove();

        if (result?.ok) {
            setSuccess(result.data.message);
            setConfirm(false);

            // Clear local authentication state
            logout();
        }
    };

    return (
        <div className="w-full max-w-md rounded-xl border border-red-200 p-6 shadow-lg">

            <h2 className="mb-3 text-2xl font-bold text-red-600">
                Delete Account
            </h2>

            <p className="mb-6 text-gray-600">
                Deleting your account is permanent.
                All your account information may be lost.
            </p>

            {!confirm ? (
                <button
                    onClick={() => setConfirm(true)}
                    className="w-full rounded-lg bg-red-600 p-3 font-semibold text-white hover:bg-red-700"
                >
                    Delete My Account
                </button>
            ) : (
                <div className="space-y-4">

                    <p className="font-medium text-red-600">
                        Are you sure you want to delete your account?
                    </p>

                    <button
                        onClick={handleDelete}
                        disabled={loading}
                        className="w-full rounded-lg bg-red-600 p-3 font-semibold text-white disabled:opacity-50"
                    >
                        {loading ? "Deleting..." : "Yes, Delete Account"}
                    </button>

                    <button
                        onClick={() => setConfirm(false)}
                        disabled={loading}
                        className="w-full rounded-lg border p-3 font-semibold text-gray-700"
                    >
                        Cancel
                    </button>

                </div>
            )}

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
