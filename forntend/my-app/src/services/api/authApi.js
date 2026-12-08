
const AUTH_API = process.env.NEXT_PUBLIC_AUTH_API;

export const registerUser = async (userData) => {
    const response = await fetch(`${AUTH_API}/register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
    });

    const data = await response.json();

    return {
        status: response.status,
        ok: response.ok,
        data,
    };
};
