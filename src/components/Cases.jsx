// src/components/AboutCases.jsx

import React from 'react';
// import './index.css'; // Importando o CSS

// Exemplo de como importar ícones
// import { FaChartLine, FaIndustry, FaClock } from 'react-icons/fa';

const Cases = () => {
  return (
    <div className="about-cases-background">
      <div className="container">
        {/* Seção Sobre Nós */}
        <section id="sobre" className="about-us-container">
          <div className="about-us-image-placeholder">
            {/* Adicione a imagem do time aqui */}
            <p>[Foto do time]</p>
          </div>
          <div className="about-us-text">
            <h4>SOBRE NÓS</h4>
            <h2>IMPULSIONAMOS A INOVAÇÃO</h2>
            <p>
              Temos anos de experiência ajudando empresas a atingir seu potencial máximo através de soluções de software inovadoras e personalizadas que resolvem desafios complexos.
            </p>
          </div>
        </section>

        {/* Seção Cases de Sucesso */}
        <section id="cases" className="cases-container">
          <h2>CASES DE SUCESSO</h2>
          <div className="cases-grid">
            <div className="case-card">
              <div className="case-icon">{/* <FaChartLine size={30} /> */}[Ícone]</div>
              <h3>E-commerce Otimizado</h3>
              <p className="case-metric-positive">+60% Lucro</p>
              <p className="case-description">Otimização de plataforma resultando em aumento significativo de vendas e lucratividade.</p>
              <span className="case-logo-placeholder">[Onda]</span>
            </div>
            <div className="case-card">
              <div className="case-icon">{/* <FaIndustry size={30} /> */}[Ícone]</div>
              <h3>Indústria 4.0</h3>
              <p className="case-metric-negative">-45% Custo</p>
              <p className="case-description">Implementação de automação que reduziu custos operacionais drasticamente.</p>
              <span className="case-logo-placeholder">[Onda]</span>
            </div>
            <div className="case-card">
              <div className="case-icon">{/* <FaClock size={30} /> */}[Ícone]</div>
              <h3>Indústria 4.0</h3>
              <p className="case-metric-negative">-45% Tempo</p>
              <p className="case-description">Redução do tempo de produção com a implementação de um novo sistema de gerenciamento.</p>
              <span className="case-logo-placeholder">[Onda]</span>
            </div>
          </div>
          <button className="btn-secondary">VER TODOS OS CASES</button>
        </section>
      </div>
    </div>
  );
};

export default Cases;