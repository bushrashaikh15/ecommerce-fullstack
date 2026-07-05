import axios from "axios";

const API = "http://localhost:8080/payments";

const auth = () => ({
    headers: {
        Authorization: "Bearer " + localStorage.getItem("token")
    }
});

export const createPayment = async (orderId) => {

    const response = await axios.post(
        `${API}/create/${orderId}`,
        {},
        auth()
    );

    return response.data;
};

export const updatePaymentStatus = async (paymentId, status) => {

    const response = await axios.put(
        `${API}/${paymentId}/${status}`,
        {},
        auth()
    );

    return response.data;
};