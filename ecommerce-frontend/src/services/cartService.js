import axios from "axios";

const API = "http://localhost:8080/cart";

export const getCartItems = async (userId) => {

    const token = localStorage.getItem("token");

    const response = await axios.get(`${API}/${userId}`, {
        headers: {
            Authorization: "Bearer " + token
        }
    });

    return response.data;

};

export const addToCart = async (userId, productId, quantity) => {

    const token = localStorage.getItem("token");

    const response = await axios.post(
        `${API}/${userId}/${productId}/${quantity}`,
        {},
        {
            headers: {
                Authorization: "Bearer " + token
            }
        }
    );

    return response.data;

};

export const removeFromCart = async (cartItemId) => {

    const token = localStorage.getItem("token");

    await axios.delete(`${API}/${cartItemId}`, {
        headers: {
            Authorization: "Bearer " + token
        }
    });

};

export const clearCart = async (userId) => {

    const token = localStorage.getItem("token");

    await axios.delete(`${API}/clear/${userId}`, {
        headers: {
            Authorization: "Bearer " + token
        }
    });

};