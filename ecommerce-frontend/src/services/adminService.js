import axios from "axios";

const PRODUCT_API = "http://localhost:8080/products";
const CATEGORY_API = "http://localhost:8080/categories";
const ORDER_API = "http://localhost:8080/orders";
const PAYMENT_API = "http://localhost:8080/payments";

const getHeaders = () => ({
    headers: {
        Authorization: "Bearer " + localStorage.getItem("token")
    }
});

// ---------------- PRODUCTS ----------------

export const getAllProducts = async () => {
    const response = await axios.get(PRODUCT_API, getHeaders());
    return response.data;
};

export const getProductById = async (id) => {
    const response = await axios.get(`${PRODUCT_API}/${id}`, getHeaders());
    return response.data;
};

export const addProduct = async (product) => {
    const response = await axios.post(PRODUCT_API, product, getHeaders());
    return response.data;
};

export const updateProduct = async (id, product) => {
    const response = await axios.put(
        `${PRODUCT_API}/${id}`,
        product,
        getHeaders()
    );

    return response.data;
};

export const deleteProduct = async (id) => {
    await axios.delete(`${PRODUCT_API}/${id}`, getHeaders());
};

// ---------------- CATEGORIES ----------------

export const getAllCategories = async () => {
    const response = await axios.get(CATEGORY_API, getHeaders());
    return response.data;
};

export const getCategoryById = async (id) => {
    const response = await axios.get(`${CATEGORY_API}/${id}`, getHeaders());
    return response.data;
};

export const addCategory = async (category) => {
    const response = await axios.post(
        CATEGORY_API,
        category,
        getHeaders()
    );

    return response.data;
};

export const updateCategory = async (id, category) => {
    const response = await axios.put(
        `${CATEGORY_API}/${id}`,
        category,
        getHeaders()
    );

    return response.data;
};

export const deleteCategory = async (id) => {
    await axios.delete(`${CATEGORY_API}/${id}`, getHeaders());
};

// ---------------- ORDERS ----------------

export const getAllOrders = async () => {
    const response = await axios.get(ORDER_API, getHeaders());
    return response.data;
};

export const updateOrderStatus = async (id, status) => {
    const response = await axios.put(
        `${ORDER_API}/${id}/status`,
        { status },
        getHeaders()
    );

    return response.data;
};

// ---------------- PAYMENTS ----------------

export const getAllPayments = async () => {
    const response = await axios.get(PAYMENT_API, getHeaders());
    return response.data;
};