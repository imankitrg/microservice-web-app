
const ORDER_API = process.env.NEXT_PUBLIC_ORDER_API;

// Create Order
export const createOrder = async (orderData) => {
    const response = await fetch(`${ORDER_API}/create`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
    });

    const data = await response.json();

    return {
        status: response.status,
        ok: response.ok,
        data,
    };
};

// Get All Orders
export const getAllOrders = async () => {
    const response = await fetch(`${ORDER_API}/`, {
        method: "GET",
    });

    const data = await response.json();

    return {
        status: response.status,
        ok: response.ok,
        data,
    };
};
