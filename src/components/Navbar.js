import React from "react";
// import ".Navbar.css";

function Navbar() {
    return (
        <header className="navbar">
            <div className="logo">
            Jane Smith
            </div>
            <nav>
                <ul className="nav-links">
                    <li><a href="#services">services</a></li>
                    <li><a href="#portfolio">Portfolio</a></li>
                    <li><a href="#about">About</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>
            </nav>
            <a href="#contact" className="btn">Hire me</a>
        </header>
    );
}

export default Navbar;