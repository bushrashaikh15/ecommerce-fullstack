import axios from "axios";

const API = "http://localhost:8080/orders";
const ORDER_ITEM_API = "http://localhost:8080/order-items";

const auth = () => ({
    headers: {
        Authorization: "Bearer " + localStorage.getItem("token"),
    },
});

export const placeOrder = async (userId) => {

    const response = await axios.post(
        `${API}/${userId}`,
        {},
        auth()
    );

    return response.data;
};

export const getUserOrders = async (userId) => {

    const response = await axios.get(
        `${API}/user/${userId}`,
        auth()
    );

    return response.data;
};

export const getOrderById = async (id) => {

    const response = await axios.get(
        `${API}/${id}`,
        auth()
    );

    return response.data;
};

// ADD THIS
export const getOrderItems = async (orderId) => {

    const response = await axios.get(
        `${ORDER_ITEM_API}/${orderId}`,
        auth()
    );

    return response.data;
};