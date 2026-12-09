
"use client";

import { useEffect } from "react";
import useAuth from "@/hooks/useAuth";

export default function Profile() {
    const { profile, loading, response, error } = useAuth();

    useEffect(() => {
        profile();
    }, []);

    const user = response?.data?.user;

    return (
        <div className="w-full max-w-md rounded-xl border p-6 shadow-lg">

            <h2 className="mb-6 text-2xl font-bold">
                My Profile
            </h2>

            {loading && (
                <p className="text-gray-500">
                    Loading profile...
                </p>
            )}

            {error && (
                <p className="text-red-500">
                    {error}
                </p>
            )}

            {user && (
                <div className="space-y-4">

                    <div>
                        <p className="text-sm text-gray-500">User ID</p>
                        <p className="font-medium">{user._id}</p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">Name</p>
                        <p className="font-medium">{user.name}</p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">Email</p>
                        <p className="font-medium">{user.email}</p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">Role</p>
                        <p className="font-medium">{user.role}</p>
                    </div>

                </div>
            )}

        </div>
    );
}
