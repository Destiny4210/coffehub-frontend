import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const Navbar2 = () => {
    const navigate = useNavigate();
    return (
        <div className="navbar2">
            <h1>Coffee</h1>
            <div className="navlinks">
                <nav>
                    <ul className="navlink2">
                        <li>
                            <Link to="/" className="homeli">Home</Link>
                        </li>
                        <li>Menu</li>
                        <li>Nearest  Store</li>
                        <li>Orders</li>
                    </ul>
                </nav>
            </div>
            <div className="navbtn">
                <button onClick={() => navigate("/signup")} className="signup-btn">Fund Account</button>   <button onClick={() => navigate("/login")} className="signup-btn">Log Out</button>
            </div>


        </div>
    );
};

export default Navbar2;