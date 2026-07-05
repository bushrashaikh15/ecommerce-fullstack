import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    const name = localStorage.getItem("name");
    const [search, setSearch] = useState("");

    const logout = () => {
        localStorage.clear();
        navigate("/login");
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (search.trim() !== "") {
            navigate(`/products?search=${search}`);
        } else {
            navigate("/products");
        }
    };

    return (
        <nav className="navbar navbar-expand-lg" style={{
            background: 'rgba(26, 26, 46, 0.92)',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
            borderBottom: '2px solid rgba(244, 63, 94, 0.3)',
            padding: '10px 0',
            position: 'sticky',
            top: 0,
            zIndex: 1000
        }}>
            <div className="container">
                {/* Brand */}
<Link
    className="navbar-brand fw-bold"
    to="/"
    style={{
        fontSize: "30px",
        fontWeight: "800",
        textDecoration: "none",
        display: "flex",
        alignItems: "center",
        gap: "10px"
    }}
>
    {/* Shopping Cart Emoji */}
    <span
        style={{
            fontSize: "34px",
            filter: "drop-shadow(0 0 8px rgba(236,72,153,0.8))"
        }}
    >
        🛒
    </span>

    {/* ShopSphere Text */}
    <span
        style={{
            fontSize: "30px",
            background: "linear-gradient(135deg,#f43f5e,#ec4899,#8b5cf6)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            letterSpacing: "0.5px"
        }}
    >
        ShopSphere
    </span>
</Link>
                {/* Toggle Button for Mobile */}
                <button 
                    className="navbar-toggler" 
                    type="button" 
                    data-bs-toggle="collapse" 
                    data-bs-target="#navbarNav"
                    style={{ borderColor: 'rgba(255,255,255,0.3)' }}
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">
                    {/* Search Form */}
                    <form className="d-flex mx-auto my-2 my-lg-0" onSubmit={handleSearch} style={{ maxWidth: '400px', flex: 1 }}>
                        <input
                            className="form-control me-2"
                            type="search"
                            placeholder="Search Products..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            style={{
                                borderRadius: '25px',
                                border: '1px solid rgba(255,255,255,0.3)',
                                background: 'rgba(255,255,255,0.15)',
                                color: 'white',
                                padding: '10px 20px',
                                fontSize: '14px'
                            }}
                            onFocus={(e) => {
                                e.target.style.background = 'rgba(255,255,255,0.25)';
                                e.target.style.borderColor = '#ec4899';
                            }}
                            onBlur={(e) => {
                                e.target.style.background = 'rgba(255,255,255,0.15)';
                                e.target.style.borderColor = 'rgba(255,255,255,0.3)';
                            }}
                        />
                        <button 
                            className="btn" 
                            style={{
                                borderRadius: '25px',
                                background: 'linear-gradient(135deg, #ec4899, #8b5cf6)',
                                color: 'white',
                                padding: '10px 25px',
                                border: 'none',
                                transition: '0.3s'
                            }}
                            onMouseEnter={(e) => {
                                e.target.style.transform = 'scale(1.05)';
                                e.target.style.boxShadow = '0 8px 25px rgba(236, 72, 153, 0.4)';
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.transform = 'scale(1)';
                                e.target.style.boxShadow = 'none';
                            }}
                        >
                            Search
                        </button>
                    </form>

                    {/* Navigation Links */}
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item">
                            <Link className="nav-link" to="/" style={{
                                color: 'rgba(255,255,255,0.85)',
                                transition: '0.3s',
                                fontWeight: 500,
                                padding: '8px 16px'
                            }}>
                                Home
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/products" style={{
                                color: 'rgba(255,255,255,0.85)',
                                transition: '0.3s',
                                fontWeight: 500,
                                padding: '8px 16px'
                            }}>
                                Products
                            </Link>
                        </li>

                        {/* USER MENU */}
                        {token && role === "USER" && (
                            <>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/cart" style={{
                                        color: 'rgba(255,255,255,0.85)',
                                        transition: '0.3s',
                                        fontWeight: 500,
                                        padding: '8px 16px'
                                    }}>
                                        Cart
                                    </Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/orders" style={{
                                        color: 'rgba(255,255,255,0.85)',
                                        transition: '0.3s',
                                        fontWeight: 500,
                                        padding: '8px 16px'
                                    }}>
                                        Orders
                                    </Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/profile" style={{
                                        color: 'rgba(255,255,255,0.85)',
                                        transition: '0.3s',
                                        fontWeight: 500,
                                        padding: '8px 16px'
                                    }}>
                                        Profile
                                    </Link>
                                </li>
                            </>
                        )}

                        {/* ADMIN MENU */}
                        {token && role === "ADMIN" && (
                            <li className="nav-item">
                                <Link className="nav-link" to="/admin" style={{
                                    color: 'rgba(255,255,255,0.85)',
                                    transition: '0.3s',
                                    fontWeight: 500,
                                    padding: '8px 16px'
                                }}>
                                    Admin
                                </Link>
                            </li>
                        )}

                        {/* LOGIN / LOGOUT */}
                        {token ? (
                            <>
                                <li className="nav-item">
                                    <span className="nav-link" style={{
                                        color: '#f472b6',
                                        fontWeight: 600,
                                        padding: '8px 16px'
                                    }}>
                                        Hi, {name}
                                    </span>
                                </li>
                                <li className="nav-item">
                                    <button
                                        className="btn ms-2"
                                        onClick={logout}
                                        style={{
                                            borderRadius: '25px',
                                            background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                                            color: 'white',
                                            padding: '8px 20px',
                                            border: 'none',
                                            transition: '0.3s'
                                        }}
                                        onMouseEnter={(e) => {
                                            e.target.style.transform = 'scale(1.05)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.target.style.transform = 'scale(1)';
                                        }}
                                    >
                                        Logout
                                    </button>
                                </li>
                            </>
                        ) : (
                            <>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/login" style={{
                                        color: 'rgba(255,255,255,0.85)',
                                        transition: '0.3s',
                                        fontWeight: 500,
                                        padding: '8px 16px'
                                    }}>
                                        Login
                                    </Link>
                                </li>
                                <li className="nav-item">
                                    <Link 
                                        className="btn" 
                                        to="/register"
                                        style={{
                                            borderRadius: '25px',
                                            background: 'linear-gradient(135deg, #ec4899, #8b5cf6)',
                                            color: 'white',
                                            padding: '8px 20px',
                                            border: 'none',
                                            textDecoration: 'none',
                                            transition: '0.3s',
                                            display: 'inline-block'
                                        }}
                                        onMouseEnter={(e) => {
                                            e.target.style.transform = 'scale(1.05)';
                                            e.target.style.boxShadow = '0 8px 25px rgba(236, 72, 153, 0.4)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.target.style.transform = 'scale(1)';
                                            e.target.style.boxShadow = 'none';
                                        }}
                                    >
                                        Register
                                    </Link>
                                </li>
                            </>
                        )}
                    </ul>
                </div>
            </div>
        </nav>
    );
}