import axios from "axios";

const API = "http://localhost:8080/products";

export const getAllProducts = async () => {

    const response = await axios.get(API);

    return response.data;

};

export const getProductById = async (id) => {

    const response = await axios.get(`${API}/${id}`);

    return response.data;

};

export const searchProducts = async (name) => {

    const response = await axios.get(`${API}/search/${name}`);

    return response.data;

};
export const addProduct = async(product)=>{

    const token=localStorage.getItem("token");

    const response=await axios.post(

        API,

        product,

        {

            headers:{

                Authorization:"Bearer "+token

            }

        }

    );

    return response.data;

};

export const updateProduct = async(id,product)=>{

    const token=localStorage.getItem("token");

    const response=await axios.put(

        `${API}/${id}`,

        product,

        {

            headers:{

                Authorization:"Bearer "+token

            }

        }

    );

    return response.data;

};

export const deleteProduct = async(id)=>{

    const token=localStorage.getItem("token");

    await axios.delete(

        `${API}/${id}`,

        {

            headers:{

                Authorization:"Bearer "+token

            }

        }

    );

};