
import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post(
                "http://localhost:5000/api/auth/login",
                {
                    email,
                    password
                }
            );

            // Store JWT token
            localStorage.setItem("token", res.data.token);

            // Store user details
            localStorage.setItem(
                "user",
                JSON.stringify(res.data.user)
            );

            toast.success(res.data.message);

            setEmail("");
            setPassword("");

            setTimeout(() => {
                navigate("/dashboard");
            }, 1500);

        } catch (error) {

            toast.error(
                error.response?.data?.message || "Login failed"
            );

        }
    };

    return (
        <div className="auth-container">

            <form className="auth-card" onSubmit={handleLogin}>

                <h1>Welcome Back</h1>

                <p>Login to continue building your resume</p>

                <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button type="submit">
                    Login
                </button>

                <p>
                    Don't have an account?{" "}
                    <Link to="/register">Register</Link>
                </p>

            </form>

        </div>
    );
}

export default Login;
