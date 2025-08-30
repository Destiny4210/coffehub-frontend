import React from "react";

const Footer = () => {
    return (
        <div className="footer">
            <div className="busfoot">
                <h1>Coffee Haven</h1>
                <p>Experience the perfect brew every time. <br />
                   From rich espressos to creamy lattes, <br />
                   we bring warmth and flavor to your day.</p>
            </div>

            <div className="company">
                <h1>Company</h1>
                <h4>About Us</h4>
                <h4>Our Story</h4>
                <h4>Careers</h4>
            </div>

            <div className="company">
                <h1>Menu</h1>
                <h4>Hot Beverages</h4>
                <h4>Cold Beverages</h4>
                <h4>Desserts & Treats</h4>
            </div>

            <div className="company">
                <h1>Resources</h1>
                <h4>Blog</h4>
                <h4>Recipes</h4>
                <h4>Contact Us</h4>
            </div>
        </div>
    );
};

export default Footer;
