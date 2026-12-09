
const PRODUCT_API = process.env.NEXT_PUBLIC_PRODUCT_API;

const productRequest = async (endpoint, method = "GET", body = null) => {
    const response = await fetch(`${PRODUCT_API}${endpoint}`, {
        method,
        headers: {
            "Content-Type": "application/json",
        },
        ...(body && { body: JSON.stringify(body) }),
    });

    const data = await response.json();

    return {
        status: response.status,
        ok: response.ok,
        data,
    };
};

// Create Product
export const createProduct = (productData) =>
    productRequest("/create", "POST", productData);

// Get All Products
export const getallProduct = () =>
    productRequest("/", "GET");

// Get Single Product
export const getoneProduct = (id) =>
    productRequest(`/${id}`, "GET");

// Update Product
export const updateProduct = (id, productData) =>
    productRequest(`/update/${id}`, "PUT", productData);

// Delete Product
export const deleteProduct = (id) =>
    productRequest(`/delete/${id}`, "DELETE");
