
"use client";

import { useEffect } from "react";
import useOrder from "@/hooks/useOrder";

export default function GetOrders() {
    const { getAll, loading, response, error } = useOrder();

    useEffect(() => {
        getAll();
    }, []);

    const orders = response?.data?.orders || [];

    const totalOrders = orders.length;
    const totalAmount = orders.reduce(
        (total, order) => total + order.quantity * order.price,
        0
    );

    return (
        <div className="w-full space-y-6">

            {/* Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h2 className="text-xl font-bold text-white">
                        All Orders
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Manage and monitor all customer orders.
                    </p>
                </div>

                <button
                    onClick={getAll}
                    disabled={loading}
                    className="rounded-lg border border-green-500/30 bg-green-500/10 px-5 py-2.5 text-sm font-semibold text-green-400 transition hover:bg-green-500/20 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {loading ? "Refreshing..." : "↻ Refresh Orders"}
                </button>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                <div className="rounded-xl border border-[#303030] bg-[#191919] p-5">
                    <p className="text-sm text-gray-400">
                        Total Orders
                    </p>

                    <h3 className="mt-2 text-3xl font-bold text-white">
                        {totalOrders}
                    </h3>

                    <p className="mt-1 text-xs text-green-400">
                        All recorded orders
                    </p>
                </div>

                <div className="rounded-xl border border-[#303030] bg-[#191919] p-5">
                    <p className="text-sm text-gray-400">
                        Total Order Value
                    </p>

                    <h3 className="mt-2 text-3xl font-bold text-green-400">
                        ₹{totalAmount.toLocaleString("en-IN")}
                    </h3>

                    <p className="mt-1 text-xs text-gray-500">
                        Combined order value
                    </p>
                </div>

            </div>

            {/* Loading */}
            {loading && (
                <div className="rounded-xl border border-[#303030] bg-[#161616] py-12 text-center">
                    <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-green-500 border-t-transparent" />

                    <p className="mt-4 text-sm text-gray-400">
                        Fetching orders...
                    </p>
                </div>
            )}

            {/* Error */}
            {error && !loading && (
                <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-5 text-sm text-red-400">
                    {error}
                </div>
            )}

            {/* Empty State */}
            {!loading && !error && orders.length === 0 && (
                <div className="rounded-xl border border-dashed border-[#404040] bg-[#151515] py-12 text-center">
                    <div className="text-4xl">📦</div>

                    <h3 className="mt-3 font-semibold text-white">
                        No Orders Found
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                        Create your first order to see it here.
                    </p>
                </div>
            )}

            {/* Orders Grid */}
            {!loading && orders.length > 0 && (
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">

                    {orders.map((order, index) => (
                        <div
                            key={order._id}
                            className="rounded-xl border border-[#303030] bg-[#171717] p-5 transition hover:border-green-500/40"
                        >

                            {/* Card Header */}
                            <div className="flex items-center justify-between gap-3">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-green-500/10 text-xl">
                                        📦
                                    </div>

                                    <div>
                                        <h3 className="font-semibold text-white">
                                            {order.product}
                                        </h3>

                                        <p className="text-xs text-gray-500">
                                            Order #{index + 1}
                                        </p>
                                    </div>
                                </div>

                                <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${order.status === "pending"
                                        ? "bg-yellow-500/10 text-yellow-400"
                                        : order.status === "completed"
                                            ? "bg-green-500/10 text-green-400"
                                            : "bg-red-500/10 text-red-400"
                                    }`}>
                                    {order.status}
                                </span>
                            </div>

                            <div className="my-5 border-t border-[#303030]" />

                            {/* Order Details */}
                            <div className="space-y-3">

                                <div className="flex justify-between gap-3 text-sm">
                                    <span className="text-gray-500">
                                        Order ID
                                    </span>

                                    <span className="max-w-[65%] truncate font-mono text-xs text-gray-300">
                                        {order._id}
                                    </span>
                                </div>

                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">
                                        User ID
                                    </span>

                                    <span className="text-gray-300">
                                        {order.userId}
                                    </span>
                                </div>

                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">
                                        Quantity
                                    </span>

                                    <span className="text-gray-300">
                                        {order.quantity}
                                    </span>
                                </div>

                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">
                                        Unit Price
                                    </span>

                                    <span className="text-gray-300">
                                        ₹{order.price.toLocaleString("en-IN")}
                                    </span>
                                </div>

                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">
                                        Created At
                                    </span>

                                    <span className="text-gray-300">
                                        {new Date(order.createdAt).toLocaleDateString("en-IN")}
                                    </span>
                                </div>

                            </div>

                            {/* Total */}
                            <div className="mt-5 flex items-center justify-between rounded-lg border border-green-500/20 bg-green-500/5 p-4">
                                <span className="text-sm font-medium text-gray-400">
                                    Total Amount
                                </span>

                                <span className="text-lg font-bold text-green-400">
                                    ₹{(order.quantity * order.price).toLocaleString("en-IN")}
                                </span>
                            </div>

                        </div>
                    ))}

                </div>
            )}

        </div>
    );
}
