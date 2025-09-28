import React from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Portfolio from "./components/Portfolio";
import Testimonials from "./components/Testimonials";
import Services from "./components/Services";
import Contact from "./components/Contact";

function App() {
  return (
    <>
    <Navbar />
    <Hero />
    <Services />
    <Portfolio />
    <Testimonials />
    <About />
    <Contact />
    </>
  );
}

export default App;