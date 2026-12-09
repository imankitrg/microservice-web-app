
const AUTH_API = process.env.NEXT_PUBLIC_AUTH_API;

// Reusable API request
const authRequest = async (endpoint, method = "GET", body = null) => {
    const headers = {
        "Content-Type": "application/json",
    };

    // Automatically attach token for protected requests
    if (typeof window !== "undefined") {
        const token = localStorage.getItem("token");

        if (token) {
            headers.Authorization = `Bearer ${token}`;
        }
    }

    const response = await fetch(`${AUTH_API}${endpoint}`, {
        method,
        headers,
        ...(body && { body: JSON.stringify(body) }),
    });

    const data = await response.json();

    return {
        status: response.status,
        ok: response.ok,
        data,
    };
};

// Register
export const registerUser = (userData) => {
    return authRequest("/register", "POST", userData);
};

// Login
export const loginUser = (userData) => {
    return authRequest("/login", "POST", userData);
};

// Get Profile
export const getProfile = (id) => {
    return authRequest(`/profile/${id}`, "GET");
};

// Update Profile
export const updateProfile = (userData) => {
    return authRequest("/profile", "PUT", userData);
};

// Delete User
export const deleteUser = () => {
    return authRequest("/delete", "DELETE");
};
