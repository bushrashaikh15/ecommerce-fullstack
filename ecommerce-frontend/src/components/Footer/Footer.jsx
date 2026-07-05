import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer className="mt-5" style={{
            background: 'linear-gradient(90deg, #1a1a2e, #4c1d95, #be185d)',
            color: 'white',
            padding: '45px 0'
        }}>
            <div className="container">
                <div className="row g-4">
                    {/* Brand Column */}
                    <div className="col-lg-3 col-md-6">
                        <Link to="/" style={{
                            fontWeight: 800,
                            fontSize: '28px',
                            marginBottom: '15px',
                            color: 'white',
                            textDecoration: 'none',
                            display: 'inline-block'
                        }}>
                            🛍️ ShopSphere
                        </Link>
                        <p style={{
                            opacity: 0.8,
                            lineHeight: 1.8,
                            fontSize: '14px'
                        }}>
                            Your one-stop destination for all your shopping needs. 
                            Quality products at competitive prices with fast delivery.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="col-lg-2 col-md-6">
                        <h5 style={{
                            fontWeight: 700,
                            marginBottom: '15px',
                            color: 'white'
                        }}>
                            Quick Links
                        </h5>
                        <ul style={{
                            listStyle: 'none',
                            padding: 0,
                            margin: 0
                        }}>
                            <li style={{ marginBottom: '8px' }}>
                                <Link to="/about" style={{
                                    color: 'white',
                                    textDecoration: 'none',
                                    opacity: 0.7,
                                    transition: '0.3s'
                                }}>
                                    About Us
                                </Link>
                            </li>
                            <li style={{ marginBottom: '8px' }}>
                                <Link to="/contact" style={{
                                    color: 'white',
                                    textDecoration: 'none',
                                    opacity: 0.7,
                                    transition: '0.3s'
                                }}>
                                    Contact
                                </Link>
                            </li>
                            <li style={{ marginBottom: '8px' }}>
                                <Link to="/faq" style={{
                                    color: 'white',
                                    textDecoration: 'none',
                                    opacity: 0.7,
                                    transition: '0.3s'
                                }}>
                                    FAQ
                                </Link>
                            </li>
                            <li style={{ marginBottom: '8px' }}>
                                <Link to="/blog" style={{
                                    color: 'white',
                                    textDecoration: 'none',
                                    opacity: 0.7,
                                    transition: '0.3s'
                                }}>
                                    Blog
                                </Link>
                            </li>
                            <li style={{ marginBottom: '8px' }}>
                                <Link to="/privacy" style={{
                                    color: 'white',
                                    textDecoration: 'none',
                                    opacity: 0.7,
                                    transition: '0.3s'
                                }}>
                                    Privacy Policy
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Categories */}
                    <div className="col-lg-4 col-md-6">
                        <h5 style={{
                            fontWeight: 700,
                            marginBottom: '15px',
                            color: 'white'
                        }}>
                            Categories
                        </h5>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: '1fr 1fr',
                            gap: '4px 20px'
                        }}>
                            {[
                                'Mobiles', 'Laptops', 'Electronics', 'Accessories',
                                'Fashion', 'Footwear', 'Home & Kitchen', 'Books',
                                'Gaming', 'Beauty', 'Fitness', 'Grocery'
                            ].map((category, index) => (
                                <Link 
                                    key={index}
                                    to={`/products?category=${category.toLowerCase().replace(' & ', '-').replace(' ', '-')}`}
                                    style={{
                                        color: 'white',
                                        textDecoration: 'none',
                                        opacity: 0.7,
                                        transition: '0.3s',
                                        fontSize: '13px',
                                        padding: '3px 0'
                                    }}
                                >
                                    {category}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Contact & Newsletter */}
                    <div className="col-lg-3 col-md-6">
                        <h5 style={{
                            fontWeight: 700,
                            marginBottom: '15px',
                            color: 'white'
                        }}>
                            Stay Updated
                        </h5>
                        <p style={{
                            opacity: 0.7,
                            fontSize: '14px',
                            lineHeight: 1.6
                        }}>
                            Subscribe to our newsletter for exclusive offers & updates!
                        </p>
                        <div style={{
                            display: 'flex',
                            gap: '8px',
                            marginTop: '10px'
                        }}>
                            <input 
                                type="email" 
                                placeholder="Your Email" 
                                style={{
                                    flex: 1,
                                    padding: '10px 15px',
                                    border: 'none',
                                    borderRadius: '30px',
                                    background: 'rgba(255,255,255,0.15)',
                                    color: 'white',
                                    outline: 'none',
                                    fontSize: '13px'
                                }}
                            />
                            <button style={{
                                padding: '10px 20px',
                                border: 'none',
                                borderRadius: '30px',
                                background: 'linear-gradient(135deg, #f43f5e, #ec4899)',
                                color: 'white',
                                fontWeight: 600,
                                cursor: 'pointer',
                                transition: '0.3s',
                                fontSize: '13px',
                                whiteSpace: 'nowrap'
                            }}>
                                Subscribe
                            </button>
                        </div>
                        <div style={{
                            marginTop: '20px',
                            fontSize: '14px',
                            opacity: 0.7
                        }}>
                            <p style={{ margin: '5px 0' }}>📞 +1 (555) 123-4567</p>
                            <p style={{ margin: '5px 0' }}>✉️ support@shopsphere.com</p>
                        </div>
                    </div>
                </div>

                <hr style={{
                    borderColor: 'rgba(255,255,255,0.1)',
                    margin: '30px 0 20px 0'
                }} />

                <div className="row">
                    <div className="col-md-12 text-center">
                        <p style={{
                            opacity: 0.6,
                            fontSize: '13px',
                            margin: 0
                        }}>
                            © 2026 ShopSphere. All Rights Reserved. 
                            <span style={{ opacity: 0.4 }}>|</span> 
                            Made with ❤️ by ShopSphere Team
                            <br />
                            <span style={{
                                opacity: 0.5,
                                fontSize: '12px'
                            }}>
                                Powered by React · Spring Boot · MySQL
                            </span>
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}