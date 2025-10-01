// src/components/Services.jsx

import React from 'react';
import '../index.css'

// Exemplo de como importar ícones
// import { FaCogs, FaCode, FaSyncAlt } from 'react-icons/fa';

const Services = () => {
  return (
    <section id="servicos" className="services-container">
      <div className="container">
        <h2>NOSSOS SERVIÇOS</h2>
        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">
              {/* <FaCogs size={40} /> */}
              <p>[Ícone]</p>
            </div>
            <h3>Consultoria em Software</h3>
            <p>Desenvolvimento de estratégias focadas.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">
              {/* <FaCode size={40} /> */}
              <p>[Ícone]</p>
            </div>
            <h3>Desenvolvimento Personalizado</h3>
            <p>Criação de soluções sob medida para suas metas.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">
              {/* <FaSyncAlt size={40} /> */}
              <p>[Ícone]</p>
            </div>
            <h3>Automação de Processos</h3>
            <p>Executamos suas visões de modo a obter os melhores resultados.</p>
          </div>
        </div>
        <button className="btn-secondary">SAIBA MAIS</button>
      </div>
    </section>
  );
};

export default Services;