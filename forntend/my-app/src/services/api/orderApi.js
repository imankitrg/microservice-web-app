
const ORDER_API = process.env.NEXT_PUBLIC_ORDER_API;

export const orderApi = async (endpoint, options = {}) => {
    try {
        const response = await fetch(`${ORDER_API}${endpoint}`, {
            ...options,
            headers: {
                "Content-Type": "application/json",
                ...options.headers,
            },
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.message || "Order API request failed"
            );
        }

        return {
            status: response.status,
            ok: response.ok,
            data,
        };

    } catch (error) {
        throw error;
    }
};
