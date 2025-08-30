import React, { useState } from "react";
import Navbar from "../Components/Navbar";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import Navbar2 from "../Components/Navbar2";

const Dashboard = () => {
    const navigate = useNavigate();
    const fullName = localStorage.getItem("fullName") || "User";
    const email = localStorage.getItem("email") || "user@example.com";



    return (
        <div className="maindash">
            <Navbar2 />
            <div className="dash1">

                <div className="dash1txt">
                    <h1>Welcome Back {fullName}!</h1>
                    <p><strong>Account Email:</strong> {email}</p>
                </div>
                <div className="dash1body">
                    <div className="body1">
                        <div className="pt1a">
                            <h2>Loyalty Rewards</h2>
                            <h4>You are Are Almost There</h4>
                        </div>
                        <div className="body2">
                            <h2>850</h2>
                            <h4>Points</h4>
                        </div>
                    </div>
                    <div className="body2a">
                        <h5>Progress To Next reward</h5>
                        <h5>85/100</h5>
                    </div>
                    <div className="hr">
                        <div className="hr1"></div>
                        <div className="hr2"></div>
                    </div>

                </div>
                <div className="dash2body">
                    <div className="dash2txt">
                        <h1>Drink of the Day</h1>
                        <p>Our Drink of The Day Order Now </p>

                    </div>
                    <div className="orderbgi">

                    </div>
                    <div className="dash2txt">
                        <h1>Autumn Spice Latte</h1>
                        <p>A Warm Blend Of cinnamong, nutmeg and vanilla </p>
                        <h1>$4.95</h1>
                    </div>

                    <button className="ord1-btn">Order Now</button>

                </div>
                <div className="dash2body">
                    <div className="dash2txt">
                        <h1>Quick Actions</h1>
                    </div>

                    <button className="action-btn">
                        👤 Edit Profile
                    </button>
                    <br />

                    <button className="action-btn">
                        💳 Payment Methods
                    </button>
                    <br />

                    <button className="action-btn">
                        📍 Find Stores
                    </button>
                    <br />

                    <button className="action-btn">
                        ⚙️ Settings
                    </button>
                    <br />
                </div>


            </div>

        </div>
    );
};

export default Dashboard;
