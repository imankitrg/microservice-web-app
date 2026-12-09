
"use client";

import { useState } from "react";

import Register from "@/components/authComponents/register";
import Login from "@/components/authComponents/login";
import Profile from "@/components/authComponents/profile";
import UpdateProfile from "@/components/authComponents/update";
import DeleteUser from "@/components/authComponents/delete";

const components = {
    register: Register,
    login: Login,
    profile: Profile,
    update: UpdateProfile,
    delete: DeleteUser,
};

const tabs = [
    { id: "register", label: "Register" },
    { id: "login", label: "Login" },
    { id: "profile", label: "Profile" },
    { id: "update", label: "Update" },
    { id: "delete", label: "Delete" },
];

export default function AuthPage() {
    const [activeTab, setActiveTab] = useState("register");

    const ActiveComponent = components[activeTab];

    return (
        <main className="min-h-screen bg-[#090909] px-4 py-6 text-white md:px-8">

            <div className="mx-auto max-w-5xl rounded-2xl border border-[#303030] bg-[#0b0b0b] p-5 shadow-2xl md:p-8">

                {/* Header */}
                <header className="flex items-center justify-between gap-3">
                    <h1 className="text-xl font-bold tracking-wide md:text-2xl">
                        AUTH SERVER
                    </h1>

                    <span className="rounded-full bg-green-500/10 px-4 py-2 text-xs font-semibold text-green-400">
                        API Playground
                    </span>
                </header>

                <p className="mt-4 text-sm text-gray-400">
                    Gateway → Auth Service → MongoDB
                </p>

                {/* Architecture */}
                <div className="mt-6 grid grid-cols-3 gap-2 text-center">
                    {["Nginx Gateway", "Auth Service", "MongoDB"].map(
                        (item, index) => (
                            <div
                                key={item}
                                className="rounded-lg border border-[#292929] bg-[#161616] p-3"
                            >
                                <p className="text-xs font-semibold text-gray-300 md:text-sm">
                                    {item}
                                </p>
                                <p className="mt-1 text-[10px] text-green-400">
                                    {index === 0
                                        ? "Gateway"
                                        : index === 1
                                            ? "Upstream"
                                            : "Database"}
                                </p>
                            </div>
                        )
                    )}
                </div>

                <div className="my-8 border-t border-[#303030]" />

                {/* Request Builder */}
                <section>
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-semibold">
                            Request Builder
                        </h2>

                        <span className="rounded-full bg-[#202020] px-3 py-1 text-xs text-gray-400">
                            Authentication
                        </span>
                    </div>

                    {/* Component Navigation */}
                    <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-5">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`rounded-lg border px-3 py-3 text-sm font-semibold transition ${activeTab === tab.id
                                    ? "border-green-500 bg-green-500/15 text-green-400"
                                    : "border-[#303030] bg-[#1d1d1d] text-gray-300 hover:bg-[#292929]"
                                    }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {/* Selected Component */}
                    <div className="mt-6 rounded-xl border border-[#303030] bg-[#121212] p-4 md:p-6">

                        <div className="mb-5 flex items-center justify-between">
                            <h3 className="text-lg font-semibold">
                                {tabs.find(
                                    (tab) => tab.id === activeTab
                                )?.label}
                            </h3>

                            <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs text-green-400">
                                Component Active
                            </span>
                        </div>

                        <div className="flex justify-center">
                            <ActiveComponent key={activeTab} />
                        </div>

                    </div>
                </section>

                {/* Footer */}
                <div className="my-8 border-t border-[#303030]" />

                <footer className="flex flex-col justify-between gap-3 text-sm text-gray-500 sm:flex-row">
                    <p>Auth Server Playground</p>
                    <p>Powered by Next.js + Node.js + MongoDB</p>
                </footer>

            </div>
        </main>
    );
}
