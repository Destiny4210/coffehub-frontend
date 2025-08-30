import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

const Home = () => {
    const navigate = useNavigate();
    return (


        <div className="main-home">
            <Navbar />
            <div className="hometxt">
                <div className="hmtxt1">
                    <h1>Best Coffee</h1>
                    <h2>Make Your Day Great with our special offer</h2>
                    <p>Welcome To Our Coffee Paradise where every bean tells a story <br />and every cup sparks joy</p>
                    <button className="order-btn">Order Now</button> <button className="contact-btn">Contact Us</button>
                </div>
                <div className="homeimg">
                    <img src="/homeimg1.png" alt="" />
                </div>

            </div>
            <div className="About">
                <div className="abtimg">
                    {/* <img src="/about.png" alt="" /> */}
                </div>
                <div className="abttext">
                    <h1>About Us</h1>
                    <p>We believe every great day starts with a great cup of coffee. <br /> That’s why we carefully source our beans, roast them to perfection, <br /> and brew with passion—so every sip is rich, smooth, and full of warmth.”</p>
                </div>
            </div>
            <div className="menu">
                <h1>Our Menu</h1>

                <div className="menu-cards">
                    {/* Hot Beverages */}
                    <div className="crd1">
                        <img src="/menu1.png" alt="Hot Beverages" width="160px" />
                        <h2>Hot Beverages</h2>
                        <p>Bold espressos, creamy lattes, and more. Every sip tells a story. Find your perfect cup today.</p>
                    </div>

                    {/* Cold Beverages */}
                    <div className="crd1">
                        <img src="/menu2.png" alt="Cold Beverages" width="160px" />
                        <h2>Cold Beverages</h2>
                        <p>Refreshing iced coffees, cool frappes, and chilled delights. Every sip is a breeze. Cool down with your perfect drink today.</p>
                    </div>

                    {/* Refreshments */}
                    <div className="crd1">
                        <img src="/menu3.png" alt="Refreshments" width="160px" />
                        <h2>Refreshments</h2>
                        <p>Quench your thirst with our refreshing drinks, cool beverages, and revitalizing sips. Every drink is crafted to refresh and delight.</p>
                    </div>

                    {/* Special Combos */}
                    <div className="crd1">
                        <img src="/menu4.png" alt="Special Combos" width="160px" />
                        <h2>Special Combos</h2>
                        <p>Our special combos bring together perfectly paired flavors in one meal. Each combo is crafted to give you more taste, more satisfaction, and more delight in every bite.</p>
                    </div>

                    {/* Creamy Coffee - New Special */}
                    <div className="crd1">
                        <img src="/menu5.png" alt="Creamy Coffee" width="160px" />
                        <h2>Creamy Coffee – New Special</h2>
                        <p>Experience our new creamy coffee specials, crafted to delight every coffee lover. Rich, smooth, and indulgent, each cup is a moment of pure enjoyment.</p>
                    </div>

                    {/* Desserts */}
                    <div className="crd1">
                        <img src="/menu6.png" alt="Desserts" width="160px" />
                        <h2>Desserts</h2>
                        <p>Indulge in our sweet and decadent desserts, designed to satisfy your cravings. Every treat is a little moment of joy, making your day a bit sweeter with each bite.</p>
                    </div>
                </div>
            </div>
             <Footer />


        </div>


    );
};

export default Home;