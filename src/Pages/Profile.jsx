import React from "react";
import { useNavigate } from "react-router-dom";
import "./Profile.css";
import { FaBoxes, FaPersonBooth, FaRegHeart, FaShoppingBag } from "react-icons/fa";

function Profile() {
    const navigate = useNavigate();

    // Check login
    const isLoggedIn = localStorage.getItem("login");

    // Login illana login page
    if (isLoggedIn !== "true") {
        navigate("/Login");
        return null;
    }

    // User details
    const user = JSON.parse(
        localStorage.getItem("userDetails") || "{}"
    );

    // Logout function
    const handleLogout = () => {
        localStorage.removeItem("login");
        localStorage.removeItem("userDetails");
        localStorage.setItem("login", "false")
        navigate("/Login");
    };

    return (
        <section className="profile-container">

            <section className="profile-heading">
                <h2>My Profile</h2>
                <p>Manage your VELORA account</p>
            </section>

            <section className="profile-card">

                <section className="profile-avatar">
                    <i ><FaPersonBooth/></i>
                </section>

                <h3>{user.name || "Welcome to VELORA"}</h3>

                <p>{user.email || "Email not available"}</p>

                <section className="profile-details">

                    <section className="profile-item">
                        <span>Full Name</span>
                        <strong>{user.name || "Not provided"}</strong>
                    </section>

                    <section className="profile-item">
                        <span>Email Address</span>
                        <strong>{user.email || "Not provided"}</strong>
                    </section>

                    <section className="profile-item">
                        <span>Phone Number</span>
                        <strong>{user.phone || "Not provided"}</strong>
                    </section>

                </section>
            </section>

            <section className="profile-menu">

                <section
                    className="profile-menu-item"
                    onClick={() => navigate("/AddCart")}
                >
                    <i><FaShoppingBag/></i>
                    <span>My Cart</span>
                    <i className="bi bi-chevron-right"></i>
                </section>

                <section
                    className="profile-menu-item"
                    onClick={() => navigate("/Wishlist")}
                >
                    <i ><FaRegHeart/></i>
                    <span>My Wishlist</span>
                </section>

                <section
                    className="profile-menu-item"
                    onClick={() => navigate("/MyOrders")}
                >
                    <i className="bi bi-box-seam"><FaBoxes/></i>
                    <span>My Orders</span>
                    
                </section>

            </section>

            <button
                className="profile-logout-btn"
                onClick={handleLogout}
            >
                <i className="bi bi-box-arrow-right"></i>
                Logout
            </button>

        </section>
    );
}

export default Profile;
