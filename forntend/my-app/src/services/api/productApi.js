
const PRODUCT_API = process.env.NEXT_PUBLIC_PRODUCT_API;

export const productApi = async (endpoint, options = {}) => {
    const response = await fetch(`${PRODUCT_API}${endpoint}`, options);

    const data = await response.json();

    return {
        status: response.status,
        ok: response.ok,
        data,
    };
};
