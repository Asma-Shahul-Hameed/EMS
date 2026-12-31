
import React, { useState } from "react";
import { useNavigate , Link } from "react-router-dom";
import api from "../api";

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const res = await api.post("/auth/login", {
                email,
                password
            });

            const { token, user } = res.data;

            if (!token || !user) {
                throw new Error("Invalid login response from server");
            }

            if (!["admin", "participant"].includes(user.role)) {
                throw new Error("Invalid user role");
            }

            // Save authentication details
            localStorage.setItem("token", token);
            localStorage.setItem(
                "user",
                JSON.stringify(user)
            );

            // Redirect according to role
            if (user.role === "admin") {
                navigate("/dashboard");
            } else {
                navigate("/dashboard");
            }

        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.message ||
                "Login failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            <div className="login-box">

                <h2>Event Management System</h2>
                <p>User Login</p>

                {error && (
                    <p className="error">{error}</p>
                )}

                <form onSubmit={handleSubmit}>

                    <label>Email</label>
                    <input
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        required
                    />

                    <label>Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        required
                    />

                    <button type="submit" disabled={loading}>
                        {loading ? "Logging in..." : "Login"}
                    </button>

                </form>
                <p>
                        Don't have an account?{" "}
                        <Link to="/signup">Create Participant Account</Link>
                </p>
            </div>
        </div>
    );
}

export default Login;
