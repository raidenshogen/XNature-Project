import React from "react";
import './About.css';
import svg1 from './assets/box.svg';
import svg2 from './assets/recycling.svg';
import svg3 from './assets/mountain.svg'; 
function About() {
    return (
    <>
    <h1 id="about" className="Abtitle">About</h1>
<div className="cards">
    <div className="card">
      <img className='svg' src={svg1} alt="box" />
      <h3>Expert-Guided Expeditions</h3>
     <p>Certified guides with 10+ years regional experience</p>
   </div>
    <div className="card">
      <img className='svg' src={svg2} alt="box" />
      <h3>Eco-Conscious Journeys</h3>
      <p>
      Carbon-neutral trips supporting local conservation</p>
    </div>
      <div className="card">
      <img className='svg' src={svg3} alt="box" />
      <h3>Tailored Adventure Plans</h3>
      <p>
     Personalized itineraries for all skill levels</p>
     </div>
   
  </div>
  
      
    </>
  );
};

export default About;

