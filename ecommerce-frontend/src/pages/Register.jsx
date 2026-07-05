import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import { registerUser } from "../services/authService";

export default function Register() {

    const navigate = useNavigate();

    const [user, setUser] = useState({

        fullName: "",
        email: "",
        password: "",
        phone: "",
        address: "",
        role: "USER"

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

            await registerUser(user);

            alert("Registration Successful");

            navigate("/login");

        }
        catch (error) {

            console.log(error);

            alert("Registration Failed");

        }

    };

    return (

        <MainLayout>

            <div className="auth-page">

                <div className="register-card">

                    <h2>Create Account ✨</h2>

                    <p className="text-center mb-4 text-muted">
                        Join ShopSphere and start shopping today
                    </p>

                    <form onSubmit={handleSubmit}>

                        <input
                            type="text"
                            name="fullName"
                            className="form-control mb-3"
                            placeholder="👤 Full Name"
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="email"
                            name="email"
                            className="form-control mb-3"
                            placeholder="📧 Email Address"
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="password"
                            name="password"
                            className="form-control mb-3"
                            placeholder="🔒 Password"
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="text"
                            name="phone"
                            className="form-control mb-3"
                            placeholder="📱 Phone Number"
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="text"
                            name="address"
                            className="form-control mb-4"
                            placeholder="🏠 Address"
                            onChange={handleChange}
                            required
                        />

                        <button
                            type="submit"
                            className="register-btn"
                        >
                            Create Account
                        </button>

                    </form>

                    <p className="text-center mt-4">

                        Already have an account?

                        <br />

                        <Link to="/login">
                            Login Here
                        </Link>

                    </p>

                </div>

            </div>

        </MainLayout>

    );

}