import React from "react";
// import "./services.css";

function services() {
    const services = [
        {title: "web Devlopment",desc:"Modern websites with React and Node.js"},
        {title: "UI/UX Design",desc:"Clean,user-friendly interfaces"},
        {title:"API Integration",desc:"Fast & secure backend services"},
    ];

    return (
        <section id="services" className="services">
            <h2>services</h2>
            <div className="service-grid">
                {services.map((s,i) => (
                <div key={i} className="service-card">
                    <h3>{s.title}</h3>
                    <p>{s.desc}</p>
                    </div>
                
                ))}
            </div>
        </section>
    );
}

export default services;