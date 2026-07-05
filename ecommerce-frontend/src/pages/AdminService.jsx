import axios from "axios";

const ORDER_API = "http://localhost:8080/orders";

const PAYMENT_API = "http://localhost:8080/payments";

const token = () => ({
    headers: {
        Authorization: "Bearer " + localStorage.getItem("token")
    }
});

// ================= Orders =================

export const getAllOrders = async () => {

    const response = await axios.get(

        ORDER_API,

        token()

    );

    return response.data;

};

export const updateOrderStatus = async(id,status)=>{

    const response = await axios.put(

        `${ORDER_API}/${id}/${status}`,

        {},

        token()

    );

    return response.data;

};

// ================= Payments =================

export const getAllPayments = async()=>{

    const response = await axios.get(

        PAYMENT_API,

        token()

    );

    return response.data;

};