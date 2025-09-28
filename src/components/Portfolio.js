import React from "react";
// import "./Portfolio.css";
import project1 from "../asset/downloadAi.jpeg";
import project2 from "../asset/saas.jpeg";
import project3 from "../asset/images.png";

function Portfolio() {
    const projects = [
        {img:project1, title: "Ecommerce App Redesign"},
        {img:project2, title: "Brand Identity Package"},
        {img:project3, title: "Landing Page"},
    ];

    return (
        <section id="portfolio" className="portfolio">
            <h2>Portfolio</h2>
            <div className="card-grid">
                {projects.map((p,i) => (
                    <div key={i} className="card">
                        <img src={p.img} alt={p.title} />
                        <h3>{p.title}</h3>
                        <span>Case Study</span>
                        </div>
                ))}
            </div>
        </section>
    );
}

export default Portfolio;