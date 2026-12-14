import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import Profile from "./Profile";

function Login() {
    const navigate = useNavigate();
    const [isRegister, setIsRegister] = useState(false);
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const islogged = JSON.parse(localStorage.getItem("login"))
    const [message, setMessage] = useState("");

    // Login / Register function
    const handleSubmit = (e) => {
        e.preventDefault();
        setMessage("");
        setIsRegister(true)
        // Get registered users
        const users = JSON.parse(
            localStorage.getItem("users") || "[]"
        );

        // REGISTER
        if (isRegister) {
            const existingUser = users.find(
                (user) => user.email === email
            );

            if (existingUser) {
                setMessage("Email already registered");
                return;
            }

            const newUser = {
                name: name,
                phone: phone,
                email: email,
                password: password
            };

            // Save registered user
            users.push(newUser);

            localStorage.setItem(
                "users",
                JSON.stringify(users)
            );

            // Save login details for Profile page
            localStorage.setItem("login", "true");

            localStorage.setItem(
                "userDetails",
                JSON.stringify({
                    name: name,
                    phone: phone,
                    email: email
                })
            );

            navigate("/");
        }

        // LOGIN
        else {
            const loggedUser = users.find(
                (user) =>
                    user.email === email &&
                    user.password === password
            );

            if (!loggedUser) {
                setMessage("Invalid email or password");
                return;
            }

            // Save login status
            localStorage.setItem("login", "true")


            // Save user details
            localStorage.setItem(
                "userDetails",
                JSON.stringify({
                    name: loggedUser.name,
                    phone: loggedUser.phone,
                    email: loggedUser.email
                })
            );

            navigate("/");
        }
    };

    return (
        <>
            {islogged ? (<Profile />) : (
                <section className="login-page">
                    <section className="login-box">
                        <section className="login-brand">
                            VELORA
                        </section>
                        <h2>
                            {isRegister ? "Create Account" : "Welcome Back"}
                        </h2>
                        <p className="login-subtitle">
                            {isRegister ? "Create your VELORA account" : "Login to your VELORA account"}
                        </p>
                        <form onSubmit={handleSubmit}>
                            {isRegister && (
                                <>
                                    <section className="login-input-group">
                                        <label>Full Name</label>

                                        <input
                                            type="text"
                                            placeholder="Enter your full name"
                                            value={name}
                                            onChange={(e) =>
                                                setName(e.target.value)
                                            }
                                            required
                                        />
                                    </section>
                                    <section className="login-input-group">
                                        <label>Phone Number</label>
                                        <input
                                            type="tel"
                                            placeholder="Enter phone number"
                                            value={phone}
                                            onChange={(e) =>
                                                setPhone(e.target.value)
                                            }
                                            pattern="[0-9]{10}"
                                            maxLength="10"
                                            required
                                        />
                                    </section>
                                </>
                            )}

                            <section className="login-input-group">
                                <label>Email Address</label>

                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) =>
                                        setEmail(e.target.value)
                                    }
                                    required
                                />
                            </section>
                            <section className="login-input-group">
                                <label>Password</label>
                                <input
                                    type="password"
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) =>
                                        setPassword(e.target.value)
                                    }
                                    minLength="6"
                                    required
                                />
                            </section>
                            {message && (
                                <p className="login-error">
                                    {message}
                                </p>
                            )}
                            <button type="submit" className="login-submit-btn">
                                {isRegister ? "Create Account" : "Login"}</button>
                        </form>
                        <section className="login-switch">
                            {isRegister ? "Already have an account?" : "Don't have an account?"}
                            <button
                                type="button"
                                onClick={() => { setIsRegister(!isRegister); setMessage(""); }}>
                                {isRegister ? "Login" : "Create Account"}</button>
                        </section>
                    </section>
                </section>
            )}
        </>
    )
}

export default Login;
