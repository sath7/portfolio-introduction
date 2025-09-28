import React from "react";
// import "./Testimonials.css";

function Testimonials() {
    return (
        <section id="testimonials" className="testimonials">
            <h2>What Clients Say</h2>
            <div className="testimonial-grid">
                <div className="testimonial pink">
                    <p>"Jane's work was pivotal to our brand's growth!!"</p>
                    <span>- Emily, Marketing Director</span>
                </div>
                <div className="testimonial blue">
                    <p>"Delivered on time with great communication."</p>
                    <span>- Jhon,startup Founder</span>
                </div>
            </div>
        </section>
    );
}

export default Testimonials;