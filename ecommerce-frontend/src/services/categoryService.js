import axios from "axios";

const API = "http://localhost:8080/categories";

export const getAllCategories = async()=>{

    const response = await axios.get(API);

    return response.data;

};

export const addCategory = async(category)=>{

    const token = localStorage.getItem("token");

    const response = await axios.post(

        API,

        category,

        {

            headers:{

                Authorization:"Bearer "+token

            }

        }

    );

    return response.data;

};

export const getCategoryById = async(id)=>{

    const response = await axios.get(`${API}/${id}`);

    return response.data;

};

export const updateCategory = async(id,category)=>{

    const token = localStorage.getItem("token");

    const response = await axios.put(

        `${API}/${id}`,

        category,

        {

            headers:{

                Authorization:"Bearer "+token

            }

        }

    );

    return response.data;

};

export const deleteCategory = async(id)=>{

    const token = localStorage.getItem("token");

    await axios.delete(

        `${API}/${id}`,

        {

            headers:{

                Authorization:"Bearer "+token

            }

        }

    );

};