import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import { loginUser } from "../services/authService";
import axios from "axios";

export default function Login() {

    const navigate = useNavigate();

    const [user, setUser] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setUser({
            ...user,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const token = await loginUser(user);

            localStorage.setItem("token", token);

            const response = await axios.get(
                `http://localhost:8080/users/email/${user.email}`,
                {
                    headers: {
                        Authorization: "Bearer " + token
                    }
                }
            );

            const loggedUser = response.data;

            localStorage.setItem("userId", loggedUser.userId);
            localStorage.setItem("name", loggedUser.fullName);
            localStorage.setItem("email", loggedUser.email);
            localStorage.setItem("role", loggedUser.role);

            alert("Login Successful");

            if (loggedUser.role === "ADMIN") {
                navigate("/admin");
            } else {
                navigate("/");
            }

        }
        catch (error) {

            console.log(error);
            alert("Invalid Email or Password");

        }

    };

    return (

        <MainLayout>

            <div className="auth-page">

                <div className="login-card">

                    <h2>Welcome Back 👋</h2>

                    <p className="text-center mb-4 text-muted">
                        Login to continue shopping
                    </p>

                    <form onSubmit={handleSubmit}>

                        <input
                            type="email"
                            name="email"
                            className="form-control mb-3"
                            placeholder="📧 Email Address"
                            value={user.email}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="password"
                            name="password"
                            className="form-control mb-4"
                            placeholder="🔒 Password"
                            value={user.password}
                            onChange={handleChange}
                            required
                        />

                        <button
                            type="submit"
                            className="login-btn"
                        >
                            Login
                        </button>

                    </form>

                    <p className="text-center mt-4">

                        New to ShopSphere?

                        <br />

                        <Link to="/register">
                            Create Account
                        </Link>

                    </p>

                </div>

            </div>

        </MainLayout>

    );

}