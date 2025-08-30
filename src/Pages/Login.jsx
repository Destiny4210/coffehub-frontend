import React, { useState } from "react";
import Navbar from "../Components/Navbar";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const Login = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };''

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Show instant feedback toast
        const loadingToast = toast.info("Logging in...", { autoClose: false });

        try {
            const response = await axios.post(
                "https://task-79s6.onrender.com/api/login",
                {
                    identifier: formData.email,
                    password: formData.password,
                }
            );

            // Remove loading toast
            toast.dismiss(loadingToast);

            console.log("Login response:", response.data);
            toast.success("Logged in successfully!");
            navigate("/dashboard");
        } catch (error) {
            // Remove loading toast if error occurs
            toast.dismiss(loadingToast);

            console.log("Login error:", error.response?.data || error.message);

            if (error.response?.data?.message) {
                toast.error(error.response.data.message);
            } else if (error.response?.data?.errors) {
                error.response.data.errors.forEach((err) =>
                    toast.error(err.msg || err)
                );
            } else {
                toast.error("Login failed. Please check your input.");
            }
        }
    };

    return (
        <div className="signupmain">
            <div className="signup2ic">
                <Navbar />
                <div className="signup1">
                    <div className="signup2aic">
                        <h1>Welcome Back</h1>
                        <p>Login to See Today's offer</p>
                        <form className="qformb" onSubmit={handleSubmit}>
                            <label>Email Address</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter Your Email"
                                className="login-input"
                            />

                            <label>Password</label>
                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Enter Your Password"
                                className="login-input"
                            />

                            <button type="submit" className="creat-acc">
                                Login Now ...
                            </button>
                        </form>
                        <li className="signupli">
                            <Link to="/signup" className="signli">Don't Have An Account? Sign Up Here</Link>
                        </li>
                    </div>
                    {/* Optional side image */}
                    <img src="/loginimg.png" alt="Login" className="loginimgs"/>
                </div>
            </div>
        </div>
    );
};

export default Login;
