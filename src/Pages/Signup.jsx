import React, { useState } from "react";
import Navbar from "../Components/Navbar";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const Signup = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        phoneNumber: "",
        password: "",
        confirmPassword: "",
        referralCode: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.fullName) return toast.error("Please enter full name!");
        if (!formData.email) return toast.error("Please enter email!");
        if (!formData.phoneNumber) return toast.error("Please enter phone number!");
        if (!formData.password) return toast.error("Please enter password!");
        if (formData.password.length < 6)
            return toast.error("Password must be at least 6 characters long!");
        if (!/[A-Z]/.test(formData.password))
            return toast.error("Password must contain at least one capital letter!");
        if (!/[0-9]/.test(formData.password))
            return toast.error("Password must contain at least one number!");
        if (formData.password !== formData.confirmPassword)
            return toast.error("Passwords do not match!");

        // Show instant feedback toast
        const loadingToast = toast.info("Creating Account...", { autoClose: false });

        try {
            const response = await axios.post(
                "https://task-79s6.onrender.com/api/register",
                {
                    fullName: formData.fullName,
                    email: formData.email,
                    phoneNumber: formData.phoneNumber,
                    password: formData.password,
                    referralCode: formData.referralCode || null,
                }
            );

            // Remove loading toast
            toast.dismiss(loadingToast);

            localStorage.setItem("fullName", formData.fullName);
            localStorage.setItem("email", formData.email);

            console.log("Signup response:", response.data);
            toast.success("Account created successfully!");
            navigate("/login");
        } catch (error) {
            // Remove loading toast if error occurs
            toast.dismiss(loadingToast);

            if (error.response?.data?.message) {
                toast.error(error.response.data.message);
            } else if (error.response?.data?.errors) {
                error.response.data.errors.forEach((err) =>
                    toast.error(err.msg || err)
                );
            } else {
                toast.error("Registration failed. Please check your input.");
            }
            console.log("Signup error:", error);
        }
    };

    return (
        <div className="signupmain">
            <div className="signup2">
                <Navbar />
                <div className="signup1">
                    <div className="signup2a">
                        <h1>Create Account</h1>
                        <p>Join us for the Perfect Coffee Experience</p>
                        <form className="qform" onSubmit={handleSubmit}>
                            <label>Full Name</label>
                            <input
                                type="text"
                                name="fullName"
                                value={formData.fullName}
                                onChange={handleChange}
                                placeholder="Enter Your Full Name"
                                className="signup-input"
                            />

                            <label>Email Address</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter Your Email"
                                className="signup-input"
                            />

                            <label>Phone Number</label>
                            <input
                                type="text"
                                name="phoneNumber"
                                value={formData.phoneNumber}
                                onChange={handleChange}
                                placeholder="Enter Your Phone Number"
                                className="signup-input"
                            />

                            <label>Password</label>
                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Enter Your Password"
                                className="signup-input"
                            />

                            <label>Confirm Password</label>
                            <input
                                type="password"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                placeholder="Confirm Your Password"
                                className="signup-input"
                            />

                            <label>Referral Code (Optional)</label>
                            <input
                                type="text"
                                name="referralCode"
                                value={formData.referralCode}
                                onChange={handleChange}
                                placeholder="Enter Referral Code (Optional)"
                                className="signup-input"
                            />
                            <br />

                            <button type="submit" className="creat-acc">
                                Create Account
                            </button>
                        </form>
                        <li className="signupli">
                            <Link to="/login" className="signli">Already Have An Account? Login Here</Link>
                        </li>
                    </div>

                    <img src="/register.png" alt="" />
                </div>
            </div>
        </div>
    );
};

export default Signup;
