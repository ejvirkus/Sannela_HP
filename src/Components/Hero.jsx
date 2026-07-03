import React from 'react';
import { Leaf, Heart, Sparkles, Calendar, ArrowRight } from 'lucide-react';
import '../index.css';

function Hero() {
  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <h1>Sannela</h1>
        <p>Loome meeldejäävaid sündmusi, mis ühendavad inimesi</p>
        <div className="hero-buttons">
          <button className="btn" onClick={() => scrollTo('services')}>Meie teenused</button>
          <button className="btn btn-outline" onClick={() => scrollTo('contact')}>Võta ühendust</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
