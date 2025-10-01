// src/components/Navbar.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import '../index.css';

const Navbar = () => {
  return (
    // Usamos um <header> com uma classe específica para a barra de navegação
    <header className="navbar-container">
      <div className="container">
        <nav className="navbar">
          <div className="logo">
            <Link to="/"><img src=''></img></Link>
          </div>
          <ul className="nav-links">
            <li><a href="/#servicos">Serviços</a></li>
            <li><a href="/#sobre">Sobre Nós</a></li>
            <li><a href="/#cases">Cases</a></li>
            <li><a href="/#blog">Blog</a></li>
            <li><Link to="/contato" className="nav-contact-link">Contato</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;