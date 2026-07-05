import axios from "axios";

const API = "http://localhost:8080/users";

const auth = () => ({
    headers: {
        Authorization: "Bearer " + localStorage.getItem("token")
    }
});

export const getUserByEmail = async (email) => {

    const response = await axios.get(
        `${API}/email/${email}`,
        auth()
    );

    return response.data;

};

export const updateUser = async (id, user) => {

    const response = await axios.put(
        `${API}/${id}`,
        user,
        auth()
    );

    return response.data;

};