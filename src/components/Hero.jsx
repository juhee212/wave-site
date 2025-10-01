// src/components/Hero.jsx

import React from 'react';
import '../index.css';

const Hero = () => {
  return (
    // A tag <header> foi trocada por <div> para melhor semântica
    <div className="hero-container">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1>NAVEGUE RUMO À INOVAÇÃO COM NOSSAS SOLUÇÕES DE SOFTWARE.</h1>
            <p>Automatize processos, otimize resultados e transforme seu negócio</p>
            <button className="btn-primary">TRANSFORME SEU NEGÓCIO</button>
          </div>
          <div className="hero-image-placeholder">
            {/* <p>[Elemento Gráfico]</p> */}
            <img src="/wave-background.svg" alt="" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;